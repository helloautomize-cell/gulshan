import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";
import { PAGES } from "@/content/treatments";
import { LIVE } from "@/content/blog";

const STATIC = ["", "treatments", "dr-smita-saraf", "book", "plan-your-visit", "visiting-from-outside-delhi", "blog", "privacy", "terms", "medical-disclaimer", "editorial-policy", "patient-rights", "appointments-policy", "accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC.map((s) => ({ url: `${site.url}/${s ? s + "/" : ""}`, priority: s === "" ? 1 : 0.6 })),
    ...PAGES.map((p) => ({ url: `${site.url}/${p.slug}/`, priority: 0.8 })),
    ...LIVE.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.updated ?? p.published, priority: 0.5 })),
  ];
}
