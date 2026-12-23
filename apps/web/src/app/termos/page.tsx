import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = { title: "Termos de uso" };

export default function Page() {
  return (
    <LegalPage
      title="Termos de uso"
      sections={TERMS}
      other={{ href: "/privacidade", label: "Política de privacidade" }}
    />
  );
}
