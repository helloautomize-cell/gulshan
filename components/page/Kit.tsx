/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ss, HERO_SIZES, GAL_SIZES } from "@/lib/img";
import type { ReactNode } from "react";
import type { Block, H3 } from "@/content/types";
import { site, wa } from "@/lib/site-config";
import Cf from "@/components/Cf";
import OpenStatus from "@/components/OpenStatus";
import { GuideToc } from "@/components/treatment/Interactive";

export const T = ({ h }: { h: H3 }) => <>{h[0]}<em>{h[1]}</em>{h[2]}</>;
export const Arr = () => <span className="ic"><svg className="i"><use href="#i-ar" /></svg></span>;
export const Tick = ({ items }: { items: readonly string[] }) => <ul className="tick">{items.map((x) => <li key={x}><svg className="i"><use href="#i-ck" /></svg>{x}</li>)}</ul>;

export function GuideBlock({ b }: { b: Block }) {
  if (typeof b === "string") return <p>{b}</p>;
  if ("ul" in b) return <Tick items={b.ul} />;
  if ("note" in b) return <aside className="g-note"><span className="lab">Good to know</span><p>{b.note}</p></aside>;
  return <h4>{b.h}</h4>;
}

export const Crumbs = ({ items }: { items: [string, string?][] }) => (
  <nav className="crumbs g" aria-label="Breadcrumb"><div className="w"><Link href="/">Home</Link>{items.map(([n, h]) => <span key={n} style={{ display: "contents" }}><span>/</span>{h ? <Link href={h}>{n}</Link> : <b>{n}</b>}</span>)}</div></nav>
);

export const Head = ({ lab, h, lead }: { lab: string; h: H3; lead?: ReactNode }) => (
  <div className="sec-head rv"><div><span className="lab">{lab}</span><h2><T h={h} /></h2></div>{lead && <p className="lead">{lead}</p>}</div>
);

