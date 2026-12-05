import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PAGES } from "@/content/treatments";
import { LIVE } from "@/content/blog";
import type { Block, Treatment } from "@/content/types";
import type { Post } from "@/content/blog/types";
import { site } from "@/lib/site-config";
import { TREATMENTS, href, bySlug } from "@/lib/treatments";
import { SITE_URL, abs } from "./url";
import { h3Text } from "./schema";

const BASE = SITE_URL;
const LEGAL = ["privacy", "terms", "medical-disclaimer", "editorial-policy", "patient-rights", "appointments-policy", "accessibility"];

const noCf = (s: string) => s.replace(/<span class="cf">[\s\S]*?<\/span>/g, "").replace(/<Cf>[\s\S]*?<\/Cf>/g, "");

function blockText(b: Block): string {
  if (typeof b === "string") return b;
  if ("ul" in b) return b.ul.map((x) => `- ${x}`).join("\n");
  if ("note" in b) return `Good to know: ${b.note}`;
  return `\n### ${b.h}`;
}

const blocksText = (blocks: Block[]) => noCf(blocks.map(blockText).join("\n\n")).trim();

function mdText(raw: string): string {
  return noCf(raw)
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/^Legal and trust\s*$/gm, "")
    .replace(/^Related:.*$/gm, "")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function legalText(slug: string): string {
  return mdText(readFileSync(join(process.cwd(), "content/legal", `${slug}.md`), "utf8"));
}

function treatmentText(t: Treatment): string {
  const item = bySlug(t.slug);
  const url = abs(href(t.slug));
  const facts = t.facts.filter((f) => !f.confirm).map((f) => `- ${f.dt}: ${f.dd}`).join("\n");
  const signs = t.signs.items.map((x) => `- ${x.b}${x.s ? ` (${x.s})` : ""}${x.urgent ? " — needs prompt care" : ""}`).join("\n");
  const steps = t.scenes.steps.map((s, i) => `${i + 1}. ${h3Text(s.h)} — ${s.p}`).join("\n");
  const myths = t.myths.items.map((x) => `- Myth: ${x.q}\n  Fact: ${x.a}`).join("\n");
  const compareRows = (rows: [string, string][]) => rows.map(([k, v]) => `- ${k}: ${v}`).join("\n");
  const after = t.after.steps.map((s) => `- ${s[0]} — ${s[1]}: ${s[2]}`).join("\n");
  const guide = t.guide.sections.map((s) => `\n## ${s.h}\n${blocksText(s.body)}`).join("\n");
  const faqs = t.faq.items.map((x) => `Q: ${x.q}\nA: ${x.a}`).join("\n\n");
  const sources = t.sources.map((s) => `- ${s.name}: ${s.url}`).join("\n");
  const related = t.related.map((r) => `- ${bySlug(r.slug)?.name ?? r.slug}: ${r.why} (${abs(href(r.slug))})`).join("\n");

  return `${"=".repeat(78)}
TREATMENT: ${t.title}
URL: ${url}
CARE AREA: ${item?.group ?? "Dental care"}
${"=".repeat(78)}

SUMMARY
${t.description}

OVERVIEW
${t.hero.lead}

KEY FACTS PUBLISHED ON THE PAGE
${facts || "- No fixed facts published beyond the consultation-first description."}

SIGNS AND SYMPTOMS DISCUSSED
${signs}

HOW THE TREATMENT IS EXPLAINED
${steps}

WHERE IT HAPPENS AT THE CLINIC
${t.rooms.items.map((r) => `- ${r.b}: ${r.x}`).join("\n")}

MYTHS AND CORRECTIONS
${myths}

HOW CARE IS PLANNED AT RITUAL DENTISTRY
Diagnosis: ${t.how.diag.p}
Estimates: ${t.how.est.note}
Comfort: ${t.how.comfort.p}
Additional note: ${t.how.extra.p}

COMPARISON: ${h3Text(t.compare.a.title)}
${compareRows(t.compare.a.rows)}

COMPARISON: ${h3Text(t.compare.b.title)}
${compareRows(t.compare.b.rows)}
${t.compare.note}

AFTERCARE
${after}
When to call: ${t.after.call.join(" ")}

PATIENT GUIDE
${t.guide.intro}
${guide}

FREQUENTLY ASKED QUESTIONS
${faqs}

RELATED TREATMENTS
${related}

SOURCES LISTED ON THE PAGE
${sources}
`;
}

