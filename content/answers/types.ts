/** Content model for an answer page. Strings may contain [text](href) links; see resolveHref in ./index.ts. */
export type AnswerBlock =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][] } };

export type Answer = {
  slug: string;              // URL: /answers/<slug>/
  title: string;             // SEO title
  description: string;       // meta description
  h1: string;                // the question the page answers
  topic: string;             // cluster label shown on cards and the page
  icon: string;              // sprite symbol id, used instead of a photo
  treatment: string;         // treatment slug the page supports
  published: string;         // ISO date
  updated?: string;          // ISO date of last medical review
  quick: string;
  keyPoints: string[];
  sections: { id: string; h: string; body: AnswerBlock[] }[];
  case: string;
  see: { intro: string; items: string[]; urgent: string[] };
  note: string;
  faq: { q: string; a: string }[];
  consult: string;
  related: string[];         // answer slugs
  treatments: string[];      // treatment slugs
  references: string[];
  book: string;              // WhatsApp message
};
