# Termos de uso e política de privacidade

Rascunhos escritos em 22/12/2026 a partir do que o sistema faz, **sem revisão de advogado**. Páginas: `/termos` e
`/privacidade`. Texto: `apps/web/src/lib/legal.ts`. Os prazos de teste, fatura e tolerância são conferidos por teste.

## O responsável precisa informar
- [ ] Razão social, CNPJ e cidade da empresa que oferece o sistema.
- [ ] Contato de suporte e quem responde pelos dados pessoais (encarregado).
- [ ] Prazo de guarda dos dados depois que uma empresa encerra a conta.
- [ ] Prazo das cópias de segurança guardadas fora do servidor (hoje não são apagadas).

## O advogado precisa decidir ou validar
- [ ] Limites de responsabilidade e foro.
- [ ] Se o contrato com a loteadora precisa de um acordo separado sobre tratamento de dados (controlador e operador).
- [ ] Base legal de cada uso de dados e prazo de guarda de registros financeiros e de acesso.
- [ ] Antecedência para avisar mudança de preço e dos termos, e como registrar o novo aceite.
- [ ] Autorização de contato do formulário do site da loteadora: quem é o controlador e qual política vale.
- [ ] Hospedagem ou fornecedores fora do Brasil (transferência internacional).

## O sistema ainda não faz
- Exportar ou excluir todos os dados de uma empresa ou de um comprador por um botão. Até lá, o pedido é atendido à mão.
- Pedir novo aceite quando os termos mudam.

## Para publicar a versão final
1. Atualizar o texto e preencher `LEGAL_ENTITY` e `LEGAL_CONTACT` em `legal.ts`.
2. Trocar `TERMS_VERSION` em `legal.ts` e em `apps/api/app/core/legal.py`, sem o final `-rascunho`. O teste impede
   publicar como final um texto que ainda tenha "a definir".
