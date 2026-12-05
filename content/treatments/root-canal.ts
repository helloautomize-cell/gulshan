import type { Treatment } from "../types";

const rootCanal: Treatment = {
  slug: "root-canal-treatment-pitampura",
  title: "Root Canal Treatment in Pitampura, Delhi",
  description: "Root canal treatment at Ritual Dentistry, Pitampura: what it involves, signs you may need one, one visit or staged, aftercare and costs explained by Dr. Smita Saraf.",
  crumb: "Root canal treatment",
  hero: {
    lab: "Saving teeth · Pitampura, Delhi",
    h1: ["Root canal treatment, to ", "save", " your own tooth."],
    lead: "A root canal removes infected or inflamed pulp from inside a tooth, cleans the canals and seals them, so the tooth can stay. At Ritual Dentistry it is done under local anaesthesia, usually in one or two visits, and the tooth is then protected with a filling or crown.",
    img: "/img/operatory.webp",
    alt: "Treatment room at Ritual Dentistry with the dental chair behind glass partitions",
    book: "Hello Ritual Dentistry, I would like to book a root canal consultation.",
    disc: {
      viewBox: "100 50 200 400",
      base: ["body"],
      frames: [
        { label: "Infected pulp", color: "#B83A2A", show: ["pulpInf"] },
        { label: "Cleaned", color: "#3B2620", show: ["pulpClean"] },
        { label: "Sealed", color: "#E8744F", show: ["gutta"] },
      ],
    },
  },
  facts: [
    { dt: "Visits", dd: "Usually 1 to 2" },
    { dt: "Comfort", dd: "Local anaesthesia" },
    { dt: "Chair time", dd: "45 to 90 min", confirm: true },
    { dt: "Afterwards", dd: "Filling or crown" },
  ],
  signs: {
    lab: "Is it your tooth?",
    h: ["Signs a tooth may need ", "help", "."],
    lead: "You do not need to know if you need a root canal. Tap what you have noticed, and we will tell you how soon to come in.",
    items: [
      { icon: "thermo", k: "Pain that lingers after hot or cold", b: "Pain that lingers after hot or cold", s: "Longer than a few seconds" },
      { icon: "moon", k: "Toothache that wakes me at night", b: "Toothache that wakes you at night", s: "Or throbs on its own", urgent: true, dark: true },
      { icon: "bite", k: "Pain when I bite down", b: "Pain when you bite down", s: "On one tooth" },
      { icon: "bump", k: "Swelling or a pimple on the gum", b: "Swelling or a pimple on the gum", s: "Near one tooth", urgent: true },
      { icon: "dark", k: "A tooth turning darker", b: "A tooth turning darker", s: "Grey or brown shade" },
      { icon: "crack", k: "A deep cavity, crack or old injury", b: "A deep cavity, crack or old injury", s: "Even without pain" },
    ],
    res: {
      none: ["Tap what you have noticed.", "Pick one or more signs. Nothing is sent until you press the WhatsApp button."],
      few: ["Worth a check soon.", "These signs can have several causes, from sensitivity to a cavity. An exam tells you which."],
      many: ["Please see a dentist this week.", "Several signs together are worth a prompt look."],
      urgent: ["Please see a dentist this week.", "Night pain or swelling can mean the nerve is involved or infected. Earlier care keeps more options open."],
    },
    ask: "Hello Ritual Dentistry, I would like a tooth check.",
  },
  scenes: {
    h: ["Five scenes, one ", "saved", " tooth."],
    cap: "Simplified illustration of a back tooth. Every tooth is assessed first.",
    steps: [
      { h: ["Numb and ", "settle"], p: "The gum is numbed with a gel, then local anaesthesia. You wait until the tooth feels fully numb before anything starts. Tell us if you are anxious and we go slower.", show: ["numb", "syringe", "pulpInf", "germs"] },
      { h: ["Isolate and ", "open"], p: "A thin rubber sheet, called a dam, keeps the tooth dry and clean. A small opening on top of the tooth reaches the pulp chamber inside.", show: ["pulpInf", "germs", "dam", "opening"] },
      { h: ["Clean the ", "canals"], p: "Fine files remove the infected pulp and shape each canal. The canals are rinsed to wash out bacteria. Sterilised kits are opened for you.", show: ["pulpClean", "debris", "dam", "opening", "file"] },
      { h: ["Fill and ", "seal"], p: "The clean canals are filled with a rubber-like material called gutta-percha and sealed so bacteria cannot return. The opening gets a filling.", show: ["pulpClean", "gutta", "dam", "temp"] },
      { h: ["Protect it for ", "years"], p: "A crown or a filling restores the tooth's strength, so you can chew on it normally again. Back teeth usually need a crown.", show: ["pulpClean", "gutta", "crown", "sparkle"] },
    ],
  },
  rooms: {
    h: ["Your visit, room by ", "room", "."],
    lead: "The same calm path every time. Timings are an example of a single-visit root canal.",
    items: [
      { t: "10:00", room: "reception", b: "Reception", x: "Settle in, share old X-rays and your medicines." },
      { t: "10:05", room: "consult", b: "Consultation room", x: "You describe the pain. Dr. Smita examines the tooth." },
      { t: "10:15", room: "xray", b: "X-ray room", x: "A digital X-ray shows the roots and any infection." },
      { t: "10:25", room: "operatory", b: "Treatment room", x: "Numbing first, then the root canal itself." },
      { t: "11:30", room: "lounge", b: "The lounge", x: "Rest a moment, get aftercare advice in writing." },
    ],
  },
  myths: {
    h: ["What people ", "believe", ", and what happens."],
    items: [
      { q: "\"A root canal is the most painful thing in dentistry.\"", a: "The tooth is numbed first. Most patients describe pressure and vibration rather than pain. The ache people remember is usually the infection before treatment." },
      { q: "\"It is better to just pull the tooth out.\"", a: "Keeping your own tooth keeps your bite and the bone around it. If a tooth cannot be saved, we explain the replacement options just as clearly." },
      { q: "\"It takes many, many visits.\"", a: "Many teeth are done in one or two visits. Infection or complex canals can need more, and you are told the plan before anything starts." },
      { q: "\"The pain stopped, so I do not need it.\"", a: "Pain can stop when the nerve dies, while the infection stays and spreads. A quick check tells you what is going on." },
      { q: "\"Antibiotics will fix it.\"", a: "Antibiotics can calm a spreading infection for a while, but they cannot reach bacteria inside a tooth with dead pulp. The canals still need cleaning." },
    ],
  },
  how: {
    h: ["Careful at every ", "step", "."],
    lead: "What you can expect from a root canal at Ritual Dentistry, before, during and after.",
    diag: { img: "/img/xray.webp", alt: "Digital X-ray machine at the clinic", lab: "Diagnosis first", h: "We find the cause before we treat.", p: "An exam, simple tests on the tooth and a digital X-ray show the roots, canals and any infection at the tip." },
    est: { lab: "Costs before commitment", h: "An itemised estimate, in writing.", rows: ["Consultation", "X-ray, if needed", "Root canal", "Filling or crown"], note: "Cost depends on the tooth, the canals and the final restoration." },
    comfort: { lab: "Comfort, explained", h: "Numb first. Breaks when you need them.", p: "Raise a hand and we pause." },
    pace: { lab: "Pace", h: "One visit, or staged.", opts: [["One visit", "Suitable when there is no active swelling and the canals are straightforward."], ["Staged", "Used when there is infection or complex canals: medicine is placed inside, and the tooth is finished a week or so later."]] },
    tool: { lab: "Instruments", h: "Fine files, sterilised kits." },
    extra: { lab: "Already had one?", h: "A second look at a treated tooth.", p: "If an old root canal hurts again, we check the filling and canals before suggesting retreatment or other options." },
  },
  compare: {
    lab: "Save or replace?",
    h: ["Two honest ", "paths", "."],
    lead: "Not every tooth can be saved. Dr. Smita tells you which path suits yours, and why. Hover or tap a side to compare.",
    note: "A general comparison. Your options depend on the tooth after an exam.",
    a: { title: ["Root canal ", "and", " crown"], icon: "molar", rows: [["Your own tooth", "Kept"], ["Usual visits", "1 to 2, plus a crown visit"], ["Chewing again", "In days, gently"], ["Bone around it", "Stays in use"]] },
    b: { title: ["Removal ", "and", " implant"], icon: "implant", rows: [["Your own tooth", "Removed"], ["Usual visits", "3 or more, over months"], ["Chewing again", "After healing, in stages"], ["Bone around it", "Needs an implant to stay"]] },
  },
  after: {
    h: ["The days after, ", "step", " by step."],
    lead: "Slide along to see what is normal, and when to call us.",
    steps: [
      ["Right after", "Wait for the numbness to wear off.", "Your lip and cheek stay numb for two to three hours. Avoid hot drinks and chewing until it wears off, so you do not bite your cheek."],
      ["First evening", "Mild tenderness is normal.", "The tooth may feel sore when you bite. Take a pain reliever if Dr. Smita advised one, and chew on the other side."],
      ["Day 2 to 3", "It settles.", "Tenderness usually fades over a few days. Keep brushing and flossing normally, gently around the tooth."],
      ["1 to 2 weeks", "Seal it with a crown or filling.", "The final restoration protects the tooth from breaking. Until then, avoid hard or sticky food on that side."],
      ["6 months", "A quick review.", "A check, and an X-ray if needed, confirms the area has healed. Then regular six-month check-ups."],
    ],
    call: ["Pain gets worse after day three", "New swelling appears", "The temporary filling falls out", "Your bite feels high"],
  },
  guide: {
    h: ["The full guide to a ", "root canal", "."],
    intro: "Most people hear the words root canal and brace for the worst. In practice it is a careful, routine way to keep a tooth that would otherwise have to come out. This guide explains what is happening inside the tooth, how the treatment works, what it can and cannot do, and the choices you have.",
    sections: [
      { id: "what", h: "What a root canal actually is", body: [
        "Every tooth has a soft core called the pulp. It holds the nerve and blood supply, and it runs from the chamber under the biting surface down thin channels inside each root. These channels are the root canals. A front tooth usually has one canal, while a back molar can have three or four, sometimes curved or very narrow.",
        "When decay, a crack or an old injury lets bacteria reach the pulp, it becomes inflamed and then infected. The pulp cannot heal itself once this happens, because it sits inside hard walls with only a tiny opening at the root tip. Root canal treatment, also called endodontic treatment, removes that pulp, cleans and shapes the canals, and fills them so bacteria cannot move back in. The tooth stays in your mouth and keeps working; it simply no longer has a living nerve.",
      ] },
      { id: "why", h: "Why the pulp gets infected", body: [
        "The common causes are a deep cavity that has reached the nerve, a crack in the tooth, a large or leaking old filling, repeated work on the same tooth, or a knock to the mouth, sometimes years ago. Grinding your teeth can also open fine cracks over time.",
        "Left alone, the infection does not stay inside the tooth. It can spread out of the root tip into the bone and form an abscess, a pocket of pus that causes swelling, a bad taste or a small pimple on the gum. Treating it early usually means a more predictable result and fewer visits.",
        { note: "Antibiotics alone cannot fix an infected pulp. They may be prescribed when an infection is spreading, but the inside of the tooth still has to be cleaned." },
      ] },
      { id: "signs", h: "Signs you may need one", body: [
        "Some teeth make it obvious, others give no warning at all and the problem is found on an X-ray during a check-up. Common signs include:",
        { ul: ["Pain with hot or cold that lingers after the drink is gone", "A toothache that throbs on its own or wakes you at night", "Pain when you bite or press on one tooth", "Swelling of the gum or face near a tooth, or a pimple on the gum", "A tooth that has turned grey or darker than its neighbours", "A deep cavity, a crack, or a tooth that was hit in the past"] },
        "None of these signs means a root canal for certain. Sensitivity can come from worn enamel, and biting pain can come from a high filling or gum problems. That is why the diagnosis comes first.",
      ] },
      { id: "diagnosis", h: "How Dr. Smita decides", body: [
        "At the first visit you describe what you have been feeling, and Dr. Smita examines the tooth and the gum around it. Simple tests help: a cold test shows how the nerve responds, and gentle tapping shows whether the area around the root is inflamed. A digital X-ray shows the depth of decay, the shape and number of roots, and any shadow of infection at the tip.",
        "From this she tells you whether the tooth can be saved, how complex the canals look, whether treatment can be finished in one visit, and what restoration the tooth will need afterwards. You get the plan and an itemised estimate before anything is agreed. If a tooth is cracked through the root or too broken to restore, she will say so plainly and explain the alternatives.",
      ] },
      { id: "treatment", h: "What happens during treatment", body: [
        "The treatment follows the five scenes shown higher up this page: numbing, isolating the tooth with a rubber dam, cleaning and shaping the canals, filling and sealing them, and finally restoring the top of the tooth. Most appointments take between forty-five and ninety minutes, depending on the tooth.",
        "Teeth with active swelling, heavy infection or unusual canals are often treated in stages. After cleaning, a medicine is placed inside the canals and the tooth is closed with a temporary filling. A week or so later, once things have settled, the canals are filled and sealed. Staging is not a sign that anything has gone wrong; it gives the area time to calm down.",
      ] },
      { id: "crown", h: "Why a crown often follows", body: [
        "A tooth that needed a root canal has usually already lost a lot of structure to decay, cracks or old fillings, and the access opening removes a little more. Back teeth take heavy chewing forces, so a weakened molar or premolar can split if it is left with only a filling. A crown covers and holds the tooth together.",
        "Front teeth that still have strong walls can sometimes be restored with a filling alone. Dr. Smita will explain which suits your tooth, and the crown is included in the estimate you receive at the start so there are no surprises later.",
      ] },
      { id: "outcome", h: "How long a treated tooth lasts", body: [
        "Root canal treatment is usually successful. The NHS notes that around nine out of ten treated teeth survive for up to ten years, and many last far longer. The things that help most are a well-sealed final restoration, placed without long delay, and good everyday care: brushing twice a day, cleaning between teeth and regular check-ups.",
        "Occasionally a treated tooth becomes infected again, for example if a filling leaks or a new crack appears. In that case retreatment, a small surgical procedure at the root tip, or removal may be discussed. A review X-ray after a few months shows how the bone around the root is healing.",
      ] },
      { id: "choices", h: "Your choices", body: [
        "If a root canal is recommended, you have three broad options. You can save the tooth with root canal treatment and a crown. You can have the tooth removed and replace it with an implant, a bridge or a partial denture. Or you can have it removed and leave the gap, which can let neighbouring teeth drift and affect your bite over time.",
        "Doing nothing is not a safe option once the pulp is infected, even if the pain fades. Dr. Smita will talk through each path, including time, visits and cost, so you can choose with the full picture.",
      ] },
    ],
  },
  faq: {
    h: ["Root canal ", "questions", "."],
    items: [
      { q: "Does a root canal hurt?", a: "The tooth is numbed with local anaesthesia, so treatment should feel comfortable. Some tenderness for a few days afterwards is common. Tell us about any anxiety so we can adjust your care." },
      { q: "Can it be finished in one visit?", a: "Some teeth can be treated in one visit. Infection, curved or extra canals, or retreatment may need more appointments. You are told the plan after the tooth is assessed." },
      { q: "Will I need a crown afterwards?", a: "Back teeth and teeth with a lot of damage usually need a crown to protect them. Front teeth with enough structure can sometimes be restored with a filling." },
      { q: "How much does a root canal cost in Pitampura?", a: "It depends on the tooth, how complex the canals are, whether it is a retreatment and the final restoration. You get an itemised estimate after the examination, before you agree to anything." },
      { q: "Can I go to work the same day?", a: "Most people go back to work or study the same day. Your lip may stay numb for a couple of hours, so plan a soft meal for later." },
      { q: "Is a root canal safe during pregnancy?", a: "Urgent dental infections should be treated, and local anaesthesia and shielded X-rays are generally considered safe. Tell us you are pregnant so we can plan timing and medicines with you and, if needed, your doctor." },
      { q: "Can a treated tooth need another root canal?", a: "Sometimes. A leak, a missed canal or a new crack can let infection back in. We assess the old root filling and crown before discussing retreatment or other options." },
      { q: "Which metro is closest to the clinic?", a: "Shakurpur on the Pink Line is about 1 km away. Kohat Enclave on the Red Line is about 1.5 km away." },
    ],
  },
  related: [
    { slug: "dental-crowns-pitampura", why: "Protects the tooth after a root canal." },
    { slug: "dental-implants-pitampura", why: "When a tooth cannot be saved." },
    { slug: "general-dentistry-pitampura", why: "Fillings and check-ups that prevent the next one." },
    { slug: "oral-surgery-pitampura", why: "Wisdom teeth and extractions." },
    { slug: "gum-disease-treatment-pitampura", why: "Healthy gums hold treated teeth well." },
  ],
  cta: { lab: "Toothache today?", h: ["Find out if your tooth can be ", "saved", "."], p: "Message us with where it hurts and since when. The clinic will confirm a time, often the same or next day." },
  sources: [
    { name: "NHS: Root canal treatment", url: "https://www.nhs.uk/tests-and-treatments/root-canal-treatment/" },
    { name: "American Association of Endodontists: Root canal explained", url: "https://www.aae.org/patients/root-canal-treatment/what-is-a-root-canal/root-canal-explained/" },
    { name: "Mayo Clinic: Root canal treatment", url: "https://www.mayoclinic.org/diseases-conditions/tooth-abscess/in-depth/root-canal/art-20585454" },
  ],
};
export default rootCanal;
