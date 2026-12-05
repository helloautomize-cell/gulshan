import type { Metadata } from "next";
import { canonicalPath } from "./url";

const SUFFIX = " | Ritual Dentistry";
const TITLE_MAX = 60;
const DESC_MIN = 120;
const DESC_MAX = 170;

export function seoTitle(base: string, ...fallbacks: (string | undefined)[]): string | { absolute: string } {
  if (base.length + SUFFIX.length <= TITLE_MAX) return base;
  if (base.length <= TITLE_MAX) return { absolute: base };
  for (const f of fallbacks) if (f && f.length <= TITLE_MAX) return { absolute: f };
  return { absolute: base };
}

export function cleanText(s: string): string {
  return s
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<span class="cf">[\s\S]*?<\/span>/g, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function fitDescription(text: string, tail?: string): string {
  let out = cleanText(text).replace(/…\s*$/, "").trim();
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  if (out.length > DESC_MAX) {
    const cut = out.slice(0, DESC_MAX);
    const sent = cut.match(/[\s\S]*[.!?](?=\s|$)/);
    out = sent && sent[0].trim().length >= DESC_MIN
      ? sent[0].trim()
      : out.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "").trim() + "…";
  }
  if (out.length < DESC_MIN && tail) out = `${out} ${cleanText(tail)}`.trim();
  return out;
}

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  fallbacks?: (string | undefined)[];
  publishedTime?: string;
  modifiedTime?: string;
  index?: boolean;
  ogImage?: string;
}): Metadata {
  const path = canonicalPath(opts.path);
  const description = fitDescription(opts.description);
  const ogImage = opts.ogImage ?? "/opengraph-image";
  return {
    title: seoTitle(opts.title, ...(opts.fallbacks ?? [])),
    description,
    alternates: { canonical: path, languages: { "en-IN": path, "x-default": path } },
    robots: opts.index === false ? { index: false, follow: false } : undefined,
    openGraph: {
      type: opts.type ?? "website",
      url: path,
      title: opts.title,
      description,
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${opts.title} | Ritual Dentistry` }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
      ...(opts.modifiedTime ? { modifiedTime: opts.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: opts.title, description, images: [ogImage] },
  };
}
