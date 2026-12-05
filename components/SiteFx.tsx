"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site-config";

/** Clinic time in India, used by the live "open now" chips. */
export function ist() {
  const d = new Date();
  return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 330 * 60000);
}
export function openStatus() {
  const n = ist(), day = n.getDay(), m = n.getHours() * 60 + n.getMinutes();
  if (day === 0) return { open: false, t: "Sunday: by appointment only" };
  if (m >= site.hours.open && m < site.hours.close) return { open: true, t: "Open now, until 8 pm" };
  if (m < site.hours.open) return { open: false, t: "Closed now, opens 10 am today" };
  return { open: false, t: day === 6 ? "Closed now, Sunday by appointment" : "Closed now, opens 10 am tomorrow" };
}

/** Page-level effects (reveal on scroll, text size). Call from a page's own client component so it runs after that page hydrates. */
export function pageFx(signal: AbortSignal) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv,#weekTile,.letter").forEach((el) => io.observe(el));
    document.querySelectorAll<HTMLElement>("[data-sz]").forEach((b) => b.addEventListener("click", () => {
      document.body.style.fontSize = b.dataset.sz + "px";
      try { localStorage.setItem("sz", b.dataset.sz!); } catch {}
    }, { signal }));
    try { const z = localStorage.getItem("sz"); if (z) document.body.style.fontSize = z + "px"; } catch {}
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* parallax: images marked data-par drift inside their frame */
    const par = [...document.querySelectorAll<HTMLElement>("[data-par]")];
    let pt = false;
    const pf = () => { pt = false; const h = innerHeight; par.forEach((el) => { const r = el.parentElement!.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) return; const p = (r.top + r.height / 2 - h / 2) / h; el.style.transform = `translateY(${(-6 - p * 8).toFixed(2)}%)`; }); };
    if (par.length && !calm) { addEventListener("scroll", () => { if (!pt) { pt = true; requestAnimationFrame(pf); } }, { passive: true, signal }); pf(); }
    /* count-up: elements with data-count="15" animate from 0 when seen */
    const cio = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; cio.unobserve(e.target); const el = e.target as HTMLElement, n = +el.dataset.count!, t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3)))).padStart(el.dataset.pad ? +el.dataset.pad : 0, "0"); if (k < 1) requestAnimationFrame(step); };
      if (calm) el.textContent = String(n); else requestAnimationFrame(step); }), { threshold: .6 });
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
    /* gentle 3D tilt on cards, pointer devices only */
    if (!calm && matchMedia("(hover: hover)").matches) document.querySelectorAll<HTMLElement>(".hc,.crow>article,.nstrip>div,.route").forEach((el) => {
      el.classList.add("tilt");
      el.addEventListener("pointermove", (ev) => { const r = el.getBoundingClientRect(); el.style.setProperty("--ry", ((ev.clientX - r.left) / r.width - .5) * 6 + "deg"); el.style.setProperty("--rx", -((ev.clientY - r.top) / r.height - .5) * 6 + "deg"); }, { signal });
      el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }, { signal });
    });
  signal.addEventListener("abort", () => cio.disconnect());
  return io;
}

/** Site-wide effects: progress bar, compact header, reveal on scroll, text size, live status chips. Re-runs per page. */
export default function SiteFx() {
  const path = usePathname();
  useEffect(() => {
    const ac = new AbortController(), sig = { signal: ac.signal };
    const hdr = document.getElementById("hdr"), prog = document.getElementById("prog");
    let tick = false;
    const top = () => {
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
      hdr?.classList.toggle("sm", y > 40);
      tick = false;
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(top); } }, { passive: true, ...sig });
    top();
    return () => ac.abort();
  }, [path]);
  return null;
}
