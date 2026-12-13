import type { MetadataRoute } from "next";
import { PAGES } from "@/content/treatments";
import { LIVE } from "@/content/blog";
import { ANSWERS } from "@/content/answers";
import { SITE_URL, abs } from "@/lib/seo/url";
import { gitDate } from "@/lib/seo/gitdate";
import { TREATMENT_CONTENT_FILES } from "@/lib/seo/content-files";

const STATIC: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"], string][] = [
  ["/", 1.0, "weekly", "app/page.tsx"],
  ["/treatments/", 0.9, "monthly", "app/treatments/page.tsx"],
  ["/dr-smita-saraf/", 0.8, "yearly", "app/dr-smita-saraf/page.tsx"],
  ["/book/", 0.8, "yearly", "app/book/page.tsx"],
  ["/plan-your-visit/", 0.8, "yearly", "app/plan-your-visit/page.tsx"],
  ["/visiting-from-outside-delhi/", 0.7, "monthly", "app/visiting-from-outside-delhi/page.tsx"],
  ["/answers/", 0.8, "weekly", "app/answers/page.tsx"],
  ["/blog/", 0.7, "weekly", "app/blog/page.tsx"],
  ["/privacy/", 0.2, "yearly", "content/legal/privacy.md"],
  ["/terms/", 0.2, "yearly", "content/legal/terms.md"],
  ["/medical-disclaimer/", 0.3, "yearly", "content/legal/medical-disclaimer.md"],
  ["/editorial-policy/", 0.3, "yearly", "content/legal/editorial-policy.md"],
  ["/patient-rights/", 0.3, "yearly", "content/legal/patient-rights.md"],
  ["/appointments-policy/", 0.3, "yearly", "content/legal/appointments-policy.md"],
  ["/accessibility/", 0.2, "yearly", "content/legal/accessibility.md"],
];


export default function sitemap(): MetadataRoute.Sitemap {
  const languages = (url: string) => ({ "en-IN": url, "x-default": url });
  const entry = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], file?: string, images?: string[]): MetadataRoute.Sitemap[number] => {
    const url = `${SITE_URL}${path}`;
    const lastModified = file ? gitDate(file) : undefined;
    return {
      url,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
      alternates: { languages: languages(url) },
      ...(images?.length ? { images } : {}),
    };
  };

  return [
    ...STATIC.map(([path, priority, frequency, file]) => entry(path, priority, frequency, file)),
    ...PAGES.map((p) => entry(`/${p.slug}/`, 0.9, "monthly", TREATMENT_CONTENT_FILES[p.slug], [abs(p.hero.img)])),
    ...ANSWERS.map((a) => ({ ...entry(`/answers/${a.slug}/`, 0.8, "monthly"), lastModified: a.updated ?? a.published })),
    ...LIVE.map((p) => {
      const e = entry(`/blog/${p.slug}/`, 0.7, "monthly", undefined, p.hero.img ? [abs(p.hero.img)] : undefined);
      return { ...e, lastModified: p.updated ?? p.published };
    }),
  ];
}