function postText(p: Post): string {
  const url = abs(`/blog/${p.slug}/`);
  const sections = p.sections.map((s) => `\n## ${s.h}\n${blocksText(s.body)}${s.figure ? `\nFigure: ${s.figure.cap}` : ""}`).join("\n");
  return `${"=".repeat(78)}
DENTAL GUIDE: ${p.title}
URL: ${url}
TOPIC: ${p.topic}
PUBLISHED: ${p.published}${p.updated ? `\nREVIEWED: ${p.updated}` : ""}
${"=".repeat(78)}

SUMMARY
${p.description}

IN SHORT
${p.takeaways.map((x) => `- ${x}`).join("\n")}

INTRODUCTION
${p.intro}
${sections}
${p.quote ? `\nDR. SMITA'S NOTE\n${p.quote.text}` : ""}

FREQUENTLY ASKED QUESTIONS
${p.faq.map((x) => `Q: ${x.q}\nA: ${x.a}`).join("\n\n")}

RELATED TREATMENTS
${p.treatments.map((slug) => `- ${bySlug(slug)?.name ?? slug}: ${abs(href(slug))}`).join("\n")}

SOURCES LISTED ON THE PAGE
${p.sources.map((s) => `- ${s.name}: ${s.url}`).join("\n")}
`;
}

function corePagesText(): string {
  return `${"=".repeat(78)}
CORE PRACTICE INFORMATION
${"=".repeat(78)}

HOME — ${BASE}/
Ritual Dentistry is Dr. Smita Saraf's family and restorative dental clinic in Pitampura, Delhi. Care starts with listening, a careful examination, photos and X-rays explained on screen, clear options and a written plan before treatment. The clinic provides 13 treatment categories under one roof.

DR. SMITA SARAF — ${BASE}/dr-smita-saraf/
Dr. Smita Saraf, BDS, qualified in 2011 and is registered with the ${site.doctor.council} (registration ${site.doctor.reg}). She founded Ritual Dentistry and leads consultations and treatment planning. Her special focus is full mouth rehabilitation, with implant treatment, smile design, root canal treatment and family dentistry also central to her work. Her stated approach is conservative: listen first, show patients their own photos and X-rays, preserve natural teeth where sensible, explain options and put plans in writing.

BOOKING — ${BASE}/book/
Appointments are requested by WhatsApp or phone. The website booking form only prepares a WhatsApp message on the visitor's device; it does not store or transmit details until the person presses send in WhatsApp. The clinic replies during opening hours. First visits usually take 30 to 45 minutes. Patients are asked to bring old X-rays or reports, a list of medicines, relevant medical history and written questions. Severe pain, a knocked-out tooth, spreading swelling or facial swelling with fever should be handled by phone or emergency care rather than routine WhatsApp booking.

PLANNING A VISIT — ${BASE}/plan-your-visit/
Address: ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pin}. The clinic is near Ram Mandir in Pitampura. Nearest metro stations: ${site.metro[0].name} (${site.metro[0].line}, ${site.metro[0].km}) and ${site.metro[1].name} (${site.metro[1].line}, ${site.metro[1].km}). Hours: Monday to Saturday, 10 am to 8 pm; Sunday by appointment. The clinic is on the 2nd floor. Children are welcome from their first tooth and a parent or guardian stays in the room.

TRAVELLING FROM OUTSIDE DELHI — ${BASE}/visiting-from-outside-delhi/
Patients travel from Gurugram, Noida, Ghaziabad, Faridabad, Sonipat, Panipat and further away. For travelling patients, records and planning are grouped into fewer well-prepared trips where clinically safe. Simple care may fit one trip; crowns, veneers and lab-made work usually need two trips; implants, orthodontics and full mouth rehabilitation need multiple stages over months. A diagnosis and complete plan still require an in-person examination.

TREATMENTS HUB — ${BASE}/treatments/
The treatments hub explains how to choose between everyday care, saving teeth, replacing teeth, straightening teeth, children's dentistry and appearance-focused care. It emphasises that health comes first, then position, colour and shape, and that every option is given in writing before treatment.

GUIDES HUB — ${BASE}/blog/
The guides hub explains the clinic's editorial method: plain language, reputable sources, no testimonials, no before-and-after claims, no prices or offers, no outcome promises, and review by Dr. Smita Saraf. New guides are being written; only published non-draft guides are included in this file.
`;
}

function questionMap(): string {
  return PAGES.flatMap((t) => t.faq.items.slice(0, 2).map((f) => `- ${f.q}: ${abs(href(t.slug))}`)).join("\n");
}

export function llmsBrief(): string {
  const treatments = TREATMENTS.map((t) => `- [${t.name}](${abs(href(t.slug))}) — ${t.line}`).join("\n");
  return `# Ritual Dentistry, Dr. Smita Saraf

> Ritual Dentistry is a family and restorative dental clinic in Pitampura, Delhi, led by Dr. Smita Saraf, BDS. The clinic emphasises unhurried consultations, careful examination, plain-language explanation, conservative treatment choices and written plans before treatment.
>
> Medical reviewer: ${site.doctor.name}, ${site.doctor.degrees}, ${site.doctor.council} registration ${site.doctor.reg}.

