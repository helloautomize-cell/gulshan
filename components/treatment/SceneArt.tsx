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
// Front view of the smile, used by braces and appearance pages.
const UP = [[56, 44], [100, 44], [144, 56], [200, 56], [256, 44], [300, 44]]; // x, width
const LOW = [[84, 38], [122, 38], [160, 40], [200, 40], [240, 38], [278, 38]];
const upT = (x: number, w: number, i: number) => <g key={"u" + i} className={`tt u${i}`}><path d={`M${x + 3} 150h${w - 6}q3 0 3 6v${i === 2 || i === 3 ? 92 : 80}q0 14-${w / 2} 14t-${w / 2}-14v-${i === 2 || i === 3 ? 92 : 80}q0-6 3-6z`} fill="url(#xEn)" stroke="#2B211D" strokeWidth="2" /><rect className="bk" x={x + w / 2 - 8} y="202" width="16" height="14" rx="3" fill="#C9D1D8" stroke="#2B211D" strokeWidth="1.5" /></g>;
const loT = (x: number, w: number, i: number) => <g key={"l" + i} className={`tt l${i}`}><path d={`M${x + 3} 340h${w - 6}q3 0 3-6v-58q0-12-${w / 2}-12t-${w / 2} 12v58q0 6 3 6z`} fill="url(#xEn)" stroke="#2B211D" strokeWidth="2" /><rect className="bk" x={x + w / 2 - 7} y="290" width="14" height="12" rx="3" fill="#C9D1D8" stroke="#2B211D" strokeWidth="1.5" /></g>;
const rip = (d: string) => <circle className="rip" style={{ animationDelay: d }} cx="200" cy="330" r="40" fill="none" stroke="#7FD0F0" strokeWidth="3" />;
const star = (x: number, y: number, s: number, d = "0s") => <g transform={`translate(${x} ${y}) scale(${s})`}><path className="sp" style={{ animationDelay: d }} d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#F2D06B" /></g>;

