import LegalPage, { legalMeta } from "@/components/legal/LegalPage";

export const metadata = legalMeta("medical-disclaimer");
export default function Page() {
  return <LegalPage slug="medical-disclaimer" />;
}
