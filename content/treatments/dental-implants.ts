import type { Treatment } from "../types";

const implants: Treatment = {
  slug: "dental-implants-pitampura",
  title: "Dental Implants in Pitampura, Delhi",
  description: "Dental implants at Ritual Dentistry, Pitampura: who they suit, the scan, placement and healing stages, implant or bridge, aftercare and costs, explained by Dr. Smita Saraf.",
  crumb: "Dental implants",
  hero: {
    lab: "Replacing teeth · Pitampura, Delhi",
    h1: ["A dental implant, a new tooth with its own ", "root", "."],
    lead: "An implant is a small titanium post placed in the jawbone where a tooth is missing. Once the bone has healed around it, a crown is fixed on top, so the new tooth looks, feels and chews much like your own. At Ritual Dentistry every implant is planned from a scan before anything begins.",
    img: "/img/xray.webp",
    alt: "Digital X-ray machine at Ritual Dentistry used to plan implants",
    book: "Hello Ritual Dentistry, I would like to ask about a dental implant.",
    disc: {
      viewBox: "90 60 220 380",
      base: ["jaw", "gum"],
      frames: [
        { label: "Gap", color: "#5E463B", show: ["gumClosed"] },
        { label: "Implant", color: "#AEB8C2", show: ["implant", "osseo"] },
        { label: "New tooth", color: "#E8744F", show: ["implant", "abutment", "crown"] },
      ],
    },
  },
  facts: [
    { dt: "Planning", dd: "Scan and X-rays" },
    { dt: "Placement", dd: "Local anaesthesia" },
    { dt: "Healing", dd: "About 3 to 6 months" },
    { dt: "Visits", dd: "Usually 4 to 6", confirm: true },
  ],
  signs: {
    lab: "Could an implant help?",
    h: ["When a missing tooth starts to ", "matter", "."],
    lead: "Tap what applies to you, and you will see whether an implant consultation makes sense now.",
    items: [
      { icon: "gap", k: "A gap from a missing tooth", b: "A gap from a missing tooth", s: "Front or back" },
      { icon: "denture", k: "A loose or uncomfortable denture", b: "A loose denture", s: "Moves when you eat or talk", dark: true },
      { icon: "crack", k: "A tooth that cannot be saved", b: "A tooth that cannot be saved", s: "Told it must come out" },
      { icon: "bite", k: "Chewing on one side only", b: "Chewing on one side only", s: "Because of the gap" },
      { icon: "crowd", k: "Teeth drifting into a gap", b: "Teeth drifting into the gap", s: "Bite feels different" },
      { icon: "bump", k: "Pain or swelling around an old implant", b: "Pain around an old implant", s: "Or bleeding, or looseness", urgent: true },
    ],
    res: {
      none: ["Tap what applies to you.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["An implant consultation may help.", "A scan shows whether there is enough bone, and an exam shows whether an implant, a bridge or a denture suits your situation."],
      many: ["Worth planning soon.", "Bone in a gap slowly shrinks over time. Planning earlier often keeps treatment simpler."],
      urgent: ["Please come in this week.", "Pain, swelling or bleeding around an implant needs prompt care to protect the bone that holds it."],
    },
    ask: "Hello Ritual Dentistry, I would like to ask about an implant.",
  },
  scenes: {
    h: ["Five scenes, one new ", "tooth", "."],
    cap: "Simplified illustration of a single implant replacing a back tooth.",
    base: ["jaw", "gum"],
    steps: [
      { h: ["Scan and ", "plan"], p: "X-rays and, where needed, a 3D scan show the height and width of the bone and the nerves nearby. The implant's size and position are planned before the day.", show: ["gumClosed", "plan"] },
      { h: ["Prepare the ", "site"], p: "Under local anaesthesia a small opening is made in the gum, and a precise channel is prepared in the bone, step by step.", show: ["pilot"] },
      { h: ["Place the ", "implant"], p: "The titanium implant is placed in the bone and the gum is closed over or around it. Most people describe it as easier than a tooth extraction.", show: ["implant", "gumClosed"] },
      { h: ["Let bone ", "grow"], p: "Over three to six months the bone bonds to the implant's surface. This is what makes it strong enough to chew on.", show: ["implant", "osseo", "gumClosed"] },
      { h: ["Fit the ", "crown"], p: "A connector called an abutment is attached, and a crown made to match your teeth is fixed on top. You can chew on it like a natural tooth.", show: ["implant", "abutment", "crown", "sparkle"] },
    ],
  },
  rooms: {
    h: ["Your implant journey, room by ", "room", "."],
    lead: "An example of the first implant consultation. Placement and the crown follow on later dates.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "Bring a list of medicines and any old scans." },
      { t: "10:05", room: "consult", b: "Consultation room", x: "Your goals, your health and the options for the gap." },
      { t: "10:20", room: "xray", b: "X-ray room", x: "X-rays, and a 3D scan referral if needed." },
      { t: "10:35", room: "operatory", b: "Treatment room", x: "Gums, bite and neighbouring teeth checked." },
      { t: "10:50", room: "consult", b: "Consultation room", x: "The staged plan, timings and costs in writing." },
    ],
  },
  myths: {
    h: ["What people ", "believe", " about implants."],
    items: [
      { q: "\"Implant surgery is very painful.\"", a: "Placement is done under local anaesthesia. Most people manage the following days with simple pain relief, much like after an extraction." },
      { q: "\"I am too old for implants.\"", a: "Age alone is rarely the issue. General health, bone and gum health matter more, and many older adults have implants." },
      { q: "\"Implants never fail.\"", a: "Implants have a strong track record, but smoking, uncontrolled diabetes and poor cleaning raise the risk of problems. We talk about your risks honestly." },
      { q: "\"An implant needs no care.\"", a: "Implants cannot decay, but the gum and bone around them can become inflamed. They need daily cleaning and regular check-ups." },
      { q: "\"A missing back tooth does not matter.\"", a: "Neighbouring teeth can drift and tip, the opposite tooth can over-erupt, and bone in the gap slowly shrinks. The effects build over years." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "How implants are planned and placed at Ritual Dentistry.",
    diag: { img: "/img/xray.webp", alt: "Digital X-ray machine at the clinic", lab: "Planned from a scan", h: "Bone, nerves and sinus, mapped first.", p: "X-rays and, where needed, a 3D scan show exactly where the implant can go safely." },
    est: { lab: "Costs before commitment", h: "Every stage, priced in writing.", rows: ["Consultation and scans", "Implant placement", "Bone graft, if needed", "Abutment and crown"], note: "Cost depends on the number of implants, bone grafting and the crown material." },
    comfort: { lab: "Comfort, explained", h: "Numb throughout. Breaks whenever you need.", p: "Raise a hand and we pause." },
    pace: { lab: "Timing", h: "Staged, or sooner.", opts: [["Staged", "The usual path: the implant heals under the gum for three to six months before the crown is made."], ["Immediate", "In selected cases with good bone, an implant can be placed when the tooth is removed. Not suitable for everyone."]] },
    tool: { lab: "Hygiene", h: "Sterile kit for every implant." },
    extra: { lab: "Several teeth missing?", h: "Implant bridges and dentures.", p: "Two or more implants can support a bridge, or hold a denture firmly in place. We explain which suits your mouth." },
  },
  compare: {
    lab: "Implant or bridge?",
    h: ["Two ways to fill a ", "gap", "."],
    lead: "Both can work well. Dr. Smita explains which suits your gap, and why. Hover or tap a side to compare.",
    note: "A general comparison. A removable denture is a third option, and the choice depends on your mouth and health.",
    a: { title: ["Dental ", "implant", ""], icon: "implant", rows: [["Neighbouring teeth", "Left untouched"], ["Time to finish", "3 to 6 months or more"], ["Bone in the gap", "Kept in use"], ["Cleaning", "Like a natural tooth"]] },
    b: { title: ["Fixed ", "bridge", ""], icon: "t-crown", rows: [["Neighbouring teeth", "Shaped for crowns"], ["Time to finish", "2 to 3 weeks"], ["Bone in the gap", "Slowly shrinks"], ["Cleaning", "Under the bridge with special floss"]] },
  },
  after: {
    h: ["After placement, ", "step", " by step."],
    lead: "Slide along to see what is normal after an implant, and when to call us.",
    steps: [
      ["Right after", "Bite gently on gauze.", "Keep firm pressure for half an hour to settle any bleeding. Avoid hot food and drinks until the numbness wears off."],
      ["First 3 days", "Some swelling is normal.", "Use a cold pack on the cheek, take pain relief as advised, eat soft food and do not smoke. Sleep with your head a little raised."],
      ["First 2 weeks", "Keep the area clean.", "Rinse gently with warm salt water after meals from the next day. Brush carefully around the site. Stitches are removed or dissolve."],
      ["3 to 6 months", "Bone bonds to the implant.", "You may not feel anything happening, but this is the most important stage. Keep to soft chewing on that side if advised."],
      ["Every 6 months", "Care for it for life.", "Clean around the crown daily with floss or small brushes, and come for regular checks so the gum and bone stay healthy."],
    ],
    call: ["Bleeding will not stop with pressure", "Swelling gets worse after day three", "You have a fever or a bad taste", "The implant or crown feels loose"],
  },
  guide: {
    h: ["The full guide to ", "dental implants", "."],
    intro: "Losing a tooth affects more than your smile. It changes how you chew, how your other teeth sit and, over time, the bone of your jaw. Implants are the closest thing dentistry has to growing a new tooth. This guide explains how they work, who they suit, what the process involves and how to look after them so they last.",
    sections: [
      { id: "what", h: "What an implant is", body: [
        "A dental implant has three parts. The implant itself is a small screw-shaped post, usually made of titanium, that is placed in the jawbone and acts as a new root. The abutment is a connector that sits on top of the implant and comes through the gum. The crown is the visible tooth, made to match the shape and shade of your own teeth.",
        "Titanium is used because bone grows onto its surface and bonds to it, a process called osseointegration. Once this has happened, the implant is held firmly enough to take normal chewing forces.",
      ] },
      { id: "who", h: "Who implants suit", body: [
        "Implants can replace a single tooth, several teeth, or support a full set of teeth. They suit most adults whose jaws have finished growing, who are in reasonable general health and who have healthy gums. The amount and quality of bone in the gap is important, and a scan shows this clearly.",
        "Some things raise the risk of problems and need to be discussed openly:",
        { ul: ["Smoking or chewing tobacco, which slows healing and raises the risk of implant failure", "Diabetes that is not well controlled", "Active gum disease, which should be treated first", "Some medicines, including certain bone treatments for osteoporosis", "Heavy grinding or clenching"] },
        "None of these automatically rules out an implant, but they shape the plan and the advice you are given.",
      ] },
      { id: "bone", h: "When there is not enough bone", body: [
        "After a tooth is lost, the bone in that area slowly shrinks, because it is no longer being used. If there is not enough bone to hold an implant, it can often be built up with a bone graft, either at the same time as the implant or a few months before.",
        "In the upper back jaw, the sinus sits just above the roots of the teeth. If the bone there is thin, a sinus lift may be needed. Dr. Smita will explain whether grafting is needed for you, and refer to a specialist where appropriate.",
        { note: "If a tooth is going to be removed and you may want an implant later, ask about preserving the socket at the time of extraction. It can make implant placement simpler later on." },
      ] },
      { id: "steps", h: "The stages of treatment", body: [
        "Implant treatment happens in stages, usually over three to six months, sometimes longer if grafting is needed.",
        { ul: ["Consultation, X-rays and, where needed, a 3D scan", "Removal of the tooth, if it is still present, and healing", "Placement of the implant under local anaesthesia", "A healing period while the bone bonds to the implant", "Attachment of the abutment and fitting of the crown"] },
        "While the implant heals, you will not be left with a gap where it shows. A temporary tooth, a small removable denture or a temporary bridge can be made.",
      ] },
      { id: "feel", h: "What placement feels like", body: [
        "The area is numbed with local anaesthesia, so you feel pressure and vibration rather than pain. Placing a single implant often takes about an hour. Afterwards, some swelling, bruising and tenderness are common for a few days and are usually well managed with cold packs and simple pain relief.",
        "Many people return to work the next day. If you are anxious, talk to us beforehand; we can explain each step and plan breaks.",
      ] },
      { id: "risks", h: "Risks and how they are reduced", body: [
        "Implant treatment is a surgical procedure and carries some risks: infection, bleeding, damage to nearby teeth or nerves, sinus problems in the upper jaw, and an implant that does not bond to the bone. Careful planning from scans, a sterile technique and following aftercare advice keep these risks low.",
        "Over the years, the main threat to an implant is peri-implantitis, inflammation of the gum and bone around it, similar to gum disease. Daily cleaning and regular check-ups protect it most.",
      ] },
      { id: "care", h: "Looking after your implant", body: [
        "Clean around your implant crown as carefully as your natural teeth: brush twice a day, use floss, tape or interdental brushes daily, and come for regular check-ups and cleaning. If you grind your teeth, a night guard protects both the implant and your natural teeth.",
        "With good care and regular reviews, implants can last for many years. The crown on top may need replacing at some point because of normal wear.",
      ] },
    ],
  },
  faq: {
    h: ["Implant ", "questions", "."],
    items: [
      { q: "Does getting an implant hurt?", a: "The area is numbed during placement. Afterwards, most people describe soreness similar to an extraction, managed with simple pain relief for a few days." },
      { q: "How long does the whole process take?", a: "Usually three to six months from placement to the final crown, longer if bone grafting is needed first." },
      { q: "Am I suitable for an implant?", a: "Most healthy adults with enough bone and healthy gums are. A consultation and scan tell you for certain." },
      { q: "How much does a dental implant cost in Pitampura?", a: "It depends on the number of implants, whether bone grafting is needed and the crown material. You get a written, staged estimate before anything begins." },
      { q: "Will I have a gap while it heals?", a: "Not where it shows. A temporary tooth can be made so you can smile and talk normally during healing." },
      { q: "How long do implants last?", a: "With good cleaning, regular check-ups and no smoking, implants can last for many years. The crown may need replacing over time." },
      { q: "Can implants replace all my teeth?", a: "Yes. A few implants can support a fixed bridge or hold a denture firmly in place. We explain which suits your mouth." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "full-mouth-rehabilitation-pitampura", why: "When many teeth need replacing." },
    { slug: "oral-surgery-pitampura", why: "Removing a tooth that cannot be saved." },
    { slug: "dental-crowns-pitampura", why: "The tooth that sits on top." },
    { slug: "gum-disease-treatment-pitampura", why: "Healthy gums come first." },
    { slug: "root-canal-treatment-pitampura", why: "Saving a tooth when it can be kept." },
  ],
  cta: { lab: "Missing a tooth?", h: ["Find out if an implant is ", "right", " for you."], p: "Message us about the gap and how long it has been there. The clinic will confirm a consultation time." },
  sources: [
    { name: "Patient.info: Dental implants", url: "https://patient.info/oral-dental-care/dental-implants" },
    { name: "Guy's and St Thomas' NHS Foundation Trust: Dental implants", url: "https://guysandstthomas.nhs.uk/health-information/dental-implants" },
    { name: "Royal College of Surgeons: Guidelines for selecting appropriate patients to receive treatment with dental implants", url: "https://rcseng.ac.uk/-/media/Files/RCS/FDS/Publications/Implant-guidelines.pdf" },
  ],
};
export default implants;
