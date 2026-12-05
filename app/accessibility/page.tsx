import LegalPage, { legalMeta } from "@/components/legal/LegalPage";

export const metadata = legalMeta("accessibility");
export default function Page() {
  return <LegalPage slug="accessibility" />;
}
