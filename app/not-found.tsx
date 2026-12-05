import Link from "next/link";
import { TREATMENTS, href } from "@/lib/treatments";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="top" className="nf g">
      <div className="w nf-g">
        <div>
          <span className="lab">Error 404</span>
          <h1>This page has gone <em>missing</em>, like a lost filling.</h1>
          <p className="lead">The link may be old, or the page may have moved during our website update. Try one of these instead, or message the clinic and we will help.</p>
          <div className="btns"><Link className="btn p" href="/">Back to home<span className="ic"><svg className="i"><use href="#i-ar" /></svg></span></Link><Link className="btn s" href="/treatments/">All treatments</Link></div>
          <ul className="nf-l">{TREATMENTS.slice(0, 6).map((t) => <li key={t.slug}><Link href={href(t.slug)}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + t.icon} /></svg>{t.name}</Link></li>)}</ul>
        </div>
        <svg className="nf-art" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="110" fill="#F6EAE2" /><g className="nf-t"><use href="#molar" x="60" y="44" width="120" height="140" /></g><path d="M70 200q50 18 100 0" stroke="#E8DAD0" strokeWidth="6" fill="none" strokeLinecap="round" /><text x="120" y="232" textAnchor="middle" fontFamily="var(--disp)" fontSize="22" fill="#AD4426">4 0 4</text></svg>
      </div>
    </main>
  );
}
