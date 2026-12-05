import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL, post } from "@/content/blog";
import PostPage from "@/components/blog/PostPage";
import { pageMeta } from "@/lib/seo/meta";

export const instant = false;
export function generateStaticParams() { return ALL.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = post((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}/`, type: "article", ogImage: `/blog/${p.slug}/opengraph-image`, index: !p.draft, publishedTime: p.published, modifiedTime: p.updated ?? p.published, fallbacks: [p.hero.h1.join("").replace(/\s+/g, " ").trim()] });
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const p = post((await params).slug);
  if (!p) notFound();
  return <PostPage p={p} />;
}
