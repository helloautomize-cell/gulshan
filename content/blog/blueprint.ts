import type { Post } from "./types";

/** The blueprint: a working example of every slot in a post, filled with writing guidance instead of an article. Rendered at /blog/post-blueprint/ with noindex. */
const blueprint: Post = {
  slug: "post-blueprint",
  title: "Blog Post Blueprint",
  description: "The structure every Ritual Dentistry article follows: a 3,000-word layout with takeaways, illustrated sections, FAQs, sources and medical review.",
  topic: "Everyday care",
  published: "2026-12-05",
  draft: true,
  hero: {
    h1: ["The headline answers the reader's ", "question", "."],
    dek: "The standfirst, about 40 words, says who this article is for and what they will know by the end. Write it as a promise you can keep, never as a sales line.",
    img: "/img/consult.webp",
    alt: "Describe the photo for people who cannot see it",
  },
  intro: "The introduction, about 150 words, starts where the reader is: the symptom they noticed, the treatment they were told they need, or the worry that made them search. Name that moment in their words. Then say plainly what this article covers and what it does not, for example that it explains options in general and does not replace an examination. Keep sentences short and avoid jargon; when a dental term is needed, explain it the first time it appears. Readers often arrive anxious, so a calm, factual tone matters more than clever phrasing. End the introduction by telling the reader how the article is organised, so they can jump to the part they need.",
  takeaways: [
    "Three to five one-line answers for readers who only skim.",
    "Each takeaway should be true on its own, without the rest of the article.",
    "Write them last, once the sections are final.",
    "No numbers or promises that the sections do not support.",
  ],
  sections: [
    { id: "s1", h: "Section 1: what is happening and why", body: [
      "About 340 words. Explain the condition or situation in plain language: what it is, how common it is and why it happens. Use one everyday comparison if it helps understanding, and only one.",
      "Every factual claim should be supported by one of the sources listed at the end. Prefer national health services, dental associations and peer-reviewed reviews over blogs or manufacturers.",
      { note: "Use a 'Good to know' box once or twice per article for a practical tip or a common misunderstanding." },
    ], figure: { kind: "scene", show: ["cavity"], cap: "Figures reuse the treatment illustration kit. Name the layers to show, and write a one-line caption." } },
    { id: "s2", h: "Section 2: signs and symptoms", body: [
      "About 340 words. Describe what people notice, from mild to serious, and which signs mean they should book soon. A short list works well here:",
      { ul: ["Lead each item with the sign, in the reader's words", "Add one short clause of explanation", "Keep lists to five or six items"] },
      "Always include when to seek urgent care: facial swelling with fever, or trouble swallowing or breathing, means calling 108 or 112.",
    ] },
    { id: "s3", h: "Section 3: how it is diagnosed", body: [
      "About 340 words. Walk through what happens at the clinic: the conversation, the examination, any X-rays and why each step matters. Readers trust what they can picture.",
    ], figure: { kind: "img", src: "/img/xray.webp", alt: "Digital X-ray machine at Ritual Dentistry", cap: "Clinic photos can be used as figures with a short caption." } },
    { id: "s4", h: "Section 4: the options", body: [
      "About 340 words. Set out every reasonable option, including doing nothing or waiting, with honest pros and cons. Use subheadings when there are three or more options.",
      { h: "Option A" },
      "What it involves, how many visits, what recovery is like, and who it suits.",
      { h: "Option B" },
      "The same points, in the same order, so options are easy to compare. Never state prices; say that costs are given in writing after an examination.",
    ] },
    { id: "s5", h: "Section 5: what treatment is like", body: [
      "About 340 words. Describe the experience step by step, including comfort and anaesthesia. Avoid any word that promises an outcome. Say what most people feel, and what helps.",
    ] },
    { id: "s6", h: "Section 6: aftercare and recovery", body: [
      "About 340 words. Give practical, time-based advice: the first day, the first week, the long term. Include the signs that mean the reader should call the clinic.",
    ] },
    { id: "s7", h: "Section 7: prevention and long-term care", body: [
      "About 340 words. End the body with what the reader can do at home and how often to have check-ups. Link to the related treatment pages where they add depth.",
    ] },
  ],
  quote: { text: "A pull quote of about 30 words from Dr. Smita, in her own voice, capturing the article's main advice.", by: "Dr. Smita Saraf" },
  faq: [
    { q: "Five to seven questions people actually ask", a: "Draw them from patient conversations and search suggestions. Answer each in under 60 words." },
    { q: "Start answers with the direct answer", a: "Yes, no or a short fact first, then one sentence of context." },
    { q: "Avoid repeating the sections", a: "FAQs should add new, specific answers rather than summarise the article." },
    { q: "Keep the medical disclaimer in mind", a: "Answers describe what usually happens. They never diagnose or replace an examination." },
    { q: "Check compliance before publishing", a: "No testimonials, before and after claims, prices, offers or superlatives. The content check script flags banned words." },
  ],
  treatments: ["general-dentistry-pitampura", "root-canal-treatment-pitampura", "teeth-cleaning-pitampura"],
  sources: [
    { name: "NHS: health A to Z (example of a national health service source)", url: "https://www.nhs.uk/" },
    { name: "Indian Dental Association (example of a professional body)", url: "https://www.ida.org.in/" },
    { name: "PubMed (for peer-reviewed reviews)", url: "https://pubmed.ncbi.nlm.nih.gov/" },
  ],
  cta: { h: ["End with one clear ", "next step", "."], p: "One or two sentences that invite the reader to book or ask a question, linked to the right WhatsApp message.", book: "Hello Ritual Dentistry, I read your article and have a question." },
};
export default blueprint;
