/** Datas no fuso do Brasil: o servidor roda em UTC e mostraria a hora 3 h adiantada. */
export const FUSO = "America/Sao_Paulo";

/** Data civil (AAAA-MM-DD) de um instante. */
export function diaBR(momento: Date = new Date()): string {
  return momento.toLocaleDateString("sv-SE", { timeZone: FUSO });
}

/** Hoje + n dias, em AAAA-MM-DD. */
export function emDias(n: number, hoje: string = diaBR()): string {
  const [y, m, d] = hoje.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d! + n)).toISOString().slice(0, 10);
}

/** Mesmo dia do mês que vem; se ele não existir (dia 31), o último dia do mês. */
export function mesQueVem(hoje: string = diaBR()): string {
  const [y, m, d] = hoje.split("-").map(Number);
  const ultimo = new Date(Date.UTC(y!, m! + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y!, m!, Math.min(d!, ultimo))).toISOString().slice(0, 10);
}
