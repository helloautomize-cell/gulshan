import LegalPage, { legalMeta } from "@/components/legal/LegalPage";

export const metadata = legalMeta("editorial-policy");
export default function Page() {
  return <LegalPage slug="editorial-policy" />;
}
