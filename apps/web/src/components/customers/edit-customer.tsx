import { ActionForm, Field } from "@/components/ui/action-form";
import { Input } from "@/components/ui/primitives";
import { updateCustomerAction } from "@/lib/actions-fase2a";
import { formatDoc } from "@/lib/format";
import type { Customer } from "@/lib/types";

/** Corrigir o cadastro do comprador (CPF e e-mail são exigidos para cobrar e assinar). */
export function EditCustomer({ c }: { c: Customer }) {
  const id = (name: string) => `${name}-${c.id}`;
  return (
    <details className="w-full">
      <summary className="text-brand-institutional cursor-pointer text-xs font-medium">Editar</summary>
      <ActionForm
        action={updateCustomerAction.bind(null, c.id)}
        submitLabel="Salvar"
        submitVariant="outline"
        className="mt-3"
      >
        <Field label="Nome" htmlFor={id("name")}>
          <Input id={id("name")} name="name" defaultValue={c.name} required minLength={2} maxLength={160} />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="CPF ou CNPJ" htmlFor={id("document")}>
            <Input
              id={id("document")}
              name="document"
              inputMode="numeric"
              defaultValue={c.document ? formatDoc(c.document) : ""}
              maxLength={20}
            />
          </Field>
          <Field label="Telefone" htmlFor={id("phone")}>
            <Input id={id("phone")} name="phone" type="tel" defaultValue={c.phone ?? ""} maxLength={30} />
          </Field>
        </div>
        <Field label="E-mail" htmlFor={id("email")}>
          <Input id={id("email")} name="email" type="email" defaultValue={c.email ?? ""} maxLength={254} />
        </Field>
        <div className="grid grid-cols-[1fr_80px] gap-3">
          <Field label="Cidade" htmlFor={id("city")}>
            <Input id={id("city")} name="city" defaultValue={c.city ?? ""} maxLength={120} />
          </Field>
          <Field label="UF" htmlFor={id("state")}>
            <Input
              id={id("state")}
              name="state"
              defaultValue={c.state ?? ""}
              maxLength={2}
              className="uppercase"
            />
          </Field>
        </div>
        <Field label="Motivo da alteração" htmlFor={id("reason")}>
          <Input
            id={id("reason")}
            name="reason"
            required
            minLength={3}
            maxLength={500}
            placeholder="ex.: corrigir CPF"
          />
        </Field>
      </ActionForm>
    </details>
  );
}
