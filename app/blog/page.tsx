import type { Metadata } from "next";
import { site } from "@/lib/site-config";
import { LIVE, TOPICS } from "@/content/blog";
import PageFx from "@/components/PageFx";
import BlogGrid from "@/components/blog/BlogGrid";
import { Crumbs, Head, PHero, Guide, Faq, Cta } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { blogNode, breadcrumbNode, collectionNode, faqNode, graph } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Dental Health Guides",
  description: "Plain-language dental guides from Ritual Dentistry, Pitampura, written and reviewed by Dr. Smita Saraf: everyday care, saving and replacing teeth, children's teeth, appearance and planning your visit.",
  path: "/blog/",
});

const ASK = "Hello Ritual Dentistry, I have a dental question I would like answered.";
const BLOG_FAQS = [
  { q: "Who writes the guides?", a: `Each guide is written for patients and reviewed by ${site.doctor.name} before it is published.` },
  { q: "Can a guide tell me what treatment I need?", a: "No. Guides explain options in general. Only an examination can tell what applies to you." },
  { q: "How often are guides updated?", a: "Each guide is reviewed at least once a year, and sooner if guidance changes. The review date is shown on every guide." },
  { q: "When will the first guides be published?", a: "The first guides are being written now. Until then, you can ask your question directly on WhatsApp." },
  { q: "Can I suggest a topic?", a: "Yes. Send your question on WhatsApp. Common questions are written about first." },
];


