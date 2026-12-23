import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PRIVACY, TERMS, TERMS_VERSION } from "@/lib/legal";

describe("textos jurídicos", () => {
  it("a versão mostrada no site é a que a API registra no aceite", () => {
    const api = readFileSync(new URL("../../api/app/core/legal.py", import.meta.url), "utf-8");
    expect(api.match(/TERMS_VERSION = "([^"]+)"/)?.[1]).toBe(TERMS_VERSION);
  });

  it("texto final não pode ter item a definir", () => {
    const pending = JSON.stringify([TERMS, PRIVACY]).includes("[a definir");
    expect(pending && !TERMS_VERSION.endsWith("rascunho")).toBe(false);
  });

  it("os prazos dos termos são os que o sistema aplica", () => {
    const sub = readFileSync(new URL("../../api/app/services/subscription.py", import.meta.url), "utf-8");
    const value = (name: string) => sub.match(new RegExp(`^${name} = (\\d+)`, "m"))?.[1];
    const terms = JSON.stringify(TERMS);
    expect(terms).toContain(`${value("TRIAL_DAYS")} dias de teste`);
    expect(terms).toContain(`até ${value("INVOICE_LEAD_DAYS")} dias antes`);
    expect(terms).toContain(`${value("GRACE_DAYS")} dias de tolerância`);
  });
});
