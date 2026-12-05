import type { Metadata } from "next";
import { site } from "@/lib/site-config";
import { TREATMENTS, href } from "@/lib/treatments";
import PageFx from "@/components/PageFx";
import HubGrid from "@/components/page/HubGrid";
import { Crumbs, Head, PHero, Guide, Faq, Cta } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { breadcrumbNode, collectionNode, faqNode, graph } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Dental Treatments in Pitampura, Delhi",
  description: "All 13 treatments at Ritual Dentistry, Pitampura: check-ups, cleaning, gum care, root canals, crowns, implants, braces, kids dentistry, whitening, cosmetic care and full mouth rehabilitation.",
  path: "/treatments/",
});

const BOOK = "Hello Ritual Dentistry, I am not sure which treatment I need. Can I book a check-up?";
const TREATMENT_FAQS = [
  { q: "I do not know what treatment I need. Where do I start?", a: "Book a check-up. Dr. Smita will listen, examine your teeth and explain what she finds and the options, in plain language, before anything is decided." },
  { q: "Do you offer all of these treatments at the clinic?", a: "Yes, all 13 treatments on this page are offered at the Pitampura clinic. If a case needs a specialist, we will explain why and arrange a referral." },
  { q: "Will I know the cost before treatment?", a: "Yes. Every option is given with its expected visits and cost in writing, before you agree to anything." },
  { q: "Can treatment be done in stages?", a: "Yes. Larger plans are often split into phases to suit your time and budget, with each phase complete on its own." },
  { q: "Do you see children?", a: "Yes. Children are welcome from their first tooth, with a parent in the room for every visit." },
  { q: "How do I book?", a: "Message the clinic on WhatsApp or call during opening hours. The team will confirm a time that suits you." },
];


