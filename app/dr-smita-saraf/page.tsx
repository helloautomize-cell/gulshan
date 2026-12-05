import type { Metadata } from "next";
import Link from "next/link";
import { bySlug, href } from "@/lib/treatments";
import Cf from "@/components/Cf";
import PageFx from "@/components/PageFx";
import Doctor from "@/components/home/Doctor";
import { Rooms, RelatedTrack } from "@/components/treatment/Interactive";
import { Gallery, Crumbs, Head, PHero, Guide, Faq, Cta } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { IDS, breadcrumbNode, faqNode, graph, ref, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Dr. Smita Saraf, Dentist in Pitampura",
  description: "Meet Dr. Smita Saraf, founder of Ritual Dentistry in Pitampura, Delhi. Her approach to care, her special focus on full mouth rehabilitation, implants and smile design, and what a visit with her is like.",
  path: "/dr-smita-saraf/",
});

const BOOK = "Hello Ritual Dentistry, I would like to book a consultation with Dr. Smita.";
const DOCTOR_FAQS = [
  { q: "Will I see Dr. Smita herself?", a: "Consultations and treatment plans are led by Dr. Smita. If a visiting specialist is involved in your care, you will be told in advance." },
  { q: "What is Dr. Smita's special focus?", a: "Full mouth rehabilitation, along with implants and smile design. She also provides everyday care for families." },
  { q: "Which languages does she speak?", a: "Hindi and English. Explanations are given in whichever you are more comfortable with." },
  { q: "Does she treat children?", a: "Yes. Children are welcome from their first tooth, with a parent in the room for every visit." },
  { q: "I am nervous about dentists. Can I tell her?", a: "Please do. Mention it when you book or at the start of your visit. You can agree a signal to pause, and nothing starts until you are ready." },
  { q: "Can I get a second opinion on a plan from another clinic?", a: "Yes. Bring your X-rays and the plan you were given. Dr. Smita will examine you and explain her view honestly." },
];

const FOCUS: [string, string][] = [
  ["full-mouth-rehabilitation-pitampura", "Her special focus: the whole bite, planned as one."],
  ["dental-implants-pitampura", "Planned from scans, placed with care."],
  ["smile-makeover-pitampura", "Designed around your face, previewed first."],
  ["root-canal-treatment-pitampura", "Saving teeth before replacing them."],
  ["kids-dentistry-pitampura", "Gentle first visits for children."],
];
const RL: [string, string][] = [["#AD4426", "#fff"], ["#3A2A23", "#FBF1EA"], ["#F6EAE2", "#2B211D"], ["#FCE3D8", "#2B211D"], ["#E8744F", "#2B211D"]];

