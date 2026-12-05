import type { Treatment, H3 } from "@/content/types";
import { site } from "@/lib/site-config";
import { TREATMENTS, href, type TItem } from "@/lib/treatments";
import { abs, SITE_URL } from "./url";

type Node = Record<string, unknown>;
type MaybeNode = Node | null | undefined | false;

export const IDS = {
  website: `${SITE_URL}/#website`,
  org: `${SITE_URL}/#organization`,
  clinic: `${SITE_URL}/#clinic`,
  dentist: `${SITE_URL}/#dr-smita-saraf`,
} as const;

export const ref = (id: string) => ({ "@id": id });
export const h3Text = (h: H3 | readonly (string | undefined)[]) => h.filter(Boolean).join("").replace(/\s+/g, " ").trim();

function clean(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(clean).filter((x) => x !== undefined);
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v as Node).map(([k, x]) => [k, clean(x)]).filter(([, x]) => x !== undefined));
  }
  return v;
}

export function graph(...nodes: MaybeNode[]): Node {
  return clean({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) }) as Node;
}

const address = {
  "@type": "PostalAddress",
  streetAddress: `${site.address.line1}, ${site.address.line2}`,
  addressLocality: "Pitampura",
  addressRegion: "Delhi",
  postalCode: site.address.pin,
  addressCountry: "IN",
};

const geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };
const openingHoursSpecification = [{
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "10:00",
  closes: "20:00",
}];

const delhi = { "@type": "City", name: "Delhi", containedInPlace: { "@type": "Country", name: "India", alternateName: "IN" } };
const neighbourhoods = [
  "Pitampura", "Rohini", "Shalimar Bagh", "Netaji Subhash Place", "Ashok Vihar",
  "Prashant Vihar", "Saraswati Vihar", "Kohat Enclave", "Shakurpur", "Model Town",
];
const ncr = ["Gurugram", "Noida", "Ghaziabad", "Faridabad", "Sonipat", "Panipat"];
export const AREA_SERVED = [
  ...neighbourhoods.map((name) => ({ "@type": "Place", name, containedInPlace: delhi })),
  ...ncr.map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "Country", name: "India", alternateName: "IN" } })),
];

const treatmentServices = TREATMENTS.map((t) => ({ "@id": abs(`${href(t.slug)}#procedure`) }));

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": IDS.website,
    name: site.name,
    alternateName: "Ritual Dentistry Pitampura",
    url: abs("/"),
    inLanguage: "en-IN",
    publisher: ref(IDS.org),
  };
}

export function orgNode(): Node {
  return {
    "@type": "Organization",
    "@id": IDS.org,
    name: site.name,
    url: abs("/"),
    description: "Ritual Dentistry is a family and restorative dental clinic in Pitampura, Delhi, led by Dr. Smita Saraf.",
    logo: { "@type": "ImageObject", url: abs("/img/logo.webp") },
    image: abs("/img/exterior.webp"),
    founder: ref(IDS.dentist),
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

export function clinicNode(): Node {
  return {
    "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
    "@id": IDS.clinic,
    name: site.name,
    alternateName: ["Ritual Dentistry Pitampura", "Dr. Smita Saraf dental clinic"],
    url: abs("/"),
    description: "Family and restorative dental clinic in Pitampura, Delhi, offering check-ups, cleaning, gum care, root canal treatment, crowns, implants, braces, children's dentistry, whitening, cosmetic dentistry and full mouth rehabilitation.",
    image: [abs("/img/exterior.webp"), abs("/img/reception.webp"), abs("/img/operatory.webp")],
    logo: abs("/img/logo.webp"),
    telephone: "+911147095030",
    email: site.email,
    address,
    geo,
    hasMap: site.maps.link,
    openingHours: "Mo-Sa 10:00-20:00",
    openingHoursSpecification,
    medicalSpecialty: "Dentistry",
    availableService: treatmentServices,
    isAcceptingNewPatients: true,
    founder: ref(IDS.dentist),
    employee: ref(IDS.dentist),
    parentOrganization: ref(IDS.org),
    areaServed: AREA_SERVED,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "appointments", telephone: "+911147095030" },
      { "@type": "ContactPoint", contactType: "patient support", telephone: `+${site.whatsapp.number}` },
    ],
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

const credentials = [
  {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "Bachelor of Dental Surgery (BDS)",
  },
  {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Dental registration",
    name: `${site.doctor.council} Registration No. ${site.doctor.reg}`,
    recognizedBy: { "@type": "Organization", name: site.doctor.council },
  },
];

export function dentistNode(): Node {
  return {
    "@type": "Person",
    "@id": IDS.dentist,
    name: site.doctor.name,
    honorificPrefix: "Dr.",
    honorificSuffix: site.doctor.degrees,
    jobTitle: "Dentist",
    description: "Dr. Smita Saraf is a dentist practising in Pitampura, Delhi, and the founder of Ritual Dentistry. Her special focus is full mouth rehabilitation, along with implants, smile design and family dental care.",
    image: abs("/img/dr-smita.webp"),
    url: abs(site.doctor.slug),
    worksFor: ref(IDS.clinic),
    medicalSpecialty: "Dentistry",
    identifier: { "@type": "PropertyValue", propertyID: `${site.doctor.council} Registration`, value: site.doctor.reg },
    hasCredential: credentials,
    knowsAbout: [
      "dentistry", "full mouth rehabilitation", "dental implants", "smile design",
      "root canal treatment", "dental crowns", "gum treatment", "children's dentistry",
      "teeth whitening", "cosmetic dentistry", "braces and clear aligners",
    ],
    areaServed: AREA_SERVED,
    address,
    telephone: "+911147095030",
  };
}

export function siteGraph(): Node {
  return graph(websiteNode(), orgNode(), clinicNode(), dentistNode());
}

export function webpageNode(opts: {
  url: string;
  name: string;
  description?: string;
  type?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  extra?: Node;
}): Node {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    headline: opts.name,
    ...(opts.description ? { description: opts.description } : {}),
    image: opts.image ?? abs("/img/exterior.webp"),
    inLanguage: "en-IN",
    isPartOf: ref(IDS.website),
    about: ref(IDS.clinic),
    publisher: ref(IDS.org),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.extra ?? {}),
  };
}

