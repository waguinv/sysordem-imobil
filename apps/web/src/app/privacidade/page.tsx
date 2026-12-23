import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { PRIVACY } from "@/lib/legal";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function Page() {
  return (
    <LegalPage
      title="Política de privacidade"
      sections={PRIVACY}
      other={{ href: "/termos", label: "Termos de uso" }}
    />
  );
}
