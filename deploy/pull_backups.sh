#!/usr/bin/env bash
# Cópia dos backups do servidor para ESTE computador (cópia fora da VPS): à mão ou pela tarefa diária do Windows.
#   deploy/pull_backups.sh [destino] [host-ssh]
# Padrões: destino ../imobil-backups (fora do repositório) e host "sysordem-vps" (~/.ssh/config).
# Copia só arquivos novos (os backups não mudam depois de gravados), confere o sha256 de cada um
# e traz as chaves de backup na primeira vez — sem elas nenhum backup abre. Guarde o destino em
# lugar seguro (as chaves abrem os dados de todos os clientes).
# Termina com erro se a cópia falhar ou se o backup mais recente do servidor tiver mais de 26 horas (backup
# diário parado). Cada execução fica em <destino>/copia.log. Com HC_COPIA_URL no .env da raiz do repositório
# (check do healthchecks.io), avisa sucesso ou falha.
set -euo pipefail

dest="${1:-$(cd "$(dirname "$0")/../.." && pwd)/imobil-backups}"
host="${2:-sysordem-vps}"
ssh_opts=(-o BatchMode=yes -o ConnectTimeout=20)
max_horas=26
atrasado=0
hc="$(sed -n 's/^HC_COPIA_URL=\(https:[^[:space:]]*\)[[:space:]]*$/\1/p' "$(dirname "$0")/../.env" 2>/dev/null | tail -1 || true)"

# shellcheck disable=SC2329  # chamada pelo trap EXIT
terminou() {
  status=$?
  if [ "$status" -eq 0 ]; then r=ok; else r="FALHA (código $status)"; fi
  echo "$(date -u +%FT%TZ) $r" | tee -a "$dest/copia.log"
  if [ -n "$hc" ]; then curl -fsS -m 10 --retry 3 -o /dev/null "$hc/$status" || true; fi
}

mkdir -p "$dest/chaves"
chmod 700 "$dest" "$dest/chaves" 2>/dev/null || true
trap terminou EXIT

for env in producao staging; do
  if [ "$env" = producao ]; then dir=/opt/sysordem-imobil; key=backup-production.key
  else dir=/opt/sysordem-imobil-staging; key=backup-staging.key; fi

  mkdir -p "$dest/$env"
  if [ ! -s "$dest/chaves/$key" ]; then
    scp -q "${ssh_opts[@]}" "$host:/etc/sysordem/$key" "$dest/chaves/$key"
    chmod 600 "$dest/chaves/$key" 2>/dev/null || true
  fi

  # shellcheck disable=SC2029  # $dir é fixo e expandido aqui de propósito
  lista="$(ssh "${ssh_opts[@]}" "$host" "ls -1 $dir/backups/*.dump.enc 2>/dev/null || true")"
  novos=0
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    nome="$(basename "$f")"
    [ -s "$dest/$env/$nome" ] && continue
    # baixa numa pasta à parte e só move depois de conferir: cópia interrompida nunca parece pronta
    parte="$dest/$env/.parcial"
    rm -rf "$parte" && mkdir -p "$parte"
    scp -q "${ssh_opts[@]}" "$host:$f" "$host:$f.sha256" "$parte/"
    (cd "$parte" && sha256sum -c --quiet "$nome.sha256")
    mv "$parte/$nome.sha256" "$parte/$nome" "$dest/$env/"
    rm -rf "$parte"
    novos=$((novos + 1))
  done <<< "$lista"

  # shellcheck disable=SC2029
  idade="$(ssh "${ssh_opts[@]}" "$host" "f=\$(ls -1t $dir/backups/*.dump.enc 2>/dev/null | head -1); [ -n \"\$f\" ] && echo \$(( (\$(date +%s) - \$(stat -c %Y \"\$f\")) / 3600 )) || echo 9999")"
  echo "$(date -u +%FT%TZ) $env: $novos backup(s) novo(s); o mais recente do servidor tem $idade h" | tee -a "$dest/copia.log"
  if [ "$idade" -gt "$max_horas" ]; then
    echo "ATENÇÃO: o backup diário de $env parou no servidor" | tee -a "$dest/copia.log" >&2
    atrasado=1
  fi
done
exit "$atrasado"
