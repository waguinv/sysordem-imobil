import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Field } from "@/components/ui/action-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from "@/components/ui/primitives";
import { saveCompanyDocumentAction } from "@/lib/actions-fase4a";
import { formatDoc } from "@/lib/format";
import { can, getMe } from "@/lib/session";

export const metadata: Metadata = { title: "Empresa" };

export default async function EmpresaPage() {
  const me = await getMe();
  const { tenant } = me;
  const manage = can(me, "settings:manage");
  const links = [
    { href: "/app/configuracoes/recebimentos", label: "Recebimentos (conta Asaas)", perm: "settings:manage" },
    {
      href: "/app/configuracoes/politica-contratos",
      label: "Política de contratos",
      perm: "settings:manage",
    },
    { href: "/app/configuracoes/financeiro", label: "Regras de comissão", perm: "settings:manage" },
    { href: "/app/equipe", label: "Equipe e acessos", perm: "members:view" },
    { href: "/app/site", label: "Site público", perm: "site:manage" },
    { href: "/app/configuracoes/assinatura", label: "Assinatura e plano", perm: "billing:view" },
  ].filter((l) => can(me, l.perm));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-brand-institutional text-2xl font-bold">Empresa</h1>
        <p className="text-muted-foreground mt-1 text-sm">Dados que identificam a empresa no sistema.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Identificação</CardTitle>
              <CardDescription>O CNPJ aparece nos contratos e nas faturas da assinatura.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
              <dt className="text-muted-foreground">Nome</dt>
              <dd className="font-medium break-words">{tenant.name}</dd>
              <dt className="text-muted-foreground">Identificador para entrar</dt>
              <dd className="font-mono break-all">{tenant.slug}</dd>
              {!manage && (
                <>
                  <dt className="text-muted-foreground">CNPJ</dt>
                  <dd>{tenant.document ? formatDoc(tenant.document) : "não informado"}</dd>
                </>
              )}
            </dl>
            {manage && (
              <ActionForm
                action={saveCompanyDocumentAction}
                submitLabel="Salvar CNPJ"
                submitVariant="outline"
              >
                <Field label="CNPJ" htmlFor="company-doc">
                  <Input
                    id="company-doc"
                    name="document"
                    inputMode="numeric"
                    defaultValue={tenant.document ? formatDoc(tenant.document) : ""}
                    placeholder="00.000.000/0000-00"
                    required
                    maxLength={20}
                  />
                </Field>
              </ActionForm>
            )}
          </CardContent>
        </Card>
        {links.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Outras configurações</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="divide-y text-sm">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-brand-institutional block py-2.5 font-medium hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
