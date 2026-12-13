import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ANSWERS, answer } from "@/content/answers";
import AnswerPage from "@/components/answers/AnswerPage";
import { pageMeta } from "@/lib/seo/meta";

// Every answer is prerendered at build time; unknown slugs 404.
export const instant = false;
export function generateStaticParams() { return ANSWERS.map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: PageProps<"/answers/[slug]">): Promise<Metadata> {
  const a = answer((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/answers/${a.slug}/`, type: "article", publishedTime: a.published, modifiedTime: a.updated ?? a.published, fallbacks: [a.h1] });
}

export default async function Page({ params }: PageProps<"/answers/[slug]">) {
  const a = answer((await params).slug);
  if (!a) notFound();
  return <AnswerPage a={a} />;
}
