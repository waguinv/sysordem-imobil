# Cronograma para o uso real em produção

Montado em 22/12/2026, depois de conferir o servidor, o repositório e a documentação. O sistema já está instalado e no
ar; o que falta é deixá-lo pronto para **clientes reais**. As datas são metas: se um item do responsável ou de
terceiros atrasar, as etapas seguintes andam junto.

**Marcos**
- **12/01/2027 (terça): piloto**, com uma loteadora de confiança.
- **15/02/2027 (segunda): abertura ao público.**

**Decisões do responsável (22/12/2026)**
- O cadastro público fica fechado até a abertura. Empresa convidada entra com um código de convite.
- Nesta fase, a cópia externa dos backups fica no computador do responsável, sem serviço pago. Quando a aplicação
  começar a ser vendida, analisar VPS própria e backup externo próprio, com os custos.
- Já existe uma loteadora candidata ao piloto. Antes dela, terminar a ferramenta e fazer os ajustes.

## Etapa 1: Servidor e e-mail (22 a 30/12)
| Meta | Tarefa | Quem |
|---|---|---|
| 23/12 | Gerar a chave SMTP no Brevo (o domínio já está autenticado lá) | Responsável |
| 28/12 | Ligar o e-mail em staging e produção e testar "esqueci minha senha" e convite | Claude |
| **Feito em 22/12** | Cópia diária automática dos backups para o computador do responsável (08:15), testada pelo agendador | Claude |
| **Feito em 22/12** | Espaço em disco liberado no servidor: de 81% para 53% | Claude |
| 30/12 | Restaurar um backup da produção num banco separado e conferir | Claude |
| 30/12 | Pedir orçamento: advogado, contador e pentest | Responsável |

## Etapa 2: Ajustes no sistema (28/12 a 08/01)
| Meta | Tarefa | Quem |
|---|---|---|
| **Feito em 22/12** | Cadastro público fechado na produção (`sha-ce5790b`), só com código de convite | Claude |
| **Feito em 22/12** | Rascunho dos termos de uso e da política de privacidade no ar (TEXTOS_JURIDICOS.md) | Claude |
| 05/01 | Informar razão social, CNPJ, cidade, contato e prazos de guarda dos dados | Responsável |
| **Feito em 23/12** | Aviso de versão no sistema (`/versao.json`) | Claude |
| 30/12 | Informar os contratos em andamento da loteadora piloto: quantos, formato e se usam IPCA ou IGP-M | Responsável |
| 07/01 | Trocar o endereço do botão Suporte, que hoje é só um exemplo | Claude |
| 07/01 | Código em cada tela e suporte ligado à Central SysOrdem (a sigla de 3 letras é do responsável) | Claude |
| 08/01 | Revisar a autorrevisão de segurança: baixar o que já foi resolvido e tratar o que sobrou | Claude |

## Etapa 3: Ensaio geral no staging (04 a 11/01)
| Meta | Tarefa | Quem |
|---|---|---|
| **Feito em 23/12** (ENSAIO_GERAL.md) | Ciclo completo: empreendimento, lote, reserva, contrato, boleto, baixa, comissão, renegociação e distrato | Claude |
| 08/01 | Usar o sistema no celular e no computador e anotar o que incomoda | Responsável |
| 08/01 | Confirmar que o SysOrdem Saúde ignora os pagamentos do Imobil (mesma conta Asaas) | Claude e responsável |
| 08/01 | Aprovar preços dos planos, multa, juros, comissão e regra de distrato | Responsável |
| 11/01 | Decisão de iniciar o piloto (lista abaixo) | Responsável |

## Etapa 4: Piloto (12/01 a 05/02)
| Meta | Tarefa | Quem |
|---|---|---|
| 12/01 | Cadastrar a loteadora piloto, o CNPJ e a conta Asaas de produção dela | Responsável e loteadora |
| 13/01 | Primeira cobrança real, de valor baixo, acompanhada até a baixa | Claude e responsável |
| 12 a 29/01 | Acompanhar erros e corrigir | Claude |
| 11 a 29/01 | Revisão jurídica e contábil e pentest no staging | Terceiros |
| 05/02 | Correções apontadas pelas revisões | Claude |

No piloto, o contrato é assinado **em papel ou por fora** e registrado no sistema. A assinatura eletrônica (Documenso)
entra depois, porque o servidor compartilhado está com pouca memória livre e o tipo de assinatura depende do advogado.

## Etapa 5: Abertura (08 a 15/02)
| Meta | Tarefa | Quem |
|---|---|---|
| 11/02 | Publicar os textos jurídicos finais | Claude |
| 12/02 | Conferência final: monitor, backups, restauração e e-mail | Claude |
| 15/02 | Reabrir o cadastro público | Responsável aprova |

## Lista para iniciar o piloto
- [ ] E-mail funcionando na produção
- [ ] Backup copiado todo dia para o computador do responsável e restauração testada
- [ ] Análise de VPS e backup próprios feita, com os custos
- [ ] Cadastro público fechado, ou termos e privacidade publicados
- [ ] Ensaio geral sem erro que impeça o uso
- [ ] Regras de multa, juros, comissão e distrato aprovadas para a loteadora piloto
- [ ] Conta Asaas de produção da loteadora aprovada

## Depois da abertura
- **Correção monetária das parcelas (IPCA, IGP-M, INCC):** ainda não é aplicada. Precisa estar pronta **antes do
  primeiro reajuste** previsto em contrato.
- Assinatura eletrônica, console do operador SaaS, nota fiscal da assinatura e cobrança automática por e-mail/WhatsApp.
