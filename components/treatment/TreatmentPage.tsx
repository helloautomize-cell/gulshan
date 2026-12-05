/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ss, HERO_SIZES } from "@/lib/img";
import type { Block, H3, Treatment } from "@/content/types";
import { site, wa } from "@/lib/site-config";
import { bySlug, href } from "@/lib/treatments";
import Cf from "@/components/Cf";
import { Gallery } from "@/components/page/Kit";
import OpenStatus from "@/components/OpenStatus";
import PageFx from "@/components/PageFx";
import JsonLd from "@/components/JsonLd";
import { SceneArt } from "./SceneArt";
import Scenes from "./Scenes";
import { Signs, Rooms, Myths, RelatedTrack, Pace, Balance, Aftercare, GuideToc } from "./Interactive";
import { breadcrumbNode, faqNode, graph, medicalWebpageNode, procedureNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { gitDate } from "@/lib/seo/gitdate";
import { TREATMENT_CONTENT_FILES } from "@/lib/seo/content-files";

const T = ({ h }: { h: H3 }) => <>{h[0]}<em>{h[1]}</em>{h[2]}</>;
const Arr = () => <span className="ic"><svg className="i"><use href="#i-ar" /></svg></span>;
const RL_COLORS: [string, string][] = [["#AD4426", "#fff"], ["#3A2A23", "#FBF1EA"], ["#F6EAE2", "#2B211D"], ["#FCE3D8", "#2B211D"], ["#E8744F", "#2B211D"]];

function GuideBlock({ b }: { b: Block }) {
  if (typeof b === "string") return <p>{b}</p>;
  if ("ul" in b) return <ul className="tick">{b.ul.map((x) => <li key={x}><svg className="i"><use href="#i-ck" /></svg>{x}</li>)}</ul>;
  if ("note" in b) return <aside className="g-note"><span className="lab">Good to know</span><p>{b.note}</p></aside>;
  return <h4>{b.h}</h4>;
}

export default function TreatmentPage({ t }: { t: Treatment }) {
  const item = bySlug(t.slug)!;
  const frames = t.hero.disc.frames;
  const url = abs(href(t.slug));
  const modified = gitDate(TREATMENT_CONTENT_FILES[t.slug] ?? "");
  const ld = graph(
    medicalWebpageNode({
      url,
      name: t.title,
      description: t.description,
      image: abs(t.hero.img),
      procedure: true,
      dateModified: modified,
      citations: t.sources,
    }),
    procedureNode(t, item),
    faqNode(url, t.faq.items),
    breadcrumbNode(url, [
      { name: "Home", url: abs("/") },
      { name: "Treatments", url: abs("/treatments/") },
      { name: t.crumb },
    ]),
  );
  return (
    <main id="top">
      <JsonLd graph={ld} />
      <nav className="crumbs g" aria-label="Breadcrumb"><div className="w"><Link href="/">Home</Link><span>/</span><Link href="/treatments/">Treatments</Link><span>/</span><b>{t.crumb}</b></div></nav>

      <section className="rc-hero g">
        <div className="w rc-hg">
          <div className="rc-hl">
            <span className="lab">{t.hero.lab}</span>
            <h1><T h={t.hero.h1} /></h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="btns">
              <a className="btn p" href={wa(t.hero.book)} target="_blank" rel="noopener">Book a consultation<Arr /></a>
              <a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph" /></svg>Call the clinic</a>
            </div>
            <dl className="kf">{t.facts.map((f) => <div key={f.dt}><dt>{f.dt}</dt><dd>{f.dd}{f.confirm && <> <Cf>CONFIRM</Cf></>}</dd></div>)}</dl>
          </div>
          <figure className="rc-hr">
            <div className="rc-photo"><img src={t.hero.img} srcSet={ss(t.hero.img)} sizes={HERO_SIZES} alt={t.hero.alt} width="1200" height="896" fetchPriority="high" /></div>
            <div className="rc-disc" aria-hidden="true"><span className="rc-orb"><i /><i /></span>
              {frames.map((f, k) => <div key={k} className={`df hp p${k + 1}`}><SceneArt show={f.show} base={t.hero.disc.base} viewBox={t.hero.disc.viewBox} /></div>)}
            </div>
            <figcaption className="legend">{frames.map((f, k) => <span key={k} className={`l${k + 1}`} style={{ "--c": f.color }}>{f.label}</span>)}</figcaption>
          </figure>
        </div>
      </section>

      <section className="band alt g" id="signs">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">{t.signs.lab}</span><h2><T h={t.signs.h} /></h2></div><p className="lead">{t.signs.lead}</p></div>
          <Signs data={t.signs} />
        </div>
      </section>

      <Scenes data={t.scenes} />

      <section className="band g" id="rooms">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">Where it happens</span><h2><T h={t.rooms.h} /></h2></div><p className="lead">{t.rooms.lead}</p></div>
          <Rooms items={t.rooms.items} />
        </div>
      </section>

      <section className="band alt g" id="myths"><Myths data={t.myths} /></section>

      <section className="band g" id="how">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">How it is done here</span><h2><T h={t.how.h} /></h2></div><p className="lead">{t.how.lead}</p></div>
          <div className="hw">
            <div className="h1t rv"><img src={t.how.diag.img} alt={t.how.diag.alt} loading="lazy" /><div className="tx"><span className="lab">{t.how.diag.lab}</span><h3>{t.how.diag.h}</h3><p>{t.how.diag.p}</p></div></div>
            <div className="h2t rv"><span className="lab">{t.how.est.lab}</span><h3>{t.how.est.h}</h3>
              <div className="est">{t.how.est.rows.map((r) => <div key={r}><span>{r}</span><i /></div>)}<div className="tot"><span>Written before you agree</span><svg className="i"><use href="#i-ck" /></svg></div></div>
              <p className="sm">{t.how.est.note}</p></div>
            <div className="h3t rv"><span className="lab">{t.how.comfort.lab}</span><h3>{t.how.comfort.h}</h3><div className="hand"><svg viewBox="0 0 120 80" aria-hidden="true"><path className="raise" d="M50 76V40c0-4 6-4 6 0v-22c0-4 6-4 6 0v18-24c0-4 6-4 6 0v24-18c0-4 6-4 6 0v26 4c2-6 8-8 9-3-2 10-6 18-10 26-3 6-8 9-14 9h-6c-5 0-9-3-9-6z" fill="#fff" stroke="#2B211D" strokeWidth="2" strokeLinejoin="round" /></svg><p>{t.how.comfort.p}</p></div></div>
            <div className="h4t rv"><span className="lab">{t.how.pace.lab}</span><h3>{t.how.pace.h}</h3><Pace opts={t.how.pace.opts} /></div>
            <div className="h5t rv"><span className="lab">{t.how.tool.lab}</span><h3>{t.how.tool.h}</h3><svg className="spin" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="none" stroke="#E8DAD0" strokeWidth="2" strokeDasharray="4 6" /><g className="rot"><rect x="38" y="8" width="4" height="40" fill="#AEB8C2" /><rect x="34" y="4" width="12" height="10" rx="3" fill="#E8744F" /></g></svg></div>
            <div className="h6t rv"><span className="lab">{t.how.extra.lab}</span><h3>{t.how.extra.h}</h3><p>{t.how.extra.p}</p></div>
          </div>
        </div>
      </section>

      <Gallery alt lab="Inside the clinic" h={["Where your ", "care", " happens."]} lead={`Real photos of Ritual Dentistry. Slots marked "photo to come" will show ${item.name.toLowerCase()} at the clinic soon.`} items={[
        { img: "/img/treating.webp", alt: "Dr. Smita Saraf examining a patient with her assistant", cap: "Dr. Smita at the chair" },
        { img: "/img/cabin.webp", alt: "Dr. Smita's consultation cabin with a desk and screen", cap: "Where plans are explained" },
        { ph: `${item.name} at Ritual Dentistry`, cap: "Coming soon" },
        { img: "/img/opd.webp", alt: "Treatment room with a coral dental chair behind glass partitions", cap: "Treatment room" },
        { img: "/img/opg.webp", alt: "Digital panoramic X-ray machine", cap: "Digital X-ray" },
      ]} />

      <section className="band g" id="compare">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">{t.compare.lab}</span><h2><T h={t.compare.h} /></h2></div><p className="lead">{t.compare.lead}</p></div>
          <Balance data={t.compare} />
        </div>
      </section>

      <section className="band alt g" id="after">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">Aftercare</span><h2><T h={t.after.h} /></h2></div><p className="lead">{t.after.lead}</p></div>
          <div className="ac rv">
            <Aftercare steps={t.after.steps} />
            <aside className="ac-call">
              <span className="lab">Call the clinic if</span>
              <ul className="tick">{t.after.call.map((c) => <li key={c}><svg className="i"><use href="#i-ck" /></svg>{c}</li>)}</ul>
              <div className="em2"><svg className="i"><use href="#i-al" /></svg><span>Facial swelling with fever, or trouble swallowing or breathing: call 108 or 112 now.</span></div>
              <a className="btn p" style={{ width: "100%", justifyContent: "space-between" }} href={site.phone.tel}>Call {site.phone.display}<span className="ic"><svg className="i"><use href="#i-ph" /></svg></span></a>
            </aside>
          </div>
        </div>
      </section>

      <section className="band g" id="guide">
        <div className="w">
          <div className="sec-head rv"><div><span className="lab">Read before you decide</span><h2><T h={t.guide.h} /></h2></div><p className="lead">Written for patients by {site.doctor.name}. About {Math.max(3, Math.round(t.guide.sections.reduce((n, s) => n + s.body.map((b) => (typeof b === "string" ? b : "ul" in b ? b.ul.join(" ") : "note" in b ? b.note : b.h)).join(" ").split(/\s+/).length, 0) / 220))} minutes to read.</p></div>
          <div className="guide">
            <GuideToc items={t.guide.sections.map((s) => ({ id: "g-" + s.id, h: s.h }))} />
            <article className="g-body" id="guide-body">
              <p className="g-intro">{t.guide.intro}</p>
              {t.guide.sections.map((s, k) => (
                <section key={s.id} id={"g-" + s.id} className="g-sec">
                  <h3><span>{String(k + 1).padStart(2, "0")}</span>{s.h}</h3>
                  {s.body.map((b, i) => <GuideBlock key={i} b={b} />)}
                </section>
              ))}
              <div className="g-src"><span className="lab">Sources we checked</span><ol>{t.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a></li>)}</ol></div>
            </article>
          </div>
        </div>
      </section>

      <section className="band alt g" id="faq">
        <div className="w faq">
          <aside className="nap rv rev-box">
            <div className="rv-doc"><img src="/img/dr-smita-sm.webp" alt={site.doctor.name} width="64" height="64" loading="lazy" /><div><span className="lab">Medically reviewed by</span><b>{site.doctor.name}</b><span className="sm">{site.doctor.degrees} · {site.doctor.council}, Reg. No. {site.doctor.reg}</span></div></div>
            <p className="sm" style={{ margin: 0 }}>Last reviewed <Cf>CONFIRM date</Cf>. This page explains {item.name.toLowerCase()} in general and does not replace an examination.</p>
            <a className="btn wa" href={wa(`Hello Ritual Dentistry, I have a question about ${item.name.toLowerCase()}.`)} target="_blank" rel="noopener"><svg className="i"><use href="#i-wa" /></svg>Ask a question</a>
          </aside>
          <div>
            <h2 className="rv" style={{ marginBottom: 24 }}><T h={t.faq.h} /></h2>
            {t.faq.items.map((f, k) => <details key={k} open={k === 0}><summary>{f.q}<span className="pm" /></summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="band g" id="related">
        <RelatedTrack>
          {t.related.map((r, k) => { const x = bySlug(r.slug)!; const [bg, fg] = RL_COLORS[k % RL_COLORS.length]; return (
            <Link key={r.slug} className="rl" href={href(r.slug)} style={{ "--bg": bg, "--fg": fg }}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + x.icon} /></svg><span className="lab">{x.group}</span><b>{x.name}</b><span>{r.why}</span></Link>
          ); })}
        </RelatedTrack>
      </section>

      <section className="band alt g">
        <div className="w cta">
          <div className="rv"><span className="lab">{t.cta.lab}</span><h2 style={{ marginTop: 16 }}><T h={t.cta.h} /></h2><p className="lead">{t.cta.p}</p>
            <div className="btns"><a className="btn p" href={wa(t.hero.book)} target="_blank" rel="noopener">Book on WhatsApp<Arr /></a><a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph" /></svg>Call the clinic</a></div></div>
          <div className="pass rv"><div className="ph"><span className="lab" style={{ color: "#D9C6BA" }}>Your visit pass</span><img src="/img/logo.webp" alt="" width="600" height="268" /></div>
            <div className="pb"><div><span className="lab">Today</span><b><OpenStatus plain /></b></div><div><span className="lab">Where</span>{site.address.short}</div><div><span className="lab">Bring</span>Old X-rays, and a list of medicines you take</div></div>
            <div className="cut" /><div className="pf">Near {site.metro[0].name} Metro, {site.metro[0].line}.</div></div>
        </div>
      </section>
      <PageFx />
    </main>
  );
}
