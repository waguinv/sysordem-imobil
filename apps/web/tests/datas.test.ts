import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { daysUntil } from "@/lib/billing";
import { diaBR, emDias, mesQueVem } from "@/lib/datas";
import { dateBR, dateTime, formatDoc } from "@/lib/format";
import { isGroup, NAV } from "@/lib/nav";

describe("datas no fuso do Brasil", () => {
  it("mostra a hora de Brasília, seja qual for o fuso do servidor", () => {
    expect(dateTime("2026-12-23T11:34:47Z")).toMatch(/^23\/12\/2026,? 08:34$/);
    expect(dateTime("2026-12-24T01:00:00Z")).toMatch(/^23\/12\/2026,? 22:00$/);
  });

  it("o dia de um instante é o do Brasil; data civil não muda", () => {
    expect(dateBR("2026-12-24T01:00:00Z")).toBe("23/12/2026");
    expect(dateBR("2026-12-24")).toBe("24/12/2026");
    expect(diaBR(new Date("2027-01-01T02:59:00Z"))).toBe("2026-12-31");
    expect(daysUntil("2026-12-24", new Date("2026-12-24T01:00:00Z"))).toBe(1);
  });

  it("soma dias e vai para o mês que vem sem pular o mês curto", () => {
    expect(emDias(15, "2026-12-24")).toBe("2027-01-08");
    expect(mesQueVem("2026-12-24")).toBe("2027-01-24");
    expect(mesQueVem("2027-01-31")).toBe("2027-02-28");
  });
});

describe("cadastro", () => {
  it("formata CPF e CNPJ", () => {
    expect(formatDoc("52998224725")).toBe("529.982.247-25");
    expect(formatDoc("11222333000181")).toBe("11.222.333/0001-81");
  });

  it("todo item do menu tem tela", () => {
    const links = NAV.flatMap((e) => (isGroup(e) ? e.items : [e]));
    for (const l of links) {
      expect(existsSync(new URL(`../src/app/(app)${l.href}/page.tsx`, import.meta.url)), l.href).toBe(true);
    }
  });
});
