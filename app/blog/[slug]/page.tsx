import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL, post } from "@/content/blog";
import PostPage from "@/components/blog/PostPage";

export const instant = false;
export function generateStaticParams() { return ALL.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const p = post((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/blog/${p.slug}/` }, robots: p.draft ? { index: false, follow: false } : undefined, openGraph: { type: "article", title: p.title, description: p.description, images: p.hero.img ? [p.hero.img] : undefined } };
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const p = post((await params).slug);
  if (!p) notFound();
  return <PostPage p={p} />;
}
