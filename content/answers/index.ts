import type { Answer, AnswerBlock } from "./types";
import fullMouth from "./full-mouth-rehabilitation-who-needs-it";
import implants from "./dental-implants-am-i-suitable";
import rootCanal from "./do-i-need-a-root-canal";
import smile from "./natural-looking-smile-makeover";
import braces from "./can-adults-get-braces-or-aligners";
import worn from "./worn-down-teeth-restoration";
import failing from "./failing-crowns-bridges";
import bite from "./uneven-bite-difficulty-chewing";
import jaw from "./jaw-clicking-tmj-pain";
import travel from "./dental-treatment-in-delhi-from-abroad";
import dentures from "./dentures-vs-dental-implants";
import loose from "./loose-dentures-fixed-teeth";
import backTeeth from "./missing-back-teeth-replacement";
import implantPain from "./dental-implant-pain-recovery";
import opg from "./opg-scan-before-dental-implants";
import rootPain from "./is-root-canal-treatment-painful";
import brokenTooth from "./broken-tooth-saved-with-crown";
import crownBridge from "./dental-crown-vs-bridge";
import bleeding from "./bleeding-gums-when-brushing";
import wisdom from "./wisdom-tooth-swollen-gum";

/** Published answer pages, in the order they appear on /answers/. Add new pages here. */
export const ANSWERS: Answer[] = [fullMouth, implants, rootCanal, smile, braces, worn, failing, bite, jaw, travel, dentures, loose, backTeeth, implantPain, opg, rootPain, brokenTooth, crownBridge, bleeding, wisdom];
export const answer = (slug: string) => ANSWERS.find((a) => a.slug === slug);

/**
 * Links inside answer copy use their final addresses. Links to answer pages that are not published yet
 * resolve to null and render as plain text; they switch on as soon as the page is added to ANSWERS.
 */
const ALIAS: Record<string, string> = { "/#full-mouth-rehab": "/full-mouth-rehabilitation-pitampura/", "/#dental-tourism": "/visiting-from-outside-delhi/", "/#contact": "/book/" };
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
