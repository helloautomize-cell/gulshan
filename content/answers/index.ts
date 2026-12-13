import type { Answer, AnswerBlock } from "./types";
import fullMouth from "./full-mouth-rehabilitation-who-needs-it";
import implants from "./dental-implants-am-i-suitable";
import rootCanal from "./do-i-need-a-root-canal";
import smile from "./natural-looking-smile-makeover";
import braces from "./can-adults-get-braces-or-aligners";

/** Published answer pages, in the order they appear on /answers/. Add new pages here. */
export const ANSWERS: Answer[] = [fullMouth, implants, rootCanal, smile, braces];
export const answer = (slug: string) => ANSWERS.find((a) => a.slug === slug);

/**
 * Links inside answer copy use their final addresses. Links to answer pages that are not published yet
 * resolve to null and render as plain text; they switch on as soon as the page is added to ANSWERS.
 */
const ALIAS: Record<string, string> = { "/#full-mouth-rehab": "/full-mouth-rehabilitation-pitampura/", "/#contact": "/book/" };
export function resolveHref(href: string): string | null {
  if (ALIAS[href]) return ALIAS[href];
  if (href.startsWith("/answers/")) {
    const slug = href.replace(/^\/answers\//, "").replace(/\/$/, "");
    return answer(slug) ? `/answers/${slug}/` : null;
  }
  return href.endsWith("/") ? href : href + "/";
}

/** Strips link markup, for schema text and descriptions. */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

const blockText = (b: AnswerBlock) => ("p" in b ? b.p : "ul" in b ? b.ul.join(" ") : "ol" in b ? b.ol.join(" ") : [...b.table.head, ...b.table.rows.flat()].join(" "));

/** Words in the readable body of an answer page, used for the reading time. */
export const wordCount = (a: Answer) =>
  [a.quick, ...a.keyPoints, ...a.sections.flatMap((s) => s.body.map(blockText)), a.case, a.see.intro, ...a.see.items, ...a.see.urgent, a.note, ...a.faq.flatMap((f) => [f.q, f.a]), a.consult]
    .map(plain).join(" ").split(/\s+/).length;
