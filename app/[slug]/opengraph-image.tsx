import { page } from "@/content/treatments";
import { bySlug } from "@/lib/treatments";
import { ogImage, OG_SIZE } from "@/lib/seo/og";

export const alt = "Dental treatment at Ritual Dentistry, Pitampura";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = page(slug);
  const item = bySlug(slug);
  return ogImage(
    item?.group ?? "Dental treatment",
    t?.crumb ?? "Dental treatment in Pitampura",
    "Ritual Dentistry · Dr. Smita Saraf · Pitampura, Delhi",
  );
}
