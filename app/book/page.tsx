import type { Metadata } from "next";
import { site, BOOK_TEXT } from "@/lib/site-config";
import Cf from "@/components/Cf";
import PageFx from "@/components/PageFx";
import OpenStatus from "@/components/OpenStatus";
import Visit from "@/components/home/Visit";
import BookForm from "@/components/page/BookForm";
import { Aftercare } from "@/components/treatment/Interactive";
import { Crumbs, Head, Guide, Faq, T, Tick } from "@/components/page/Kit";
import JsonLd from "@/components/JsonLd";
import { IDS, breadcrumbNode, faqNode, graph, ref, webpageNode } from "@/lib/seo/schema";
import { abs } from "@/lib/seo/url";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({
  title: "Book a Dental Appointment in Pitampura",
  description: "Request an appointment at Ritual Dentistry, Pitampura, on WhatsApp or by phone. Choose a reason and preferred time, and the clinic confirms your slot during opening hours.",
  path: "/book/",
  fallbacks: ["Book an Appointment"],
});

const BOOK_FAQ_SCHEMA = [
  { q: "How quickly will the clinic reply?", a: "During opening hours, Monday to Saturday from 10 am to 8 pm. Messages sent outside those hours are answered the next working day." },
  { q: "Can I book for a family member?", a: "Yes. Choose 'A family member' or 'My child' in the form, and include their name in the note." },
  { q: "Do you take walk-ins?", a: "Appointments are preferred so you are not kept waiting. For severe pain, call the clinic and the team will try to fit you in." },
  { q: "Are you open on Sundays?", a: "Sundays are by appointment only. Mention Sunday in your message and the clinic will tell you what is possible." },
  { q: "Is my information stored by this website?", a: "No. The form only prepares a WhatsApp message on your device. Nothing is saved or sent until you press send in WhatsApp." },
];

