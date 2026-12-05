/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Post } from "@/content/blog/types";
import { site } from "@/lib/site-config";
import { bySlug, href } from "@/lib/treatments";
import PageFx from "@/components/PageFx";
import { SceneArt } from "@/components/treatment/SceneArt";
import { GuideToc, RelatedTrack } from "@/components/treatment/Interactive";
import { Crumbs, GuideBlock, Faq, Cta, T, Tick } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { articleNode, breadcrumbNode, faqNode, graph, medicalWebpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";

const RL: [string, string][] = [["#AD4426", "#fff"], ["#3A2A23", "#FBF1EA"], ["#F6EAE2", "#2B211D"], ["#FCE3D8", "#2B211D"], ["#E8744F", "#2B211D"]];
const words = (p: Post) => [p.intro, ...p.sections.flatMap((s) => s.body.map((b) => (typeof b === "string" ? b : "ul" in b ? b.ul.join(" ") : "note" in b ? b.note : b.h)))].join(" ").split(/\s+/).length;
const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** Blog article layout, built for posts of about 3,000 words. */
export default function PostPage({ p }: { p: Post }) {
  const url = abs(`/blog/${p.slug}/`);
  return (
    <main id="top">
      <JsonLd graph={graph(
        medicalWebpageNode({
          url,
          name: p.title,
          description: p.description,
          image: p.hero.img ? abs(p.hero.img) : undefined,
          datePublished: p.published,
          dateModified: p.updated ?? p.published,
          lastReviewed: p.updated ?? p.published,
          citations: p.sources,
        }),
        articleNode({
          url,
          headline: p.title,
          description: p.description,
          datePublished: p.published,
          dateModified: p.updated ?? p.published,
          image: p.hero.img ? abs(p.hero.img) : undefined,
          wordCount: words(p),
          articleSection: p.topic,
          keywords: [p.topic, ...p.treatments.map((slug) => bySlug(slug)?.name).filter((x): x is string => Boolean(x))],
          citations: p.sources,
        }),
        faqNode(url, p.faq),
        breadcrumbNode(url, [
          { name: "Home", url: abs("/") },
          { name: "Guides", url: abs("/blog/") },
          { name: p.title },
        ]),
      )} />
      <Crumbs items={[["Guides", "/blog/"], [p.title]]} />
      <header className="bl-hero g">
        <div className="w">
          <span className="lab">{p.topic}</span>
          <h1><T h={p.hero.h1} /></h1>
          <p className="lead">{p.hero.dek}</p>
          <div className="bl-meta">
            <img src="/img/dr-smita-sm.webp" alt="" width="48" height="48" />
            <div><b>Written and reviewed by <Link href={site.doctor.slug}>{site.doctor.name}</Link></b><span>{fmt(p.published)}{p.updated && <> · Reviewed {fmt(p.updated)}</>} · {Math.max(3, Math.round(words(p) / 220))} min read · {site.doctor.degrees}, Reg. No. {site.doctor.reg}</span></div>
          </div>
        </div>
        {p.hero.img && <div className="w"><div className="bl-img"><img src={p.hero.img} alt={p.hero.alt ?? ""} width="1600" height="900" fetchPriority="high" /></div></div>}
      </header>

      <section className="band g" style={{ paddingTop: 32 }}>
        <div className="w guide bl-grid">
          <GuideToc items={p.sections.map((s) => ({ id: "g-" + s.id, h: s.h }))} />
          <article className="g-body bl-body" id="guide-body">
            <aside className="bl-take rv"><span className="lab">In short</span><Tick items={p.takeaways} /></aside>
            <p className="g-intro">{p.intro}</p>
            {p.sections.map((s, k) => (
              <section key={s.id} id={"g-" + s.id} className="g-sec">
                <h2 className="bl-h"><span>{String(k + 1).padStart(2, "0")}</span>{s.h}</h2>
                {s.body.map((b, i) => <GuideBlock key={i} b={b} />)}
                {s.figure && (
                  <figure className={`bl-fig ${s.figure.kind} rv`}>
                    {s.figure.kind === "scene" ? <div className="bl-scn"><SceneArt show={s.figure.show} base={s.figure.base} viewBox={s.figure.viewBox} /></div> : <img src={s.figure.src} alt={s.figure.alt} loading="lazy" />}
                    <figcaption>{s.figure.cap}</figcaption>
                  </figure>
                )}
                {k === Math.floor(p.sections.length / 2) && p.quote && <blockquote className="bl-q rv"><p>{p.quote.text}</p><cite>{p.quote.by}</cite></blockquote>}
              </section>
            ))}
            <div className="g-src"><span className="lab">Sources we checked</span><ol>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a></li>)}</ol></div>
            <p className="sm bl-disc">This article explains dental care in general and does not replace an examination. <Link href="/medical-disclaimer/">Medical disclaimer</Link> · <Link href="/editorial-policy/">How we write</Link></p>
          </article>
        </div>
      </section>

      <Faq alt h={["Questions about ", "this topic", "."]} ask={p.cta.book} items={p.faq} />
      <section className="band g" id="related">
        <RelatedTrack>
          {p.treatments.map((slug, k) => { const x = bySlug(slug); if (!x) return null; const [bg, fg] = RL[k % RL.length]; return (
            <Link key={slug} className="rl" href={href(slug)} style={{ "--bg": bg, "--fg": fg }}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + x.icon} /></svg><span className="lab">{x.group}</span><b>{x.name}</b><span>{x.line}</span></Link>
          ); })}
        </RelatedTrack>
      </section>
      <Cta alt lab="Have a question?" h={p.cta.h} p={p.cta.p} book={p.cta.book} />
      <PageFx />
    </main>
  );
}
