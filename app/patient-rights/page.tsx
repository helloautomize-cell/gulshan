import LegalPage, { legalMeta } from "@/components/legal/LegalPage";

export const metadata = legalMeta("patient-rights");
export default function Page() {
  return <LegalPage slug="patient-rights" />;
}