export default function Page() {
  return (
    <main id="top">
      <JsonLd graph={graph(
        webpageNode({ url: abs("/book/"), name: "Book a dental appointment at Ritual Dentistry", description: "Request an appointment at Ritual Dentistry in Pitampura by WhatsApp or phone.", type: "ContactPage", extra: { mainEntity: ref(IDS.clinic) } }),
        faqNode(abs("/book/"), BOOK_FAQ_SCHEMA),
        breadcrumbNode(abs("/book/"), [{ name: "Home", url: abs("/") }, { name: "Book a visit" }]),
      )} />
      <Crumbs items={[["Book a visit"]]} />

      <section className="rc-hero g" style={{ paddingBottom: 24 }}>
        <div className="w">
          <span className="lab">Book a visit · Pitampura, Delhi</span>
          <h1 style={{ maxWidth: "15ch", margin: "16px 0 20px" }}><T h={["Request a time in ", "under a minute", "."]} /></h1>
          <p className="lead" style={{ maxWidth: "62ch" }}>Fill in the three short steps below. The form writes a WhatsApp message for you, you send it from your own phone, and the clinic replies during opening hours to confirm a time. Nothing is stored on this website. Prefer to talk? Call <a href={site.phone.tel}>{site.phone.display}</a>.</p>
          <OpenStatus id="status3" />
        </div>
      </section>

      <section className="band g" style={{ paddingTop: 24 }} id="form">
        <div className="w"><BookForm /></div>
      </section>

      <section className="band alt g" id="next">
        <div className="w">
          <Head lab="After you press send" h={["What happens ", "next", "."]} lead="Slide along to see the path from your message to your appointment." />
          <div className="ac rv">
            <Aftercare steps={[
              ["Within clinic hours", "We read your message.", "The team replies on WhatsApp during opening hours, Monday to Saturday, 10 am to 8 pm. Messages sent late at night are answered the next working morning."],
              ["Same conversation", "We offer a time.", "You will be offered one or two slots that match your preferred days and time. Reply to confirm, or ask for another."],
              ["Day before", "A short reminder.", "You will receive a reminder with the address, the floor and what to bring. Reply if you need to change the time."],
              ["On the day", "Arrive ten minutes early.", "A short health form at reception, then your visit begins. First visits usually take 30 to 45 minutes."],
              ["After the visit", "Your written plan.", "If treatment is needed, you receive the options and costs in writing, and book the next step only when you are ready."],
            ]} />
            <aside className="ac-call">
              <span className="lab">Please call instead if</span>
              <Tick items={["You have severe toothache", "A tooth has been knocked out", "Swelling is spreading in your face", "You need help booking for someone else"]} />
              <div className="em2"><svg className="i"><use href="#i-al" /></svg><span>Facial swelling with fever, or trouble swallowing or breathing: call 108 or 112 now.</span></div>
              <a className="btn p" style={{ width: "100%", justifyContent: "space-between" }} href={site.phone.tel}>Call {site.phone.display}<span className="ic"><svg className="i"><use href="#i-ph" /></svg></span></a>
            </aside>
          </div>
        </div>
      </section>

      <Visit />

      <Guide alt={false} lab="Before your visit" h={["Everything to know before you ", "book", "."]} lead="Practical answers about appointments, timings, what to bring and how we handle your information."
        intro="Booking a dental appointment should be the easy part. This page explains how appointments work at Ritual Dentistry, so there are no surprises: how quickly we reply, how long visits take, what to bring, how to change a booking and how your messages are handled."
        sections={[
          { id: "how", h: "How booking works", body: [
            "Ritual Dentistry books appointments through WhatsApp and phone calls. This keeps booking personal: a member of the team reads your message, understands what you need and offers a time that suits both you and the treatment. It also means you have the details of your appointment saved in a conversation on your own phone.",
            "The form on this page simply prepares a clear message for you. It does not send anything by itself and does not store your details. When you press the button, WhatsApp opens with the message ready, and you decide whether to send it.",
            { note: "If WhatsApp does not open on your device, you can call the clinic or message the number shown in the footer directly." },
          ] },
          { id: "which", h: "Which appointment to ask for", body: [
            "If you are not sure, ask for a check-up. It covers an examination of your teeth, gums, bite and mouth, with X-rays if needed, and a conversation about what was found. Many people then book a cleaning or treatment for another day.",
            { ul: ["Tooth pain or swelling: ask for a check-up and mention the pain, so the clinic can try to see you sooner", "Bleeding gums or tartar: ask for a check-up and cleaning", "A missing, broken or worn tooth: ask for a consultation", "Braces, whitening or cosmetic changes: ask for a consultation", "A child's first visit: ask for a children's check-up"] },
          ] },
          { id: "time", h: "How long visits take", body: [
            "Most first visits take 30 to 45 minutes. A routine cleaning usually takes 30 to 45 minutes. Treatment visits vary: a simple filling may take 30 to 45 minutes, while a root canal or a full mouth records visit may take an hour or more. The clinic will tell you how long to allow when the time is confirmed.",
            "Please arrive about ten minutes early on your first visit, to fill in a short health form without feeling rushed.",
          ] },
          { id: "bring", h: "What to bring", body: [
            { ul: ["Any old X-rays, scans or reports, even if they are years old", "A list of medicines you take, including blood thinners and supplements", "Details of medical conditions such as diabetes, heart conditions or pregnancy", "For children: any previous dental records and their usual comforter or toy", "Your questions, written down, so nothing is forgotten"] },
            "If you have been given a treatment plan elsewhere and would like a second opinion, bring it along with the X-rays.",
          ] },
          { id: "change", h: "Changing or cancelling", body: [
            "Plans change. If you need to move your appointment, reply in the same WhatsApp conversation or call the clinic as early as you can, so the time can be offered to someone else. ",
            "The clinic's policy on late cancellations and missed appointments is explained in the appointments policy. Please read it before booking longer treatment visits.",
          ] },
          { id: "privacy", h: "Your messages and privacy", body: [
            "Please share only what is needed to book: your name, the reason for the visit and your preferred time. Do not send detailed medical records, reports or photos of other people over WhatsApp. If something needs to be shared, it can be brought to the visit.",
            "Messages are used only to arrange and manage your care. How the clinic handles personal information is explained in the privacy policy.",
          ] },
          { id: "costs", h: "Costs and payment", body: [
            "The cost of a first consultation is confirmed when your appointment is booked. If treatment is suggested, you receive the options and costs in writing before anything begins, so you can decide without pressure. Accepted payment methods are listed at reception.",
          ] },
          { id: "family", h: "Booking for children and older relatives", body: [
            "Many appointments are booked by a family member. Choose 'My child' or 'A family member' in the form and add their name in the note. For children, a parent or guardian needs to attend every visit and stays in the room throughout. For older relatives, it helps if someone who knows their medicines and medical history comes along, especially for a first visit.",
            "If your relative has difficulty with stairs, hearing or memory, mention it when booking. The clinic can suggest a quieter time of day, allow extra time and give written instructions to take home.",
          ] },
          { id: "second", h: "Second opinions", body: [
            "If you have been advised to have treatment elsewhere and would like another view, you are welcome to book a consultation. Bring the X-rays and the written plan you were given. Dr. Smita will examine you independently and explain where she agrees, where she sees things differently and why.",
            "A second opinion is not about criticising another dentist. Its purpose is to help you feel confident about a decision that matters to you, especially for larger treatments such as implants, crowns on several teeth or full mouth work.",
          ] },
          { id: "urgent", h: "If it cannot wait", body: [
            "Some problems should not wait for a reply on WhatsApp. If you have severe toothache that painkillers do not control, a tooth that has been knocked out, a broken tooth with a sharp edge cutting your tongue, or swelling in your gum or face, call the clinic directly during opening hours. The team will try to see you the same day or advise you on what to do until you can be seen.",
            "If a permanent tooth has been knocked out, pick it up by the crown, not the root, rinse it briefly if it is dirty, and keep it in milk or inside your cheek on the way to the clinic. Time matters, so call as soon as possible.",
            "Facial swelling with fever, swelling that spreads towards the eye or neck, or any difficulty swallowing or breathing needs emergency care. Call 108 or 112 or go to the nearest hospital emergency department.",
          ] },
        ]} />

      <Faq alt h={["Booking ", "questions", "."]} ask={BOOK_TEXT} items={[
        { q: "How quickly will the clinic reply?", a: "During opening hours, Monday to Saturday from 10 am to 8 pm. Messages sent outside those hours are answered the next working day." },
        { q: "Can I book for a family member?", a: "Yes. Choose 'A family member' or 'My child' in the form, and include their name in the note." },
        { q: "Do you take walk-ins?", a: "Appointments are preferred so you are not kept waiting. For severe pain, call the clinic and the team will try to fit you in." },
        { q: "Are you open on Sundays?", a: "Sundays are by appointment only. Mention Sunday in your message and the clinic will tell you what is possible." },
        { q: "Is my information stored by this website?", a: "No. The form only prepares a WhatsApp message on your device. Nothing is saved or sent until you press send in WhatsApp." },
        { q: "What if I do not use WhatsApp?", a: <>Call the clinic on {site.phone.display}, or email {site.email}. <Cf>CONFIRM email is monitored for bookings</Cf></> },
      ]} />
      <PageFx />
    </main>
  );
}
