import type { Treatment } from "../types";

const kids: Treatment = {
  slug: "kids-dentistry-pitampura",
  title: "Kids Dentist in Pitampura, Delhi: Children's Dentistry",
  description: "Children's dentistry at Ritual Dentistry, Pitampura: the first visit, check-ups, fluoride, sealants, milk tooth fillings and habits, with a parent in the room, explained by Dr. Smita Saraf.",
  crumb: "Kids dentistry",
  hero: {
    lab: "Children · Pitampura, Delhi",
    h1: ["Children's dentistry, at a pace that feels ", "safe", "."],
    lead: "A child's first dental visits shape how they feel about dentists for life. At Ritual Dentistry children meet the chair before anything happens, a parent stays in the room, and check-ups focus on prevention: fluoride, sealants, good habits and catching small problems early.",
    img: "/img/lounge.webp",
    alt: "Patient lounge at Ritual Dentistry with a teal sofa",
    book: "Hello Ritual Dentistry, I would like to book a check-up for my child.",
    disc: {
      viewBox: "90 40 220 440",
      base: ["body", "pulp"],
      frames: [
        { label: "Milk tooth", color: "#E9A08F", show: ["bud"] },
        { label: "Protected", color: "#F2D06B", show: ["bud", "varnish"] },
        { label: "Sealed", color: "#E8744F", show: ["bud", "sealant"] },
      ],
    },
  },
  facts: [
    { dt: "First visit", dd: "By the first birthday" },
    { dt: "Parent", dd: "Stays in the room" },
    { dt: "Check-ups", dd: "Every 3 to 6 months" },
    { dt: "Focus", dd: "Prevention first" },
  ],
  signs: {
    lab: "Does your child need a visit?",
    h: ["Signs worth a ", "check", "."],
    lead: "Children rarely say when a tooth is bothering them. Tap what you have noticed, and we will suggest how soon to come in.",
    items: [
      { icon: "kid", k: "My child has never seen a dentist", b: "Never seen a dentist", s: "Over 1 year old" },
      { icon: "stain", k: "White, brown or dark spots on teeth", b: "White or brown spots", s: "On the front teeth" },
      { icon: "sweets", k: "Frequent sweets, juice or a night bottle", b: "Sweets, juice or night bottle", s: "Most days" },
      { icon: "thumb", k: "Thumb sucking or a dummy after age 4", b: "Thumb or dummy habit", s: "After age 4" },
      { icon: "bump", k: "Swelling or a pimple on the gum", b: "Swelling or a gum pimple", s: "Near a milk tooth", urgent: true, dark: true },
      { icon: "moon", k: "Toothache or waking at night with pain", b: "Toothache or night pain", s: "Or refusing to chew", urgent: true },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["A friendly check-up will help.", "These are common and usually simple to manage. Early visits keep treatment small and positive."],
      many: ["Worth a visit soon.", "A few signs together suggest your child's teeth need a closer look in the next couple of weeks."],
      urgent: ["Please come in this week.", "Pain or swelling in a child can mean an infected milk tooth. Earlier care is easier for them."],
    },
    ask: "Hello Ritual Dentistry, I would like to book a visit for my child.",
  },
  scenes: {
    h: ["Five scenes, one ", "happy", " visit."],
    cap: "Simplified illustration of a milk tooth with an adult tooth growing beneath.",
    base: ["bone", "body", "pulp", "gum", "bud"],
    steps: [
      { h: ["Meet the ", "chair"], p: "Your child rides the chair up and down, meets the mirror and counts their teeth. Nothing is done until they are comfortable.", show: ["stars"] },
      { h: ["A gentle ", "look"], p: "Dr. Smita checks every tooth, the gums and how the bite is developing, often with your child on your lap if they are small.", show: ["mirror"] },
      { h: ["Fluoride ", "shield"], p: "A quick-setting fluoride varnish is painted on the teeth. It strengthens enamel and helps stop early decay.", show: ["varnish"] },
      { h: ["Seal the ", "grooves"], p: "On back teeth with deep grooves, a thin protective coating called a sealant keeps food and bacteria out.", show: ["sealant", "cureLight"] },
      { h: ["A star ", "chart"], p: "Your child leaves with a brushing chart and a sticker, and you leave with simple tips for food, drinks and brushing at home.", show: ["sealant", "stars", "sparkle"] },
    ],
  },
  rooms: {
    h: ["A first visit, room by ", "room", "."],
    lead: "An example of a first check-up for a young child. Short, calm and mostly about getting to know us.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "A short form about your child's health and habits." },
      { t: "10:05", room: "lounge", b: "The lounge", x: "A few minutes to settle and look around." },
      { t: "10:10", room: "operatory", b: "Treatment room", x: "Meet the chair, then a gentle check of every tooth." },
      { t: "10:25", room: "operatory", b: "Treatment room", x: "Fluoride varnish, if your child is ready." },
      { t: "10:30", room: "consult", b: "Consultation room", x: "Tips for home, and the next visit booked." },
    ],
  },
  myths: {
    h: ["What parents ", "hear", " about milk teeth."],
    items: [
      { q: "\"Milk teeth fall out, so decay does not matter.\"", a: "Milk teeth hold space for adult teeth and help with chewing and speech. Decay in them can cause pain, infection and early tooth loss." },
      { q: "\"Children do not need a dentist until age 3.\"", a: "Visits are recommended by the first birthday. Early visits are short and gentle, and they catch problems before they hurt." },
      { q: "\"Fruit juice is a healthy drink for teeth.\"", a: "Juice is high in natural sugar and acid. Water and plain milk are the kindest drinks for teeth between meals." },
      { q: "\"My child can brush alone once they can hold a brush.\"", a: "Most children need help or supervision with brushing until around age 7 or 8 to clean every surface properly." },
      { q: "\"A cavity in a milk tooth can just be pulled out.\"", a: "Removing a milk tooth early can let other teeth drift into its space. Filling it is often the better choice for later straight teeth." },
    ],
  },
  how: {
    h: ["Gentle at every ", "step", "."],
    lead: "How children are cared for at Ritual Dentistry.",
    diag: { img: "/img/waiting.webp", alt: "Waiting area at Ritual Dentistry", lab: "Calm first", h: "Getting to know us comes before treatment.", p: "Short visits, simple words and a parent in the room help children feel safe and in control." },
    est: { lab: "Costs before commitment", h: "Everything explained first.", rows: ["Check-up", "Fluoride varnish", "Sealants, if needed", "Fillings, if needed"], note: "Cost depends on what your child needs. Nothing extra is done without asking you." },
    comfort: { lab: "Comfort, explained", h: "Tell, show, then do.", p: "We explain, show, then do. Hand up means stop." },
    pace: { lab: "Approach", h: "Matched to your child.", opts: [["Little ones", "Under 3: a lap-to-lap check with you, plus advice on feeding, brushing and teething."], ["Older children", "Check-ups, cleaning, fluoride and sealants, with the child in charge of when to pause."]] },
    tool: { lab: "Hygiene", h: "Child-sized, sterilised kits." },
    extra: { lab: "Nervous or had a bad visit?", h: "We start again, slowly.", p: "Some children need a few short visits just to feel at ease. That is time well spent." },
  },
  compare: {
    lab: "Early visits or wait?",
    h: ["Two very different ", "first visits", "."],
    lead: "A child's first visit can be a fun check or a visit for pain. Hover or tap a side to compare.",
    note: "A general comparison. Every child is different, and we adapt to yours.",
    a: { title: ["An early ", "check", ""], icon: "t-kid", rows: [["Age", "By the first birthday"], ["Visit", "Short and gentle"], ["Treatment", "Usually prevention only"], ["How it feels", "Like a game"]] },
    b: { title: ["Waiting for ", "pain", ""], icon: "t-rct", rows: [["Age", "When a tooth hurts"], ["Visit", "Treatment needed"], ["Treatment", "Fillings or extraction"], ["How it feels", "Harder for the child"]] },
  },
  after: {
    h: ["Healthy teeth at ", "home", "."],
    lead: "Slide along for simple habits at each age.",
    steps: [
      ["Babies", "Clean gums and first teeth.", "Wipe gums with a soft cloth. From the first tooth, brush twice a day with a smear of fluoride toothpaste. No bottle in bed."],
      ["Toddlers", "Brush for them.", "Use a smear of fluoride toothpaste and brush twice a day. Move from bottle to open cup by around the first birthday."],
      ["Ages 3 to 6", "A pea-sized amount.", "Use a pea-sized amount of fluoride toothpaste. Let them try, then finish the brushing yourself. Keep sweets to mealtimes."],
      ["Ages 7 to 12", "Independence, with checks.", "Children can brush on their own but still need supervision. Ask about sealants as adult molars come through."],
      ["Teens", "Habits for life.", "Flossing, sports mouthguards, and an orthodontic check if teeth are crowded. Six-monthly visits keep things on track."],
    ],
    call: ["Your child has a toothache", "A tooth is knocked out or broken", "There is swelling on the gum or face", "Your child has a fever with tooth pain"],
  },
  guide: {
    h: ["The full guide to ", "children's teeth", "."],
    intro: "Children's teeth change fast: the first tooth, a full set of milk teeth by about age three, then adult teeth from around six. Each stage brings its own questions. This guide covers when to start dental visits, how to prevent decay, what happens if a milk tooth needs treatment, and the habits that matter most at home.",
    sections: [
      { id: "first", h: "When to start dental visits", body: [
        "Children's dental organisations recommend a first dental visit by the first birthday, or within six months of the first tooth appearing. This first visit is short and mostly about advice: feeding, brushing, teething and fluoride. It also lets your child get used to the clinic before they ever need treatment.",
        "After that, most children benefit from check-ups every three to six months, depending on their risk of decay.",
      ] },
      { id: "milk", h: "Why milk teeth matter", body: [
        "Milk teeth help children chew, speak clearly and smile with confidence. They also hold the space for adult teeth, which develop in the jaw just beneath them. If a milk tooth is lost early to decay, neighbouring teeth can drift into the gap and the adult tooth may come through crowded.",
        "Decay in milk teeth can progress quickly because their enamel is thinner. An infected milk tooth can cause pain, swelling and, rarely, damage to the adult tooth below.",
      ] },
      { id: "decay", h: "Preventing decay", body: [
        "Most tooth decay in children is preventable. The most important factors are how often sugar is eaten, fluoride, and brushing.",
        { ul: ["Brush twice a day with fluoride toothpaste: a smear for under-threes, a pea-sized amount for three to six", "Help or supervise brushing until about age 7 or 8", "Keep sugary food and drinks to mealtimes, not between meals", "Do not put your child to bed with a bottle of milk, formula or juice", "Offer water or plain milk between meals"] },
        { note: "Spit, do not rinse. Leaving a little toothpaste on the teeth after brushing lets the fluoride keep working." },
      ] },
      { id: "fluoride", h: "Fluoride varnish and sealants", body: [
        "Fluoride varnish is a sticky, quick-setting coating painted on the teeth in a minute or two. It strengthens enamel and can stop early decay from getting worse. It is usually applied two or more times a year for children at higher risk.",
        "Fissure sealants are thin coatings placed on the biting surfaces of back teeth, which have deep grooves where food and bacteria collect. Sealing these grooves, usually soon after the adult molars come through at about six and twelve years, greatly reduces the chance of decay there. No injection or drilling is needed.",
      ] },
      { id: "treat", h: "If a milk tooth needs treatment", body: [
        "Small cavities in milk teeth can often be filled quickly and gently, sometimes without numbing. Deeper decay may need a filling under local anaesthesia, a small nerve treatment, or a preformed crown to protect the tooth until it falls out naturally. A tooth that is badly infected may need to be removed.",
        "We explain each option to you and, in simple words, to your child. Treatment is paced to what your child can manage, and we may suggest a few short visits rather than one long one.",
      ] },
      { id: "habits", h: "Habits, injuries and bite", body: [
        "Thumb sucking and dummy use are normal in young children, but if they continue after about age four they can push the front teeth forward and affect the bite. Gentle encouragement usually helps most, and we can help.",
        "If a child knocks out an adult tooth, find it, hold it by the crown not the root, rinse briefly in milk if dirty, and try to put it back in the socket or keep it in milk, then come to the clinic straight away. Milk teeth that are knocked out should not be put back.",
        "A bite check around age seven helps spot crowding or crossbites early, when some problems are easier to guide.",
      ] },
    ],
  },
  faq: {
    h: ["Children's dentistry ", "questions", "."],
    items: [
      { q: "When should my child first see a dentist?", a: "By the first birthday, or within six months of the first tooth. The first visit is short, gentle and mostly about advice for you." },
      { q: "Can I stay with my child during the visit?", a: "Yes. A parent or carer stays in the room for every visit, and young children often sit on a parent's lap." },
      { q: "Is fluoride safe for children?", a: "Yes, in the right amounts. Use a smear of fluoride toothpaste under age 3 and a pea-sized amount from 3 to 6, and supervise so it is not swallowed." },
      { q: "Do milk teeth need fillings?", a: "Often, yes. Milk teeth hold space for adult teeth, and untreated decay can cause pain and infection." },
      { q: "How much does a child's check-up cost in Pitampura?", a: "Charges depend on what is needed. You are told the cost of anything beyond the check-up before it is done." },
      { q: "My child is scared of dentists. What can I do?", a: "Tell us when you book. Avoid words like hurt or injection at home, and let us take it slowly over short visits." },
      { q: "What should I do if my child knocks out a tooth?", a: "For an adult tooth, keep it in milk and come in immediately. For a milk tooth, do not put it back, but come in so we can check the area." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "general-dentistry-pitampura", why: "Check-ups for the whole family." },
    { slug: "braces-pitampura", why: "Bite checks from age 7." },
    { slug: "teeth-cleaning-pitampura", why: "Gentle cleaning for older children." },
    { slug: "root-canal-treatment-pitampura", why: "When a tooth is infected." },
    { slug: "oral-surgery-pitampura", why: "Wisdom teeth in the teenage years." },
  ],
  cta: { lab: "Time for a first visit?", h: ["Book a gentle first ", "check-up", "."], p: "Message us with your child's age and a time that suits you. The clinic will confirm the appointment." },
  sources: [
    { name: "American Academy of Pediatric Dentistry: Early preventive dental visits", url: "https://www.aapd.org/assets/1/7/Early_Preventive_Dental_Visits_Tech_Brief_2014.pdf" },
    { name: "NHS: Children's teeth", url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/" },
    { name: "Smiles for Life: Establish a dental home", url: "https://www.smilesforlifeoralhealth.org/topic/establish-a-dental-home/" },
  ],
};
export default kids;