export function breadcrumbNode(url: string, items: { name: string; url?: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.url ? { item: it.url } : {}),
    })),
  };
}

export function faqNode(url: string, qa: { q: string; a: string }[]): Node | null {
  const items = qa.filter((x) => x.q.trim() && x.a.trim());
  if (!items.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

export function collectionNode(opts: {
  url: string;
  name: string;
  description?: string;
  items?: { name: string; url: string }[];
}): Node {
  return webpageNode({
    url: opts.url,
    name: opts.name,
    description: opts.description,
    type: "CollectionPage",
    extra: opts.items?.length ? {
      mainEntity: {
        "@type": "ItemList",
        itemListElement: opts.items.map((i, idx) => ({ "@type": "ListItem", position: idx + 1, name: i.name, url: i.url })),
      },
    } : undefined,
  });
}

export function procedureNode(t: Treatment, item: TItem): Node {
  const url = abs(href(t.slug));
  const steps = t.scenes.steps.map((s) => `${h3Text(s.h)}: ${s.p}`).join(" ");
  const after = t.after.steps.map((s) => `${s[0]} — ${s[1]}: ${s[2]}`).join(" ");
  return {
    "@type": "MedicalProcedure",
    "@id": `${url}#procedure`,
    name: item.name,
    alternateName: t.crumb,
    url,
    provider: ref(IDS.clinic),
    performer: ref(IDS.dentist),
    preparation: "A dental examination, discussion of symptoms and medical history, and X-rays only when they will change the treatment decision.",
    howPerformed: steps || t.hero.lead,
    followup: after || "Written aftercare instructions and review appointments are given as needed.",
  };
}

export function medicalWebpageNode(opts: {
  url: string;
  name: string;
  description?: string;
  image?: string;
  procedure?: boolean;
  about?: Node[];
  lastReviewed?: string;
  datePublished?: string;
  dateModified?: string;
  citations?: { name: string; url: string }[];
}): Node {
  const procedureRef = opts.procedure ? [{ "@id": `${opts.url}#procedure` }] : [];
  const about = [...(opts.about ?? []), ...procedureRef];
  return webpageNode({
    url: opts.url,
    name: opts.name,
    description: opts.description,
    type: "MedicalWebPage",
    image: opts.image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    extra: {
      ...(about.length ? { about: about.length === 1 ? about[0] : about, mainEntity: about[0] } : {}),
      audience: { "@type": "Patient" },
      medicalAudience: { "@type": "Patient" },
      specialty: "Dentistry",
      author: ref(IDS.dentist),
      reviewedBy: ref(IDS.dentist),
      publisher: ref(IDS.org),
      ...(opts.lastReviewed ? { lastReviewed: opts.lastReviewed } : {}),
      ...(opts.citations?.length ? { citation: opts.citations.map((c) => ({ "@type": "CreativeWork", name: c.name, url: c.url })) } : {}),
    },
  });
}

export function articleNode(opts: {
  url: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  wordCount?: number;
  articleSection?: string;
  keywords?: string[];
  citations?: { name: string; url: string }[];
}): Node {
  return {
    "@type": "BlogPosting",
    "@id": `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: opts.image ?? abs("/img/exterior.webp"),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    ...(opts.articleSection ? { articleSection: opts.articleSection } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(", ") } : {}),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    mainEntityOfPage: ref(`${opts.url}#webpage`),
    author: ref(IDS.dentist),
    reviewedBy: ref(IDS.dentist),
    publisher: ref(IDS.org),
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    isPartOf: ref(`${abs("/blog/")}#blog`),
    ...(opts.citations?.length ? { citation: opts.citations.map((c) => ({ "@type": "CreativeWork", name: c.name, url: c.url })) } : {}),
  };
}

export function blogNode(url: string, posts: { title: string; url: string; published: string }[]): Node {
  return {
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: "Ritual Dentistry guides",
    url,
    inLanguage: "en-IN",
    publisher: ref(IDS.org),
    author: ref(IDS.dentist),
    ...(posts.length ? { blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: p.url, datePublished: p.published })) } : {}),
  };
}

export function sourceCitations(sources: { name: string; url: string }[]): Node[] {
  return sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url }));
}
