import type { Treatment } from "../types";

const gum: Treatment = {
  slug: "gum-disease-treatment-pitampura",
  title: "Gum Disease Treatment in Pitampura, Delhi",
  description: "Gum disease treatment at Ritual Dentistry, Pitampura: bleeding, receding or loose teeth, deep cleaning, what to expect and how to keep gums healthy, explained by Dr. Smita Saraf.",
  crumb: "Gum treatment",
  hero: {
    lab: "Everyday care · Pitampura, Delhi",
    h1: ["Gum treatment, to keep your teeth held ", "firmly", "."],
    lead: "Gum disease starts quietly, with gums that bleed when you brush, and can slowly loosen teeth if it is left alone. At Ritual Dentistry treatment begins with careful gum charting, then deep cleaning below the gum line and a plan for home care, reviewed over the following weeks.",
    img: "/img/waiting.webp",
    alt: "Waiting area at Ritual Dentistry",
    book: "Hello Ritual Dentistry, I would like a gum check.",
    disc: {
      viewBox: "80 150 240 220",
      base: ["boneLow", "body", "pulp", "gum"],
      frames: [
        { label: "Inflamed", color: "#C9452E", show: ["pocket", "tartarDeep"] },
        { label: "Cleaned", color: "#9ED8F0", show: ["pocket"] },
        { label: "Healing", color: "#E8744F", show: ["heal"] },
      ],
    },
  },
  facts: [
    { dt: "First step", dd: "Gum charting" },
    { dt: "Treatment", dd: "Deep cleaning" },
    { dt: "Visits", dd: "Usually 2 to 4", confirm: true },
    { dt: "Review", dd: "After 6 to 12 weeks" },
  ],
  signs: {
    lab: "Are your gums healthy?",
    h: ["Signs your gums need ", "care", "."],
    lead: "Healthy gums are pink, firm and do not bleed. Tap what you have noticed, and we will suggest how soon to come in.",
    items: [
      { icon: "bleed", k: "Gums bleed when I brush or floss", b: "Gums bleed when you brush", s: "Or when you floss" },
      { icon: "recede", k: "Gums pulling back from teeth", b: "Gums pulling back", s: "Teeth look longer" },
      { icon: "breath", k: "Bad breath or a bad taste", b: "Bad breath or taste", s: "That keeps coming back" },
      { icon: "loose", k: "A tooth feels loose or has moved", b: "A loose or shifting tooth", s: "New gaps appearing", urgent: true, dark: true },
      { icon: "bump", k: "Swollen, red or tender gums", b: "Swollen, red gums", s: "Tender when you chew" },
      { icon: "bump", k: "Pus or a gum boil", b: "Pus or a gum boil", s: "Near one tooth", urgent: true },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more. Nothing is sent until you press the WhatsApp button."],
      few: ["Worth a gum check soon.", "Early gum inflammation is very treatable. A check and a clean often settle it."],
      many: ["Please book a gum check soon.", "Several signs together can mean gum disease has moved below the gum line."],
      urgent: ["Please come in this week.", "Loose teeth or pus can mean active infection around the roots. Earlier treatment protects the support that is left."],
    },
    ask: "Hello Ritual Dentistry, I would like a gum check.",
  },
  scenes: {
    h: ["Five scenes, firmer ", "gums", "."],
    cap: "Simplified illustration of a tooth with gum disease. Every mouth is charted first.",
    base: ["boneLow", "body", "pulp", "gum"],
    steps: [
      { h: ["Chart every ", "pocket"], p: "A thin probe gently measures the gap between gum and tooth at several points on every tooth. X-rays show the level of bone. This is your starting map.", show: ["pocket", "tartarDeep", "gumRed", "probe"] },
      { h: ["Numb the ", "area"], p: "Deep cleaning goes below the gum line, so the area is usually numbed first. We often treat one or two sections of the mouth per visit.", show: ["pocket", "tartarDeep", "gumRed", "numb", "syringe"] },
      { h: ["Clean below the ", "gum"], p: "Fine ultrasonic and hand instruments remove hardened deposits from the root surfaces, deep inside each pocket.", show: ["pocket", "tartarDeep", "gumRed", "curette"] },
      { h: ["Smooth the ", "roots"], p: "Root surfaces are left smooth and clean, so the gum can heal and tighten against the tooth again.", show: ["pocket", "scaler"] },
      { h: ["Heal and ", "review"], p: "Over the next weeks the gums shrink and firm up. We re-measure the pockets to see how they have responded and plan regular care.", show: ["heal"] },
    ],
  },
  rooms: {
    h: ["A gum visit, room by ", "room", "."],
    lead: "An example of the first gum assessment. Deep cleaning visits follow on separate days.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "Tell us about diabetes, smoking and any medicines." },
      { t: "10:05", room: "consult", b: "Consultation room", x: "What you have noticed, and how long for." },
      { t: "10:15", room: "operatory", b: "Treatment room", x: "Gum charting, measured tooth by tooth." },
      { t: "10:35", room: "xray", b: "X-ray room", x: "X-rays show the bone around the roots." },
      { t: "10:45", room: "consult", b: "Consultation room", x: "Your gum chart explained, and the plan in writing." },
    ],
  },
  myths: {
    h: ["What people ", "believe", " about gums."],
    items: [
      { q: "\"Bleeding gums are normal.\"", a: "Healthy gums do not bleed when you brush. Bleeding is the earliest sign of inflammation, and the easiest stage to reverse." },
      { q: "\"Gum disease only affects older people.\"", a: "It can start in your twenties or thirties. Smoking, diabetes, stress and pregnancy all raise the risk." },
      { q: "\"Loose teeth always have to come out.\"", a: "Many loose teeth firm up once the gum infection is treated and the gums heal. Each tooth is assessed on its own." },
      { q: "\"Mouthwash will fix it.\"", a: "Mouthwash can help for a short time, but it cannot remove tartar below the gum. That needs professional cleaning." },
      { q: "\"Once treated, it is gone for good.\"", a: "Gum disease can come back. Regular cleaning visits and good home care keep it under control for the long term." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "How gum disease is treated at Ritual Dentistry, from the first measurement to long-term care.",
    diag: { img: "/img/xray.webp", alt: "Digital X-ray machine at the clinic", lab: "Measured, not guessed", h: "Your gums, charted tooth by tooth.", p: "Pocket depths, bleeding points and X-rays give a clear picture of how much support each tooth has." },
    est: { lab: "Costs before commitment", h: "The whole plan, priced in writing.", rows: ["Gum charting", "X-rays", "Deep cleaning per section", "Review visit"], note: "Cost depends on how many areas need deep cleaning." },
    comfort: { lab: "Comfort, explained", h: "Numbed for deep cleaning.", p: "Raise a hand and we pause." },
    pace: { lab: "Stage", h: "Matched to your gums.", opts: [["Early", "Gingivitis: a thorough clean and better home care usually reverse it within weeks."], ["Advanced", "Periodontitis: deep cleaning in sections, then reviews every three to four months to keep it stable."]] },
    tool: { lab: "Instruments", h: "Fine scalers for deep pockets." },
    extra: { lab: "Diabetes or smoking?", h: "Care that accounts for your health.", p: "Both make gum disease harder to control. We plan treatment and review visits around them, and work with your doctor where helpful." },
  },
  compare: {
    lab: "Treat now or wait?",
    h: ["Two different ", "futures", "."],
    lead: "Gum disease rarely hurts, which makes it easy to put off. Hover or tap a side to compare.",
    note: "A general comparison. How gums respond depends on the stage, your health and home care.",
    a: { title: ["Treated ", "early", ""], icon: "molar", rows: [["Bleeding", "Usually stops in weeks"], ["Bone support", "Kept"], ["Teeth", "Stay firm"], ["Treatment", "Cleaning and reviews"]] },
    b: { title: ["Left ", "alone", ""], icon: "t-imp", rows: [["Bleeding", "Continues"], ["Bone support", "Slowly lost"], ["Teeth", "May loosen and drift"], ["Treatment", "Extractions, implants"]] },
  },
  after: {
    h: ["After deep cleaning, ", "step", " by step."],
    lead: "Slide along to see what is normal, and when to call us.",
    steps: [
      ["Right after", "Wait for the numbness to wear off.", "Avoid hot drinks and chewing on the treated side until feeling returns."],
      ["First 2 days", "Gums may ache.", "Some soreness and sensitivity are normal. Take a pain reliever if advised, and rinse gently with warm salt water."],
      ["First weeks", "Gums shrink and firm up.", "As swelling goes down, teeth may look slightly longer and feel sensitive to cold. This usually eases."],
      ["Every day", "Home care does the rest.", "Brush twice a day and use interdental brushes in the sizes we show you. This is the most important part of treatment."],
      ["Every 3 to 6 months", "Keep it stable.", "Regular gum care visits stop deposits building up again. We re-measure the pockets to track progress."],
    ],
    call: ["Swelling or pain gets worse after day three", "You notice pus or a bad taste", "A tooth feels looser than before", "Bleeding does not settle"],
  },
  guide: {
    h: ["The full guide to ", "gum disease", "."],
    intro: "Gum disease is one of the most common reasons adults lose teeth, yet it rarely hurts until late. The good news is that it is largely preventable and, caught early, very treatable. This guide explains how gum disease develops, who is at risk, how it is treated and what you can do to keep your gums healthy for life.",
    sections: [
      { id: "what", h: "What gum disease is", body: [
        "Gum disease is inflammation of the tissues that hold your teeth in place. It is caused by plaque, the film of bacteria that forms on teeth every day. When plaque is not cleaned away, it hardens into tartar and the gums react.",
        "The first stage is gingivitis: gums that are red, swollen and bleed when you brush. At this stage no permanent damage has been done, and a thorough clean with good home care reverses it. If it continues, it can become periodontitis, where the gum pulls away from the tooth to form a pocket, and the bone that supports the tooth is slowly lost.",
      ] },
      { id: "signs", h: "Signs to watch for", body: [
        { ul: ["Gums that bleed when you brush, floss or eat", "Red, swollen or tender gums", "Bad breath or a bad taste that keeps coming back", "Gums pulling back so teeth look longer", "Teeth that feel loose, or new gaps between teeth", "Pus between a tooth and the gum, or a gum boil"] },
        "Many people have none of these signs and still have gum disease, which is why gum checks are part of every check-up.",
      ] },
      { id: "risk", h: "Who is at higher risk", body: [
        "Anyone can develop gum disease, but some things make it more likely or harder to control: smoking and chewing tobacco, diabetes, pregnancy and hormonal changes, stress, some medicines that cause a dry mouth or gum overgrowth, crowded teeth that are hard to clean, and a family history of gum problems.",
        { note: "Smoking can hide gum disease, because it reduces bleeding. Smokers may have advanced disease with very little warning." },
      ] },
      { id: "treat", h: "How gum disease is treated", body: [
        "Treatment always starts with measuring. Dr. Smita charts the pocket depths around every tooth and takes X-rays to see the bone. This gives a baseline to compare against later.",
        "For gingivitis, a professional clean and better home care are usually enough. For periodontitis, deep cleaning, sometimes called root surface debridement or scaling and root planing, removes plaque and tartar from the root surfaces inside the pockets. It is done under local anaesthesia, often one or two sections of the mouth at a time.",
        "Six to twelve weeks later the pockets are measured again. Most improve. Areas that remain deep may need further cleaning, and in some cases referral for gum surgery is discussed.",
      ] },
      { id: "home", h: "Your part in treatment", body: [
        "Professional cleaning removes what has built up, but daily cleaning at home is what keeps gums healthy. This matters so much that gum treatment is a partnership.",
        { ul: ["Brush twice a day for two minutes, angling the brush towards the gum line", "Clean between teeth every day with interdental brushes in the sizes we show you", "Stop smoking, or cut down; it is one of the biggest things you can do for your gums", "If you have diabetes, keeping it well controlled helps your gums heal"] },
      ] },
      { id: "after", h: "Long-term care", body: [
        "Periodontitis can be controlled, but it does not go away for good. After treatment, regular gum care visits every three to six months remove new deposits before they cause damage, and allow any change to be spotted early.",
        "Gums that have receded do not usually grow back, and some sensitivity or small gaps between teeth can remain once swelling settles. Teeth that were lost to advanced disease can be replaced once the gums are stable, with an implant, a bridge or a denture.",
      ] },
      { id: "health", h: "Gums and your general health", body: [
        "Gum disease is linked with other health conditions. People with diabetes are more prone to gum disease, and untreated gum disease can make blood sugar harder to control. Research has also found links with heart disease and with problems in pregnancy. Looking after your gums is part of looking after your health.",
      ] },
    ],
  },
  faq: {
    h: ["Gum treatment ", "questions", "."],
    items: [
      { q: "Is gum disease curable?", a: "Gingivitis is reversible. Periodontitis can be controlled so it stops getting worse, with treatment and regular care, but lost bone does not usually grow back." },
      { q: "Does deep cleaning hurt?", a: "The area is numbed, so treatment should feel comfortable. Gums may be sore for a day or two afterwards." },
      { q: "Will my loose teeth tighten?", a: "Often, yes, once the infection settles and the gums heal. Teeth with very little bone left may not, and we will talk about options." },
      { q: "How many visits will I need?", a: "Usually two to four visits for deep cleaning, then a review after six to twelve weeks, and regular care every three to six months." },
      { q: "How much does gum treatment cost in Pitampura?", a: "It depends on how many areas need deep cleaning and how often you need review visits. You get a written estimate after charting." },
      { q: "Why do my teeth look longer after treatment?", a: "As swollen gums shrink back to a healthy shape, more of the tooth shows. This is a sign of healing, though it can feel sensitive at first." },
      { q: "Can gum disease affect my general health?", a: "It is linked with diabetes and heart health. Treating gum disease is good for your mouth and part of caring for your overall health." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "teeth-cleaning-pitampura", why: "Regular cleaning keeps gums healthy." },
    { slug: "dental-implants-pitampura", why: "Replacing teeth once gums are stable." },
    { slug: "general-dentistry-pitampura", why: "Check-ups that include a gum check." },
    { slug: "full-mouth-rehabilitation-pitampura", why: "When many teeth have been affected." },
    { slug: "root-canal-treatment-pitampura", why: "When infection reaches the nerve." },
  ],
  cta: { lab: "Gums bleeding?", h: ["Get your gums ", "checked", " properly."], p: "Message us with what you have noticed. The clinic will confirm a time for a gum assessment." },
  sources: [
    { name: "NHS: Gum disease treatment", url: "https://www.nhs.uk/conditions/gum-disease/treatment/" },
    { name: "ADA MouthHealthy: Scaling and root planing", url: "https://www.mouthhealthy.org/all-topics-a-z/scaling-and-root-planing" },
    { name: "UK Government: Delivering better oral health, periodontal diseases", url: "https://www.gov.uk/government/publications/delivering-better-oral-health-an-evidence-based-toolkit-for-prevention/chapter-5-periodontal-diseases" },
  ],
};
export default gum;
