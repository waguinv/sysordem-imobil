import { describe, expect, it } from "vitest";
import { parseVersao, situacaoVersao, type Versao } from "@/lib/versao";

const v = (commit: string): Versao => ({ versao: commit.slice(0, 7), commit, data: "", mudancas: [] });

describe("aviso de versão", () => {
  it("avisa uma vez a versão atual e some depois de vista", () => {
    expect(situacaoVersao(v("aaa"), null, null)).toBe("atualizado");
    expect(situacaoVersao(v("aaa"), v("aaa"), "antiga")).toBe("atualizado");
    expect(situacaoVersao(v("aaa"), v("aaa"), "aaa")).toBeNull();
  });

  it("versão mais nova no servidor pede para atualizar, mesmo com a atual já vista", () => {
    expect(situacaoVersao(v("aaa"), v("bbb"), "aaa")).toBe("nova");
  });

  it("sem versao.json não mostra nada", () => {
    expect(situacaoVersao(null, null, null)).toBeNull();
    expect(situacaoVersao(null, v("bbb"), null)).toBeNull();
  });

  it("ignora arquivo malformado e itens que não são texto", () => {
    for (const bad of [null, "x", {}, { versao: "a", commit: "" }, { commit: "a" }]) {
      expect(parseVersao(bad)).toBeNull();
    }
    expect(parseVersao({ versao: "a", commit: "abc", mudancas: ["ok", 1, null] })?.mudancas).toEqual(["ok"]);
  });
});
