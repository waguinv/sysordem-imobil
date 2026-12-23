import { readFile } from "node:fs/promises";
import { parseVersao } from "@/lib/versao";

/** Versão no ar e o que mudou. O arquivo é gravado pelo deploy (deploy/gerar_versao.py); sem ele, 404. */
export const dynamic = "force-dynamic";

const FILE = process.env.VERSAO_FILE ?? "/app/versao/versao.json";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const v = parseVersao(JSON.parse(await readFile(/* turbopackIgnore: true */ FILE, "utf-8")));
    if (v) return Response.json(v, { headers });
  } catch {
    // em desenvolvimento ou antes do primeiro deploy com este recurso
  }
  return Response.json({ detail: "versão não publicada" }, { status: 404, headers });
}
