#!/usr/bin/env python3
"""Grava o versao.json que o sistema mostra a quem usa: versão no ar e o que mudou desde a anterior.

    deploy/gerar_versao.py <tag nova> <arquivo> [tag anterior]

Chamado pelo deploy.sh depois que a versão nova responde. A anterior é a do próprio arquivo (o que estava no
ar); a tag anterior só vale na primeira vez. Entram só novidades (feat) e correções (fix), sem o prefixo:
documentação, testes e infraestrutura não interessam a quem usa. Reimplantar a mesma versão não mexe no arquivo.
"""

import json
import os
import re
import subprocess
import sys
from pathlib import Path

LIMITE = 15
PARA_O_USUARIO = re.compile(r"^(?:feat|fix)(?:\([^)]*\))?!?:\s*(.+)$")


def git(raiz: Path, *args: str) -> tuple[int, str]:
    r = subprocess.run(["git", "-C", str(raiz), *args], capture_output=True, text=True, encoding="utf-8")
    return r.returncode, (r.stdout or "").strip()


def commit_da_tag(raiz: Path, tag: str) -> str:
    codigo, sha = git(raiz, "rev-parse", "--verify", "--quiet", tag.removeprefix("sha-") + "^{commit}")
    return sha if codigo == 0 else ""


def no_ar(arquivo: Path) -> str:
    try:
        return str(json.loads(arquivo.read_text(encoding="utf-8")).get("commit") or "")
    except (OSError, ValueError, AttributeError):
        return ""


def montar(raiz: Path, atual: str, anterior: str) -> dict[str, object]:
    mudancas: list[str] = []
    if anterior and git(raiz, "merge-base", "--is-ancestor", anterior, atual)[0] == 0:
        titulos = git(raiz, "log", "--no-merges", "--format=%s", f"{anterior}..{atual}")[1].splitlines()
        achados = [m.group(1).strip() for t in titulos if (m := PARA_O_USUARIO.match(t))]
        mudancas = list(dict.fromkeys(a[:1].upper() + a[1:] for a in achados))[:LIMITE]
    elif anterior and git(raiz, "merge-base", "--is-ancestor", atual, anterior)[0] == 0:
        mudancas = ["Voltamos para a versão anterior do sistema"]
    return {
        "versao": atual[:7],
        "commit": atual,
        "data": git(raiz, "log", "-1", "--format=%cI", atual)[1],
        "mudancas": mudancas or ["Melhorias internas"],
    }


def main(argv: list[str]) -> int:
    if len(argv) not in (3, 4):
        print("uso: gerar_versao.py <tag nova> <arquivo> [tag anterior]", file=sys.stderr)
        return 2
    raiz = Path(__file__).resolve().parent.parent
    raiz = Path(os.environ.get("VERSAO_REPO", raiz))
    arquivo = Path(argv[2])
    atual = commit_da_tag(raiz, argv[1])
    if not atual:
        print(f"versão {argv[1]} não encontrada no Git: versao.json não atualizado", file=sys.stderr)
        return 1
    anterior = no_ar(arquivo)
    if anterior == atual:
        return 0
    if not anterior and len(argv) == 4:
        anterior = commit_da_tag(raiz, argv[3])
    if anterior == atual:
        anterior = ""
    temporario = arquivo.with_suffix(".tmp")
    temporario.write_text(json.dumps(montar(raiz, atual, anterior), ensure_ascii=False), encoding="utf-8")
    temporario.chmod(0o644)
    temporario.replace(arquivo)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
