"use client";
import { useEffect, useRef, useState } from "react";

/** Horizontal scroll-snap row with previous and next buttons, used once there are 3 or more stories. */
export default function StoriesRail({ children }: { children: React.ReactNode }) {
  const ul = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ s: true, e: false });
  useEffect(() => {
    const el = ul.current;
    if (!el) return;
    const up = () => setEdge({ s: el.scrollLeft < 8, e: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    up();
    el.addEventListener("scroll", up, { passive: true });
    addEventListener("resize", up);
    return () => { el.removeEventListener("scroll", up); removeEventListener("resize", up); };
  }, []);
  const go = (d: number) => { const el = ul.current; if (el) el.scrollBy({ left: d * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" }); };
  return (
    <div className="st-rail">
      <ul ref={ul} className="st-row" aria-label="Patient stories">{children}</ul>
      <div className="st-ctl">
        <button type="button" onClick={() => go(-1)} disabled={edge.s} aria-label="Previous stories"><svg className="i" aria-hidden="true" style={{ rotate: "180deg" }}><use href="#i-ar" /></svg></button>
        <button type="button" onClick={() => go(1)} disabled={edge.e} aria-label="Next stories"><svg className="i" aria-hidden="true"><use href="#i-ar" /></svg></button>
      </div>
    </div>
  );
}
