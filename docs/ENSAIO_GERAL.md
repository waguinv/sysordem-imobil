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

## Problemas encontrados
| # | Problema | Situação |
|---|---|---|
| 1 | Contrato com 1ª parcela no passado é recusado, e não há importação: a loteadora não consegue cadastrar os contratos em andamento | **Aberto**: depende de quantos são e em que formato |
| 2 | Horas apareciam 3 h adiantadas nas telas | Corrigido: sempre no horário de Brasília |
| 3 | CPF e CNPJ inválidos eram aceitos | Corrigido: confere os dígitos em compradores, corretores, proprietários e empresa |
| 4 | O contrato permitia escolher IPCA, IGP-M ou INCC sem avisar que a correção não é aplicada | Aviso no contrato e na política. **O reajuste continua por fazer** |
| 5 | O contrato em PDF não trazia o CNPJ da loteadora | Corrigido, quando o CNPJ está cadastrado |
| 6 | A tela "Empresa" mostrava "Em construção" | Corrigido: nome, identificador, CNPJ e atalhos |
| 7 | O botão Suporte abre um endereço de exemplo | **Aberto**: depende do contato |
| 8 | Não havia tela para corrigir o cadastro do comprador, e CPF e e-mail são exigidos para cobrar e assinar | Corrigido: Editar na lista de compradores |

Limite conhecido: CNPJ com letras, usado em empresas novas desde julho de 2026, ainda não é aceito.

## Regras para o responsável decidir
- No distrato, a comissão ainda não paga ao corretor continua devida? Hoje continua (decisão 26).
- A retenção de 10% é sobre o valor do contrato, limitada ao que foi pago. Quem pagou só a entrada pode não receber
  nada de volta. Validar com o advogado.

## Não testado
- Pix (a conta de sandbox não tem Pix liberado), estorno feito pelo Asaas, e-mail, Documenso real, limites de plano, volume de
  dados de uma loteadora real.
- Preenchimento de cada formulário pela tela: o ensaio usou a mesma API que as telas usam.
