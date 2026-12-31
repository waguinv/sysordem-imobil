#!/usr/bin/env bash
# Ensaio da limpeza de versões antigas, com um "docker" de mentira (não precisa de Docker nem toca em nada).
# Uso (Linux):  deploy/ensaiar_limpeza.sh
set -uo pipefail
script="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/limpar_versoes.sh"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
falhas=0
confere() { if [ "$2" = "$3" ]; then printf '  ok   %s\n' "$1"; else printf '  ERRO %s\n    esperado: %s\n    veio:     %s\n' "$1" "$3" "$2"; falhas=$((falhas + 1)); fi; }

mkdir -p "$tmp/bin"
cat > "$tmp/bin/docker" <<'FALSO'
#!/usr/bin/env bash
case "$1 $2" in
  "ps -a") cat "$ENSAIO/em_uso" ;;
  "image ls") grep -E "(^|/)?${*: -1}[^:]*:" "$ENSAIO/imagens" || true ;;
  "image rm")
    [ "$#" -eq 3 ] || { echo "argumento inesperado: $*" >> "$ENSAIO/proibido"; exit 1; }
    grep -vxF "$3" "$ENSAIO/imagens" > "$ENSAIO/novo" || true
    mv "$ENSAIO/novo" "$ENSAIO/imagens" ;;
  *) echo "$*" >> "$ENSAIO/proibido"; exit 1 ;;
esac
FALSO
chmod +x "$tmp/bin/docker"
export ENSAIO="$tmp" PATH="$tmp/bin:$PATH"
restam() { sort "$tmp/imagens" | tr '\n' ' '; }
export IMOBIL_RAIZ="$tmp/opt/sysordem-imobil-staging"
A=sha-aaaaaaa B=sha-bbbbbbb C=sha-ccccccc D=sha-ddddddd E=sha-eeeeeee
G=ghcr.io/waguinv/sysordem-imobil
prepara() {
  rm -rf "$tmp/opt"; mkdir -p "$tmp/opt/sysordem-imobil-staging/.deploy" "$tmp/opt/sysordem-imobil/.deploy"
  : > "$IMOBIL_RAIZ/.env"
  # homologação já em E (volta: D); produção ainda em C (volta: A, que é a mais antiga)
  echo $E > "$tmp/opt/sysordem-imobil-staging/.deploy/current_tag"; echo $D > "$tmp/opt/sysordem-imobil-staging/.deploy/previous_tag"
  echo $C > "$tmp/opt/sysordem-imobil/.deploy/current_tag"; echo $A > "$tmp/opt/sysordem-imobil/.deploy/previous_tag"
  : > "$tmp/imagens"
  for t in $A $B $C $D $E; do printf '%s\n' "$G-api:$t" "$G-web:$t" >> "$tmp/imagens"; done
  printf '%s\n' "$G-api:latest" "ghcr.io/outro/sysordem-imobil-api:$B" "$G-api-antiga:$B" postgres:16-alpine >> "$tmp/imagens"
  printf '%s\n' "$G-api:$E" "$G-web:$E" "$G-api:$C" "$G-web:$C" > "$tmp/em_uso"
}
tudo() { prepara; restam; }
todas="$(tudo)"

echo "Ensaio da limpeza de versões antigas"
prepara; esperado="$(grep -vxF -e "$G-api:$B" -e "$G-web:$B" "$tmp/imagens" | sort | tr '\n' ' ')"
bash "$script" > "$tmp/saida"
confere "guarda atual e anterior dos DOIS ambientes; não toca nos vizinhos" "$(restam)" "$esperado"
confere "diz quantas apagou" "$(grep -c '2 imagem' "$tmp/saida")" 1

prepara; echo "$G-api:$B" >> "$tmp/em_uso"; bash "$script" > /dev/null
confere "versão usada por algum contêiner fica" "$(grep -cxF "$G-api:$B" "$tmp/imagens")" 1
prepara; mkdir "$tmp/opt/sysordem-imobil-novo"; bash "$script" > /dev/null
confere "ambiente novo ainda sem deploy não atrapalha" "$? $(restam)" "0 $esperado"
prepara; bash "$script" --ver > "$tmp/saida"; confere "--ver só mostra" "$(restam)|$(grep -c apagaria "$tmp/saida")" "$todas|2"
prepara; rm "$IMOBIL_RAIZ/.deploy/current_tag"; bash "$script" 2> /dev/null; confere "sem saber a versão no ar: não apaga nada" "$? $(restam)" "1 $todas"
prepara; rm -r "$tmp/opt/sysordem-imobil/.deploy/current_tag"; mkdir "$tmp/opt/sysordem-imobil/.deploy/current_tag"; bash "$script" > /dev/null 2>&1
confere "registro do outro ambiente ilegível: não apaga nada" "$? $(restam)" "1 $todas"

confere "nunca usa prune, força ou outro comando" "$(cat "$tmp/proibido" 2> /dev/null)" ""
if [ "$falhas" -eq 0 ]; then echo "Todos os cenários passaram."; else echo "$falhas cenário(s) falharam."; exit 1; fi
