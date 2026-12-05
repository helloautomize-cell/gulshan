import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, page } from "@/content/treatments";
import TreatmentPage from "@/components/treatment/TreatmentPage";

// Every slug is prerendered at build time; unknown slugs 404.
export const instant = false;
export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const t = page((await params).slug);
  if (!t) return {};
  return { title: t.title, description: t.description, alternates: { canonical: `/${t.slug}/` }, openGraph: { title: t.title, description: t.description, images: [t.hero.img] } };
}
export default async function Page({ params }: PageProps<"/[slug]">) {
  const t = page((await params).slug);
  if (!t) notFound();
  return <TreatmentPage t={t} />;
}
