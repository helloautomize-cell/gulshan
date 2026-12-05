import LegalPage, { legalMeta } from "@/components/legal/LegalPage";

export const metadata = legalMeta("appointments-policy");
export default function Page() {
  return <LegalPage slug="appointments-policy" />;
}
