# Ensaio geral no staging: 23/12/2026

Versão `sha-3ad7301`, empresa de demonstração, pagamentos no sandbox do Asaas. Os valores foram conferidos com cálculo
feito fora do sistema.

## Funcionou
- Proprietário da área, empreendimento, lotes, corretor, interessado, comprador, proposta, reserva e contrato.
- O mesmo lote não é reservado duas vezes; cancelar a reserva libera o lote; assinar marca como vendido.
- Parcelas Price e SAC, inclusive o centavo da última parcela.
- Boleto pelo Asaas com baixa automática pelo aviso; cancelar aqui apaga o boleto lá.
- Recebimento parcial, quitação e estorno; comissão e repasse acompanham, inclusive no estorno.
- Acerto de comissão e repasse, contas a pagar, fluxo de caixa e total recebido.
- Atraso de 40 dias: multa de 2% e juros de 1% ao mês, também no boleto. (A data foi alterada no banco do staging.)
- Renegociação com desconto e distrato com retenção; o lote volta a ficar disponível.
- Assinatura eletrônica pelo **simulador**.
- Extrato importado casou sozinho os 2 lançamentos certos; o mesmo arquivo não entra duas vezes.
- Site público sem dados de comprador; contato do site vira interessado; formulário exige a autorização.
- Portal do comprador: ativação, contratos próprios, 2ª via de boleto. Não vê contrato de outra pessoa.
- Corretor e perfil de leitura barrados no que não podem ver ou alterar.
- As 23 telas prontas do menu abrem. Sem estouro lateral nas 6 medidas em largura de celular.

## Para corrigir antes do piloto
| # | Problema | Efeito |
|---|---|---|
| 1 | Contrato com 1ª parcela no passado é recusado, e não há importação | A loteadora não consegue cadastrar os contratos que já tem em andamento |
| 2 | Horas aparecem 3 h adiantadas nas telas (usa o relógio do servidor) | Assinatura, cobrança e histórico com hora errada; perto da meia-noite, também o dia |
| 3 | CPF e CNPJ inválidos são aceitos (testado com CPF; mesma checagem no CNPJ) | O erro só aparece ao emitir o boleto |
| 4 | O contrato permite escolher IPCA, IGP-M ou INCC sem avisar ali que a correção não é aplicada | A loteadora pode contar com um reajuste que não acontece |
| 5 | O contrato em PDF não traz o CNPJ da loteadora | Documento incompleto |
| 6 | Tela "Empresa" do menu mostra "Em construção" e fala em fase do roadmap | Passa impressão de sistema inacabado |
| 7 | Botão Suporte abre um endereço de exemplo | O pedido de suporte não chega a ninguém |

## Regras para o responsável decidir
- No distrato, a comissão ainda não paga ao corretor continua devida? Hoje continua (decisão 26).
- A retenção de 10% é sobre o valor do contrato, limitada ao que foi pago. Quem pagou só a entrada pode não receber
  nada de volta. Validar com o advogado.

## Não testado
- Pix (a conta de sandbox não tem Pix liberado), estorno feito pelo Asaas, e-mail, Documenso real, limites de plano, volume de
  dados de uma loteadora real.
- Preenchimento de cada formulário pela tela: o ensaio usou a mesma API que as telas usam.
