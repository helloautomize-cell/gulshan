import type { Treatment } from "../types";

const cleaning: Treatment = {
  slug: "teeth-cleaning-pitampura",
  title: "Teeth Cleaning in Pitampura, Delhi: Scaling and Polishing",
  description: "Professional teeth cleaning at Ritual Dentistry, Pitampura: what scaling and polishing involve, how often you need it, sensitivity afterwards and home care, explained by Dr. Smita Saraf.",
  crumb: "Teeth cleaning",
  hero: {
    lab: "Everyday care · Pitampura, Delhi",
    h1: ["Teeth cleaning that reaches what brushing ", "cannot", "."],
    lead: "A professional clean, called scaling and polishing, removes hardened tartar and surface stains from your teeth and along the gum line. At Ritual Dentistry it starts with a gum check, takes about half an hour and ends with simple advice that keeps your teeth cleaner for longer.",
    img: "/img/operatory.webp",
    alt: "Treatment room at Ritual Dentistry with the dental chair",
    book: "Hello Ritual Dentistry, I would like to book a teeth cleaning.",
    disc: {
      viewBox: "90 60 220 230",
      base: ["body", "gum"],
      frames: [
        { label: "Tartar", color: "#D9C27A", show: ["tartar", "gumRed", "stain"] },
        { label: "Scaled", color: "#9ED8F0", show: ["gumRed"] },
        { label: "Polished", color: "#E8744F", show: ["sparkle"] },
      ],
    },
  },
  facts: [
    { dt: "Time", dd: "About 30 to 45 min", confirm: true },
    { dt: "Comfort", dd: "Gentle, numbing if needed" },
    { dt: "How often", dd: "Every 6 to 12 months" },
    { dt: "Afterwards", dd: "Back to normal same day" },
  ],
  signs: {
    lab: "Due for a clean?",
    h: ["Signs your teeth need a ", "clean", "."],
    lead: "Tartar builds up quietly. Tap what you have noticed, and we will suggest how soon to book.",
    items: [
      { icon: "stain", k: "Yellow or brown deposits near the gums", b: "Yellow or brown deposits", s: "Near the gum line" },
      { icon: "bleed", k: "Gums bleed when I brush", b: "Gums bleed when you brush", s: "Or when you floss" },
      { icon: "breath", k: "Bad breath that does not go away", b: "Breath that stays stale", s: "Even after brushing" },
      { icon: "stain", k: "Tea, coffee or tobacco stains", b: "Tea, coffee or paan stains", s: "That brushing will not lift" },
      { icon: "calendar", k: "No cleaning in over a year", b: "No cleaning in over a year", s: "Even if nothing hurts" },
      { icon: "bump", k: "Swollen or puffy gums", b: "Swollen, puffy gums", s: "Red rather than pink", urgent: true, dark: true },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["A routine clean will help.", "These are common and usually sorted with a scale and polish. Book at a time that suits you."],
      many: ["Worth booking soon.", "Several signs together suggest tartar is irritating your gums. A clean and a gum check are a good next step."],
      urgent: ["Please book a gum check soon.", "Swollen gums can be a sign of gum disease, which needs more than a routine clean. Earlier care is simpler."],
    },
    ask: "Hello Ritual Dentistry, I would like to book a teeth cleaning.",
  },
  scenes: {
    h: ["Five scenes, one ", "fresh", " smile."],
    cap: "Simplified illustration of a back tooth with tartar at the gum line.",
    steps: [
      { h: ["Check the ", "gums"], p: "Before cleaning, Dr. Smita checks your gums and measures any gaps between gum and tooth. This decides whether a routine clean is enough.", show: ["tartar", "gumRed", "stain", "probe"] },
      { h: ["Lift the ", "tartar"], p: "An ultrasonic scaler vibrates hardened tartar off the teeth while a fine water spray rinses it away. You feel vibration and cool water.", show: ["tartar", "gumRed", "stain", "scaler"] },
      { h: ["Finish by ", "hand"], p: "Fine hand instruments smooth the surfaces and reach tight spots between teeth, so plaque has less to cling to.", show: ["gumRed", "stain", "floss"] },
      { h: ["Polish the ", "stains"], p: "A soft rotating cup and polishing paste lift tea, coffee and tobacco stains and leave the teeth smooth.", show: ["gumRed", "polish"] },
      { h: ["Gums ", "settle"], p: "With the irritation gone, gums usually tighten and stop bleeding within a week or two of good home care.", show: ["heal", "sparkle"] },
    ],
  },
  rooms: {
    h: ["A cleaning visit, room by ", "room", "."],
    lead: "An example of a cleaning appointment with a gum check.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "Settle in and tell us about any sensitive teeth." },
      { t: "10:05", room: "operatory", b: "Treatment room", x: "A gum check, then scaling with a fine water spray." },
      { t: "10:25", room: "operatory", b: "Treatment room", x: "Polishing, and a look at how you brush." },
      { t: "10:40", room: "consult", b: "Consultation room", x: "Home care tips, shown on your own teeth." },
      { t: "10:45", room: "lounge", b: "The lounge", x: "Your next clean booked, if you would like." },
    ],
  },
  myths: {
    h: ["What people ", "believe", " about cleaning."],
    items: [
      { q: "\"Scaling makes gaps between teeth.\"", a: "Scaling removes tartar that was filling the space. Gaps you notice afterwards were already there, hidden under tartar and swollen gum." },
      { q: "\"Cleaning wears away enamel.\"", a: "Scalers remove tartar, not enamel. Done properly, professional cleaning is safe to repeat as often as your gums need." },
      { q: "\"If I brush well, I never need a clean.\"", a: "Even careful brushers miss small areas. Plaque there hardens into tartar within days, and only instruments can remove it." },
      { q: "\"Bleeding means I should brush less.\"", a: "Bleeding usually means gums are inflamed by plaque. Gentle, thorough cleaning there, not less, helps them heal." },
      { q: "\"Cleaning will make my teeth white.\"", a: "Polishing removes surface stains, so teeth often look brighter. It does not change their natural shade. That is what whitening does." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "What a professional clean at Ritual Dentistry involves.",
    diag: { img: "/img/consult.webp", alt: "Consultation room with desk and screen", lab: "Gums first", h: "A routine clean, or a deep one?", p: "A quick gum check decides whether you need a routine scale and polish or deeper gum treatment." },
    est: { lab: "Costs before commitment", h: "What is included, in writing.", rows: ["Gum check", "Scaling", "Polishing", "Home care advice"], note: "Cost depends on how much tartar there is and whether gum treatment is needed." },
    comfort: { lab: "Comfort, explained", h: "Sensitive teeth? Tell us first.", p: "We can numb sensitive areas and go slower." },
    pace: { lab: "Visits", h: "One visit, or two.", opts: [["Routine", "Most cleans are done in one visit of about half an hour."], ["Heavy tartar", "If tartar is thick or gums are very tender, the clean may be split over two visits for comfort."]] },
    tool: { lab: "Instruments", h: "Ultrasonic and hand scalers." },
    extra: { lab: "Braces, crowns or implants?", h: "Cleaning around dental work.", p: "Brackets, bridges and implants need special care. We adapt the instruments and show you how to clean around them at home." },
  },
  compare: {
    lab: "Brushing alone or a clean?",
    h: ["What each one ", "removes", "."],
    lead: "Home care and professional cleaning do different jobs. Hover or tap a side to compare.",
    note: "You need both. Professional cleaning does not replace brushing twice a day.",
    a: { title: ["Professional ", "cleaning", ""], icon: "t-clean", rows: [["Soft plaque", "Removed"], ["Hard tartar", "Removed"], ["Below the gum line", "Reached"], ["Surface stains", "Polished away"]] },
    b: { title: ["Brushing ", "alone", ""], icon: "t-gen", rows: [["Soft plaque", "Removed daily"], ["Hard tartar", "Cannot remove"], ["Below the gum line", "Not reached"], ["Surface stains", "Slowly build up"]] },
  },
  after: {
    h: ["After your clean, ", "step", " by step."],
    lead: "Slide along to see what is normal after a clean, and when to call us.",
    steps: [
      ["Right after", "Teeth feel smooth.", "Your teeth may feel unusually smooth and slightly sensitive to cold. You can eat and drink straight away unless you were numbed."],
      ["First evening", "A little tenderness is normal.", "Gums may feel tender or bleed slightly when you brush tonight. Keep brushing gently; it helps them heal."],
      ["Days 2 to 7", "Gums tighten up.", "Bleeding and swelling usually settle within a week. A warm salt-water rinse can soothe tender spots."],
      ["Every day", "Keep tartar away.", "Brush twice a day, clean between teeth once a day, and keep sugary snacks to mealtimes."],
      ["6 to 12 months", "Your next clean.", "How often depends on how quickly tartar builds for you. We will suggest an interval that suits your mouth."],
    ],
    call: ["Bleeding has not settled after two weeks", "Sensitivity gets worse, not better", "A gum feels swollen or sore", "A filling or crown feels rough"],
  },
  guide: {
    h: ["The full guide to ", "teeth cleaning", "."],
    intro: "Brushing removes most of the plaque on your teeth, but not all of it. What stays behind hardens into tartar, and tartar is where gum problems begin. This guide explains what tartar is, what happens during a professional clean, how it feels, how often you need one and how to keep your teeth cleaner in between.",
    sections: [
      { id: "tartar", h: "Plaque, tartar and why they matter", body: [
        "Plaque is a soft, sticky film of bacteria that forms on teeth every day. If it is not removed, minerals from your saliva harden it into tartar, also called calculus, within a few days. Tartar is rough and porous, so more plaque sticks to it, and it cannot be brushed or flossed away.",
        "Tartar along and under the gum line irritates the gums. They become red, swollen and bleed easily, a stage called gingivitis. Gingivitis is reversible with cleaning and good home care. Left alone, it can progress to periodontitis, where the support around the teeth is slowly lost.",
      ] },
      { id: "what", h: "What a scale and polish involves", body: [
        "The visit starts with a check of your gums. Dr. Smita looks for bleeding and gently measures the space between gum and tooth, called a pocket. Shallow pockets mean a routine clean is enough; deeper ones may need gum treatment.",
        "Scaling comes next. An ultrasonic scaler uses fast vibration and a water spray to break tartar off the teeth, and hand instruments finish the job in tight areas. Polishing follows, using a soft rubber cup and paste to remove surface stains and smooth the teeth so plaque has less to grip.",
        { note: "If your gums are very sensitive or there is a lot of tartar, tell us. Numbing gel or local anaesthesia can be used, and the clean can be split over two visits." },
      ] },
      { id: "feel", h: "How it feels", body: [
        "Most people describe vibration, cool water and some scraping sounds rather than pain. Areas where gums are inflamed or roots are exposed can feel sensitive. You can raise a hand at any time and we will pause.",
        "Afterwards, teeth often feel smooth and look brighter. Some cold sensitivity for a few days is common, especially where thick tartar was covering the tooth. A sensitive toothpaste can help.",
      ] },
      { id: "often", h: "How often you need a clean", body: [
        "There is no fixed rule. People who build tartar quickly, smoke or chew tobacco, have diabetes, wear braces, or have had gum disease benefit from cleaning every three to six months. Others with healthy gums and little tartar may need one only once a year.",
        "Dr. Smita will suggest an interval based on how much tartar she finds and how your gums respond, and adjust it over time.",
      ] },
      { id: "stains", h: "Stains, and what cleaning can and cannot do", body: [
        "Tea, coffee, red wine, turmeric, tobacco and paan leave stains on the surface of teeth. Polishing removes most of these, which is why teeth often look lighter after a clean.",
        "Polishing does not change the colour of the tooth itself. If you would like your teeth to be a lighter shade overall, professional whitening is the next step, and it works well on freshly cleaned teeth.",
      ] },
      { id: "home", h: "Keeping teeth clean at home", body: [
        { ul: ["Brush twice a day for two minutes with a soft brush and fluoride toothpaste", "Angle the bristles towards the gum line and use small, gentle circles", "Clean between teeth daily with floss or interdental brushes", "Brush or scrape your tongue to reduce bacteria and stale breath", "Replace your toothbrush every three months, or sooner if the bristles splay"] },
        "Electric toothbrushes help some people clean more evenly, but a manual brush used carefully works well too. Ask us to show you the technique on your own teeth; it often makes the biggest difference.",
      ] },
      { id: "health", h: "Gums and general health", body: [
        "Healthy gums matter beyond the mouth. Research links gum disease with diabetes control and heart health, and pregnancy can make gums more prone to inflammation. Regular cleaning is a simple way to keep gums healthy through all of these.",
        "If you are pregnant, have diabetes or take blood thinners, tell us before your clean so we can plan it safely.",
      ] },
    ],
  },
  faq: {
    h: ["Teeth cleaning ", "questions", "."],
    items: [
      { q: "Does teeth cleaning hurt?", a: "Most people feel vibration and pressure rather than pain. Sensitive areas can be numbed, and you can ask us to pause at any time." },
      { q: "How long does a cleaning take?", a: "Usually about 30 to 45 minutes, including the gum check. Heavy tartar may need a second visit." },
      { q: "Will scaling loosen my teeth?", a: "No. Teeth that feel loose after scaling were already held partly by tartar and swollen gum. Removing it lets the gums heal around them." },
      { q: "Is scaling safe during pregnancy?", a: "Yes, cleaning is generally safe and often helpful, because pregnancy can make gums swell and bleed. Tell us you are pregnant when you book." },
      { q: "How much does teeth cleaning cost in Pitampura?", a: "It depends on how much tartar there is and whether deeper gum treatment is needed. You are told the cost before cleaning starts." },
      { q: "Can I eat after a cleaning?", a: "Yes, straight away, unless you were numbed. Avoid strongly coloured food and drinks for a few hours to keep the polish looking its brightest." },
      { q: "Why do my gums bleed after cleaning?", a: "Inflamed gums bleed easily when tartar is removed. Bleeding usually stops within a few days and the gums settle within a week or two." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "gum-disease-treatment-pitampura", why: "When a routine clean is not enough." },
    { slug: "general-dentistry-pitampura", why: "Check-ups to go with your clean." },
    { slug: "teeth-whitening-pitampura", why: "A lighter shade after cleaning." },
    { slug: "braces-pitampura", why: "Cleaning around brackets and wires." },
    { slug: "kids-dentistry-pitampura", why: "Gentle cleaning for children." },
  ],
  cta: { lab: "Time for a clean?", h: ["Book a gentle, thorough ", "clean", "."], p: "Message us with a day and time that suits you. The clinic will confirm your appointment." },
  sources: [
    { name: "ADA MouthHealthy: Scaling and root planing", url: "https://www.mouthhealthy.org/all-topics-a-z/scaling-and-root-planing" },
    { name: "NHS: Gum disease", url: "https://www.nhs.uk/conditions/gum-disease/" },
    { name: "Cleveland Clinic: Dental check-up and cleaning", url: "https://my.clevelandclinic.org/health/diagnostics/11187-dental-check-up" },
  ],
};
export default cleaning;
