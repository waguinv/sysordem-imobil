"""CPF e CNPJ: normaliza para só dígitos e confere os dígitos verificadores.

Sem a conferência, um número digitado errado só aparecia ao emitir o boleto (o Asaas recusa).
O CNPJ com letras (empresas novas, a partir de julho de 2026) ainda não é aceito.
"""

import re


def _dv(digits: str, weights: range | list[int]) -> str:
    rest = sum(int(d) * w for d, w in zip(digits, weights, strict=True)) % 11
    return "0" if rest < 2 else str(11 - rest)


def is_valid_cpf(d: str) -> bool:
    if len(d) != 11 or d == d[0] * 11:
        return False
    first = _dv(d[:9], range(10, 1, -1))
    return d[9:] == first + _dv(d[:9] + first, range(11, 1, -1))


def is_valid_cnpj(d: str) -> bool:
    if len(d) != 14 or d == d[0] * 14:
        return False
    w = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    first = _dv(d[:12], w)
    return d[12:] == first + _dv(d[:12] + first, [6, *w])


def normalize_document(v: str | None) -> str | None:
    """Vazio → None; senão devolve os dígitos ou levanta ValueError com mensagem para o usuário."""
    if v is None or not v.strip():
        return None
    d = re.sub(r"\D", "", v)
    if len(d) not in (11, 14):
        raise ValueError("Informe um CPF (11 dígitos) ou CNPJ (14 dígitos)")
    if not (is_valid_cpf(d) if len(d) == 11 else is_valid_cnpj(d)):
        raise ValueError(f"{'CPF' if len(d) == 11 else 'CNPJ'} inválido: confira os números")
    return d
