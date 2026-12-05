import { ogImage, OG_SIZE } from "@/lib/seo/og";

export const alt = "Ritual Dentistry, dentist in Pitampura, Delhi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage(
    "Dentist in Pitampura",
    "Careful family and restorative dentistry, explained plainly.",
    "Dr. Smita Saraf · Ritual Dentistry · Delhi",
  );
}