export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        webpageNode({
          url: abs("/dr-smita-saraf/"),
          name: "Dr. Smita Saraf, Dentist in Pitampura",
          description: "Profile of Dr. Smita Saraf, founder and dentist at Ritual Dentistry in Pitampura, Delhi.",
          type: "ProfilePage",
          image: abs("/img/dr-smita.webp"),
          extra: { mainEntity: ref(IDS.dentist) },
        }),
        faqNode(abs("/dr-smita-saraf/"), DOCTOR_FAQS),
        breadcrumbNode(abs("/dr-smita-saraf/"), [{ name: "Home", url: abs("/") }, { name: "Dr. Smita Saraf" }]),
      )} />
      <Crumbs items={[["Dr. Smita Saraf"]]} />
      <PHero lab="Meet your dentist" h1={["Dr. Smita Saraf, and why the first ten minutes are ", "yours", "."]} lead="Dr. Smita founded Ritual Dentistry so that families in Pitampura could have their teeth looked after without being hurried. She listens before deciding, explains with photos of your own teeth, and puts every plan in writing. Her special focus is full mouth rehabilitation, rebuilding worn, broken or missing teeth as one planned sequence." img="/img/dr-smita.webp" alt="Dr. Smita Saraf, founder of Ritual Dentistry" icon="t-smile" book={BOOK}
        facts={[{ dt: "Focus", dd: "Full mouth care" }, { dt: "Qualification", dd: "BDS, 2011" }, { dt: "Registration", dd: "DSDC A-14783" }, { dt: "Languages", dd: <>Hindi, English <Cf>CONFIRM</Cf></> }]} />

      <Doctor />

      <section className="band alt g" id="approach">
        <div className="w">
          <Head lab="How she works" h={["Six habits behind every ", "visit", "."]} lead="These are not slogans. They are the habits patients notice from their first appointment." />
          <div className="crow">
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-talk" /></svg><h3>Listen first</h3><p>Before any instrument, you explain what you feel and what worries you. Your words shape the examination.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-plan" /></svg><h3>Show, then explain</h3><p>Photos and X-rays of your own teeth on screen, explained in plain Hindi or English, with drawings when they help.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-chair" /></svg><h3>Keep what is yours</h3><p>A conservative approach: repair and keep natural teeth where that is sensible, and remove only what must go.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-cal" /></svg><h3>Plan the whole</h3><p>Look at the full mouth and bite, not just the tooth that hurts, so one repair does not create the next problem.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-msg" /></svg><h3>Write it down</h3><p>Options, visits and cost in writing, so you can think it over at home and discuss it with family.</p></article>
            <article className="rv"><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#s-fol" /></svg><h3>Follow up</h3><p>A recall date and a clear way to reach the clinic, so care continues after the treatment is done.</p></article>
          </div>
        </div>
      </section>

      <Gallery lab="At the clinic" h={["Dr. Smita, ", "at work", "."]} items={[
        { img: "/img/treating.webp", alt: "Dr. Smita Saraf examining a patient with her assistant", cap: "Every examination, unhurried" },
        { img: "/img/cabin.webp", alt: "Dr. Smita's consultation cabin", cap: "Her consultation cabin" },
        { img: "/img/team.webp", alt: "Dr. Smita Saraf with two members of her clinic team", cap: "Dr. Smita and the clinic team" },
        { img: "/img/lounge-certs.webp", alt: "Lounge with framed certificates on the wall", cap: "Certificates in the lounge" },
        { img: "/img/dr-xray-desk.webp", alt: "Dr. Smita at her desk with a panoramic X-ray on the screen", cap: "X-rays explained on screen" },
      ]} />

      <section className="band alt g" id="rooms">
        <div className="w">
          <Head lab="A first consultation" h={["Forty minutes with Dr. Smita, ", "room", " by room."]} lead="An example of a first visit for a new adult patient. Timings vary; nothing is rushed." />
          <Rooms items={[
            { t: "10:00", room: "reception", b: "Reception", x: "A short health form and a glass of water." },
            { t: "10:05", room: "consult", b: "Consultation room", x: "Your story, in your words. No instruments yet." },
            { t: "10:15", room: "operatory", b: "Treatment room", x: "Teeth, gums, bite and soft tissues examined." },
            { t: "10:25", room: "xray", b: "X-ray room", x: "Digital X-rays, only if they are needed." },
            { t: "10:30", room: "consult", b: "Consultation room", x: "Findings on screen, options and next steps." },
          ]} />
        </div>
      </section>

      <Guide alt={false} lab="In more detail" h={["Dr. Smita's ", "approach", " to dental care."]} lead="How she thinks about planning, explaining and treating, for patients who like to know who they are trusting."
        intro="Choosing a dentist is a decision about trust. You are letting someone work in a sensitive part of your body, often for treatment you cannot see. These notes explain how Dr. Smita Saraf approaches care at Ritual Dentistry, so you know what to expect before you walk in."
        sections={[
          { id: "why", h: "Why Ritual Dentistry began", body: [
            "Dr. Smita started Ritual Dentistry with a simple idea: dental care works well only when patients fully understand it. Many people arrive having been told they need treatment without being shown why, or after a hurried appointment where questions felt unwelcome. The clinic was set up to do the opposite.",
            "The name reflects that. A ritual is something done with care and attention, the same way each time. At the clinic that means the same calm sequence for every patient: listen, examine, explain, plan in writing, and treat only when you are ready.",
          ] },
          { id: "focus", h: "A special focus on full mouth rehabilitation", body: [
            "Full mouth rehabilitation means restoring many teeth and the bite together, as one planned sequence. It is used when teeth are worn by grinding or acid, when old fillings and crowns keep failing, or when several teeth are missing. It needs careful planning of how the jaws meet, how the teeth look, and the order of treatment.",
            "Dr. Smita has a special interest in this kind of planned, comprehensive work. The same thinking shapes smaller treatments too: before repairing one tooth, she considers how it fits with the rest of the mouth, so that a repair today does not lead to a new problem next year.",
            { note: "Dr. Smita holds a BDS degree, qualified in 2011, and is registered with the Delhi State Dental Council (Reg. No. A-14783). You are always welcome to ask about her training at your visit." },
          ] },
          { id: "explain", h: "Explaining before treating", body: [
            "Every examination ends with a conversation, not a sales pitch. Dr. Smita shows you photos and X-rays of your own teeth, points out what she sees, and explains what could happen if nothing is done. When there is more than one reasonable option, you see each one with its pros, cons, visits and cost.",
            "Patients are encouraged to take the written plan home, discuss it with family and come back with questions. A good plan is one you understand well enough to explain to someone else.",
          ] },
          { id: "conservative", h: "A conservative approach", body: [
            "Natural teeth are worth keeping when they can be restored well. That means treating decay early with smaller fillings, saving teeth with root canal treatment when the tooth can be restored, choosing onlays or bonding over full crowns when they are enough, and straightening teeth rather than covering them where that suits the case.",
            "Being conservative does not mean avoiding treatment. It means choosing the least invasive option that will reliably solve the problem, and being honest when a tooth cannot be saved.",
          ] },
          { id: "families", h: "Caring for families", body: [
            "Alongside complex work, much of Dr. Smita's day is everyday care for families in Pitampura and nearby areas: check-ups, cleanings, fillings and children's first visits. Children are seen with a parent in the room, at a pace that lets them get comfortable, and older patients are given time and simple instructions.",
            { ul: ["Children welcome from their first tooth", "Parents stay in the room", "Extra time for anxious patients, on request", "Hindi or English, whichever you prefer"] },
          ] },
          { id: "safety", h: "Safety and standards", body: [
            "Patient safety is part of every visit. Instruments are cleaned and sterilised between patients, single-use items are used where appropriate, and digital X-rays are taken only when they will change a decision. Your medical history and medicines are reviewed before treatment, because some conditions and medicines change how dental care is planned.",
            "The clinic follows the guidance of the Dental Council of India and the Delhi State Dental Council, and Dr. Smita keeps her knowledge current through continuing education. Specific courses and memberships are listed here once confirmed.",
          ] },
          { id: "prepare", h: "Preparing to meet her", body: [
            "To make the most of a first visit, bring any old X-rays or reports, a list of medicines you take, and a note of your questions. If something has been bothering you, think about when it started, what makes it better or worse, and whether it wakes you at night. These details help more than you might expect.",
          ] },
        ]} />

      <section className="band g" id="related">
        <RelatedTrack>
          {FOCUS.map(([slug, why], k) => { const x = bySlug(slug)!; const [bg, fg] = RL[k]; return (
            <Link key={slug} className="rl" href={href(slug)} style={{ "--bg": bg, "--fg": fg }}><svg viewBox="0 0 48 48" aria-hidden="true"><use href={"#" + x.icon} /></svg><span className="lab">{x.group}</span><b>{x.name}</b><span>{why}</span></Link>
          ); })}
        </RelatedTrack>
      </section>

      <Faq alt h={["About ", "Dr. Smita", "."]} ask={BOOK} items={DOCTOR_FAQS} />

      <Cta lab="Ready to meet her?" h={["Book a ", "consultation", " with Dr. Smita."]} p="Message us with a line about what you need. The clinic will confirm a time for your first visit." book={BOOK} />
      <PageFx />
    </main>
  );
}
