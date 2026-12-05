"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { RoomKey, Treatment } from "@/content/types";
import { wa } from "@/lib/site-config";
import SignIcon from "./SignIcon";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- signs bento ---------- */
export function Signs({ data }: { data: Treatment["signs"] }) {
  const [on, setOn] = useState<number[]>([]);
  const picked = on.map((i) => data.items[i]);
  const n = picked.length, urg = picked.some((p) => p.urgent);
  const [h, p] = !n ? data.res.none : urg ? data.res.urgent : n >= 3 ? data.res.many : data.res.few;
  const lv = !n ? 0 : urg ? (n >= 2 ? 5 : 4) : n >= 3 ? 4 : n + 1;
  const msg = data.ask + (n ? " I have noticed: " + picked.map((x) => x.k.toLowerCase()).join("; ") + "." : "");
  return (
    <div className="sg-grid">
      {data.items.map((it, i) => (
        <button key={it.k} type="button" className={"sg" + (it.dark ? " s-b" : "")} aria-pressed={on.includes(i)}
          onClick={() => setOn((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))}>
          <SignIcon name={it.icon} /><b>{it.b}</b><span>{it.s}</span>
        </button>
      ))}
      <div className="sg-res" aria-live="polite">
        <span className="lab">{n ? `${n} sign${n > 1 ? "s" : ""} picked` : "Your answer"}</span>
        <h3>{h}</h3><p>{p}</p>
        <div className="meter">{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= lv ? "f" : ""} />)}</div>
        <a className="btn wa" target="_blank" rel="noopener" href={wa(msg)}><svg className="i"><use href="#i-wa" /></svg>Send on WhatsApp</a>
        <span className="nd">This is not a diagnosis. Only an exam can tell.</span>
      </div>
    </div>
  );
}

/* ---------- rooms story carousel ---------- */
const ROOM: Record<RoomKey, [string, string]> = {
  reception: ["/img/reception.webp", "Reception at Ritual Dentistry"],
  consult: ["/img/consult.webp", "Consultation room with desk and X-ray screen"],
  treating: ["/img/treating.webp", "Dr. Smita Saraf examining a patient"],
  xray: ["/img/xray.webp", "Digital X-ray machine"],
  operatory: ["/img/operatory.webp", "Treatment room with dental chair"],
  lounge: ["/img/lounge.webp", "Patient lounge with teal sofa"],
  waiting: ["/img/waiting.webp", "Waiting area at the clinic"],
  corridor: ["/img/corridor.webp", "Corridor between the clinic rooms"],
  exterior: ["/img/exterior.webp", "The building entrance in Maharana Pratap Enclave"],
};
const RD = 5200;
export function Rooms({ items }: { items: Treatment["rooms"]["items"] }) {
  const [rc, setRc] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const st = useRef({ t0: 0, hold: false, vis: false, rc: 0 });
  useEffect(() => { st.current.rc = rc; st.current.t0 = performance.now(); bars.current.forEach((b) => b && (b.style.width = "0")); }, [rc]);
  useEffect(() => {
    const s = st.current, el = box.current!; let id = 0;
    const io = new IntersectionObserver((es) => { s.vis = es[0].isIntersecting; }); io.observe(el);
    const enter = () => (s.hold = true), leave = () => (s.hold = false);
    el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave);
    const loop = (t: number) => {
      const b = bars.current[s.rc];
      if (s.vis && !s.hold && !reduced()) {
        const k = (t - s.t0) / RD; if (b) b.style.width = Math.min(100, k * 100) + "%";
        if (k >= 1) setRc((s.rc + 1) % items.length);
      } else s.t0 = t - ((parseFloat(b?.style.width || "0") || 0) / 100) * RD;
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); io.disconnect(); el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave); };
  }, [items.length]);
  return (
    <div className="rooms rv" ref={box}>
      <ol className="rm-list">
        {items.map((r, k) => (
          <li key={k}><button type="button" className={k === rc ? "on" : ""} onClick={() => setRc(k)} aria-current={k === rc}>
            <span className="tm">{r.t}</span><span className="x"><b>{r.b}</b>{r.x}</span><i className="pb"><i ref={(e) => { bars.current[k] = e; }} /></i>
          </button></li>
        ))}
      </ol>
      <div className="rm-stage">
        {items.map((r, k) => <img key={k} className={k === rc ? "on" : ""} src={ROOM[r.room][0]} alt={ROOM[r.room][1]} loading="lazy" />)}
        <div className="rm-count"><b>{String(rc + 1).padStart(2, "0")}</b> / {String(items.length).padStart(2, "0")}</div>
      </div>
    </div>
  );
}

