import type { Treatment } from "../types";

const surgery: Treatment = {
  slug: "oral-surgery-pitampura",
  title: "Oral Surgery in Pitampura, Delhi: Wisdom Teeth and Extractions",
  description: "Oral surgery at Ritual Dentistry, Pitampura: wisdom tooth removal, extractions and minor procedures, what happens, recovery, dry socket and aftercare, explained by Dr. Smita Saraf.",
  crumb: "Oral surgery",
  hero: {
    lab: "Replacing teeth · Pitampura, Delhi",
    h1: ["Wisdom teeth and extractions, done ", "gently", "."],
    lead: "Sometimes a tooth is worth keeping and sometimes it is kinder to remove it: a wisdom tooth stuck under the gum, a tooth broken beyond repair, or one causing repeated infection. At Ritual Dentistry every extraction is planned from an X-ray, done under local anaesthesia and followed by clear aftercare.",
    img: "/img/operatory.webp",
    alt: "Treatment room at Ritual Dentistry with the dental chair",
    book: "Hello Ritual Dentistry, I would like to ask about a wisdom tooth.",
    disc: {
      viewBox: "160 180 240 260",
      base: ["jaw", "neighbor", "gumLine"],
      frames: [
        { label: "Stuck", color: "#C9452E", show: ["wisdom", "swell"] },
        { label: "Removed", color: "#2A1B16", show: ["socket"] },
        { label: "Healing", color: "#E8744F", show: ["suture", "mend"] },
      ],
    },
  },
  facts: [
    { dt: "Planning", dd: "X-ray first" },
    { dt: "Comfort", dd: "Local anaesthesia" },
    { dt: "Time", dd: "20 to 60 min", confirm: true },
    { dt: "Recovery", dd: "Most feel better in a week" },
  ],
  signs: {
    lab: "Is it your wisdom tooth?",
    h: ["Signs a back tooth needs ", "attention", "."],
    lead: "Wisdom teeth often cause trouble in your late teens to thirties. Tap what you have noticed, and we will suggest how soon to come in.",
    items: [
      { icon: "wisdom", k: "Pain right at the back of the mouth", b: "Pain right at the back", s: "Behind the last tooth" },
      { icon: "bump", k: "Swollen gum over a back tooth", b: "Swollen gum over a tooth", s: "Sore when you bite", dark: true },
      { icon: "jaw", k: "Stiff jaw or difficulty opening", b: "Stiff jaw, hard to open", s: "Or pain when swallowing", urgent: true },
      { icon: "breath", k: "A bad taste or smell at the back", b: "A bad taste at the back", s: "Food trapped there" },
      { icon: "crack", k: "A tooth broken below the gum", b: "A tooth broken too far", s: "Told it cannot be saved" },
      { icon: "bump", k: "Facial swelling or fever", b: "Facial swelling or fever", s: "With tooth pain", urgent: true },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["Worth a check soon.", "An X-ray shows how the tooth sits and whether it needs to come out or can be watched."],
      many: ["Please book a check this week.", "Several signs together often mean the gum around a wisdom tooth is infected."],
      urgent: ["Please call the clinic today.", "Swelling, fever or difficulty opening can mean a spreading infection. If breathing or swallowing is hard, call 108 or 112."],
    },
    ask: "Hello Ritual Dentistry, I would like a wisdom tooth check.",
  },
  scenes: {
    h: ["Five scenes, one ", "calm", " extraction."],
    cap: "Simplified illustration of a wisdom tooth stuck under the gum beside a molar.",
    base: ["jaw", "neighbor", "gumLine"],
    steps: [
      { h: ["See how it ", "sits"], p: "An X-ray shows the angle of the wisdom tooth, its roots and how close it is to the nerve. This decides whether it needs to come out, and how.", show: ["wisdom", "swell", "nerve"] },
      { h: ["Numb ", "fully"], p: "Local anaesthesia numbs the tooth, gum and jaw on that side. Nothing starts until you confirm it feels numb.", show: ["wisdom", "numb", "syringe"] },
      { h: ["Ease it ", "out"], p: "The gum is opened if needed and the tooth is gently loosened and lifted. A tooth that sits awkwardly may be divided into smaller pieces first.", show: ["wisdom", "lifted"] },
      { h: ["Close and ", "protect"], p: "The socket is cleaned and, where needed, closed with a few stitches. You bite on gauze to let a protective blood clot form.", show: ["socket", "suture"] },
      { h: ["Heal ", "well"], p: "Over one to two weeks the gum heals over. Following the aftercare advice is what keeps healing smooth.", show: ["suture", "mend"] },
    ],
  },
  rooms: {
    h: ["Extraction day, room by ", "room", "."],
    lead: "An example of a straightforward wisdom tooth removal.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "Eat a light meal before you come. Bring your medicine list." },
      { t: "10:05", room: "consult", b: "Consultation room", x: "The X-ray, the risks and your consent, explained." },
      { t: "10:20", room: "operatory", b: "Treatment room", x: "Numbing, then the extraction itself." },
      { t: "10:55", room: "lounge", b: "The lounge", x: "Rest with gauze in place for half an hour." },
      { t: "11:25", room: "reception", b: "Reception", x: "Written aftercare, and a follow-up call booked." },
    ],
  },
  myths: {
    h: ["What people ", "believe", " about wisdom teeth."],
    items: [
      { q: "\"All wisdom teeth must come out.\"", a: "Wisdom teeth that are healthy, fully through and easy to clean can stay. Removal is advised when they cause problems or are likely to." },
      { q: "\"Extraction always means huge swelling.\"", a: "Some swelling is normal, especially for lower wisdom teeth, but it usually peaks around day two or three and then settles." },
      { q: "\"Rinsing hard keeps the socket clean.\"", a: "Rinsing hard on the first day can wash out the blood clot that protects the socket. Gentle salt-water rinses start the next day." },
      { q: "\"Antibiotics are always needed.\"", a: "Most routine extractions heal well without antibiotics. They are prescribed when there is a spreading infection or a specific risk." },
      { q: "\"Wisdom teeth made my front teeth crooked.\"", a: "Wisdom teeth are rarely the main cause of front teeth crowding. They are removed for problems with the wisdom teeth themselves." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "How extractions and minor oral surgery are done at Ritual Dentistry.",
    diag: { img: "/img/xray.webp", alt: "Digital X-ray machine at the clinic", lab: "X-ray first", h: "We see the roots before we start.", p: "An X-ray shows the roots, the nerve and the sinus, so the safest approach is planned in advance." },
    est: { lab: "Costs before commitment", h: "The procedure, priced in writing.", rows: ["Consultation", "X-ray", "Extraction", "Follow-up review"], note: "Cost depends on how the tooth sits and whether it is a surgical extraction." },
    comfort: { lab: "Comfort, explained", h: "Fully numb. You can stop anytime.", p: "Raise a hand and we pause." },
    pace: { lab: "Type", h: "Simple, or surgical.", opts: [["Simple", "A tooth that is fully through the gum is loosened and removed in one piece, often in under half an hour."], ["Surgical", "A tooth under the gum or bone needs a small opening and may be removed in sections, then stitched."]] },
    tool: { lab: "Hygiene", h: "Sterile kit for every procedure." },
    extra: { lab: "Very close to the nerve?", h: "Referral when it is safer.", p: "If a scan shows a tooth very close to the nerve or sinus, we explain the risk and may refer you to an oral surgeon." },
  },
  compare: {
    lab: "Remove or watch?",
    h: ["Two sensible ", "choices", "."],
    lead: "Not every wisdom tooth needs to come out. Hover or tap a side to compare.",
    note: "A general comparison. The advice depends on the tooth, your symptoms and the X-ray.",
    a: { title: ["Remove ", "it", ""], icon: "t-surg", rows: [["Suits", "Repeated pain or infection"], ["Recovery", "About a week"], ["Future problems", "Ended for that tooth"], ["Visits", "1, plus a check"]] },
    b: { title: ["Watch ", "it", ""], icon: "t-gen", rows: [["Suits", "Healthy, easy to clean"], ["Recovery", "None needed"], ["Future problems", "Checked at each visit"], ["Visits", "Regular check-ups"]] },
  },
  after: {
    h: ["After an extraction, ", "step", " by step."],
    lead: "Slide along to see what is normal, and when to call us.",
    steps: [
      ["Right after", "Bite on the gauze.", "Keep firm pressure for 30 to 45 minutes. Do not rinse, spit or drink through a straw today, so the blood clot can form."],
      ["First evening", "Rest and stay cool.", "Use a cold pack on the cheek, eat soft cool food, avoid hot drinks, alcohol and smoking, and sleep with your head raised."],
      ["Days 2 to 3", "Swelling peaks, then settles.", "From the second day, rinse gently with warm salt water after meals. Take pain relief as advised and keep brushing other teeth."],
      ["Days 4 to 7", "It gets easier each day.", "Most people feel much better by now. Stitches dissolve or are removed. Slowly return to your normal diet."],
      ["2 weeks", "The gum has closed.", "The socket fills in with gum and, over months, with bone. We check healing if needed."],
    ],
    call: ["Bleeding that will not stop with pressure", "Pain getting worse after day three", "A bad taste, fever or spreading swelling", "Numbness that lasts beyond the next day"],
  },
  guide: {
    h: ["The full guide to ", "extractions", "."],
    intro: "Most people would rather keep every tooth, and so would we. But a tooth that is stuck, broken beyond repair or repeatedly infected can cause more trouble than it is worth. This guide explains why wisdom teeth cause problems, when removal is advised, what happens on the day, and how to recover smoothly.",
    sections: [
      { id: "wisdom", h: "Why wisdom teeth cause trouble", body: [
        "Wisdom teeth are the third molars, the last teeth to come through, usually between the late teens and mid twenties. Many jaws do not have enough room for them, so they come through partly, at an angle, or stay trapped in the bone. A tooth like this is called impacted.",
        "A partly erupted wisdom tooth leaves a flap of gum where food and bacteria collect. This can cause pericoronitis, an infection of the gum that makes it swollen, painful and hard to open the mouth. It can also lead to decay in the wisdom tooth or the tooth in front of it.",
      ] },
      { id: "when", h: "When removal is advised", body: [
        "Removal is usually advised when a wisdom tooth is causing, or very likely to cause, problems:",
        { ul: ["Repeated episodes of gum infection around the tooth", "Decay in the wisdom tooth or the tooth next to it that cannot be fixed", "Gum disease affecting the back teeth", "A cyst or damage to nearby teeth or bone", "Food repeatedly trapped where it cannot be cleaned"] },
        "Wisdom teeth that are healthy, fully through and easy to clean can be left alone and checked at your regular visits. Other teeth are removed when they are broken beyond repair, severely loose from gum disease, or as part of orthodontic treatment.",
      ] },
      { id: "day", h: "What happens on the day", body: [
        "Before the extraction Dr. Smita reviews your X-ray, your health and your medicines, and explains the risks so you can give informed consent. The tooth and surrounding area are then numbed with local anaesthesia.",
        "For a simple extraction, the tooth is loosened with gentle pressure and removed. You feel pushing but not sharp pain. For a surgical extraction, a small cut in the gum gives access, a little bone may be removed, and the tooth may be divided into pieces so it comes out more easily. The socket is cleaned and may be closed with stitches.",
        { note: "Tell us if you take blood thinners, bone medicines for osteoporosis, or have diabetes or a heart condition. These change how an extraction is planned." },
      ] },
      { id: "recovery", h: "Recovery and what is normal", body: [
        "Some pain, swelling and stiffness are normal for a few days, especially after lower wisdom teeth. Swelling usually peaks on the second or third day. Bruising on the cheek can appear and fade over a week.",
        "Most people return to work or study within one to three days, depending on the extraction. Soft, cool food is easiest at first. Avoid smoking for as long as possible, ideally at least 48 to 72 hours, because it greatly increases the risk of a painful dry socket.",
      ] },
      { id: "risks", h: "Possible complications", body: [
        "Complications are uncommon but worth knowing about. A dry socket happens when the blood clot is lost from the socket, leaving bone exposed; it causes increasing pain a few days after the extraction and is treated with a soothing dressing. Infection can cause swelling, a bad taste and fever. Bleeding can usually be controlled with firm pressure.",
        "With lower wisdom teeth, the nerve that gives feeling to the lip, chin and tongue runs close to the roots. Rarely, it can be bruised, causing tingling or numbness that usually recovers but very occasionally lasts. Your X-ray shows how close the nerve is, and this risk is explained before treatment.",
      ] },
      { id: "after", h: "Replacing a removed tooth", body: [
        "Wisdom teeth do not need replacing. If another tooth is removed, especially one that shows when you smile or one you chew with, you may want to replace it with an implant, a bridge or a denture. Ask about preserving the socket at the time of extraction if an implant may be planned later.",
      ] },
    ],
  },
  faq: {
    h: ["Extraction ", "questions", "."],
    items: [
      { q: "Does removing a wisdom tooth hurt?", a: "The area is fully numbed, so you feel pressure but not sharp pain. Soreness for a few days afterwards is normal and managed with pain relief." },
      { q: "How long does recovery take?", a: "Most people feel much better within a week. Lower wisdom teeth can take a little longer. The gum closes over in about two weeks." },
      { q: "What is a dry socket?", a: "It is when the blood clot is lost from the socket, causing increasing pain a few days later. Not smoking and not rinsing on the first day help prevent it." },
      { q: "Should all four wisdom teeth come out at once?", a: "It depends on which ones cause problems. Healthy wisdom teeth can stay. We advise on each tooth from the X-ray." },
      { q: "How much does wisdom tooth removal cost in Pitampura?", a: "It depends on how the tooth sits and whether a surgical extraction is needed. You get a written estimate after the X-ray." },
      { q: "When can I eat after an extraction?", a: "Once the numbness wears off, start with soft, cool food. Avoid very hot, spicy, crunchy or chewy food for a few days." },
      { q: "Can I go to work the next day?", a: "Many people do after a simple extraction. After a surgical wisdom tooth removal, plan one or two days of rest." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "dental-implants-pitampura", why: "Replacing a tooth that was removed." },
    { slug: "root-canal-treatment-pitampura", why: "Saving a tooth when it can be kept." },
    { slug: "gum-disease-treatment-pitampura", why: "Healthy gums around the back teeth." },
    { slug: "general-dentistry-pitampura", why: "Check-ups that watch your wisdom teeth." },
    { slug: "braces-pitampura", why: "When extractions are part of a braces plan." },
  ],
  cta: { lab: "Wisdom tooth pain?", h: ["Find out if it needs to ", "come out", "."], p: "Message us with where it hurts and since when. The clinic will confirm a time for an X-ray and check." },
  sources: [
    { name: "NHS: Wisdom tooth removal", url: "https://www.nhs.uk/conditions/wisdom-tooth-removal/" },
    { name: "Royal College of Surgeons: Wisdom teeth extraction, what to expect after the operation", url: "https://rcseng.ac.uk/patient-care/recovering-from-surgery/wisdom-teeth-extraction/what-to-expect-after-the-operation/" },
    { name: "Guy's and St Thomas' NHS Foundation Trust: Recovering from wisdom tooth surgery", url: "https://guysandstthomas.nhs.uk/health-information/wisdom-teeth/recovering-wisdom-tooth-surgery" },
  ],
};
export default surgery;
