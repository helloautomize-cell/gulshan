import type { Metadata } from "next";
import { site } from "@/lib/site-config";
import Cf from "@/components/Cf";
import PageFx from "@/components/PageFx";
import Tour from "@/components/page/Tour";
import Visit from "@/components/home/Visit";
import { Rooms, Aftercare } from "@/components/treatment/Interactive";
import { Gallery, Crumbs, Head, PHero, Guide, Faq, Cta, Tick } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { IDS, breadcrumbNode, faqNode, graph, ref, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Plan Your Visit: Directions, Metro and Hours",
  description: "How to reach Ritual Dentistry in Pitampura, Delhi: nearest metro stations, landmarks, parking, opening hours, what to bring and what happens at your first visit.",
  path: "/plan-your-visit/",
});

const BOOK = "Hello Ritual Dentistry, I would like to book my first visit.";
const Line = () => <svg className="rl-line" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 40 C60 10 120 56 180 30 S270 20 320 34" /></svg>;

export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        webpageNode({ url: abs("/plan-your-visit/"), name: "Plan your visit to Ritual Dentistry", description: "Directions, metro routes, opening hours and first-visit guidance for Ritual Dentistry in Pitampura.", extra: { mainEntity: ref(IDS.clinic) } }),
        faqNode(abs("/plan-your-visit/"), [
          { q: "Which metro station is closest?", a: `${site.metro[0].name} on the ${site.metro[0].line}, ${site.metro[0].km} away. ${site.metro[1].name} on the ${site.metro[1].line} is ${site.metro[1].km} away.` },
          { q: "Is the clinic wheelchair accessible?", a: "The clinic is on the 2nd floor. Please call before your visit so the team can explain access and help plan your arrival." },
          { q: "How long is the first visit?", a: "Usually 30 to 45 minutes, including the conversation, examination and any X-rays." },
          { q: "Can someone come in with me?", a: "Yes. A family member or friend is welcome, and a parent always stays with children." },
          { q: "Do I need to fast before my visit?", a: "No. Eat normally and brush your teeth before you come. You will be told in advance if a particular treatment needs any preparation." },
        ]),
        breadcrumbNode(abs("/plan-your-visit/"), [{ name: "Home", url: abs("/") }, { name: "Plan your visit" }]),
      )} />
      <Crumbs items={[["Plan your visit"]]} />
      <PHero lab="Your visit · Pitampura, Delhi" h1={["Getting here, and feeling at ", "home", " when you arrive."]} lead={`Ritual Dentistry is on the 2nd floor of A-11, Maharana Pratap Enclave in Pitampura, near Ram Mandir. It is about a kilometre from ${site.metro[0].name} Metro on the ${site.metro[0].line}. This page covers directions, parking, hours and exactly what happens at your first visit.`} img="/img/exterior.webp" alt="The building entrance at Ritual Dentistry, Pitampura" icon="s-chair" book={BOOK}
        facts={[{ dt: "Floor", dd: "2nd floor, A-11" }, { dt: "Nearest metro", dd: `${site.metro[0].name}, ${site.metro[0].km}` }, { dt: "Hours", dd: "Mon to Sat, 10 to 8" }, { dt: "Sunday", dd: "By appointment" }]} />

      <section className="band alt g" id="routes">
        <div className="w">
          <Head lab="Three ways to arrive" h={["Metro, car or ", "auto", "."]} lead="Distances are approximate. Allow extra time at peak hours, especially in the evening." />
          <div className="routes">
            <div className="route rv"><span className="lab">Pink Line</span><b>{site.metro[0].name} Metro</b><p>{site.metro[0].km} away. Take an e-rickshaw or auto towards Maharana Pratap Enclave and ask for Ram Mandir; the clinic is close by.</p><Line /></div>
            <div className="route rv"><span className="lab">Red Line</span><b>{site.metro[1].name} Metro</b><p>{site.metro[1].km} away. A short auto ride through Pitampura. Ask for A-block, Maharana Pratap Enclave, near Ram Mandir.</p><Line /></div>
            <div className="route rv"><span className="lab">By car or cab</span><b>Ram Mandir landmark</b><p>Search for &quot;Ritual Dentistry&quot; in Google Maps. Parking is on the street nearby <Cf>CONFIRM parking</Cf>. Cab drivers know Ram Mandir well.</p><Line /></div>
          </div>
        </div>
      </section>

      <Visit />

      <section className="band g" id="rooms">
        <div className="w">
          <Head lab="A look inside" h={["Walk through the ", "clinic", " before you come."]} lead="Knowing what a place looks like makes the first visit easier, especially for children and anxious patients." />
          <Rooms items={[
            { t: "01", room: "exterior", b: "The building", x: "A-11, Maharana Pratap Enclave. The clinic is on the 2nd floor." },
            { t: "02", room: "reception", b: "Reception", x: "Check in, a short form, and any questions about your visit." },
            { t: "03", room: "waiting", b: "Waiting area", x: "A quiet place to sit. Appointments are spaced to keep waits short." },
            { t: "04", room: "consult", b: "Consultation room", x: "Where you talk with Dr. Smita and see your X-rays on screen." },
            { t: "05", room: "operatory", b: "Treatment room", x: "Examinations and treatment, with a clear view of the screen." },
          ]} />
          <Tour cap="Fifteen seconds inside: the two treatment rooms and the X-ray room" />
        </div>
      </section>

      <Gallery alt lab="More of the space" h={["Calm rooms, ", "real", " photos."]} lead="Every photo here was taken at the clinic." items={[
        { img: "/img/reception-lounge.webp", alt: "Reception desk and blue sofas in the lounge", cap: "Reception and lounge" },
        { img: "/img/corridor.webp", alt: "Corridor with frosted glass treatment rooms", cap: "Corridor to the treatment rooms" },
        { img: "/img/waiting.webp", alt: "Waiting area with teal sofas and wall lettering", cap: "Waiting area" },
        { img: "/img/cabin.webp", alt: "Consultation cabin with desk and screen", cap: "Consultation cabin" },
        { ph: "The building entrance and staircase from the street", cap: "Coming soon" },
      ]} />

      <section className="band g" id="day">
        <div className="w">
          <Head lab="Your first visit" h={["What happens, ", "minute", " by minute."]} lead="Slide along to see a typical first visit for a new adult patient." />
          <div className="ac rv">
            <Aftercare steps={[
              ["10 minutes before", "Arrive and settle.", "Check in at reception and fill in a short health form. Tell the team if you are nervous, so they can let Dr. Smita know."],
              ["First 10 minutes", "You talk.", "Dr. Smita asks what brought you in, what you have noticed and what you would like. No instruments yet."],
              ["Next 15 minutes", "A careful examination.", "Teeth, gums, bite, jaw and the soft tissues of the mouth. Digital X-rays only if they will change a decision."],
              ["Next 10 minutes", "See what we see.", "Photos and X-rays explained on screen, in plain language. You can ask anything."],
              ["Before you leave", "A clear next step.", "If treatment is needed, the options and costs are given in writing. Book the next visit only when you are ready."],
            ]} />
            <aside className="ac-call">
              <span className="lab">Bring with you</span>
              <Tick items={["Old X-rays, scans or reports", "A list of medicines you take", "Details of any medical conditions", "Your questions, written down"]} />
              <a className="btn p" style={{ width: "100%", justifyContent: "space-between" }} href={site.phone.tel}>Call {site.phone.display}<span className="ic"><svg className="i"><use href="#i-ph" /></svg></span></a>
            </aside>
          </div>
        </div>
      </section>

      <Guide lab="Practical details" h={["Your visit, ", "answered", " in full."]} lead="Everything people usually ask before their first appointment."
        intro="A first dental visit is easier when the practical details are sorted in advance. This guide covers how to find the clinic, when to come, what the visit involves, how children and anxious patients are looked after, and what to expect after you leave."
        sections={[
          { id: "find", h: "Finding the clinic", body: [
            `The full address is ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pin}. Ram Mandir is the landmark most people use, and auto and e-rickshaw drivers in the area know it well. The clinic serves Pitampura and nearby areas such as Rohini, Shalimar Bagh, Netaji Subhash Place, Ashok Vihar and Prashant Vihar.`,
            "The easiest way to navigate is to search for Ritual Dentistry in Google Maps, or use the directions button on this page. If you get lost, call the clinic and the team will guide you.",
          ] },
          { id: "hours", h: "Opening hours, and when to come", body: [
            `The clinic is open ${site.hours.text}. Sundays are by appointment only. Evenings are popular with working patients and school children, so if you are flexible, a morning or early afternoon slot usually gives more choice.`,
            "For longer treatment visits, such as a root canal or a records appointment, the clinic will suggest a time of day that allows the visit to run without pressure.",
          ] },
          { id: "access", h: "Access and mobility", body: [
            "The clinic is on the 2nd floor. Please tell the team when booking if you use a wheelchair, walker or have difficulty with stairs, so arrangements can be explained in advance. A family member or carer is welcome to come with you.",
            { note: "Lift access and step-free entry are confirmed here once the clinic has checked the building details." },
            "If you have a hearing or visual impairment, or would find written instructions helpful, mention it when booking.",
          ] },
          { id: "children", h: "Bringing children", body: [
            "Children are welcome from their first tooth. A parent or guardian stays in the room for every visit. For a first visit, it helps to talk positively about the dentist at home, avoid words like 'hurt' or 'injection', and bring a favourite toy. Morning appointments often suit younger children, who tend to be less tired.",
          ] },
          { id: "nervous", h: "If you feel nervous", body: [
            "Many adults feel anxious about the dentist, often because of a bad experience years ago. Tell the team when you book or when you arrive. Dr. Smita will explain each step before it happens, check in with you often and agree a signal you can use to pause at any time.",
            { ul: ["Ask for a first visit that is only a conversation, if that helps", "Bring someone you trust", "Choose a quieter time of day", "Ask for breaks during longer treatment"] },
          ] },
          { id: "after", h: "After your visit", body: [
            "You leave with a clear next step: either a recall date for your next check-up, or a written plan with options and costs if treatment is needed. There is no pressure to decide on the day. Take the plan home, discuss it with family and message the clinic with any questions.",
            "If you have treatment, you will be given aftercare advice in writing and told who to contact if anything does not feel right.",
          ] },
          { id: "pay", h: "Payments and paperwork", body: [
            "Costs are always explained before treatment, and you receive the options in writing so there are no surprises on the day. Payment is usually made at the end of each visit for the treatment completed that day. Accepted payment methods are confirmed at reception.",
            "If you are claiming dental expenses through insurance or an employer scheme, ask the team for an itemised receipt and any treatment notes your provider requires.",
          ] },
          { id: "hygiene", h: "Hygiene and safety at the clinic", body: [
            "Instruments are cleaned and sterilised between every patient, surfaces in the treatment room are disinfected after each appointment, and single-use items are used where appropriate. Digital X-rays are used, which need a lower radiation dose than older film, and are only taken when they will change a decision.",
            "Before any treatment, your medical history and medicines are reviewed, because conditions such as diabetes, heart problems or pregnancy, and medicines such as blood thinners, can change how care is planned. Please tell the team about any changes at each visit.",
          ] },
          { id: "areas", h: "Areas we serve", body: [
            "Most patients come from Pitampura and the neighbouring areas of north-west Delhi, including Rohini, Shalimar Bagh, Netaji Subhash Place, Ashok Vihar, Prashant Vihar, Saraswati Vihar, Kohat Enclave and Shakurpur. Patients also travel from across the NCR for planned treatment. If you are coming from further away, our guide for visitors from outside Delhi explains how treatment is planned around fewer trips.",
          ] },
          { id: "follow", h: "Staying in touch between visits", body: [
            "Once you are a patient, the same WhatsApp number is the easiest way to reach the clinic: to confirm or move an appointment, ask a quick question about aftercare, or check when your next recall is due. The team replies during opening hours.",
            "For anything that needs to be seen, such as a swelling, a broken tooth or pain that is getting worse, the team will suggest coming in rather than trying to assess it over messages. Please keep messages to practical details and bring reports or X-rays in person.",
            "Recall reminders are sent when your next check-up or cleaning is due, usually every six months, though some people need visits more or less often depending on their gums and teeth.",
          ] },
        ]} />

      <Faq h={["Visit ", "questions", "."]} ask={BOOK} items={[
        { q: "Which metro station is closest?", a: `${site.metro[0].name} on the ${site.metro[0].line}, ${site.metro[0].km} away. ${site.metro[1].name} on the ${site.metro[1].line} is ${site.metro[1].km} away.` },
        { q: "Is there parking?", a: <>Street parking is usually available nearby. <Cf>CONFIRM parking details</Cf></> },
        { q: "Is the clinic wheelchair accessible?", a: "The clinic is on the 2nd floor. Please call before your visit so the team can explain access and help plan your arrival." },
        { q: "How long is the first visit?", a: "Usually 30 to 45 minutes, including the conversation, examination and any X-rays." },
        { q: "Can someone come in with me?", a: "Yes. A family member or friend is welcome, and a parent always stays with children." },
        { q: "Do I need to fast before my visit?", a: "No. Eat normally and brush your teeth before you come. You will be told in advance if a particular treatment needs any preparation." },
      ]} />

      <Cta alt lab="Ready when you are" h={["Book your ", "first", " visit."]} p="Message us with what you need and a time that suits you. The clinic will confirm your appointment and send the details." book={BOOK} />
      <PageFx />
    </main>
  );
}
