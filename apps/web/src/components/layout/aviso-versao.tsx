"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/primitives";
import { dateBR } from "@/lib/format";
import {
  buscarVersao,
  lerVista,
  marcarVista,
  situacaoVersao,
  versaoCarregada,
  type Versao,
} from "@/lib/versao";

const INTERVALO_MS = 5 * 60 * 1000;

/** Avisa quando o sistema foi atualizado, mostra o que mudou e oferece recarregar se houver versão mais nova. */
export function AvisoVersao() {
  const [aberta, setAberta] = useState<Versao | null>(null);
  const [noServidor, setNoServidor] = useState<Versao | null>(null);
  const [vista, setVista] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;
    void versaoCarregada().then((v) => {
      if (!ativo) return;
      setVista(lerVista());
      setAberta(v);
    });
    const conferir = () =>
      void buscarVersao().then((v) => {
        if (ativo && v) setNoServidor(v);
      });
    const aoVoltar = () => {
      if (document.visibilityState === "visible") conferir();
    };
    const timer = window.setInterval(conferir, INTERVALO_MS);
    document.addEventListener("visibilitychange", aoVoltar);
    return () => {
      ativo = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", aoVoltar);
    };
  }, []);

  const situacao = situacaoVersao(aberta, noServidor, vista);
  if (!situacao || !aberta) return null;
  return (
    <div
      role="status"
      className="border-brand/30 bg-brand/10 text-brand-institutional flex flex-wrap items-start justify-between gap-3 border-b px-4 py-3 text-sm sm:px-6"
    >
      {situacao === "nova" ? (
        <>
          <p className="min-w-0 flex-1 basis-60">
            <strong>Há uma versão nova do sistema ({noServidor?.versao}).</strong> Termine o que está
            digitando e atualize.
          </p>
          <Button type="button" size="sm" onClick={() => window.location.reload()}>
            Atualizar agora
          </Button>
        </>
      ) : (
        <>
          <div className="min-w-0 flex-1 basis-60 space-y-1">
            <p>
              <strong>Sistema atualizado para a versão {aberta.versao}</strong>
              {aberta.data && <>, de {dateBR(aberta.data.slice(0, 10))}</>}.
            </p>
            {aberta.mudancas.length > 0 && (
              <ul className="list-disc pl-5">
                {aberta.mudancas.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              marcarVista(aberta.commit);
              setVista(aberta.commit);
            }}
          >
            Entendi
          </Button>
        </>
      )}
    </div>
  );
}
