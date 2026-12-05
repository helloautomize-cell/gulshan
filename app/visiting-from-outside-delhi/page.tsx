import type { Metadata } from "next";
import { site } from "@/lib/site-config";
import PageFx from "@/components/PageFx";
import { Aftercare } from "@/components/treatment/Interactive";
import { Crumbs, Head, PHero, Guide, Faq, Cta, Tick } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { IDS, breadcrumbNode, faqNode, graph, ref, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Visiting Ritual Dentistry From Outside Delhi",
  description: "Travelling to Ritual Dentistry in Pitampura from Gurugram, Noida, Ghaziabad, Faridabad, Sonipat or further away: how treatment is planned around your trips, what to send in advance and how many visits to expect.",
  path: "/visiting-from-outside-delhi/",
  fallbacks: ["Visiting From Outside Delhi"],
});

const BOOK = "Hello Ritual Dentistry, I am travelling from outside Delhi and would like to plan a visit.";
const Line = () => <svg className="rl-line" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 40 C60 10 120 56 180 30 S270 20 320 34" /></svg>;

export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        webpageNode({ url: abs("/visiting-from-outside-delhi/"), name: "Visiting Ritual Dentistry from outside Delhi", description: "How dental treatment at Ritual Dentistry is planned for patients travelling from outside Delhi.", extra: { mainEntity: ref(IDS.clinic) } }),
        faqNode(abs("/visiting-from-outside-delhi/"), [
          { q: "Can you plan my treatment before I travel?", a: "Not fully. A diagnosis needs an examination. But a message in advance lets the clinic prepare and tell you what the first visit can include." },
          { q: "How many trips will I need?", a: "It depends on the treatment. Simple care may need one trip; crowns and veneers usually two; implants and full mouth work several over months." },
          { q: "Can several treatments be done in one day?", a: "Often, yes, if it is safe and comfortable for you. Longer appointments can be arranged for patients who travel." },
          { q: "What if a temporary breaks when I am home?", a: "Message the clinic. A local dentist can usually re-cement or repair a temporary, and the clinic can explain what was done." },
          { q: "Do you see patients from outside India?", a: "Yes. The same planning applies. Allow enough time in Delhi for healing and lab steps, and discuss your dates before booking flights." },
        ]),
        breadcrumbNode(abs("/visiting-from-outside-delhi/"), [{ name: "Home", url: abs("/") }, { name: "Plan your visit", url: abs("/plan-your-visit/") }, { name: "From outside Delhi" }]),
      )} />
      <Crumbs items={[["Plan your visit", "/plan-your-visit/"], ["From outside Delhi"]]} />
      <PHero lab="Travelling to us" h1={["Coming from further away? We plan around your ", "trips", "."]} lead="Patients travel to Ritual Dentistry from across the NCR and beyond, often for implants, full mouth rehabilitation or a smile makeover. When you are travelling, every visit should count. We plan the sequence of treatment around fewer, well-prepared trips, and tell you honestly which steps need time between them." img="/img/lounge.webp" alt="Lounge seating at Ritual Dentistry" icon="t-full" book={BOOK}
        facts={[{ dt: "Before you travel", dd: "Plan by WhatsApp" }, { dt: "Visits", dd: "Grouped where safe" }, { dt: "Between trips", dd: "Temporaries and check-ins" }, { dt: "Nearest metro", dd: site.metro[0].name }]} />

      <section className="band alt g" id="routes">
        <div className="w">
          <Head lab="Getting to Pitampura" h={["From around the ", "NCR", "."]} lead="Travel times vary a lot with traffic. Metro is often the most predictable option at peak hours." />
          <div className="routes">
            <div className="route rv"><span className="lab">Gurugram and South Delhi</span><b>Yellow Line, then change</b><p>Take the Yellow Line north and change for the Pink or Red Line towards {site.metro[0].name} or {site.metro[1].name}. By car, allow extra time for the Ring Road.</p><Line /></div>
            <div className="route rv"><span className="lab">Noida and Ghaziabad</span><b>Blue or Red Line</b><p>From Noida, take the Blue Line to Rajouri Garden and change to the Pink Line for {site.metro[0].name}. From Ghaziabad, the Red Line runs directly to {site.metro[1].name}.</p><Line /></div>
            <div className="route rv"><span className="lab">Sonipat, Panipat and Haryana</span><b>By road, via GT Karnal Road</b><p>North-west Delhi is easily reached by road from Haryana. Search for Ritual Dentistry in Google Maps; Ram Mandir is the local landmark.</p><Line /></div>
          </div>
        </div>
      </section>

      <section className="band g" id="plan">
        <div className="w">
          <Head lab="How a travel plan works" h={["Five steps, ", "fewer", " trips."]} lead="Slide along to see how treatment is organised for patients who travel." />
          <div className="ac rv">
            <Aftercare steps={[
              ["Before you travel", "Tell us what you need.", "Message the clinic with a short description and, if you have them, recent X-rays. The team tells you what the first visit can realistically include."],
              ["First trip", "Records and a plan.", "Examination, X-rays, photos and scans in one visit. Where it is safe and you are prepared, simple treatment can sometimes start the same day."],
              ["Written plan", "Trips mapped out.", "You receive the plan with each step grouped into trips, the time needed between them and what happens if a trip has to move."],
              ["Between trips", "Healing and check-ins.", "Temporaries keep you comfortable while gums, bone or the bite settle. You can message the clinic with questions."],
              ["Final trip", "Finish and review.", "Final restorations are fitted and checked. Follow-up can often be combined with your local dentist for routine care."],
            ]} />
            <aside className="ac-call">
              <span className="lab">Send before your first trip</span>
              <Tick items={["Recent X-rays or scans, if you have them", "A short note of your main concern", "Medicines and medical conditions", "The dates you can travel"]} />
              <p className="sm" style={{ margin: 0 }}>Please do not send detailed medical records over WhatsApp. Bring originals to your visit.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="band alt g" id="what">
        <div className="w">
          <Head lab="What can be grouped" h={["Some steps can be ", "combined", ". Some need time."]} lead="An honest guide to which treatments fit into fewer trips. Your own plan depends on your examination." />
          <div className="crow">
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#t-clean" /></svg><h3>Often one trip</h3><p>Check-ups, cleaning, simple fillings, composite bonding and whitening assessments can usually be completed in a single visit or two close together.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#t-crown" /></svg><h3>Usually two trips</h3><p>Root canal treatment with a crown, veneers and some bridges need a second visit for lab-made work, often a week or two later.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#t-imp" /></svg><h3>Several months</h3><p>Implants, braces and full mouth rehabilitation need healing or movement time between stages. These are planned as a series of trips.</p></article>
          </div>
        </div>
      </section>

      <Guide alt={false} lab="Planning from a distance" h={["A practical guide for ", "travelling", " patients."]} lead="How to get the most out of each trip, and what to expect between them."
        intro="Travelling for dental treatment takes time and planning, whether you are coming across the NCR or from another city. The good news is that most treatment can be organised to make each trip worthwhile. This guide explains how Ritual Dentistry plans care for patients who travel, what can and cannot be rushed, and how to stay comfortable between visits."
        sections={[
          { id: "why", h: "Why patients travel to us", body: [
            "Patients usually travel for planned, longer treatments: full mouth rehabilitation, which is Dr. Smita's special focus, implants, smile makeovers or a second opinion on a complex plan. Some are former Pitampura residents who moved but prefer to continue with a dentist they know. Others have family in the area and combine visits.",
            "Whatever the reason, the approach is the same as for every patient: listen first, examine carefully, explain the options and plan in writing. The only difference is that the plan is also built around your travel dates.",
          ] },
          { id: "before", h: "Before your first trip", body: [
            "A short WhatsApp message before you travel helps the clinic prepare. Describe your main concern, mention any treatment you have already had, and say which dates you can travel. If you have recent X-rays or a scan, mention them; the team will tell you whether to bring them.",
            "The clinic cannot diagnose or plan treatment from messages alone. But a little information in advance means the first visit can be organised efficiently, with time set aside for records and a longer consultation if needed.",
            { note: "Ask for a longer first appointment if you are travelling. It allows time for examination, X-rays, photos, scans and a full discussion in one visit." },
          ] },
          { id: "sequence", h: "How treatment is sequenced around trips", body: [
            "Treatment has its own rhythm. Some steps can be grouped into one long visit; others need time between them for healing, lab work or teeth to move. The plan you receive groups steps into trips and explains the waiting time between each.",
            { ul: ["Grouping: several fillings or a cleaning and a filling can often be done in one sitting", "Lab time: crowns, veneers and bridges usually need about one to two weeks between preparation and fitting", "Healing time: implants typically need around three to six months for the bone to bond before the crown", "Movement time: braces and aligners need regular reviews, some of which may be possible remotely or with a local dentist"] },
            "Where it is safe, longer appointments can reduce the number of trips. Where it is not, the plan says so clearly, so there are no surprises.",
          ] },
          { id: "between", h: "Between trips", body: [
            "Temporary crowns, bridges or dentures keep you comfortable and able to eat and smile between stages. You will be given written care instructions, and you can message the clinic if something feels wrong.",
            "If a temporary comes loose or a problem arises while you are at home, a local dentist can usually help in the short term. The clinic can explain what was done, so they understand the plan.",
          ] },
          { id: "stay", h: "Staying nearby", body: [
            "If your visits are long or on consecutive days, staying in the area can make things easier. Pitampura, Netaji Subhash Place and Rohini have a range of hotels and guest houses, many close to the metro. Choose somewhere with easy access to the Pink or Red Line, and allow time for traffic if you are coming by road.",
          ] },
          { id: "local", h: "Working with your local dentist", body: [
            "After treatment, routine check-ups and cleaning can often be done by a dentist near your home, with periodic reviews at Ritual Dentistry for complex work such as implants or full mouth rehabilitation. On request, the clinic can provide a summary of treatment for your local dentist.",
          ] },
          { id: "costs", h: "Estimates for multi-trip plans", body: [
            "Your written plan lists each phase with its cost, so you can see what each trip involves before you commit to travelling. If the plan changes along the way, for example because healing takes longer than expected, the change is explained and agreed with you before anything else is done.",
          ] },
          { id: "after-travel", h: "Travelling after treatment", body: [
            "Most people can travel home the same day after routine treatment. After an extraction, implant placement or a long session, it is wise to avoid a long drive alone if you feel tired, and to plan a quiet evening. Keep your aftercare instructions and painkillers to hand, and message the clinic if anything worries you on the way home.",
          ] },
          { id: "timing", h: "Choosing when to travel", body: [
            "Weekday mornings are usually the quietest time at the clinic and make it easier to schedule a longer appointment. If you can only travel at weekends, Saturdays are open as usual and Sundays are by appointment, so mention your dates early.",
            "Try not to plan a major treatment step right before an important event, a long flight or a busy work week. Allow a day or two afterwards in case you feel tender or tired. For implant or surgical stages, avoid flying for a short time if Dr. Smita advises it, and keep the follow-up review in your travel plans.",
          ] },
        ]} />

      <Faq alt h={["Travel ", "questions", "."]} ask={BOOK} items={[
        { q: "Can you plan my treatment before I travel?", a: "Not fully. A diagnosis needs an examination. But a message in advance lets the clinic prepare and tell you what the first visit can include." },
        { q: "How many trips will I need?", a: "It depends on the treatment. Simple care may need one trip; crowns and veneers usually two; implants and full mouth work several over months." },
        { q: "Can several treatments be done in one day?", a: "Often, yes, if it is safe and comfortable for you. Longer appointments can be arranged for patients who travel." },
        { q: "What if a temporary breaks when I am home?", a: "Message the clinic. A local dentist can usually re-cement or repair a temporary, and the clinic can explain what was done." },
        { q: "Do you see patients from outside India?", a: "Yes. The same planning applies. Allow enough time in Delhi for healing and lab steps, and discuss your dates before booking flights." },
        { q: "Is the clinic near a metro station?", a: `Yes. ${site.metro[0].name} on the ${site.metro[0].line} is ${site.metro[0].km} away, and ${site.metro[1].name} on the ${site.metro[1].line} is ${site.metro[1].km} away.` },
      ]} />

      <Cta lab="Travelling to us?" h={["Plan your ", "first", " trip."]} p="Message us with what you need and the dates you can travel. The clinic will suggest what the first visit can include." book={BOOK} />
      <PageFx />
    </main>
  );
}
