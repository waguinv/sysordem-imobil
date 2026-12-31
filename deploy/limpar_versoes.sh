#!/usr/bin/env bash
# Apaga do servidor as imagens das versões antigas do Imobil. Chamado pelo deploy/deploy.sh depois que a
# versão nova responde.
#   deploy/limpar_versoes.sh          apaga
#   deploy/limpar_versoes.sh --ver    só mostra o que apagaria
# Homologação e produção usam as MESMAS imagens (GHCR). Por isso guarda a versão no ar e a anterior de TODOS
# os ambientes deste servidor (pastas sysordem-imobil* vizinhas). Na dúvida, não apaga nada. Nunca força:
# o Docker recusa sozinho apagar imagem em uso. As versões continuam no GHCR; o --rollback baixa de novo.
set -euo pipefail
cd "${IMOBIL_RAIZ:-$(dirname "$0")/..}"
ver=0
if [ "${1:-}" = "--ver" ]; then ver=1; fi

dono="$(grep -E '^GHCR_OWNER=' .env 2>/dev/null | tail -1 | cut -d= -f2 | tr -d "\"' \r" || true)"
dono="${dono:-waguinv}"
[ -s .deploy/current_tag ] || { echo "limpeza: não sei qual versão está no ar; nada foi apagado." >&2; exit 1; }

guardar="$(cat .deploy/current_tag; cat .deploy/previous_tag 2>/dev/null || true)"
for pasta in ../sysordem-imobil*/; do
  [ -d "$pasta" ] || continue
  # ambiente ainda sem nenhum deploy não tem o que guardar; com deploy, os registros têm de ser legíveis
  if [ ! -e "$pasta/.deploy" ]; then continue; fi
  if [ ! -r "$pasta/.deploy" ] || [ ! -x "$pasta/.deploy" ]; then
    echo "limpeza: não consigo ler as versões de $pasta; nada foi apagado." >&2
    exit 1
  fi
  for registro in current_tag previous_tag; do
    if [ -e "$pasta/.deploy/$registro" ]; then
      guardar+=$'\n'"$(cat "$pasta/.deploy/$registro")" || { echo "limpeza: não consigo ler $pasta/.deploy/$registro; nada foi apagado." >&2; exit 1; }
    fi
  done
done
em_uso="$(docker ps -a --format '{{.Image}}')"

apagadas=0
for svc in api web; do
  repo="ghcr.io/$dono/sysordem-imobil-$svc"
  imagens="$(docker image ls --format '{{.Repository}}:{{.Tag}}' "$repo")"
  while IFS= read -r imagem; do
    tag="${imagem##*:}"
    # só versões publicadas pelo CI (sha-xxxxxxx) e do repositório exato
    [[ "$imagem" == "$repo:$tag" && "$tag" =~ ^sha-[0-9a-f]{7,40}$ ]] || continue
    if grep -qxF "$tag" <<<"$guardar" || grep -qxF "$imagem" <<<"$em_uso"; then continue; fi
    if [ "$ver" = 1 ]; then
      echo "apagaria $imagem"
    elif docker image rm "$imagem" >/dev/null 2>&1; then
      apagadas=$((apagadas + 1))
    else
      echo "limpeza: não consegui apagar $imagem"
    fi
  done <<<"$imagens"
done
if [ "$ver" = 0 ]; then echo "limpeza: $apagadas imagem(ns) antiga(s) apagada(s)."; fi