export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        collectionNode({
          url: abs("/blog/"),
          name: "Dental health guides",
          description: "Plain-language dental guides written and reviewed by Dr. Smita Saraf.",
          items: LIVE.length ? LIVE.map((p) => ({ name: p.title, url: abs(`/blog/${p.slug}/`) })) : undefined,
        }),
        blogNode(abs("/blog/"), LIVE.map((p) => ({ title: p.title, url: abs(`/blog/${p.slug}/`), published: p.published }))),
        faqNode(abs("/blog/"), BLOG_FAQS),
        breadcrumbNode(abs("/blog/"), [{ name: "Home", url: abs("/") }, { name: "Guides" }]),
      )} />
      <Crumbs items={[["Guides"]]} />
      <PHero lab="Guides · Written by a dentist" h1={["Dental questions, answered ", "plainly", "."]} lead={`Clear, careful guides to the questions patients ask most at Ritual Dentistry, written and reviewed by ${site.doctor.name}. No jargon, no sales lines, and every guide lists the sources it relies on. New guides are being written now; until they are live, you can ask your question directly on WhatsApp.`} img="/img/consult.webp" alt="Consultation room at Ritual Dentistry where treatment is explained" icon="s-plan" book={ASK}
        facts={[{ dt: "Written by", dd: site.doctor.name }, { dt: "Topics", dd: `${TOPICS.length} care areas` }, { dt: "Every guide", dd: "Sources listed" }, { dt: "Reviewed", dd: "At least yearly" }]} />

      <section className="band alt g" id="guides">
        <div className="w">
          <Head lab="Browse by topic" h={["What we are ", "writing", "."]} lead={LIVE.length ? "Live guides appear first. Topics still in writing are marked, with a quick way to ask your question now." : "The first guides are in writing. Each card shows what the guide will cover; tap 'Ask now instead' if you would rather not wait."} />
          <BlogGrid posts={LIVE} topics={TOPICS} />
        </div>
      </section>

      <section className="band g" id="promise">
        <div className="w">
          <Head lab="How every guide is made" h={["Four rules we ", "write", " by."]} />
          <div className="nstrip">
            <div className="rv"><b data-count="1" data-pad="2">01</b><p><strong>Start with your question.</strong> Topics come from what patients actually ask in the chair and on WhatsApp.</p></div>
            <div className="rv"><b data-count="2" data-pad="2">02</b><p><strong>Check the evidence.</strong> Facts are checked against national health services, dental bodies and research reviews.</p></div>
            <div className="rv"><b data-count="3" data-pad="2">03</b><p><strong>Say it plainly.</strong> Short sentences, everyday words, and every dental term explained the first time.</p></div>
            <div className="rv"><b data-count="4" data-pad="2">04</b><p><strong>Review it.</strong> Dr. Smita reviews each guide before it goes live and again when guidance changes.</p></div>
          </div>
        </div>
      </section>

      <Guide lab="Reading health information online" h={["How to use these ", "guides", " well."]} lead="A short note on what our guides can and cannot do, and how to judge dental information wherever you find it."
        intro="Searching for answers before a dental visit is natural. The internet can help you understand a problem and prepare good questions, but it can also worry or mislead. These notes explain how the guides on this page are written, how to read them, and how to judge other dental information you come across."
        sections={[
          { id: "what", h: "What these guides are for", body: [
            "Each guide explains one common question in depth: what is happening, what the options are, what treatment is like and how to look after your teeth afterwards. They are written so you can arrive at an appointment understanding the basics, ready to discuss what applies to you.",
            "A guide cannot examine your mouth. Two people with the same symptom can need very different care, and only an examination, sometimes with X-rays, can tell which applies. Treat the guides as preparation for a conversation, not a substitute for one.",
            { note: "If you have facial swelling with fever, or trouble swallowing or breathing, do not read further. Call 108 or 112 now." },
          ] },
          { id: "how", h: "How our guides are written", body: [
            "Topics come from real questions patients ask at the clinic. Each guide follows the same structure: a short summary for skimmers, a plain explanation of the problem, the signs to watch for, how it is diagnosed, every reasonable option including waiting, what treatment involves, aftercare and prevention, and answers to common questions.",
            "Facts are checked against reputable sources such as national health services, professional dental associations and peer-reviewed research reviews. Those sources are listed at the end of every guide, so you can read further. Dr. Smita Saraf reviews each guide before it goes live, and the review date is shown at the top.",
            { ul: ["No testimonials or before and after photos", "No prices or offers, since costs depend on an examination", "No promises of results", "Plain language, with dental terms explained"] },
          ] },
          { id: "judge", h: "Judging dental information elsewhere", body: [
            "Not everything online is written to inform. Some content is written mainly to sell a product or treatment. A few questions help you tell the difference.",
            { h: "Who wrote it?" },
            "Look for a named author with relevant qualifications, and a date showing when it was written or reviewed. Dental guidance changes, so older articles may be out of date.",
            { h: "Where do the facts come from?" },
            "Trustworthy articles link to their sources. Be wary of claims with no evidence behind them, or that rely on a single study or a personal story.",
            { h: "Does it sound too good to be true?" },
            "Words like 'instant', 'permanent' or 'no side effects' are warning signs. Real treatments have trade-offs, and honest information explains them.",
          ] },
          { id: "prepare", h: "Turning reading into good questions", body: [
            "The most useful thing to bring from any article is a list of questions. Write down what you have read that seems to apply to you, and what you are unsure about. At your visit, ask how your situation compares, what the options are for you specifically, and what would happen if you waited.",
            "If something you read worries you, say so. A good dentist would rather explain than have you leave with an unanswered fear.",
          ] },
          { id: "suggest", h: "Suggest a topic", body: [
            "If there is a question you would like answered in a future guide, send it on WhatsApp. Questions that many people share are the ones we write about first. Please do not include personal medical details in topic suggestions.",
          ] },
          { id: "rules", h: "Why you will not find prices or reviews here", body: [
            "Dental guidance in India asks clinics to inform rather than advertise. That is why these guides do not quote prices, publish testimonials or show before and after photos. Prices depend on what an examination finds, and another person's experience may not reflect your own situation.",
            "Instead, each guide tries to give you what is genuinely useful before a visit: an honest explanation of the options, what each involves, and the questions worth asking. Costs are always given in writing after an examination, before any treatment begins.",
          ] },
          { id: "updates", h: "Keeping guides up to date", body: [
            "Dental knowledge moves on. Materials improve, research clarifies what works, and professional guidance changes. Each guide shows the date it was last reviewed, and every guide is checked at least once a year. If something important changes sooner, the guide is updated and the review date changes with it.",
            "If you notice something that looks out of date or unclear, please tell us on WhatsApp. Corrections are made promptly, and suggestions from readers help make every guide clearer for the next person who reads it.",
          ] },
        ]} />

      <Faq alt h={["About our ", "guides", "."]} ask={ASK} items={BLOG_FAQS} />

      <Cta lab="Rather ask than read?" h={["Ask Dr. Smita's ", "team", "."]} p="Message us with your question. For anything that needs an examination, the clinic will suggest booking a visit." book={ASK} />
      <PageFx />
    </main>
  );
}
