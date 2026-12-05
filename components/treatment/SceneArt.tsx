/**
 * Tooth illustration kit. One cross-section drawing, many layers.
 * A page lists which layers show in each step; only layers a page uses are rendered.
 * Add new layers here only when a page needs them.
 */
import type { ReactNode } from "react";

export type View = "section";
const PULP = "M160 156c0-20 10-28 16-14 6 12 42 12 48 0 6-14 16-6 16 14l-2 46c-2 14-6 24-8 40l7 136c1 18-2 26-5 26-4 0-5-8-6-26l-12-128c-3-12-25-12-28 0l-12 128c-1 18-2 26-6 26-3 0-6-8-5-26l7-136c-2-16-6-26-8-40z";
const CROWN = "M110 150C104 112 112 80 140 72c20-6 36 2 48 14 6 6 18 6 24 0 12-12 28-20 48-14 28 8 36 40 30 78-3 25-10 48-18 64-38-12-106-12-144 0-8-16-15-39-18-64z";
const BONE = "M14 268C70 258 108 262 130 280 L134 500 H14z M386 268C330 258 292 262 270 280 L266 500 H386z M180 330c6-24 34-24 40 0 L228 500 H172z";
const rip = (d: string) => <circle className="rip" style={{ animationDelay: d }} cx="200" cy="330" r="40" fill="none" stroke="#7FD0F0" strokeWidth="3" />;
const star = (x: number, y: number, s: number, d = "0s") => <path className="sp" style={{ animationDelay: d }} transform={`translate(${x} ${y}) scale(${s})`} d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F2D06B" />;

/** Layers in paint order. Key: [behaviour class, drawing]. */
const LAYERS: Record<string, [string, ReactNode]> = {
  bone: ["", <g key="b"><path d={BONE} fill="url(#xBoG)" /><path d={BONE} fill="url(#xTr)" opacity=".9" /></g>],
  numb: ["", <g key="n">{rip("0s")}{rip(".8s")}{rip("1.6s")}</g>],
  body: ["", <use key="t" href="#rcToothBody" />],
  pulpInf: ["", <path key="pi" d={PULP} fill="url(#xInf)" />],
  germs: ["inf", <g key="g"><circle cx="190" cy="180" r="4" fill="#5A1A10" /><circle cx="210" cy="200" r="3" fill="#5A1A10" /><circle cx="176" cy="290" r="3" fill="#5A1A10" /><circle cx="224" cy="320" r="3" fill="#5A1A10" /><circle cx="200" cy="230" r="5" fill="#5A1A10" opacity=".7" /><circle cx="168" cy="404" r="9" fill="#C24F33" opacity=".5" /></g>],
  pulpClean: ["", <path key="pc" d={PULP} fill="#3B2620" />],
  gutta: ["grow", <path key="gp" d={PULP} fill="url(#xGp)" />],
  debris: ["parts", <g key="d"><circle cx="188" cy="190" r="3" fill="#C24F33" /><circle cx="212" cy="210" r="2.5" fill="#C24F33" /><circle cx="200" cy="170" r="2" fill="#C24F33" /></g>],
  gum: ["", <g key="gu"><path d="M14 214C60 204 104 206 126 220c4 20 6 40 8 62L14 296z" fill="url(#xGu)" /><path d="M386 214C340 204 296 206 274 220c-4 20-6 40-8 62L386 296z" fill="url(#xGu)" /></g>],
  dam: ["", <g key="dm"><path d="M20 196h360v24H20z M128 196h144v24H128z" fill="#7FB8C9" opacity=".75" fillRule="evenodd" /><path d="M112 208c0-14 12-20 16-12M288 208c0-14-12-20-16-12" fill="none" stroke="#C9D1D8" strokeWidth="5" strokeLinecap="round" /></g>],
  opening: ["", <ellipse key="op" cx="200" cy="92" rx="22" ry="8" fill="#3B2620" />],
  temp: ["", <path key="tp" d="M178 92c0-8 44-8 44 0s-44 8-44 0z" fill="#F6EEE4" stroke="#CDB9AD" />],
  syringe: ["syr", <g key="sy"><g transform="rotate(-38 60 300)"><rect x="-10" y="292" width="90" height="18" rx="5" fill="#E9EEF2" stroke="#2B211D" strokeWidth="2" /><rect x="-10" y="294" width="40" height="14" rx="3" fill="#7FD0F0" /><rect x="-40" y="296" width="30" height="10" rx="3" fill="#CDB9AD" stroke="#2B211D" strokeWidth="2" /><path d="M80 301h44" stroke="#2B211D" strokeWidth="2.5" strokeLinecap="round" /></g></g>],
  file: ["", <g key="f"><g className="fmove"><rect x="182" y="-20" width="6" height="190" fill="#C9D1D8" /><path d="M182 60l6 6M182 80l6 6M182 100l6 6M182 120l6 6M182 140l6 6" stroke="#8C98A3" strokeWidth="2" /><rect x="172" y="-46" width="26" height="30" rx="6" fill="#E8744F" /></g></g>],
  crown: ["drop", <g key="c"><path d={CROWN} fill="#FFFDF9" stroke="#E8744F" strokeWidth="3" /><path d="M136 104c6-16 22-22 38-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>],
  sparkle: ["", <g key="s">{star(312, 84, 1)}{star(88, 120, 0.7, ".6s")}</g>],
};
const BASE = ["bone", "body", "gum"];

export function SceneArt({ show, layers, step = 0, base = BASE, viewBox = "0 0 400 500" }: {
  /** layers visible now */ show: string[];
  /** every layer this scene uses (rendered with fades); defaults to show */ layers?: string[];
  step?: number; base?: string[]; viewBox?: string;
}) {
  const use = new Set([...base, ...(layers ?? show)]);
  const on = new Set(show);
  return (
    <svg viewBox={viewBox} aria-hidden="true" data-s={step}>
      {Object.entries(LAYERS).filter(([k]) => use.has(k)).map(([k, [cls, art]]) =>
        base.includes(k) ? <g key={k}>{art}</g> : <g key={k} className={`o ${cls}${on.has(k) ? " on" : ""}`}>{art}</g>
      )}
    </svg>
  );
}
export const KNOWN_LAYERS = Object.keys(LAYERS);
