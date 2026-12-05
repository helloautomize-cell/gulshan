import type { Block, H3 } from "../types";

/**
 * Blog post blueprint, sized for articles of about 3,000 words.
 * Word budget:  dek 40 · intro 150 · takeaways 80 · 7 sections x 340 (2,380) · pull quote 30 · FAQ 6 x 50 (300) = about 3,000.
 * Compliance: no testimonials, before/after, prices, offers or superlatives ("best", "painless", "guarantee", "cure", "100%").
 * Every post is reviewed by Dr. Smita Saraf and lists at least three reputable sources.
 */
export type Topic = "Everyday care" | "Saving teeth" | "Replacing teeth" | "Straighter teeth" | "Children" | "Appearance" | "Visiting and costs";

export type Figure =
  | { kind: "scene"; show: string[]; base?: string[]; viewBox?: string; cap: string } // reuses the treatment illustration kit
  | { kind: "img"; src: string; alt: string; cap: string };

export type Post = {
  slug: string;              // URL: /blog/<slug>/
  title: string;             // SEO title, under 60 characters
  description: string;       // meta description, 140 to 160 characters
  topic: Topic;
  published: string;         // ISO date, e.g. "2027-01-15"
  updated?: string;          // ISO date of last medical review
  draft?: boolean;           // drafts render with noindex and stay off the hub
  hero: { h1: H3; dek: string; img?: string; alt?: string };
  intro: string;             // about 150 words: the reader's question, and what the post answers
  takeaways: string[];       // 3 to 5 one-line answers for skimmers
  sections: { id: string; h: string; body: Block[]; figure?: Figure }[]; // 6 to 8 sections of about 340 words
  quote?: { text: string; by: string };
  faq: { q: string; a: string }[];   // 5 to 7 questions, answers under 60 words
  treatments: string[];      // treatment slugs to link at the end
  sources: { name: string; url: string }[];
  cta: { h: H3; p: string; book: string };
};
