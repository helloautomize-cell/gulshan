/** Content model for a treatment page. Every string is patient-facing copy and must follow the compliance rules in scripts/check-content.ts. */
export type H3 = [string, string, string]; // plain, italic accent, plain
export type Block = string | { ul: string[] } | { note: string } | { h: string };
export type RoomKey = "reception" | "consult" | "xray" | "operatory" | "lounge" | "waiting" | "corridor" | "exterior" | "treating";

export type Treatment = {
  slug: string;
  title: string;
  description: string;
  crumb: string;
  hero: {
    lab: string; h1: H3; lead: string; img: string; alt: string; book: string;
    disc: { viewBox?: string; base?: string[]; frames: { label: string; color: string; show: string[] }[] };
  };
  facts: { dt: string; dd: string; confirm?: boolean }[];
  signs: {
    lab: string; h: H3; lead: string;
    items: { icon: string; k: string; b: string; s: string; urgent?: boolean; dark?: boolean }[];
    res: { none: [string, string]; few: [string, string]; many: [string, string]; urgent: [string, string] };
    ask: string;
  };
  scenes: { h: H3; cap: string; base?: string[]; viewBox?: string; steps: { h: [string, string, string?]; p: string; show: string[] }[] };
  rooms: { h: H3; lead: string; items: { t: string; room: RoomKey; b: string; x: string }[] };
  myths: { h: H3; items: { q: string; a: string }[] };
  how: {
    h: H3; lead: string;
    diag: { img: string; alt: string; lab: string; h: string; p: string };
    est: { lab: string; h: string; rows: string[]; note: string };
    comfort: { lab: string; h: string; p: string };
    pace: { lab: string; h: string; opts: [string, string][] };
    tool: { lab: string; h: string };
    extra: { lab: string; h: string; p: string };
  };
  compare: {
    lab: string; h: H3; lead: string; note: string;
    a: { title: H3; icon: string; rows: [string, string][] };
    b: { title: H3; icon: string; rows: [string, string][] };
  };
  after: { h: H3; lead: string; steps: [string, string, string][]; call: string[] };
  guide: { h: H3; intro: string; sections: { id: string; h: string; body: Block[] }[] };
  faq: { h: H3; items: { q: string; a: string }[] };
  related: { slug: string; why: string }[];
  cta: { lab: string; h: H3; p: string };
  sources: { name: string; url: string }[];
};
