/** Versão no ar, publicada em /versao.json a cada deploy (padrão SysOrdem). */
export type Versao = { versao: string; commit: string; data: string; mudancas: string[] };

const VISTA_KEY = "imobil.versaoVista";

export function parseVersao(value: unknown): Versao | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.versao !== "string" || typeof v.commit !== "string" || !v.commit) return null;
  return {
    versao: v.versao,
    commit: v.commit,
    data: typeof v.data === "string" ? v.data : "",
    mudancas: Array.isArray(v.mudancas) ? v.mudancas.filter((m): m is string => typeof m === "string") : [],
  };
}

export async function buscarVersao(): Promise<Versao | null> {
  try {
    const r = await fetch("/versao.json", { cache: "no-store" });
    return r.ok ? parseVersao(await r.json()) : null;
  } catch {
    return null; // sem rede: sem aviso
  }
}

// A versão que estava no ar quando esta página foi carregada: vale até recarregar.
let carregada: Promise<Versao | null> | null = null;
export function versaoCarregada(): Promise<Versao | null> {
  carregada ??= buscarVersao();
  return carregada;
}

export function lerVista(): string | null {
  try {
    return localStorage.getItem(VISTA_KEY);
  } catch {
    return null;
  }
}

export function marcarVista(commit: string): void {
  try {
    localStorage.setItem(VISTA_KEY, commit);
  } catch {
    // sem armazenamento: o aviso volta na próxima abertura, sem outro efeito
  }
}

/** "nova": o servidor tem versão mais recente que a página aberta; "atualizado": já é a nova, ainda não vista. */
export function situacaoVersao(
  aberta: Versao | null,
  noServidor: Versao | null,
  vista: string | null,
): "nova" | "atualizado" | null {
  if (!aberta) return null;
  if (noServidor && noServidor.commit !== aberta.commit) return "nova";
  return vista === aberta.commit ? null : "atualizado";
}
