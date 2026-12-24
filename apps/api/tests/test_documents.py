"""CPF/CNPJ com dígito verificador e correção do cadastro do comprador."""

import pytest

from app.core.documents import normalize_document
from tests.conftest import login

API = "/api/v1"


@pytest.mark.parametrize(
    ("raw", "digits"),
    [
        ("529.982.247-25", "52998224725"),
        ("123.456.789-09", "12345678909"),
        ("11.222.333/0001-81", "11222333000181"),
        ("", None),
        ("  ", None),
        (None, None),
    ],
)
def test_valid_documents(raw, digits):
    assert normalize_document(raw) == digits


@pytest.mark.parametrize(
    "raw",
    [
        "111.111.111-11",
        "529.982.247-24",
        "529.982.247-15",
        "11.222.333/0001-80",
        "11.222.333/0001-91",
        "0" * 14,
        "123",
    ],
)
def test_invalid_documents(raw):
    with pytest.raises(ValueError, match="CPF|CNPJ"):
        normalize_document(raw)


@pytest.mark.db
def test_api_rejects_invalid_document_everywhere(client, world):
    h = login(client, "alice")
    bad = {"name": "Documento Errado", "document": "111.111.111-11"}
    for path in ("/customers", "/brokers", "/land-owners"):
        r = client.post(f"{API}{path}", headers=h, json=bad)
        assert r.status_code == 422 and "CPF inválido" in r.text, path
    r = client.put(f"{API}/settings/company-document", headers=h, json={"document": "11.222.333/0001-80"})
    assert r.status_code == 422 and "CNPJ inválido" in r.text


@pytest.mark.db
def test_customer_document_can_be_fixed(client, world):
    h = login(client, "alice")
    a = client.post(f"{API}/customers", headers=h, json={"name": "Sem CPF", "phone": "1199"}).json()
    client.post(f"{API}/customers", headers=h, json={"name": "Outro", "document": "123.456.789-09"})
    url = f"{API}/customers/{a['id']}"
    assert (
        client.patch(url, headers=h, json={"document": "529.982.247-24", "reason": "erro"}).status_code == 422
    )
    r = client.patch(url, headers=h, json={"document": "12345678909", "reason": "repetido"})
    assert r.status_code == 409
    r = client.patch(
        url, headers=h, json={"document": "529.982.247-25", "phone": "1199", "reason": "faltava"}
    )
    assert r.status_code == 200 and r.json()["document"] == "52998224725"
    ev = client.get(f"{API}/audit-events", headers=h).json()
    ev = ev if isinstance(ev, list) else ev["items"]
    # registra só o campo que mudou, sem o número
    assert next(e for e in ev if e["action"] == "customer.update")["data"] == {"fields": ["document"]}
    # mesma pessoa, mesmo CPF: salvar de novo não acusa repetido
    r = client.patch(url, headers=h, json={"document": "52998224725", "reason": "conferido"})
    assert r.status_code == 200
    assert client.patch(url, headers=h, json={"name": None, "reason": "sem nome"}).status_code == 422
