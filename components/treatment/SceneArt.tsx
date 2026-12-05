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
const BONE_LOW = "M14 316C70 306 108 310 128 326 L134 500 H14z M386 316C330 306 292 310 272 326 L266 500 H386z M182 360c6-20 30-20 36 0 L228 500 H172z";
const BG = "#3A2A23";
const tart = (x: number, flip = 1) => <g transform={`translate(${x} 0) scale(${flip} 1)`}><path d="M0 196c6-2 10 4 8 10 4 0 6 6 2 9 3 3 1 8-3 8-1 4-7 4-8 0z" fill="#D9C27A" stroke="#A88E45" strokeWidth="1.2" /><circle cx="3" cy="204" r="1.6" fill="#A88E45" /></g>;
const drops = <g className="spray"><circle cx="150" cy="190" r="3" fill="#9ED8F0" /><circle cx="140" cy="182" r="2.2" fill="#9ED8F0" /><circle cx="158" cy="176" r="2" fill="#9ED8F0" /></g>;
const rip = (d: string) => <circle className="rip" style={{ animationDelay: d }} cx="200" cy="330" r="40" fill="none" stroke="#7FD0F0" strokeWidth="3" />;
const star = (x: number, y: number, s: number, d = "0s") => <path className="sp" style={{ animationDelay: d }} transform={`translate(${x} ${y}) scale(${s})`} d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F2D06B" />;

