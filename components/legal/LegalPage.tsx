import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Cf from "@/components/Cf";
import PageFx from "@/components/PageFx";
import { GuideToc } from "@/components/treatment/Interactive";
import JsonLd from "@/components/JsonLd";
import { breadcrumbNode, graph, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";

/** Legal and trust pages: plain Markdown in content/legal, rendered with the guide layout. */
type Doc = { meta: Record<string, string>; title: string; blocks: string[] };
function load(slug: string): Doc {
  const raw = readFileSync(join(process.cwd(), "content/legal", slug + ".md"), "utf8");
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const meta: Record<string, string> = {};
  fm?.[1].split("\n").forEach((l) => { const m = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (m) meta[m[1]] = m[2]; });
  const body = raw.slice(fm ? fm[0].length : 0).trim();
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const h1 = blocks.find((b) => b.startsWith("# "))!;
  return { meta, title: h1.slice(2), blocks: blocks.filter((b) => b !== h1 && b !== "Legal and trust" && !b.startsWith("Related:")) };
}
export function legalMeta(slug: string): Metadata {
  const d = load(slug);
  const canonical = `/${slug}/`;
  return {
    title: { absolute: d.meta.title },
    description: d.meta.description,
    alternates: { canonical, languages: { "en-IN": canonical, "x-default": canonical } },
    openGraph: { type: "website", title: d.meta.title, description: d.meta.description, url: canonical, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: d.meta.title }] },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description, images: ["/opengraph-image"] },
  };
}

/** Inline: **bold**, *italic*, [text](url), <span class="cf">..</span> */
function inl(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)|<span class="cf">(.+?)<\/span>|\\_/g;
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<b key={k++}>{m[1]}</b>);
    else if (m[2]) out.push(<em key={k++}>{m[2]}</em>);
    else if (m[3]) out.push(m[4].startsWith("/") ? <Link key={k++} href={m[4]}>{m[3]}</Link> : <a key={k++} href={m[4]}>{m[3]}</a>);
    else if (m[5]) out.push(<Cf key={k++}>{m[5]}</Cf>);
    else out.push("_");
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
const slugify = (s: string) => "l-" + s.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function LegalPage({ slug }: { slug: string }) {
  const d = load(slug);
  const secs: { id: string; h: string; body: string[] }[] = [];
  const intro: string[] = [];
  for (const b of d.blocks) {
    if (b.startsWith("## ")) secs.push({ id: slugify(b.slice(3)), h: b.slice(3).replace(/^\d+\.\s*/, ""), body: [] });
    else (secs.length ? secs[secs.length - 1].body : intro).push(b);
  }
  const block = (b: string, i: number) => {
    if (b.startsWith("- ")) return <ul key={i} className="tick">{b.split("\n").map((l) => <li key={l}><svg className="i"><use href="#i-ck" /></svg><span>{inl(l.replace(/^-\s+/, ""))}</span></li>)}</ul>;
    if (b.startsWith("|")) {
      const rows = b.split("\n").filter((r) => !/^\|[\s-|]+\|$/.test(r)).map((r) => r.split("|").slice(1, -1).map((c) => c.trim()));
      return <div key={i} className="l-table"><table><thead><tr>{rows[0].map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{rows.slice(1).map((r, j) => <tr key={j}>{r.map((c, n) => <td key={n} data-h={rows[0][n]}>{inl(c)}</td>)}</tr>)}</tbody></table></div>;
    }
    return <p key={i}>{inl(b)}</p>;
  };
  const [h, em] = [d.title.replace(/\*(.+?)\*\.?/, "").trim(), d.title.match(/\*(.+?)\*/)?.[1]];
  const url = abs(`/${slug}/`);
  return (
    <main id="top">
      <JsonLd graph={graph(
        webpageNode({ url, name: d.meta.title, description: d.meta.description, dateModified: d.meta.lastReviewed }),
        breadcrumbNode(url, [{ name: "Home", url: abs("/") }, { name: d.meta.title.split(" | ")[0] }]),
      )} />
      <nav className="crumbs g" aria-label="Breadcrumb"><div className="w"><Link href="/">Home</Link><span>/</span><b>{d.meta.title.split(" | ")[0]}</b></div></nav>
      <section className="g legal-hero"><div className="w"><span className="lab">Legal and trust</span><h1>{h} {em && <em>{em}</em>}.</h1></div></section>
      <section className="band g" style={{ paddingTop: 24 }}>
        <div className="w guide">
          <GuideToc items={secs.map((s) => ({ id: s.id, h: s.h }))} />
          <article className="g-body legal" id="guide-body">
            {intro.map((b, i) => <p key={i} className="l-intro">{inl(b)}</p>)}
            {secs.map((s, k) => <section key={s.id} id={s.id} className="g-sec"><h2 className="l-h"><span>{String(k + 1).padStart(2, "0")}</span>{s.h}</h2>{s.body.map(block)}</section>)}
          </article>
        </div>
      </section>
      <PageFx />
    </main>
  );
}
