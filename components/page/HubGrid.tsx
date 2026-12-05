"use client";
import Link from "next/link";
import { useState } from "react";
import { GROUPS, TREATMENTS, href } from "@/lib/treatments";
import { TONES } from "@/components/NavMenu";

/** Treatments hub: filter by care area, cards reveal the usual path on hover or focus. */
export default function HubGrid() {
  const [g, setG] = useState<string>("All");
  const list = TREATMENTS.filter((t) => g === "All" || t.group === g);
  return (
    <div className="hub">
      <div className="hub-f" role="tablist" aria-label="Filter treatments by care area">
        {["All", ...GROUPS].map((x) => (
          <button key={x} role="tab" aria-selected={g === x} className={g === x ? "on" : ""} onClick={() => setG(x)}>
            {x}<span>{x === "All" ? TREATMENTS.length : TREATMENTS.filter((t) => t.group === x).length}</span>
          </button>
        ))}
      </div>
      <ul className="hub-g" key={g}>
        {list.map((t, k) => (
          <li key={t.slug} style={{ "--tone": TONES[GROUPS.indexOf(t.group as (typeof GROUPS)[number])], "--k": k }} className={t.slug.startsWith("full-mouth") ? "hub-big" : ""}>
            <Link href={href(t.slug)} className="hc">
              <span className="hc-ic"><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + t.icon} /></svg></span>
              <span className="lab">{t.group}</span>
              <b>{t.name}</b>
              <p>{t.line}</p>
              <span className="hc-often">{t.often.map((o) => <i key={o}>{o}</i>)}</span>
              <ol className="hc-path">{t.path.map((p, i) => <li key={p}><em>{i + 1}</em>{p}</li>)}</ol>
              <span className="hc-go">Read the guide<svg className="i"><use href="#i-ar" /></svg></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