export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        collectionNode({
          url: abs("/treatments/"),
          name: "Dental treatments at Ritual Dentistry",
          description: "All 13 dental treatments offered at Ritual Dentistry in Pitampura, Delhi.",
          items: TREATMENTS.map((t) => ({ name: t.name, url: abs(href(t.slug)) })),
        }),
        faqNode(abs("/treatments/"), TREATMENT_FAQS),
        breadcrumbNode(abs("/treatments/"), [{ name: "Home", url: abs("/") }, { name: "Treatments" }]),
      )} />
      <Crumbs items={[["Treatments"]]} />
      <PHero lab="Treatments · Pitampura, Delhi" h1={["Thirteen treatments, one ", "careful", " way of working."]} lead="From a first check-up to rebuilding a whole mouth, every treatment at Ritual Dentistry follows the same rhythm: listen first, examine carefully, explain the options in plain language and put the plan in writing before anything begins. Use this page to find what you need, or start with what is bothering you." img="/img/operatory.webp" alt="Treatment room at Ritual Dentistry" icon="t-gen" book={BOOK}
        facts={[{ dt: "Treatments", dd: "13 under one roof" }, { dt: "Every plan", dd: "Written first" }, { dt: "Hours", dd: "Mon to Sat, 10 to 8" }, { dt: "Booking", dd: "WhatsApp or call" }]} />

      <section className="band alt g" id="all">
        <div className="w">
          <Head lab="Browse by care area" h={["Find your ", "treatment", "."]} lead="Filter by what you need. Each card shows what people usually come in with and the usual path through treatment. Every guide is written and reviewed by Dr. Smita Saraf." />
          <HubGrid />
        </div>
      </section>

      <section className="band g" id="numbers">
        <div className="w">
          <Head lab="How every treatment works here" h={["The same four ", "promises", ", every time."]} />
          <div className="nstrip">
            <div className="rv"><b data-count="1" data-pad="2">01</b><p><strong>You talk first.</strong> The first part of every visit is yours, to explain what you feel and what you would like.</p></div>
            <div className="rv"><b data-count="2" data-pad="2">02</b><p><strong>We show you.</strong> Photos and X-rays of your own teeth, explained on screen, so you see what we see.</p></div>
            <div className="rv"><b data-count="3" data-pad="2">03</b><p><strong>Options in writing.</strong> Each option with its visits, likely outcome and cost, before you agree to anything.</p></div>
            <div className="rv"><b data-count="4" data-pad="2">04</b><p><strong>Your pace.</strong> Nothing starts until you are ready, and staged plans are always possible.</p></div>
          </div>
        </div>
      </section>

      <Guide lab="Not sure where to start?" h={["How to choose the right ", "treatment", "."]} lead={`A short guide by ${site.doctor.name} to the main areas of care, and how they fit together.`}
        intro="Most people do not arrive knowing the name of the treatment they need. They arrive with a feeling: a tooth that hurts with cold, gums that bleed, a gap they dislike, or a sense that their teeth are wearing down. That is the right place to start. This guide explains how the treatments on this page relate to each other, so the options make sense before your visit."
        sections={[
          { id: "everyday", h: "Everyday care: the foundation", body: [
            "Check-ups, professional cleaning and gum care keep most problems small. A check-up looks at every tooth, the gums, the bite and the soft tissues of the mouth, with X-rays when they are needed. Cleaning removes hardened tartar that brushing cannot shift. Gum treatment deals with bleeding, swelling and gums pulling back before they loosen teeth.",
            "Even if you are here for something else, such as whitening or an implant, healthy teeth and gums come first. Treatment placed on unhealthy foundations does not last as long.",
          ] },
          { id: "saving", h: "Saving teeth: root canals and crowns", body: [
            "When decay or a crack reaches the nerve inside a tooth, root canal treatment cleans and seals the inside so the tooth can stay. Back teeth that have had a root canal, or teeth with very large fillings, are then usually protected with a crown, a cap that covers and strengthens the tooth.",
            "Keeping your own tooth is generally preferred when it can be restored well. Your natural root keeps the bone around it healthy, and you avoid the extra steps of replacing a tooth.",
          ] },
          { id: "replacing", h: "Replacing teeth: implants, surgery and full mouth care", body: [
            "Sometimes a tooth cannot be saved, or is already missing. Oral surgery covers careful extractions, including wisdom teeth. Dental implants replace a missing root with a titanium post and a crown on top. When many teeth are worn, broken or missing, full mouth rehabilitation plans the whole bite as one staged sequence. This is Dr. Smita's special focus.",
            { note: "A missing tooth is not only a gap. Neighbouring teeth can drift and the bone where the root was slowly shrinks, so it is worth discussing replacement options early." },
          ] },
          { id: "straight", h: "Straighter teeth and children", body: [
            "Braces and clear aligners move teeth slowly into a healthier position. They suit adults as well as children, as long as the gums and bone are healthy. For children, a bite check around age seven helps spot problems early, even though most treatment starts later.",
            "Kids dentistry covers first visits, check-ups, fluoride varnish, sealants and gentle fillings, with a parent in the room. The aim is a child who is comfortable at the dentist for life.",
          ] },
          { id: "appearance", h: "Appearance: whitening, cosmetic care and makeovers", body: [
            "Whitening lightens the natural shade of healthy teeth. Composite bonding and veneers change the shape, length or colour of front teeth. A smile makeover combines several of these, sometimes with straightening, in a planned order that keeps as much natural tooth as possible.",
            "Every cosmetic plan starts with a check-up and a preview, so you can see and approve the result before anything is permanent.",
          ] },
          { id: "together", h: "When treatments work together", body: [
            "Many plans combine treatments. A typical example: a cleaning and gum care, then a root canal and crown on one tooth, and an implant where a tooth was lost years ago. Another: a few months of aligners, then whitening, then bonding on four front teeth.",
            "The order matters. Health comes first, then position, then colour, then shape. Your written plan sets out each step, why it is in that place and what it involves, so you can decide with all the information in front of you.",
            { ul: ["Pain or swelling: start with a check-up, usually the same week", "Bleeding gums: start with cleaning and a gum check", "Missing or broken teeth: start with an examination and X-rays", "Appearance: start with a consultation and photos"] },
          ] },
        ]} />

      <Faq h={["Treatment ", "questions", "."]} ask={BOOK} items={TREATMENT_FAQS} />

      <Cta alt lab="Still deciding?" h={["Start with a ", "check-up", "."]} p="Tell us what you are feeling or what you would like to change. The clinic will suggest where to start and confirm a time." book={BOOK} />
      <PageFx />
    </main>
  );
}