/** Layers in paint order. Key: [behaviour class, drawing]. */
const LAYERS: Record<string, [string, ReactNode]> = {
  bone: ["", <g key="b"><path d={BONE} fill="url(#xBoG)" /><path d={BONE} fill="url(#xTr)" opacity=".9" /></g>],
  boneLow: ["", <g key="bl"><path d={BONE_LOW} fill="url(#xBoG)" /><path d={BONE_LOW} fill="url(#xTr)" opacity=".9" /></g>],
  numb: ["", <g key="n">{rip("0s")}{rip(".8s")}{rip("1.6s")}</g>],
  body: ["", <use key="t" href="#rcToothBody" />],
  pulp: ["", <path key="pu" d={PULP} fill="#E9A08F" opacity=".85" />],
  pulpInf: ["", <path key="pi" d={PULP} fill="url(#xInf)" />],
  germs: ["inf", <g key="g"><circle cx="190" cy="180" r="4" fill="#5A1A10" /><circle cx="210" cy="200" r="3" fill="#5A1A10" /><circle cx="176" cy="290" r="3" fill="#5A1A10" /><circle cx="224" cy="320" r="3" fill="#5A1A10" /><circle cx="200" cy="230" r="5" fill="#5A1A10" opacity=".7" /><circle cx="168" cy="404" r="9" fill="#C24F33" opacity=".5" /></g>],
  pulpClean: ["", <path key="pc" d={PULP} fill="#3B2620" />],
  gutta: ["grow", <path key="gp" d={PULP} fill="url(#xGp)" />],
  debris: ["parts", <g key="d"><circle cx="188" cy="190" r="3" fill="#C24F33" /><circle cx="212" cy="210" r="2.5" fill="#C24F33" /><circle cx="200" cy="170" r="2" fill="#C24F33" /></g>],
  gum: ["", <g key="gu"><path d="M14 214C60 204 104 206 126 220c4 20 6 40 8 62L14 296z" fill="url(#xGu)" /><path d="M386 214C340 204 296 206 274 220c-4 20-6 40-8 62L386 296z" fill="url(#xGu)" /></g>],
  gumRed: ["inf", <g key="gr"><path d="M14 210C60 198 104 200 130 216c6 22 6 44 6 66L14 296z" fill="#C9452E" /><path d="M386 210C340 198 296 200 270 216c-6 22-6 44-6 66L386 296z" fill="#C9452E" /><path d="M110 214c6-6 14-4 20 2M290 214c-6-6-14-4-20 2" fill="none" stroke="#F4AE96" strokeWidth="3" strokeLinecap="round" /></g>],
  gumLow: ["", <g key="gl"><path d="M14 262C60 252 104 254 128 266c4 16 6 30 6 50L14 330z" fill="url(#xGu)" /><path d="M386 262C340 252 296 254 272 266c-4 16-6 30-6 50L386 330z" fill="url(#xGu)" /></g>],
  pocket: ["", <g key="pk"><path d="M128 220c4 20 6 40 8 62l-12 4c-2-22-4-44-10-64z M272 220c-4 20-6 40-8 62l12 4c2-22 4-44 10-64z" fill="#1E1411" opacity=".85" /></g>],
  tartar: ["", <g key="ta">{tart(122)}{tart(278, -1)}</g>],
  tartarDeep: ["", <g key="td"><path d="M126 230c4 4 2 10 6 14-2 6 2 12 0 18-4 2-8-2-8-6 2-8-2-18 2-26z M274 230c-4 4-2 10-6 14 2 6-2 12 0 18 4 2 8-2 8-6-2-8 2-18-2-26z" fill="#8A7440" /></g>],
  stain: ["", <g key="st" fill="#A8834A" opacity=".5"><ellipse cx="146" cy="190" rx="14" ry="7" /><ellipse cx="252" cy="186" rx="16" ry="8" /><ellipse cx="200" cy="198" rx="10" ry="5" /><circle cx="170" cy="176" r="4" /></g>],
  cavity: ["", <path key="cv" d="M146 90c8-10 22-8 26 2 4 12-4 24-16 22-10-2-16-14-10-24z" fill="#5E3B24" stroke="#3B2620" strokeWidth="2" />],
  prep: ["", <path key="pr" d="M144 88c10-10 26-8 30 4 2 14-6 26-18 24-12-2-18-16-12-28z" fill="#2A1B16" />],
  filling: ["", <path key="fl" d="M144 88c10-10 26-8 30 4 2 14-6 26-18 24-12-2-18-16-12-28z" fill="#F4ECE0" stroke="#E8744F" strokeWidth="2" />],
  broken: ["", <g key="bk"><path d="M226 66c20-8 52-2 62 30l6 40-30 6-10-24-18 6-14-28z" fill={BG} /><path d="M212 90l14 28 18-6 10 24 30-6" fill="none" stroke="#2B211D" strokeWidth="2.5" strokeLinejoin="round" /></g>],
  stump: ["", <g key="sm"><path d={CROWN} fill={BG} /><path d="M140 214c-6-30-6-60 2-84 6-16 20-22 58-22s52 6 58 22c8 24 8 54 2 84-36-8-84-8-120 0z" fill="url(#xDe)" stroke="#2B211D" strokeWidth="2" /></g>],
  tempCrown: ["drop", <path key="tc" d={CROWN} fill="#E9DCCB" stroke="#CDB9AD" strokeWidth="3" strokeDasharray="8 6" />],
  dam: ["", <g key="dm"><path d="M20 196h360v24H20z M128 196h144v24H128z" fill="#7FB8C9" opacity=".75" fillRule="evenodd" /><path d="M112 208c0-14 12-20 16-12M288 208c0-14-12-20-16-12" fill="none" stroke="#C9D1D8" strokeWidth="5" strokeLinecap="round" /></g>],
  opening: ["", <ellipse key="op" cx="200" cy="92" rx="22" ry="8" fill="#3B2620" />],
  temp: ["", <path key="tp" d="M178 92c0-8 44-8 44 0s-44 8-44 0z" fill="#F6EEE4" stroke="#CDB9AD" />],
  mirror: ["", <g key="mi" className="swing"><circle cx="300" cy="60" r="26" fill="#DDEAF0" stroke="#FBF1EA" strokeWidth="3" /><path d="M318 80l50 70" stroke="#FBF1EA" strokeWidth="7" strokeLinecap="round" /></g>],
  probe: ["", <g key="pb"><path d="M380 150L176 108" stroke="#C9D1D8" strokeWidth="5" strokeLinecap="round" /><path d="M176 108l-8 -10" stroke="#C9D1D8" strokeWidth="3" strokeLinecap="round" /></g>],
  drill: ["", <g key="dr"><g className="buzz"><path d="M390 20L230 70" stroke="#E9EEF2" strokeWidth="22" strokeLinecap="round" /><path d="M390 20L230 70" stroke="#2B211D" strokeWidth="2" strokeOpacity=".3" /><path d="M228 72l-40 14" stroke="#AEB8C2" strokeWidth="5" strokeLinecap="round" /></g>{drops}</g>],
  cureLight: ["", <g key="cl"><path d="M390 0L220 40" stroke="#E9EEF2" strokeWidth="20" strokeLinecap="round" /><path className="glow" d="M210 44l-50 30 22 22 40-36z" fill="#7FB8FF" opacity=".55" /></g>],
  scaler: ["", <g key="sc"><g className="buzz"><path d="M20 60L112 186" stroke="#E9EEF2" strokeWidth="14" strokeLinecap="round" /><path d="M112 186l12 22" stroke="#AEB8C2" strokeWidth="4" strokeLinecap="round" /></g><g className="spray"><circle cx="134" cy="200" r="3" fill="#9ED8F0" /><circle cx="140" cy="188" r="2.2" fill="#9ED8F0" /><circle cx="128" cy="184" r="2" fill="#9ED8F0" /></g></g>],
  curette: ["", <g key="cu" className="dig"><path d="M30 80L120 220" stroke="#C9D1D8" strokeWidth="6" strokeLinecap="round" /><path d="M120 220c4 10 6 20 4 30" fill="none" stroke="#C9D1D8" strokeWidth="4" strokeLinecap="round" /></g>],
  polish: ["", <g key="po"><path d="M390 30L250 66" stroke="#E9EEF2" strokeWidth="18" strokeLinecap="round" /><g className="spinc"><circle cx="236" cy="72" r="16" fill="#E8744F" /><path d="M226 72h20M236 62v20" stroke="#FFD9CB" strokeWidth="3" /></g></g>],
  scan: ["", <g key="sn"><rect x="250" y="10" width="140" height="36" rx="18" fill="#E9EEF2" stroke="#2B211D" strokeWidth="2" transform="rotate(20 320 28)" /><path className="glow" d="M250 52L150 70 170 150 270 70z" fill="#7FD0F0" opacity=".35" /></g>],
  floss: ["", <g key="fs"><path className="saw" d="M100 120L132 260M300 120L268 260" stroke="#FBF1EA" strokeWidth="2.5" strokeLinecap="round" /></g>],
  heal: ["", <g key="he">{star(96, 196, 0.8)}{star(306, 192, 0.8, ".5s")}<path d="M120 212c20-8 40-6 50 0M230 212c10-6 30-8 50 0" fill="none" stroke="#FFD0BF" strokeWidth="4" strokeLinecap="round" /></g>],
  syringe: ["syr", <g key="sy"><g transform="rotate(-38 60 300)"><rect x="-10" y="292" width="90" height="18" rx="5" fill="#E9EEF2" stroke="#2B211D" strokeWidth="2" /><rect x="-10" y="294" width="40" height="14" rx="3" fill="#7FD0F0" /><rect x="-40" y="296" width="30" height="10" rx="3" fill="#CDB9AD" stroke="#2B211D" strokeWidth="2" /><path d="M80 301h44" stroke="#2B211D" strokeWidth="2.5" strokeLinecap="round" /></g></g>],
  file: ["", <g key="f"><g className="fmove"><rect x="182" y="-20" width="6" height="190" fill="#C9D1D8" /><path d="M182 60l6 6M182 80l6 6M182 100l6 6M182 120l6 6M182 140l6 6" stroke="#8C98A3" strokeWidth="2" /><rect x="172" y="-46" width="26" height="30" rx="6" fill="#E8744F" /></g></g>],
  crown: ["drop", <g key="c"><path d={CROWN} fill="#FFFDF9" stroke="#E8744F" strokeWidth="3" /><path d="M136 104c6-16 22-22 38-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>],
  sparkle: ["", <g key="s">{star(312, 84, 1)}{star(88, 120, 0.7, ".6s")}</g>],
};
const BASE = ["bone", "body", "pulp", "gum"];

export function SceneArt({ show, layers, step = 0, base: baseIn, viewBox = "0 0 400 500" }: {
  /** layers visible now */ show: string[];
  /** every layer this scene uses (rendered with fades); defaults to show */ layers?: string[];
  step?: number; base?: string[]; viewBox?: string;
}) {
  const base = baseIn ?? BASE;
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
