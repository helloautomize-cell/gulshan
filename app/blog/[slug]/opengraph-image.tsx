import { post } from "@/content/blog";
import { ogImage, OG_SIZE } from "@/lib/seo/og";

export const alt = "Dental health guide from Ritual Dentistry";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = post(slug);
  return ogImage(
    p?.topic ?? "Dental guide",
    p?.title ?? "Dental health guide",
    "Written and reviewed by Dr. Smita Saraf",
  );
}