export function PHero({ lab, h1, lead, img, alt, facts, icon, book, children }: { lab: string; h1: H3; lead: string; img: string; alt: string; facts: { dt: string; dd: ReactNode }[]; icon: string; book?: string; children?: ReactNode }) {
  return (
    <section className="rc-hero g">
      <div className="w rc-hg">
        <div className="rc-hl">
          <span className="lab">{lab}</span>
          <h1><T h={h1} /></h1>
          <p className="lead">{lead}</p>
          {children ?? <div className="btns"><a className="btn p" href={wa(book)} target="_blank" rel="noopener">Book on WhatsApp<Arr /></a><a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph" /></svg>Call the clinic</a></div>}
          <dl className="kf">{facts.map((f) => <div key={f.dt}><dt>{f.dt}</dt><dd>{f.dd}</dd></div>)}</dl>
        </div>
        <figure className="rc-hr">
          <div className="rc-photo"><img src={img} srcSet={ss(img)} sizes={HERO_SIZES} alt={alt} width="1200" height="896" fetchPriority="high" /></div>
          <div className="rc-disc ph-badge" aria-hidden="true"><svg viewBox="0 0 48 48"><use href={"#" + icon} /></svg></div>
        </figure>
      </div>
    </section>
  );
}

export type GSec = { id: string; h: string; body: Block[] };
export function Guide({ lab, h, lead, intro, sections, sources, alt = true }: { lab: string; h: H3; lead?: string; intro: string; sections: GSec[]; sources?: { name: string; url: string }[]; alt?: boolean }) {
  return (
    <section className={`band g${alt ? " alt" : ""}`} id="guide">
      <div className="w">
        <Head lab={lab} h={h} lead={lead} />
        <div className="guide">
          <GuideToc items={sections.map((s) => ({ id: "g-" + s.id, h: s.h }))} />
          <article className="g-body" id="guide-body">
            <p className="g-intro">{intro}</p>
            {sections.map((s, k) => (
              <section key={s.id} id={"g-" + s.id} className="g-sec">
                <h3><span>{String(k + 1).padStart(2, "0")}</span>{s.h}</h3>
                {s.body.map((b, i) => <GuideBlock key={i} b={b} />)}
              </section>
            ))}
            {sources && <div className="g-src"><span className="lab">Sources we checked</span><ol>{sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow">{s.name}</a></li>)}</ol></div>}
          </article>
        </div>
      </div>
    </section>
  );
}

export function Faq({ h, items, ask, alt }: { h: H3; items: { q: string; a: ReactNode }[]; ask: string; alt?: boolean }) {
  return (
    <section className={`band g${alt ? " alt" : ""}`} id="faq">
      <div className="w faq">
        <aside className="nap rv rev-box">
          <div className="rv-doc"><img src="/img/dr-smita-sm.webp" alt={site.doctor.name} width="64" height="64" loading="lazy" /><div><span className="lab">Reviewed by</span><b>{site.doctor.name}</b><span className="sm">{site.doctor.degrees} · {site.doctor.council}, Reg. No. {site.doctor.reg}</span></div></div>
          <p className="sm" style={{ margin: 0 }}>Still unsure? The clinic answers WhatsApp messages during opening hours.</p>
          <a className="btn wa" href={wa(ask)} target="_blank" rel="noopener"><svg className="i"><use href="#i-wa" /></svg>Ask a question</a>
        </aside>
        <div>
          <h2 className="rv" style={{ marginBottom: 24 }}><T h={h} /></h2>
          {items.map((f, k) => <details key={k} open={k === 0}><summary>{f.q}<span className="pm" /></summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export function Cta({ lab, h, p, book, alt }: { lab: string; h: H3; p: string; book: string; alt?: boolean }) {
  return (
    <section className={`band g${alt ? " alt" : ""}`}>
      <div className="w cta">
        <div className="rv"><span className="lab">{lab}</span><h2 style={{ marginTop: 16 }}><T h={h} /></h2><p className="lead">{p}</p>
          <div className="btns"><a className="btn p" href={wa(book)} target="_blank" rel="noopener">Book on WhatsApp<Arr /></a><a className="btn s" href={site.phone.tel}><svg className="i"><use href="#i-ph" /></svg>Call the clinic</a></div></div>
        <div className="pass rv"><div className="ph"><span className="lab" style={{ color: "#D9C6BA" }}>Your visit pass</span><img src="/img/logo.webp" alt="" width="600" height="268" /></div>
          <div className="pb"><div><span className="lab">Today</span><b><OpenStatus plain /></b></div><div><span className="lab">Where</span>{site.address.short}</div><div><span className="lab">Bring</span>Old X-rays, and a list of medicines you take</div></div>
          <div className="cut" /><div className="pf">Near {site.metro[0].name} Metro, {site.metro[0].line}.</div></div>
      </div>
    </section>
  );
}

export const ld = (o: object) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...o }) }} />;

export type GItem = { img?: string; alt?: string; ph?: string; cap: string };
/** Photo bento. Items without img render a striped placeholder that names the photo still to come. */
export function Gallery({ lab, h, lead, items, alt }: { lab: string; h: H3; lead?: string; items: GItem[]; alt?: boolean }) {
  return (
    <section className={`band g${alt ? " alt" : ""}`} id="gallery">
      <div className="w">
        <Head lab={lab} h={h} lead={lead} />
        <div className={`pgal n${items.length}`}>
          {items.map((x, k) => (
            <figure key={k} className={`rv${x.img ? "" : " ph-slot"}`} style={{ "--k": k }}>
              {x.img ? <div className="pg-i"><img src={x.img} srcSet={ss(x.img)} sizes={GAL_SIZES} alt={x.alt ?? ""} loading="lazy" data-par="" /></div> : <div className="pg-i ph-in"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 14h8l3-4h10l3 4h8v24H8z" /><circle cx="24" cy="26" r="7" /></svg><span>Photo to come</span><b>{x.ph}</b></div>}
              <figcaption>{x.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Count-up numbers with animated rings. Only real, confirmed figures go here. */
export function Numbers({ lab, h, items, alt }: { lab: string; h: H3; items: { n: number; suf?: string; k: string; p: string; ring?: number }[]; alt?: boolean }) {
  return (
    <section className={`band g${alt ? " alt" : ""}`} id="numbers">
      <div className="w">
        <Head lab={lab} h={h} />
        <div className="nums">
          {items.map((x, i) => (
            <div key={x.k} className="num rv" style={{ "--k": i, "--p": x.ring ?? 1 }}>
              <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" className="tr" /><circle cx="60" cy="60" r="52" className="fl" /></svg>
              <b><span data-count={x.n}>{x.n}</span>{x.suf && <em>{x.suf}</em>}</b>
              <span className="lab">{x.k}</span><p>{x.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
