import Link from "next/link";
import type { Answer, AnswerBlock } from "@/content/answers/types";
import { answer, plain, wordCount } from "@/content/answers";
import { site } from "@/lib/site-config";
import { bySlug, href } from "@/lib/treatments";
import PageFx from "@/components/PageFx";
import { GuideToc, RelatedTrack } from "@/components/treatment/Interactive";
import { Crumbs, Cta, Tick } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { breadcrumbNode, faqNode, graph, medicalWebpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import Rich from "./Rich";
import "./answers.css";

const RL: [string, string][] = [["#AD4426", "#fff"], ["#3A2A23", "#FBF1EA"], ["#F6EAE2", "#2B211D"], ["#FCE3D8", "#2B211D"], ["#E8744F", "#2B211D"]];
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function Blocks({ body, label }: { body: AnswerBlock[]; label: string }) {
  return (
    <>
      {body.map((b, i) => {
        if ("p" in b) return <p key={i}><Rich text={b.p} /></p>;
        if ("ul" in b) return <ul key={i} className="an-ul">{b.ul.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>;
        if ("ol" in b) return <ol key={i} className="an-ol">{b.ol.map((x) => <li key={x}><Rich text={x} /></li>)}</ol>;
        return (
          <div key={i} className="an-tw" role="region" aria-label={`Table: ${label}`} tabIndex={0}>
            <table>
              <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}

/** Answer page layout: quick answer first, then key points, the explanation, a case example, FAQs and references. */
export default function AnswerPage({ a }: { a: Answer }) {
  const url = abs(`/answers/${a.slug}/`);
  const reviewed = a.updated ?? a.published;
  const mins = Math.max(3, Math.round(wordCount(a) / 220));
  const [caseText, caseNote] = a.case.split(/(?=This is an illustrative composite)/);
  const toc = [
    { id: "g-key", h: "Key points" },
    ...a.sections.map((s) => ({ id: "g-" + s.id, h: s.h })),
    { id: "g-case", h: "From the clinic: a case example" },
    { id: "g-see", h: "When to see a dentist" },
    { id: "g-faq", h: "Frequently asked questions" },
    { id: "g-refs", h: "References" },
  ];
  const related = a.related.map((s) => answer(s)).filter((x): x is Answer => Boolean(x));
  return (
    <main id="top">
      <JsonLd graph={graph(
        medicalWebpageNode({ url, name: a.h1, description: a.description, datePublished: a.published, dateModified: reviewed, lastReviewed: reviewed }),
        faqNode(url, a.faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
        breadcrumbNode(url, [{ name: "Home", url: abs("/") }, { name: "Answer Pages", url: abs("/answers/") }, { name: a.h1 }]),
      )} />
      <Crumbs items={[["Answer Pages", "/answers/"], [a.h1]]} />

      <header className="an-hero g">
        <div className="w an-hg">
          <div>
            <span className="lab">{a.topic}</span>
            <h1>{a.h1}</h1>
            <div className="an-by">
              <span className="an-av" aria-hidden="true"><svg viewBox="0 0 48 48"><use href="#t-gen" /></svg></span>
              <div>
                <b>Written and reviewed by <Link href={site.doctor.slug}>{site.doctor.name}</Link></b>
                <span>B.D.S., Senior Dental Surgeon · {site.doctor.council}, Reg. No. {site.doctor.reg} · {site.doctor.years} years of practice</span>
                <span>Published <time dateTime={a.published}>{fmt(a.published)}</time> · Medically reviewed <time dateTime={reviewed}>{fmt(reviewed)}</time> · {mins} min read</span>
              </div>
            </div>
          </div>
          <div className="an-disc" aria-hidden="true"><svg viewBox="0 0 48 48"><use href={"#" + a.icon} /></svg></div>
        </div>
      </header>

      <section className="band g" style={{ paddingTop: 32 }}>
        <div className="w an-grid">
          <GuideToc items={toc} />
          <article className="an-body" id="guide-body">
            <section className="an-quick" aria-labelledby="an-quick-h">
              <h2 id="an-quick-h" className="an-lab">Quick answer</h2>
              <p><Rich text={a.quick} /></p>
            </section>

            <section id="g-key" className="an-key">
              <h2 className="an-lab">Key points</h2>
              <Tick items={a.keyPoints.map(plain)} />
            </section>

            {a.sections.map((s) => (
              <section key={s.id} id={"g-" + s.id} className="an-sec">
                <h2>{s.h}</h2>
                <Blocks body={s.body} label={s.h} />
              </section>
            ))}

            <section id="g-case" className="an-sec">
              <h2>From the clinic: a case example</h2>
              <div className="an-case">
                <p>{caseText.trim()}</p>
                {caseNote && <small className="an-ill">{caseNote.trim()}</small>}
              </div>
            </section>

            <section id="g-see" className="an-sec">
              <h2>When to see a dentist</h2>
              <p>{a.see.intro}</p>
              <Tick items={a.see.items} />
              {a.see.urgent.map((u) => <aside key={u} className="g-note"><span className="lab">Good to know</span><p>{u}</p></aside>)}
            </section>

            <section id="g-note" className="an-sec">
              <h2>Doctor&apos;s note</h2>
              <blockquote className="an-q"><p>{a.note}</p><cite>{site.doctor.name}, Founder, {site.name}</cite></blockquote>
            </section>

            <section id="g-faq" className="an-sec an-faq">
              <h2>Frequently asked questions</h2>
              {a.faq.map((f) => (
                <div key={f.q} className="an-qa">
                  <h3>{f.q}</h3>
                  <p><Rich text={f.a} /></p>
                </div>
              ))}
            </section>

            <section id="g-consult" className="an-sec">
              <h2>Consult {site.doctor.name} at {site.name}</h2>
              <p><Rich text={a.consult} /></p>
            </section>

            {related.length > 0 && (
              <section id="g-related" className="an-sec">
                <h2>Related reading</h2>
                <ul className="an-ul">{related.map((r) => <li key={r.slug}><Link href={`/answers/${r.slug}/`}>{r.h1}</Link></li>)}</ul>
              </section>
            )}

            <section id="g-refs" className="an-sec">
              <h2>References</h2>
              <ol className="an-refs">{a.references.map((r) => <li key={r}>{r}</li>)}</ol>
            </section>

            <p className="sm an-disc-note">This page is general information and does not replace an in-person dental examination. <Link href="/medical-disclaimer/">Medical disclaimer</Link> · <Link href="/editorial-policy/">How we write</Link></p>
          </article>
        </div>
      </section>

      <section className="band alt g" id="related">
        <RelatedTrack>
          {a.treatments.map((slug, k) => {
            const x = bySlug(slug);
            if (!x) return null;
            const [bg, fg] = RL[k % RL.length];
            return (
              <Link key={slug} className="rl" href={href(slug)} style={{ "--bg": bg, "--fg": fg }}>
                <svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + x.icon} /></svg>
                <span className="lab">{x.group}</span><b>{x.name}</b><span>{x.line}</span>
              </Link>
            );
          })}
        </RelatedTrack>
      </section>
      <Cta lab="Have a question?" h={["Ask Dr. Smita's ", "team", "."]} p="Message the clinic with your question. If it needs an examination, the team will suggest a visit." book={a.book} />
      <PageFx />
    </main>
  );
}
