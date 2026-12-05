import type { Treatment } from "../types";

const general: Treatment = {
  slug: "general-dentistry-pitampura",
  title: "Dentist in Pitampura, Delhi: Check-ups and Fillings",
  description: "General dentistry at Ritual Dentistry, Pitampura: check-ups, tooth-coloured fillings, sensitivity, bad breath and prevention for the whole family, with Dr. Smita Saraf.",
  crumb: "General dentistry",
  hero: {
    lab: "Everyday care · Pitampura, Delhi",
    h1: ["Everyday dentistry, so small problems stay ", "small", "."],
    lead: "General dentistry is the care that keeps teeth and gums healthy: check-ups, tooth-coloured fillings, help with sensitivity and bad breath, and advice you can use at home. At Ritual Dentistry it starts with time to talk and a careful look, for children, parents and grandparents.",
    img: "/img/reception.webp",
    alt: "Reception at Ritual Dentistry",
    book: "Hello Ritual Dentistry, I would like to book a check-up.",
    disc: {
      viewBox: "100 50 200 240",
      base: ["body"],
      frames: [
        { label: "Cavity", color: "#5E3B24", show: ["cavity"] },
        { label: "Cleaned", color: "#2A1B16", show: ["prep"] },
        { label: "Filled", color: "#E8744F", show: ["filling"] },
      ],
    },
  },
  facts: [
    { dt: "Check-up", dd: "About 30 min", confirm: true },
    { dt: "Fillings", dd: "Tooth-coloured" },
    { dt: "For", dd: "All ages" },
    { dt: "Recall", dd: "Every 6 to 12 months" },
  ],
  signs: {
    lab: "Time for a check?",
    h: ["Small signs worth a ", "look", "."],
    lead: "Most problems are easier to fix when they are small. Tap what you have noticed, and we will suggest how soon to come in.",
    items: [
      { icon: "calendar", k: "No check-up in over a year", b: "No check-up in over a year", s: "Even if nothing hurts" },
      { icon: "ice", k: "A sting with cold or sweets", b: "A sting with cold or sweets", s: "Gone in a few seconds" },
      { icon: "food", k: "Food keeps getting stuck in one spot", b: "Food keeps getting stuck", s: "Between the same teeth" },
      { icon: "chip", k: "A chipped tooth or lost filling", b: "A chip or a lost filling", s: "A rough edge you can feel" },
      { icon: "breath", k: "Bad breath that does not go away", b: "Bad breath that stays", s: "Even after brushing" },
      { icon: "moon", k: "Toothache or pain at night", b: "Toothache, or pain at night", s: "Throbbing or on its own", urgent: true, dark: true },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["A routine check will do.", "These are common and usually simple to sort out. Book a check-up at a time that suits you."],
      many: ["Worth a check soon.", "A few signs together are worth a look in the next couple of weeks."],
      urgent: ["Please come in this week.", "Pain that throbs or wakes you can mean the nerve is involved. Earlier care keeps treatment simpler."],
    },
    ask: "Hello Ritual Dentistry, I would like to book a check-up.",
  },
  scenes: {
    h: ["Five scenes, one ", "small", " filling."],
    cap: "Simplified illustration of a back tooth with a small cavity.",
    steps: [
      { h: ["Talk, then ", "look"], p: "You tell us what you have noticed. Dr. Smita checks every tooth, your gums, your bite and the soft tissues of your mouth.", show: ["cavity", "mirror"] },
      { h: ["Find it ", "early"], p: "A small cavity often causes no pain at all. A gentle probe and an X-ray, when needed, show how deep it goes before it reaches the nerve.", show: ["cavity", "probe"] },
      { h: ["Clean out the ", "decay"], p: "After numbing, only the soft, decayed part is removed. Healthy tooth is kept wherever possible.", show: ["prep", "drill"] },
      { h: ["Fill and ", "set"], p: "A tooth-coloured filling is placed in layers and hardened with a blue light, then shaped to fit your bite.", show: ["filling", "cureLight"] },
      { h: ["Polish and ", "prevent"], p: "The filling is polished smooth, and you leave with simple home care tips and a date for your next check.", show: ["filling", "sparkle"] },
    ],
  },
  rooms: {
    h: ["A check-up, room by ", "room", "."],
    lead: "An example of a first check-up with a small filling. Most check-ups alone are shorter.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "A short form about your health and medicines." },
      { t: "10:05", room: "consult", b: "Consultation room", x: "What brings you in, and any worries about treatment." },
      { t: "10:15", room: "operatory", b: "Treatment room", x: "A full check of teeth, gums, bite and mouth." },
      { t: "10:30", room: "xray", b: "X-ray room", x: "X-rays only if they will change the plan." },
      { t: "10:40", room: "lounge", b: "The lounge", x: "Your plan in writing, and the next visit booked." },
    ],
  },
  myths: {
    h: ["What people ", "believe", " about check-ups."],
    items: [
      { q: "\"If nothing hurts, my teeth are fine.\"", a: "Early decay and gum disease rarely hurt. By the time a tooth aches, the problem is often larger and the treatment bigger." },
      { q: "\"Milk teeth do not matter, they fall out.\"", a: "Milk teeth hold space for adult teeth and help children chew and speak. Decay in them can cause pain and infection." },
      { q: "\"Silver fillings are stronger, so they are better.\"", a: "Modern tooth-coloured fillings bond to the tooth and suit most cavities. The right material depends on size and position, and we explain why." },
      { q: "\"Sensitive teeth are just something you live with.\"", a: "Sensitivity has causes: worn enamel, receding gums, a cavity or grinding. Once the cause is found, it can usually be eased." },
      { q: "\"Brushing harder cleans better.\"", a: "Hard scrubbing wears enamel and pushes gums back. A soft brush, gentle circles and two full minutes do more good." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "What everyday care at Ritual Dentistry looks like, visit after visit.",
    diag: { img: "/img/consult.webp", alt: "Consultation room with desk and X-ray screen", lab: "Time to talk", h: "Your worries come before the drill.", p: "Every visit starts with a conversation about what you have noticed and what matters to you." },
    est: { lab: "Costs before commitment", h: "Your plan, priced in writing.", rows: ["Check-up", "X-rays, if needed", "Fillings", "Cleaning, if needed"], note: "Cost depends on what the exam finds. Nothing starts until you agree." },
    comfort: { lab: "Comfort, explained", h: "Numb when needed. Breaks whenever you ask.", p: "Raise a hand and we pause." },
    pace: { lab: "Recall", h: "Check-ups that fit your risk.", opts: [["Low risk", "If your teeth and gums are healthy, a check every 12 months may be enough."], ["Higher risk", "With frequent decay, gum problems or a dry mouth, every 3 to 6 months keeps things in hand."]] },
    tool: { lab: "Hygiene", h: "Sterilised kits, every patient." },
    extra: { lab: "Nervous about dentists?", h: "Go at your own pace.", p: "Tell us what worries you. We explain each step first and you can stop at any time." },
  },
  compare: {
    lab: "Treat early or wait?",
    h: ["Two very different ", "paths", "."],
    lead: "Waiting for pain often turns a small job into a big one. Hover or tap a side to compare a cavity found early and one left alone.",
    note: "A general comparison. Every tooth is different, and some small cavities can simply be watched.",
    a: { title: ["Found ", "early", ""], icon: "t-gen", rows: [["Usual treatment", "A small filling"], ["Visits", "1"], ["Numbing", "Often not needed"], ["Tooth kept", "Nearly all of it"]] },
    b: { title: ["Left ", "until it hurts", ""], icon: "t-rct", rows: [["Usual treatment", "Root canal or removal"], ["Visits", "2 or more"], ["Numbing", "Needed"], ["Tooth kept", "Less, often with a crown"]] },
  },
  after: {
    h: ["After a filling, ", "step", " by step."],
    lead: "Slide along to see what is normal after a filling, and when to call us.",
    steps: [
      ["Right after", "Wait for the numbness to wear off.", "If you were numbed, avoid hot drinks and chewing for two to three hours so you do not bite your cheek."],
      ["First day", "You can eat normally.", "Tooth-coloured fillings are set hard before you leave. The tooth may feel slightly sensitive to cold."],
      ["First week", "Sensitivity fades.", "Mild cold sensitivity after a deeper filling usually settles within days. A sensitive toothpaste can help."],
      ["Every day", "Protect the rest.", "Brush twice a day with fluoride toothpaste, clean between teeth and keep sugary snacks to mealtimes."],
      ["6 to 12 months", "Your next check-up.", "We check the filling edges, your gums and any new early spots, so problems stay small."],
    ],
    call: ["The bite feels high after a filling", "Sensitivity gets worse, not better", "Pain lingers after hot or cold", "A filling feels rough or breaks"],
  },
  guide: {
    h: ["The full guide to ", "everyday care", "."],
    intro: "Good dental health is mostly quiet work: small habits at home, a check now and then, and fixing little problems before they grow. This guide explains what a check-up includes, how cavities form and are treated, what causes sensitivity and bad breath, and how often you really need to see a dentist.",
    sections: [
      { id: "checkup", h: "What happens at a check-up", body: [
        "A check-up is more than a quick look at your teeth. Dr. Smita asks about your general health and any medicines, because conditions such as diabetes and some tablets affect the mouth. She then checks each tooth for decay and wear, measures the health of your gums, looks at your bite and jaw, and examines your tongue, cheeks and palate for any changes that need watching.",
        "X-rays are taken only when they add information, for example to see decay between teeth or below old fillings. At the end you hear what was found in plain words, what needs doing now, what can wait, and what you can do at home.",
      ] },
      { id: "decay", h: "How a cavity forms", body: [
        "Plaque is a sticky film of bacteria that builds up on teeth every day. When you eat or drink anything sugary, those bacteria produce acid that draws minerals out of the enamel. Saliva repairs some of this damage between meals, but frequent snacking and sipping sweet drinks leave the teeth under attack for longer. Over time a weak spot becomes a hole, called a cavity.",
        "Early decay can show as a chalky white patch, which can sometimes be reversed with fluoride and better habits. Once a cavity has formed it will not heal by itself and needs a filling. Left alone, it grows towards the nerve and can lead to pain, infection, root canal treatment or loss of the tooth.",
      ] },
      { id: "fillings", h: "Fillings, explained", body: [
        "Most fillings at the clinic are tooth-coloured composite. The tooth is numbed if needed, the decay is removed, and the filling material is placed in layers, each one hardened with a blue curing light. It is then shaped to your bite and polished. Composite bonds to the tooth, so less healthy tooth needs to be removed.",
        "For very large cavities, a filling may not be strong enough on its own, and an onlay or crown may be suggested. For children, glass ionomer fillings that release fluoride are sometimes used. Old fillings that are cracked, leaking or have decay around them can be replaced; ones that are sound are usually left alone.",
      ] },
      { id: "sensitivity", h: "Sensitive teeth", body: [
        "A short, sharp sting with cold drinks, ice cream or cold air is usually caused by exposed dentine, the layer under the enamel that has tiny channels leading to the nerve. Common causes include:",
        { ul: ["Brushing too hard, which wears enamel and pushes gums back", "Acidic food and drinks such as citrus, cola and pickles", "Grinding or clenching, often at night", "Gum recession that exposes the root surface", "A cavity, a crack or a leaking filling"] },
        "A sensitive toothpaste, used every day for a few weeks, helps many people. If one tooth stays sensitive, or the pain lingers after the cold has gone, it needs checking because it may be a cavity or an inflamed nerve.",
      ] },
      { id: "breath", h: "Bad breath", body: [
        "Most persistent bad breath comes from the mouth itself: bacteria on the back of the tongue, food trapped between teeth, gum disease or a dry mouth. Cleaning the tongue, cleaning between teeth daily and drinking enough water often make a clear difference. A check-up finds hidden causes such as deep gum pockets or a decaying tooth.",
        { note: "If your breath stays unpleasant after dental causes are treated, other causes such as sinus or stomach problems are worth discussing with your doctor." },
      ] },
      { id: "often", h: "How often to visit", body: [
        "There is no single right interval for everyone. Guidance used by the NHS in the UK suggests that adults with healthy mouths may need a check only every one to two years, while people with a higher risk of decay or gum disease benefit from more frequent visits. Children usually need checks more often because their teeth change quickly.",
        "Dr. Smita will suggest an interval based on your own teeth, gums and habits, and explain why. If anything changes in between, such as pain, bleeding gums or a broken tooth, you do not need to wait for your next check.",
      ] },
      { id: "home", h: "Simple habits that work", body: [
        { ul: ["Brush twice a day for two minutes with a fluoride toothpaste", "Spit after brushing, do not rinse, so the fluoride keeps working", "Clean between your teeth once a day with floss or small brushes", "Keep sugary food and drinks to mealtimes rather than all day", "Drink water between meals, especially if your mouth feels dry"] },
        "These few habits do more for your teeth than any treatment we can offer, and they protect the work you already have.",
      ] },
    ],
  },
  faq: {
    h: ["Everyday care ", "questions", "."],
    items: [
      { q: "How long does a check-up take?", a: "A routine check-up usually takes about half an hour, a little longer at your first visit so there is time to talk." },
      { q: "Do fillings hurt?", a: "Small fillings sometimes need no numbing at all. For deeper ones the tooth is numbed first, so you feel pressure rather than pain." },
      { q: "Are tooth-coloured fillings strong enough for back teeth?", a: "For most small and medium cavities, yes. Very large cavities may need an onlay or crown instead, and we explain why if so." },
      { q: "Do I need X-rays every visit?", a: "No. X-rays are taken only when they will add information, such as checking between teeth or under old fillings." },
      { q: "How much does a check-up cost in Pitampura?", a: "Charges depend on what is needed. You are told the cost of anything beyond the check-up before it is done." },
      { q: "Can you see my whole family?", a: "Yes. The clinic sees children, adults and older patients, and family visits can often be booked together." },
      { q: "I am nervous about dentists. Can you help?", a: "Tell us when you book. We explain each step first, go at your pace, and agree a signal for you to pause at any time." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "teeth-cleaning-pitampura", why: "Scaling and polishing at your check-up." },
    { slug: "kids-dentistry-pitampura", why: "Gentle check-ups for children." },
    { slug: "root-canal-treatment-pitampura", why: "When decay reaches the nerve." },
    { slug: "gum-disease-treatment-pitampura", why: "For gums that bleed or swell." },
    { slug: "teeth-whitening-pitampura", why: "After a healthy check-up." },
  ],
  cta: { lab: "Due for a check?", h: ["Book a calm, unhurried ", "check-up", "."], p: "Message us with a day and time that suits you. The clinic will confirm your appointment." },
  sources: [
    { name: "NHS: Dental check-ups", url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-check-ups/" },
    { name: "NHS: Tooth decay", url: "https://www.nhs.uk/conditions/tooth-decay/" },
    { name: "NICE: Dental recall intervals", url: "https://www.nice.org.uk/guidance/cg19" },
  ],
};
export default general;