/** Layers in paint order. Key: [behaviour class, drawing]. */
const LAYERS: Record<string, [string, ReactNode]> = {
  bone: ["", <g key="b"><path d={BONE} fill="url(#xBoG)" /><path d={BONE} fill="url(#xTr)" opacity=".9" /></g>],
  jaw: ["", <g key="jw"><path d="M14 252C140 240 260 240 386 252L386 500H14z" fill="url(#xBoG)" /><path d="M14 252C140 240 260 240 386 252L386 500H14z" fill="url(#xTr)" opacity=".9" /></g>],
  nerve: ["", <g key="nv"><path d="M14 452C120 438 280 462 386 440" fill="none" stroke="#F2C14E" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" /><path d="M250 236h-14v14M372 236h14v14M250 444h-14v-14M372 444h14v-14" fill="none" stroke="#7FD0F0" strokeWidth="3" /></g>],
  boneLow: ["", <g key="bl"><path d={BONE_LOW} fill="url(#xBoG)" /><path d={BONE_LOW} fill="url(#xTr)" opacity=".9" /></g>],
  archGum: ["", <g key="ag"><path d="M20 110q180-40 360 0v62q-180-30-360 0z" fill="url(#xGu)" /><path d="M40 392q160 40 320 0v-62q-160 26-320 0z" fill="url(#xGu)" /></g>],
  archTeeth: ["", <g key="at"><g className="row-up">{UP.map(([x, w], i) => upT(x, w, i))}</g><g className="row-lo">{LOW.map(([x, w], i) => loT(x, w, i))}</g></g>],
  photo: ["", <g key="ph" fill="none" stroke="#FBF1EA" strokeWidth="4" strokeLinecap="round"><path d="M28 140v-30h30M372 140v-30h-30M28 374v30h30M372 374v30h-30" /><circle className="glow" cx="356" cy="126" r="6" fill="#E8744F" stroke="none" /></g>],
  shade: ["", <g key="sh" transform="rotate(-18 360 400)">{["#FFF8EC", "#F6E9CF", "#EBD7AE", "#DDC290"].map((c, i) => <rect key={i} x={300 + i * 22} y="250" width="20" height="62" rx="9" fill={c} stroke="#2B211D" strokeWidth="1.5" />)}<rect x="296" y="304" width="96" height="16" rx="5" fill="#8C98A3" /></g>],
  barrier: ["grow", <g key="ba" fill="none" stroke="#5FB8D8" strokeWidth="11" strokeLinecap="round"><path d="M50 152q150-16 300 0" /><path d="M80 340q120 12 240 0" /></g>],
  gel: ["", <g key="ge" className="glow"><path d="M54 156h292v82q0 18-22 18H76q-22 0-22-18z" fill="rgba(127,208,240,.38)" /><path d="M82 272h236v64H82z" fill="rgba(127,208,240,.38)" /></g>],
  mock: ["", <g key="mk" fill="none" stroke="#F2D06B" strokeWidth="3" strokeDasharray="7 6"><path d="M58 248q142 30 284 0" /><path d="M144 150v112M200 150v116M256 150v112" /></g>],
  bond: ["drop", <path key="bo" d="M216 236l38 2v6q0 12-26 12-10 0-14-6z" fill="#FFF6E2" stroke="#E8744F" strokeWidth="2.5" />],
  cureFront: ["", <g key="cf"><path className="glow" d="M300 150L240 220 268 236z" fill="#7FD0F0" opacity=".45" /><rect x="292" y="104" width="100" height="26" rx="13" fill="#E9EEF2" stroke="#2B211D" strokeWidth="2" transform="rotate(48 300 130)" /></g>],
  veneers: ["drop", <g key="ve" fill="#FFFDF9" stroke="#E8744F" strokeWidth="2.5"><path d="M147 154h50v94q0 14-25 14t-25-14z" /><path d="M203 154h50v94q0 14-25 14t-25-14z" /></g>],
  bite: ["", <g key="bt" fill="#C9452E">{[[78, 236], [122, 238], [172, 252], [228, 252], [278, 238], [322, 236], [104, 270], [180, 268], [222, 268], [296, 270]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="7" ry="4" opacity=".85" />)}</g>],
  trial: ["", <g key="tr" fill="rgba(232,116,79,.16)" stroke="#E8744F" strokeWidth="2" strokeDasharray="5 5"><path d="M54 154h292v84q0 22-26 22H80q-26 0-26-22z" /><path d="M84 268h232v70H84z" /></g>],
  phase: ["", <g key="pa"><path d="M54 154h292v84q0 22-26 22H80q-26 0-26-22z" fill="none" stroke="#E8744F" strokeWidth="4" /><path className="glow" d="M54 132h292" stroke="#F2D06B" strokeWidth="4" strokeLinecap="round" /></g>],
  wire: ["", <g key="wi"><path d="M40 209q160 10 320 0" fill="none" stroke="#8C98A3" strokeWidth="3" /><path d="M70 296q130 8 260 0" fill="none" stroke="#8C98A3" strokeWidth="3" /></g>],
  aligner: ["", <path key="al" d="M50 146h300v100q0 22-28 22H78q-28 0-28-22z" fill="rgba(200,230,245,.35)" stroke="#BFE3F2" strokeWidth="3" />],
  retainer: ["", <path key="re" d="M84 318q116 10 232 0" fill="none" stroke="#C9D1D8" strokeWidth="3.5" strokeLinecap="round" />],
  implant: ["grow", <g key="im"><path d="M180 240h40l-4 160c0 14-32 14-32 0z" fill="#AEB8C2" stroke="#2B211D" strokeWidth="2" /><path d="M178 262h44M179 286h42M180 310h40M182 334h36M183 358h34M184 380h32" stroke="#7C8792" strokeWidth="3" /></g>],
  osseo: ["", <g key="os" className="inf">{[[168, 280], [232, 300], [170, 340], [230, 360], [175, 390], [226, 250]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#F2D06B" />)}</g>],
  pilot: ["", <g key="pi" className="dig"><rect x="194" y="60" width="12" height="230" rx="4" fill="#C9D1D8" /><path d="M194 120l12 8M194 150l12 8M194 180l12 8M194 210l12 8" stroke="#8C98A3" strokeWidth="2" /><rect x="186" y="0" width="28" height="64" rx="8" fill="#E9EEF2" stroke="#2B211D" strokeWidth="2" /></g>],
  plan: ["", <g key="pl" fill="none"><path d="M180 240h40l-4 160c0 14-32 14-32 0z" stroke="#7FD0F0" strokeWidth="3" strokeDasharray="8 6" /><path d="M14 452C120 438 280 462 386 440" stroke="#F2C14E" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" /><path d="M150 420v24M250 420v24" stroke="#7FD0F0" strokeWidth="2" /><path d="M150 432h100" stroke="#7FD0F0" strokeWidth="2" strokeDasharray="4 4" /></g>],
  gumClosed: ["", <path key="gc" d="M120 222c30-10 130-10 160 0l2 30H118z" fill="url(#xGu)" />],
  abutment: ["", <path key="ab" d="M184 150h32l6 94h-44z" fill="#C9D1D8" stroke="#2B211D" strokeWidth="2" />],
  neighbor: ["", <g key="nb" transform="translate(-40 46) scale(.8)"><use href="#rcToothBody" /><path d={PULP} fill="#E9A08F" opacity=".85" /></g>],
  wisdom: ["", <g key="ws" className="lift"><g transform="translate(286 326) rotate(42) scale(.55) translate(-200 -260)"><use href="#rcToothBody" /></g></g>],
  socket: ["", <ellipse key="so" cx="290" cy="320" rx="46" ry="56" fill="#2A1B16" opacity=".8" />],
  stitch: ["", <g key="sti" stroke="#2B211D" strokeWidth="2.5" strokeLinecap="round"><path d="M270 214l20 18M290 214l-20 18M300 216l20 18M320 216l-20 18" /></g>],
  bud: ["", <g key="bu" transform="translate(200 420) scale(.42) translate(-200 -150)"><path d={CROWN} fill="url(#xEn)" stroke="#2B211D" strokeWidth="4" /></g>],
  stars: ["", <g key="sr">{star(80, 80, 1)}{star(330, 120, 0.8, ".4s")}{star(70, 200, 0.6, ".8s")}{star(340, 40, 0.6, "1.2s")}</g>],
  numb: ["", <g key="n">{rip("0s")}{rip(".8s")}{rip("1.6s")}</g>],
  body: ["", <use key="t" href="#rcToothBody" />],
  pulp: ["", <path key="pu" d={PULP} fill="#E9A08F" opacity=".85" />],
  pulpInf: ["", <path key="pi" d={PULP} fill="url(#xInf)" />],
  germs: ["inf", <g key="g"><circle cx="190" cy="180" r="4" fill="#5A1A10" /><circle cx="210" cy="200" r="3" fill="#5A1A10" /><circle cx="176" cy="290" r="3" fill="#5A1A10" /><circle cx="224" cy="320" r="3" fill="#5A1A10" /><circle cx="200" cy="230" r="5" fill="#5A1A10" opacity=".7" /><circle cx="168" cy="404" r="9" fill="#C24F33" opacity=".5" /></g>],
  pulpClean: ["", <path key="pc" d={PULP} fill="#3B2620" />],
  gutta: ["grow", <path key="gp" d={PULP} fill="url(#xGp)" />],
  debris: ["parts", <g key="d"><circle cx="188" cy="190" r="3" fill="#C24F33" /><circle cx="212" cy="210" r="2.5" fill="#C24F33" /><circle cx="200" cy="170" r="2" fill="#C24F33" /></g>],
  gum: ["", <g key="gu"><path d="M14 214C60 204 104 206 126 220c4 20 6 40 8 62L14 296z" fill="url(#xGu)" /><path d="M386 214C340 204 296 206 274 220c-4 20-6 40-8 62L386 296z" fill="url(#xGu)" /></g>],
  gumLine: ["", <path key="gL" d="M14 220C70 208 150 210 196 224C244 238 322 228 386 216L386 272C260 264 140 266 14 272z" fill="url(#xGu)" />],
  suture: ["", <g key="su" fill="none" stroke="#2B211D" strokeWidth="2.5" strokeLinecap="round"><path d="M262 218l14 16M276 218l-14 16M290 220l14 16M304 220l-14 16M318 220l14 16M332 220l-14 16" /></g>],
  swell: ["", <ellipse key="sw" cx="322" cy="228" rx="44" ry="16" fill="#C9452E" />],
  mend: ["", <g key="md"><ellipse cx="290" cy="322" rx="40" ry="48" fill="#E9C7B4" opacity=".3" /><path d="M262 214c14-8 40-10 60-4" fill="none" stroke="#FFD0BF" strokeWidth="4" strokeLinecap="round" /></g>],
  gumRed: ["inf", <g key="gr"><path d="M14 210C60 198 104 200 130 216c6 22 6 44 6 66L14 296z" fill="#C9452E" /><path d="M386 210C340 198 296 200 270 216c-6 22-6 44-6 66L386 296z" fill="#C9452E" /><path d="M110 214c6-6 14-4 20 2M290 214c-6-6-14-4-20 2" fill="none" stroke="#F4AE96" strokeWidth="3" strokeLinecap="round" /></g>],
  gumLow: ["", <g key="gl"><path d="M14 262C60 252 104 254 128 266c4 16 6 30 6 50L14 330z" fill="url(#xGu)" /><path d="M386 262C340 252 296 254 272 266c-4 16-6 30-6 50L386 330z" fill="url(#xGu)" /></g>],
  pocket: ["", <g key="pk"><path d="M128 220c4 20 6 40 8 62l-12 4c-2-22-4-44-10-64z M272 220c-4 20-6 40-8 62l12 4c2-22 4-44 10-64z" fill="#1E1411" opacity=".85" /></g>],
  tartar: ["", <g key="ta">{tart(122)}{tart(278, -1)}</g>],
  tartarDeep: ["", <g key="td"><path d="M126 230c4 4 2 10 6 14-2 6 2 12 0 18-4 2-8-2-8-6 2-8-2-18 2-26z M274 230c-4 4-2 10-6 14 2 6-2 12 0 18 4 2 8-2 8-6-2-8 2-18-2-26z" fill="#8A7440" /></g>],
  stain: ["", <g key="st" fill="#A8834A" opacity=".5"><ellipse cx="146" cy="190" rx="14" ry="7" /><ellipse cx="252" cy="186" rx="16" ry="8" /><ellipse cx="200" cy="198" rx="10" ry="5" /><circle cx="170" cy="176" r="4" /></g>],
  cavity: ["", <path key="cv" d="M146 90c8-10 22-8 26 2 4 12-4 24-16 22-10-2-16-14-10-24z" fill="#5E3B24" stroke="#3B2620" strokeWidth="2" />],
  prep: ["", <path key="pr" d="M144 88c10-10 26-8 30 4 2 14-6 26-18 24-12-2-18-16-12-28z" fill="#2A1B16" />],
  filling: ["", <path key="fl" d="M144 88c10-10 26-8 30 4 2 14-6 26-18 24-12-2-18-16-12-28z" fill="#F4ECE0" stroke="#E8744F" strokeWidth="2" />],
  varnish: ["", <g key="va"><path d={CROWN} fill="rgba(255,226,140,.55)" stroke="#F2D06B" strokeWidth="5" /><path className="glow" d="M140 100c20-14 40-10 50 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>],
  sealant: ["", <path key="se" d="M134 96c14-8 30-4 40 4 10 8 40 8 52 0 10-8 26-12 40-4" fill="none" stroke="#E8744F" strokeWidth="7" strokeLinecap="round" />],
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

/** Names in `show` that restyle the drawing instead of adding a layer. */
const MODS = ["crooked", "braces", "yellow", "chipped", "gappy", "worn", "wornLo", "lifted"];

export function SceneArt({ show, layers, step = 0, base: baseIn, viewBox = "0 0 400 500" }: {
  /** layers visible now */ show: string[];
  /** every layer this scene uses (rendered with fades); defaults to show */ layers?: string[];
  step?: number; base?: string[]; viewBox?: string;
}) {
  const base = baseIn ?? BASE;
  const use = new Set([...base, ...(layers ?? show)]);
  const on = new Set(show);
  return (
    <svg viewBox={viewBox} aria-hidden="true" data-s={step} className={show.filter((m) => MODS.includes(m)).join(" ") || undefined}>
      {Object.entries(LAYERS).filter(([k]) => use.has(k)).map(([k, [cls, art]]) =>
        base.includes(k) ? <g key={k}>{art}</g> : <g key={k} className={`o ${cls}${on.has(k) ? " on" : ""}`}>{art}</g>
      )}
    </svg>
  );
}
export const KNOWN_LAYERS = Object.keys(LAYERS);