/* ---------- carousel controls (myths, related) ---------- */
function useTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const step = () => { const c = ref.current?.firstElementChild as HTMLElement | null; return (c?.offsetWidth ?? 300) + 18; };
  const go = (d: number) => ref.current?.scrollBy({ left: d * step(), behavior: reduced() ? "auto" : "smooth" });
  return { ref, step, go };
}
const Arrows = ({ go, children }: { go: (d: number) => void; children?: React.ReactNode }) => (
  <div className="car-btns">
    <button type="button" className="cb" onClick={() => go(-1)} aria-label="Previous"><svg className="i" style={{ transform: "rotate(180deg)" }}><use href="#i-ar" /></svg></button>
    {children}
    <button type="button" className="cb" onClick={() => go(1)} aria-label="Next"><svg className="i"><use href="#i-ar" /></svg></button>
  </div>
);

export function Myths({ data }: { data: Treatment["myths"] }) {
  const { ref, step, go } = useTrack();
  const [i, setI] = useState(1);
  const [flip, setFlip] = useState<number[]>([]);
  const n = data.items.length;
  return (
    <>
      <div className="w">
        <div className="sec-head rv"><div><span className="lab">Myths we hear</span><h2>{data.h[0]}<em>{data.h[1]}</em>{data.h[2]}</h2></div>
          <div className="mh-ctl"><p className="lead" style={{ margin: "0 0 14px" }}>Tap a card to turn it over.</p>
            <Arrows go={go}><span className="mcount">{i} / {n}</span></Arrows></div></div>
      </div>
      <div className="my-track" ref={ref} tabIndex={0} aria-label="Myths, scroll sideways"
        onScroll={(e) => setI(Math.min(n, Math.round(e.currentTarget.scrollLeft / step()) + 1))}
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } }}>
        {data.items.map((m, k) => (
          <button key={k} type="button" className={`mc c${(k % 5) + 1}${flip.includes(k) ? " flip" : ""}`} aria-pressed={flip.includes(k)}
            onClick={() => setFlip((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]))}>
            <span className="in">
              <span className="f"><span className="lab">Myth {String(k + 1).padStart(2, "0")}</span><span className="myq">{m.q}</span><span className="turn">Turn over <svg className="i"><use href="#i-ar" /></svg></span></span>
              <span className="b"><span className="lab">What happens</span><span className="ma">{m.a}</span></span>
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

export function RelatedTrack({ children }: { children: React.ReactNode }) {
  const { ref, go } = useTrack();
  return (
    <>
      <div className="w"><div className="sec-head rv"><div><span className="lab">Often next</span><h2>Related <em>treatments</em>.</h2></div><div style={{ justifySelf: "end" }}><Arrows go={go} /></div></div></div>
      <div className="rl-track" ref={ref}>{children}</div>
    </>
  );
}

/* ---------- pace toggle ---------- */
export function Pace({ opts }: { opts: [string, string][] }) {
  const [p, setP] = useState(0);
  return (
    <>
      <div className="pace" role="group">{opts.map(([l], k) => <button key={k} type="button" className={k === p ? "on" : ""} aria-pressed={k === p} onClick={() => setP(k)}>{l}</button>)}</div>
      <p key={p} className="fadein">{opts[p][1]}</p>
    </>
  );
}

/* ---------- balance compare ---------- */
function Pan({ icon, x }: { icon: string; x: number }) {
  if (icon === "molar") return <use href="#molar" x={x - 18} y="60" width="36" height="68" />;
  if (icon === "implant") return <g transform={`translate(${x - 14} 62)`}><rect x="6" y="20" width="16" height="30" rx="5" fill="#AEB8C2" stroke="#2B211D" /><path d="M4 26h20M5 33h18M6 40h16" stroke="#7C8792" strokeWidth="1.6" /><path d="M0 14c0-10 6-14 14-14s14 4 14 14l-2 8H2z" fill="#FFFDF9" stroke="#2B211D" strokeWidth="1.5" /></g>;
  return <use href={"#" + icon} x={x - 24} y="62" width="48" height="48" fill="#FFFDF9" stroke="#2B211D" strokeWidth="1.4" />;
}
export function Balance({ data }: { data: Treatment["compare"] }) {
  const [side, setSide] = useState(0);
  const sides = [data.a, data.b];
  return (
    <div className="bal rv" data-side={side}>
      <svg className="scale" viewBox="0 0 600 200" aria-hidden="true">
        <path d="M300 30v150M250 186h100" stroke="#2B211D" strokeWidth="3" strokeLinecap="round" /><circle cx="300" cy="30" r="8" fill="#AD4426" />
        <g className="beam"><path d="M110 40h380" stroke="#2B211D" strokeWidth="3" strokeLinecap="round" />
          <g className="panL"><path d="M110 40l-40 70h80z" fill="none" stroke="#CDB9AD" strokeWidth="1.5" /><path d="M60 110h100c0 14-22 22-50 22s-50-8-50-22z" fill="#AD4426" /><Pan icon={data.a.icon} x={110} /></g>
          <g className="panR"><path d="M490 40l-40 70h80z" fill="none" stroke="#CDB9AD" strokeWidth="1.5" /><path d="M440 110h100c0 14-22 22-50 22s-50-8-50-22z" fill="#3A2A23" /><Pan icon={data.b.icon} x={490} /></g>
        </g>
      </svg>
      <div className="bal-g">
        {sides.map((s, k) => (
          <button key={k} type="button" className={"pc" + (k === side ? " on" : "")} data-side={k} aria-pressed={k === side}
            onClick={() => setSide(k)} onMouseEnter={() => setSide(k)} onFocus={() => setSide(k)}>
            <span className="lab">Path {k ? "B" : "A"}</span><h3>{s.title[0]}<em>{s.title[1]}</em>{s.title[2]}</h3>
            <ul>{s.rows.map(([b, v]) => <li key={b}><b>{b}</b><span>{v}</span></li>)}</ul>
          </button>
        ))}
      </div>
      <p className="sm" style={{ textAlign: "center", marginTop: 16 }}>{data.note}</p>
    </div>
  );
}

/* ---------- aftercare slider ---------- */
const SKY: [string, string, number, number, string][] = [
  ["#FCE3D8", "#F6EAE2", 80, 120, "#F2D06B"], ["#F2A58C", "#5E463B", 300, 140, "#E8744F"], ["#DDEAF0", "#F6EAE2", 300, 50, "#F2D06B"],
  ["#E6F0E2", "#F6EAE2", 420, 40, "#F2D06B"], ["#F6EAE2", "#FBF6F1", 520, 70, "#F2D06B"],
];
export function Aftercare({ steps }: { steps: [string, string, string][] }) {
  const [i, setI] = useState(0);
  const sk = SKY[Math.min(i, SKY.length - 1)], last = steps.length - 1;
  return (
    <div className="ac-main">
      <div className="sky" style={{ "--s1": sk[0], "--s2": sk[1] }}>
        <svg viewBox="0 0 600 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle className="ac-sun" cx={sk[2]} cy={sk[3]} r="26" fill={sk[4]} /><path d="M0 140c80-20 160-10 240-20s180-20 360 0v40H0z" fill="rgba(255,255,255,.25)" /></svg>
        <span className="when">{steps[i][0]}</span>
      </div>
      <div className="ac-body" key={i}>
        <h3>{steps[i][1]}</h3><p>{steps[i][2]}</p>
        <input type="range" min={0} max={last} step={1} value={i} onChange={(e) => setI(+e.target.value)} aria-label="Time after treatment" aria-valuetext={steps[i][0]} style={{ "--v": (i / last) * 100 + "%" }} className="acr" />
        <div className="ac-ticks">{steps.map((s) => <span key={s[0]}>{s[0]}</span>)}</div>
      </div>
    </div>
  );
}

/* ---------- guide table of contents with reading progress ---------- */
export function GuideToc({ items }: { items: { id: string; h: string }[] }) {
  const [act, setAct] = useState(items[0]?.id);
  const fill = useRef<HTMLElement>(null);
  useEffect(() => {
    const secs = items.map((it) => document.getElementById(it.id)).filter(Boolean) as HTMLElement[];
    const art = document.getElementById("guide-body");
    let tk = false;
    const f = () => {
      tk = false;
      let a = items[0].id;
      for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.35) a = s.id;
      setAct(a);
      if (art && fill.current) { const r = art.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * 0.35 - r.top) / r.height)); fill.current.style.transform = `scaleY(${p})`; }
    };
    const on = () => { if (!tk) { tk = true; requestAnimationFrame(f); } };
    addEventListener("scroll", on, { passive: true }); f();
    return () => removeEventListener("scroll", on);
  }, [items]);
  return (
    <nav className="toc" aria-label="In this guide">
      <span className="lab">In this guide</span>
      <div className="toc-l"><i ref={fill} /><ol>{items.map((it, k) => <li key={it.id}><a href={"#" + it.id} className={act === it.id ? "on" : ""}><span>{String(k + 1).padStart(2, "0")}</span>{it.h}</a></li>)}</ol></div>
    </nav>
  );
}
