"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GROUPS, TREATMENTS, href } from "@/lib/treatments";
import { site, wa, BOOK_TEXT } from "@/lib/site-config";

const NAV = [["Dr. Smita", site.doctor.slug], ["Your visit", "/plan-your-visit/"], ["Answer Pages", "/answers/"], ["Guides", "/blog/"], ["Contact", "/book/"]] as const;
export const TONES = ["#FCE3D8", "#F6EAE2", "#E9F0EA", "#EAF0F4", "#FFF1D6", "#F3E6F0"];

function TIcon({ id, tone }: { id: string; tone: string }) {
  return <span className="ti" style={{ "--tone": tone }}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + id} /></svg></span>;
}

/** Desktop: "Treatments" mega menu grouped by care area. Phones: a full-screen menu. */
export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const [mob, setMob] = useState(false);
  const [ready, setReady] = useState(false);
  const path = usePathname();
  const wrap = useRef<HTMLDivElement>(null);
  const t = useRef<number>(0);
  useEffect(() => { const id = window.setTimeout(() => setReady(true), 0); return () => window.clearTimeout(id); }, []);
  useEffect(() => { const id = window.setTimeout(() => { setOpen(false); setMob(false); }, 0); return () => window.clearTimeout(id); }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMob(false); } };
    const c = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    addEventListener("keydown", k); addEventListener("click", c);
    return () => { removeEventListener("keydown", k); removeEventListener("click", c); };
  }, []);
  useEffect(() => { document.documentElement.style.overflow = mob ? "hidden" : ""; }, [mob]);
  const enter = () => { clearTimeout(t.current); setOpen(true); };
  const leave = () => { t.current = window.setTimeout(() => setOpen(false), 160); };
  const groups = GROUPS.map((g, gi) => ({ g, tone: TONES[gi], items: TREATMENTS.filter((x) => x.group === g) }));

  return (
    <>
      <nav className="main" aria-label="Main">
        <div className="dd" ref={wrap} onMouseEnter={enter} onMouseLeave={leave}>
          <button type="button" className={"dd-btn" + (open ? " on" : "")} aria-expanded={open} aria-controls="mega" onClick={() => setOpen((o) => !o)}>
            Treatments<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5l4 4 4-4" /></svg>
          </button>
          <div id="mega" className={"mega" + (open ? " open" : "")}>
            <div className="mega-in">
              <div className="mega-g">
                {groups.map(({ g, tone, items }) => (
                  <div key={g} className="mg">
                    <span className="lab">{g}</span>
                    {items.map((x) => (
                      <Link key={x.slug} href={href(x.slug)} className="mi" tabIndex={open ? 0 : -1}>
                        <TIcon id={x.icon} tone={tone} /><span><b>{x.name}</b><small>{x.often.slice(0, 3).join(" · ")}</small></span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <aside className="mega-side">
                <span className="lab" style={{ color: "#D9C6BA" }}>Not sure where to start?</span>
                <p>Tell us what you have noticed. The clinic will suggest the right first visit.</p>
                <a className="btn wa" href={wa("Hello Ritual Dentistry, I am not sure which treatment I need. Can you help?")} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}><svg className="i"><use href="#i-wa" /></svg>Ask on WhatsApp</a>
                <Link href="/treatments/" className="mega-all" tabIndex={open ? 0 : -1}>See all 13 treatments <svg className="i"><use href="#i-ar" /></svg></Link>
              </aside>
            </div>
          </div>
        </div>
        {NAV.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}
      </nav>
      <button type="button" className="burger" aria-label="Open menu" aria-expanded={mob} onClick={() => setMob(true)}><i /><i /><i /></button>
      {ready && createPortal(
        <div className={"msheet" + (mob ? " open" : "")} role="dialog" aria-modal="true" aria-label="Menu" hidden={!mob}>
          <div className="ms-top">
            <span className="lab">Menu</span>
            <button type="button" className="ms-x" aria-label="Close menu" onClick={() => setMob(false)}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
          </div>
          <div className="ms-body">
            <span className="lab">Treatments</span>
            <div className="ms-grid">
              {groups.flatMap(({ tone, items }) => items.map((x) => (
                <Link key={x.slug} href={href(x.slug)} className="ms-t"><TIcon id={x.icon} tone={tone} /><b>{x.name}</b></Link>
              )))}
            </div>
            <div className="ms-nav">{NAV.map(([l, h]) => <Link key={h} href={h}>{l}<svg className="i"><use href="#i-ar" /></svg></Link>)}</div>
            <a className="btn p" style={{ width: "100%", justifyContent: "space-between" }} href={wa(BOOK_TEXT)} target="_blank" rel="noopener">Book on WhatsApp<span className="ic"><svg className="i"><use href="#i-ar" /></svg></span></a>
          </div>
        </div>, document.body)}
    </>
  );
}
