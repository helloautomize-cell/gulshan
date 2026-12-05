/** Concern finder on the home page: [concern, treatment index, alternative index | null, note, urgent]. */
export const CONCERNS: [string, number, number | null, string, 0 | 1][] = [
  ["Stings with cold or sweets", 0, 1, "Often worn enamel near the gum, or a small cavity. A check-up finds which, and most fixes take one visit.", 0],
  ["Aches at night or on its own", 3, 4, "Pain that wakes you can mean the nerve is involved. Please come in within a day or two.", 1],
  ["Gums bleed when I brush", 2, 1, "Usually the first sign of gum inflammation. A gum check and a deep clean often settle it.", 0],
  ["A gap from a missing tooth", 5, 6, "A gap can be filled with an implant, a bridge or a denture. The plan starts with a scan.", 0],
  ["Crooked or crowded teeth", 8, null, "Braces or clear aligners, planned after photos, records and a bite check.", 0],
  ["Stained or yellow teeth", 10, 11, "Whitening is done after checking that your teeth and gums suit it.", 0],
  ["Wisdom tooth pain or swelling", 7, null, "An X-ray shows how the tooth sits before anything is decided.", 1],
  ["My child needs a first visit", 9, null, "By the first birthday, or any time you have a worry. A parent stays in the room.", 0],
  ["Many teeth worn or broken", 6, 12, "Many worn or broken teeth are best rebuilt as one staged plan.", 0],
];
