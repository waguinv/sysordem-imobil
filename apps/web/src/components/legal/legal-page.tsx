import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LEGAL_IS_DRAFT, TERMS_VERSION, type LegalSection } from "@/lib/legal";

/** Página de texto jurídico (termos ou privacidade), pública e sem sessão. */
export function LegalPage({
  title,
  sections,
  other,
}: {
  title: string;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  const [y, m, d] = TERMS_VERSION.split("-");
  return (
    <div className="bg-brand-surface/60 min-h-dvh px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/" aria-label="Início" className="inline-block">
          <Logo className="h-9" priority />
        </Link>
        <main className="space-y-8 rounded-2xl border border-black/5 bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-10">
          <header className="space-y-3">
            <h1 className="text-brand-institutional text-2xl font-bold">{title}</h1>
            <p className="text-muted-foreground text-sm">
              Versão de {d}/{m}/{y}
            </p>
            {LEGAL_IS_DRAFT && (
              <p role="note" className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
                Rascunho em revisão jurídica. O texto pode mudar antes da versão final.
              </p>
            )}
          </header>
          {sections.map((s) => (
            <section key={s.title} className="space-y-3 text-sm leading-relaxed">
              <h2 className="text-brand-institutional text-base font-semibold">{s.title}</h2>
              {s.text?.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {s.items && (
                <ul className="list-disc space-y-1.5 pl-5">
                  {s.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {s.after?.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
          ))}
        </main>
        <nav className="flex flex-wrap gap-4 text-sm">
          <Link href="/entrar" className="text-brand-institutional font-medium underline">
            Voltar para a entrada
          </Link>
          <Link href={other.href} className="text-brand-institutional font-medium underline">
            {other.label}
          </Link>
        </nav>
      </div>
    </div>
  );
}
