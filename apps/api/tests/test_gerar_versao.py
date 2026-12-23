"""deploy/gerar_versao.py: o que aparece no aviso de versão. Usa um repositório Git temporário."""

import json
import os
import subprocess
import sys
from pathlib import Path

import pytest

SCRIPT = Path(__file__).resolve().parents[3] / "deploy" / "gerar_versao.py"


@pytest.fixture()
def repo(tmp_path):
    raiz = tmp_path / "repo"
    raiz.mkdir()

    def git(*args: str) -> str:
        cmd = [
            "git",
            "-c",
            "user.name=t",
            "-c",
            "user.email=t@example.com",
            "-c",
            "commit.gpgsign=false",
            *args,
        ]
        return subprocess.run(cmd, cwd=raiz, check=True, capture_output=True, text=True).stdout.strip()  # noqa: S603

    def commit(titulo: str) -> str:
        git("commit", "--allow-empty", "-m", titulo)
        return git("rev-parse", "HEAD")

    git("init", "-q")
    arquivo = tmp_path / "versao.json"

    def gerar(sha: str, anterior: str = "") -> int:
        env = {**os.environ, "VERSAO_REPO": str(raiz), "PYTHONIOENCODING": "utf-8"}
        cmd = [
            sys.executable,
            str(SCRIPT),
            f"sha-{sha[:7]}",
            str(arquivo),
            anterior and f"sha-{anterior[:7]}",
        ]
        return subprocess.run(cmd, env=env, capture_output=True).returncode  # noqa: S603

    return commit, gerar, arquivo


def _ler(arquivo: Path) -> dict:
    return json.loads(arquivo.read_text(encoding="utf-8"))


def test_lista_so_novidades_e_correcoes_desde_a_versao_no_ar(repo):
    commit, gerar, arquivo = repo
    a = commit("feat: base")
    assert gerar(a) == 0
    commit("feat: cadastro só para convidados")
    commit("docs: cronograma")
    commit("fix(web): botão de suporte")
    b = commit("ci: exceção do pillow")
    # a versão no ar vem do arquivo; a tag anterior informada (errada aqui) não vale
    assert gerar(b, anterior=b) == 0
    v = _ler(arquivo)
    assert v["commit"] == b and v["versao"] == b[:7] and v["data"]
    assert v["mudancas"] == ["Botão de suporte", "Cadastro só para convidados"]


def test_primeira_vez_usa_a_tag_anterior(repo):
    commit, gerar, arquivo = repo
    a = commit("feat: base")
    b = commit("feat: aviso de versão")
    assert gerar(b, anterior=a) == 0
    assert _ler(arquivo)["mudancas"] == ["Aviso de versão"]


def test_so_mudanca_interna_reimplantar_e_voltar_versao(repo):
    commit, gerar, arquivo = repo
    a = commit("feat: base")
    b = commit("docs: texto")
    assert gerar(b, anterior=a) == 0
    antes = arquivo.read_text(encoding="utf-8")
    assert _ler(arquivo)["mudancas"] == ["Melhorias internas"]
    assert gerar(b, anterior=b) == 0  # mesma versão: não perde a lista
    assert arquivo.read_text(encoding="utf-8") == antes
    assert gerar(a, anterior=b) == 0
    assert _ler(arquivo)["mudancas"] == ["Voltamos para a versão anterior do sistema"]


def test_versao_desconhecida_nao_estraga_o_arquivo(repo):
    commit, gerar, arquivo = repo
    a = commit("feat: base")
    assert gerar(a) == 0
    antes = arquivo.read_text(encoding="utf-8")
    assert gerar("0" * 40) == 1
    assert arquivo.read_text(encoding="utf-8") == antes
