"use client";
import { useEffect, useRef, useState } from "react";
import { SceneArt } from "./SceneArt";
import type { Treatment } from "@/content/types";

/** Pinned, scroll-driven story of the treatment. On phones each step carries its own small drawing. */
export default function Scenes({ data }: { data: Treatment["scenes"] }) {
  const steps = data.steps, n = steps.length;
  const layers = [...new Set(steps.flatMap((s) => s.show))];
  const [cur, setCur] = useState(0);
  const g = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const desk = matchMedia("(min-width:901px)");
    if (!desk.matches || !g.current) return;
    const el = g.current;
    el.style.minHeight = n * 96 + "vh";
    const tot = () => el.offsetHeight - innerHeight * 0.8;
    let tk = false;
    const f = () => {
      tk = false;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, (-r.top + innerHeight * 0.1) / tot()));
      const s = Math.floor(p * n), w = p * n - s;
      setCur(s);
      bars.current.forEach((b, k) => { if (b) b.style.width = (k < s ? 100 : k === s ? w * 100 : 0) + "%"; });
    };
    const on = () => { if (!tk) { tk = true; requestAnimationFrame(f); } };
    addEventListener("scroll", on, { passive: true });
    f();
    return () => { removeEventListener("scroll", on); el.style.minHeight = ""; };
  }, [n]);
  const jump = (k: number) => {
    const el = g.current!; const t = el.getBoundingClientRect().top + scrollY;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: t - innerHeight * 0.1 + (el.offsetHeight - innerHeight * 0.8) * (k / n + 0.03), behavior: RM ? "auto" : "smooth" });
  };
  return (
    <section className="g scenes-wrap" id="scenes">
      <div className="w panelwrap dark">
        <div className="scn-g" ref={g}>
          <div className="scn-l">
            <span className="lab">Inside the treatment</span>
            <h2 style={{ margin: "16px 0 0" }}>{data.h[0]}<em>{data.h[1]}</em>{data.h[2]}</h2>
            <div className="scn-bars">
              {steps.map((s, k) => <button key={k} type="button" aria-label={`Step ${k + 1}: ${s.h.join("")}`} onClick={() => jump(k)}><i ref={(e) => { bars.current[k] = e; }} /></button>)}
            </div>
            <ol className="scn-txt">
              {steps.map((s, k) => (
                <li key={k} className={k === cur ? "on" : ""}>
                  <span className="num">{String(k + 1).padStart(2, "0")}</span>
                  <h3>{s.h[0]}<em>{s.h[1]}</em>{s.h[2] ?? "."}</h3>
                  <p>{s.p}</p>
                  <MobileArt vb={data.viewBox} base={data.base} layers={layers} from={steps[Math.max(0, k - 1)].show} to={s.show} step={k + 1} />
                </li>
              ))}
            </ol>
          </div>
          <div className="scn-r">
            <div className="scn"><SceneArt show={steps[cur].show} layers={layers} step={cur + 1} base={data.base} viewBox={data.viewBox} /><p className="scn-cap">{data.cap}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileArt({ vb, base, layers, from, to, step }: { vb?: string; base?: string[]; layers: string[]; from: string[]; to: string[]; step: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(from);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setShow(to); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <div className="scn scn-m" ref={ref}><SceneArt show={show} layers={layers} step={step} base={base} viewBox={vb} /></div>;
}
