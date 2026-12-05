"use client";
import Link from "next/link";
import { useState } from "react";
import type { Post, Topic } from "@/content/blog/types";
import { wa } from "@/lib/site-config";

/** Hub grid: live posts first, then planned topics marked "In writing". Filter by topic. */
export default function BlogGrid({ posts, topics }: { posts: Post[]; topics: { t: Topic; planned: [string, string][] }[] }) {
  const [f, setF] = useState<string>("All");
  const show = (t: string) => f === "All" || f === t;
  const live = posts.filter((p) => show(p.topic));
  const planned = topics.filter((x) => show(x.t)).flatMap((x) => x.planned.map(([h, s]) => ({ t: x.t, h, s })));
  return (
    <div className="hub">
      <div className="hub-f" role="tablist" aria-label="Filter guides by topic">
        {["All", ...topics.map((x) => x.t)].map((x) => <button key={x} role="tab" aria-selected={f === x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x}</button>)}
      </div>
      <ul className="bg-g" key={f}>
        {live.map((p, k) => (
          <li key={p.slug} style={{ "--k": k }} className="bg-c live"><Link href={`/blog/${p.slug}/`}><span className="lab">{p.topic}</span><b>{p.title}</b><p>{p.description}</p><span className="hc-go">Read<svg className="i"><use href="#i-ar" /></svg></span></Link></li>
        ))}
        {planned.map((x, k) => (
          <li key={x.h} style={{ "--k": live.length + k }} className="bg-c">
            <div><span className="bg-top"><span className="lab">{x.t}</span><em>In writing</em></span><b>{x.h}</b><p>{x.s}</p>
              <a className="bg-ask" href={wa(`Hello Ritual Dentistry, I have a question about: ${x.h}`)} target="_blank" rel="noopener"><svg className="i"><use href="#i-wa" /></svg>Ask now instead</a></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
