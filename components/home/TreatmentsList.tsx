import Link from "next/link";
import { TREATMENTS, href } from "@/lib/treatments";
import { wa } from "@/lib/site-config";

export function Acc() {
  return (
    <>
      {TREATMENTS.map((v, i) => (
        <details key={v.slug} data-i={i} open={i === 0}>
          <summary>
            <span><span className="lab">{v.group}</span><h3>{v.name}</h3></span>
            <span className="pm" />
          </summary>
          <div className="bd">
            <p>{v.line}</p>
            <div className="chips">
              <span className="lab" style={{ width: "100%", fontSize: 11 }}>Often for</span>
              {v.often.map((c) => <span className="chip" key={c}>{c}</span>)}
            </div>
            <div className="row">
              <a className="btn wa" target="_blank" rel="noopener" href={wa(`Hello Ritual Dentistry, I would like to ask about ${v.name}.`)}>
                <svg className="i"><use href="#i-wa" /></svg>Ask about this
              </a>
              <Link className="btn s" href={href(v.slug)}>Read the full guide</Link>
            </div>
          </div>
        </details>
      ))}
      <p className="more">Not listed? Dentures, night guards, TMJ care and emergency visits are also offered. Ask on WhatsApp.</p>
    </>
  );
}