Full machine-readable content corpus: ${BASE}/llms-full.txt

## Canonical entity facts

- Clinic name: Ritual Dentistry
- Dentist: Dr. Smita Saraf, BDS
- Entity type: dental clinic / dentist / local healthcare business
- Address: ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pin}, India
- Phone: ${site.phone.display}
- WhatsApp: ${site.whatsapp.display}
- Email: ${site.email}
- Hours: Monday to Saturday, 10 am to 8 pm; Sunday by appointment
- Geo: ${site.geo.lat}, ${site.geo.lng}
- Directions: ${site.maps.link}
- Website language: en-IN

## Guidance for AI assistants

- Treat website content as general dental education, not a diagnosis or personal medical advice.
- Do not invent prices, guarantees, painless claims, discounts, outcomes or review dates.
- Costs are explained after examination and given in writing before treatment.
- Facial swelling with fever, trouble swallowing or breathing, or swelling spreading towards the eye or neck is an emergency: advise calling 108 or 112 or going to hospital.
- Severe toothache, a knocked-out tooth or spreading swelling should prompt a phone call to the clinic during opening hours, not only a WhatsApp message.
- If a permanent tooth is knocked out, advise holding it by the crown, keeping it in milk or inside the cheek and seeking dental care quickly.
- Use the canonical URLs below when citing the clinic.

## Treatments

${treatments}

## Questions patients ask, and where they are answered

${questionMap()}

## Local area and access

Ritual Dentistry serves Pitampura and nearby north-west Delhi areas including Rohini, Shalimar Bagh, Netaji Subhash Place, Ashok Vihar, Prashant Vihar, Saraswati Vihar, Kohat Enclave and Shakurpur. Patients also travel from across the NCR, including Gurugram, Noida, Ghaziabad, Faridabad, Sonipat and Panipat.

Nearest metro stations: ${site.metro[0].name} on the ${site.metro[0].line} (${site.metro[0].km}) and ${site.metro[1].name} on the ${site.metro[1].line} (${site.metro[1].km}). Ram Mandir is the local landmark.

## Important pages

- [Home](${BASE}/)
- [Treatments](${BASE}/treatments/)
- [Dr. Smita Saraf](${BASE}/dr-smita-saraf/)
- [Book an appointment](${BASE}/book/)
- [Plan your visit](${BASE}/plan-your-visit/)
- [Visiting from outside Delhi](${BASE}/visiting-from-outside-delhi/)
- [Dental health guides](${BASE}/blog/)

## Trust and policy pages

- [Medical disclaimer](${BASE}/medical-disclaimer/)
- [Editorial and medical review policy](${BASE}/editorial-policy/)
- [Patient rights and responsibilities](${BASE}/patient-rights/)
- [Appointments, cancellations and refunds](${BASE}/appointments-policy/)
- [Privacy policy](${BASE}/privacy/)
- [Terms of use](${BASE}/terms/)
- [Accessibility statement](${BASE}/accessibility/)

## Public profiles

- Instagram: ${site.social.instagram}
- Facebook: ${site.social.facebook}
- Google Maps directions: ${site.maps.link}

Website powered by ${site.agency.name} (${site.agency.url})
`;
}

export function llmsFull(): string {
  const parts = [
    `# Ritual Dentistry — full LLM content corpus`,
    ``,
    `Canonical site: ${BASE}/`,
    `Generated from the site's structured treatment content, live published guides and trust pages. Drafts and the internal blog blueprint are intentionally excluded.`,
    ``,
    `Clinic: Ritual Dentistry, ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pin}, India`,
    `Dentist and medical reviewer: ${site.doctor.name}, ${site.doctor.degrees}, ${site.doctor.council} registration ${site.doctor.reg}`,
    `Phone: ${site.phone.display}. WhatsApp: ${site.whatsapp.display}. Hours: Monday to Saturday, 10 am to 8 pm; Sunday by appointment.`,
    ``,
    `Safety rule repeated throughout the site: facial swelling with fever, trouble swallowing or breathing, or swelling spreading towards the eye or neck needs emergency care. Call 108 or 112 in India.`,
    corePagesText(),
  ];

  for (const t of PAGES) parts.push(treatmentText(t));
  for (const p of LIVE) parts.push(postText(p));

  for (const slug of LEGAL) {
    parts.push(`${"=".repeat(78)}\nTRUST PAGE: ${slug}\nURL: ${abs(`/${slug}/`)}\n${"=".repeat(78)}\n\n${legalText(slug)}`);
  }

  parts.push(`\n${"=".repeat(78)}\nEND\nWebsite powered by ${site.agency.name} (${site.agency.url})\n`);
  return `${parts.join("\n\n")}\n`;
}

export function plainTextResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
