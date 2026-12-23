/**
 * Termos de uso e política de privacidade do SysOrdem Imobil.
 *
 * RASCUNHO para revisão de advogado (docs/TEXTOS_JURIDICOS.md). Tudo aqui descreve o que o sistema faz hoje:
 * mudou o comportamento (dados guardados, prazos, fornecedores), mude o texto.
 *
 * Ao alterar o conteúdo: troque TERMS_VERSION aqui e em apps/api/app/core/legal.py (um teste confere). A
 * versão aceita fica registrada na auditoria do cadastro.
 */
export const TERMS_VERSION = "2026-12-22-rascunho";
export const LEGAL_IS_DRAFT = TERMS_VERSION.endsWith("rascunho");

/** Dados da empresa responsável. null = ainda não informado pelo responsável. */
export const LEGAL_ENTITY: { name: string | null; document: string | null; city: string | null } = {
  name: null,
  document: null,
  city: null,
};
/** Contato para suporte e assuntos de privacidade. null = ainda não informado. */
export const LEGAL_CONTACT: string | null = null;

const PENDING = "[a definir antes da abertura]";
const entity = LEGAL_ENTITY.name
  ? `${LEGAL_ENTITY.name}, CNPJ ${LEGAL_ENTITY.document ?? PENDING}, ${LEGAL_ENTITY.city ?? PENDING}`
  : `empresa responsável pela marca SysOrdem ${PENDING}`;
const contact = LEGAL_CONTACT ?? `canal de contato ${PENDING}`;

export type LegalSection = { title: string; text?: string[]; items?: string[]; after?: string[] };

export const TERMS: LegalSection[] = [
  {
    title: "1. Quem somos e o que é o serviço",
    text: [
      `O SysOrdem Imobil é um sistema pela internet para gestão de loteamentos, oferecido por ${entity} ("SysOrdem").`,
      'Estes termos valem para a empresa que cria a conta ("empresa cliente") e para as pessoas que ela autoriza a usar o sistema ("usuários").',
      "O sistema ajuda a organizar empreendimentos, lotes, reservas, propostas, contratos, parcelas, cobranças, comissões e relatórios. A SysOrdem não vende lotes, não é parte nos contratos da empresa cliente com os compradores e não presta serviço de corretagem, advocacia ou contabilidade.",
    ],
  },
  {
    title: "2. Conta e acesso",
    items: [
      "Quem cria a conta declara que pode representar a empresa cliente e que os dados informados são verdadeiros.",
      "Durante a fase inicial, a criação de conta depende de um código de convite.",
      "Cada pessoa deve ter o próprio usuário. A senha é pessoal e não deve ser compartilhada.",
      "A empresa cliente define quem acessa e com qual perfil, e deve desativar quem deixar de trabalhar com ela.",
      "Recomendamos ligar a verificação em duas etapas, principalmente para proprietário, administrador e financeiro.",
      "A empresa cliente deve avisar a SysOrdem assim que souber de uso indevido da conta.",
    ],
  },
  {
    title: "3. Teste grátis, planos e pagamento",
    items: [
      "Contas novas têm 14 dias de teste grátis, sem cartão.",
      "Depois do teste, a assinatura é mensal, no valor do plano escolhido, mostrado no cadastro e na tela Assinatura.",
      "Cada plano tem limites de empreendimentos, lotes e usuários. A empresa cliente pode trocar de plano na tela Assinatura.",
      "A fatura fica disponível até 7 dias antes do vencimento e é paga por Pix ou boleto, processados pelo Asaas.",
      "Vencida a fatura, há 10 dias de tolerância. Depois disso, a conta fica somente para consulta até o pagamento: os dados continuam visíveis, mas não é possível alterá-los.",
      "Mudanças de preço serão avisadas com antecedência e valem apenas para os períodos seguintes.",
    ],
  },
  {
    title: "4. Cancelamento",
    items: [
      "A empresa cliente pode cancelar quando quiser, na tela Assinatura, sem multa.",
      "O acesso completo continua até o fim do período já pago. Depois, a conta fica somente para consulta.",
      `A exportação ou a exclusão dos dados pode ser pedida pelo ${contact}.`,
      `Prazo de guarda dos dados depois do cancelamento: ${PENDING}.`,
    ],
  },
  {
    title: "5. Responsabilidades da empresa cliente",
    items: [
      "Conferir os dados que cadastra: valores, vencimentos, taxas, condições dos contratos e situação dos lotes.",
      "Validar com os próprios profissionais as regras de juros, multa, comissão, renegociação e distrato que configurar.",
      "Ter base legal para usar os dados de compradores, corretores, proprietários de áreas e interessados que inserir no sistema.",
      "Cumprir a legislação aplicável à venda de lotes, inclusive o registro do loteamento e a oferta ao público.",
      "Não usar o sistema para fins ilícitos, não tentar acessar dados de outras empresas e não prejudicar o funcionamento do serviço.",
    ],
  },
  {
    title: "6. Cobranças dos compradores",
    items: [
      "Os boletos e Pix das parcelas são emitidos pela conta Asaas da própria empresa cliente, que contrata o Asaas diretamente e recebe o dinheiro na conta dela.",
      "A SysOrdem não recebe, não guarda e não movimenta os valores pagos pelos compradores.",
      "Tarifas, prazos de crédito e regras de estorno são os contratados entre a empresa cliente e o Asaas.",
    ],
  },
  {
    title: "7. Disponibilidade, cópias de segurança e suporte",
    items: [
      "Trabalhamos para manter o sistema disponível, mas ele pode ficar fora do ar por manutenção, falha de fornecedores ou outros fatores.",
      "Fazemos cópias de segurança diárias e criptografadas. Em uma falha grave, pode ser preciso voltar à cópia mais recente, e o que foi lançado depois dela pode se perder.",
      `Suporte: ${contact}.`,
    ],
  },
  {
    title: "8. Propriedade",
    items: [
      "Os dados inseridos no sistema pertencem à empresa cliente.",
      "O programa, a marca e o visual do SysOrdem Imobil pertencem à SysOrdem. A assinatura dá direito de uso enquanto estiver ativa, sem transferência de propriedade.",
    ],
  },
  {
    title: "9. Limites de responsabilidade",
    text: [
      "O sistema é uma ferramenta de apoio. As decisões comerciais, jurídicas, contábeis e fiscais são da empresa cliente.",
      `Limites e exclusões de responsabilidade: ${PENDING}. Nada nestes termos afasta direitos que a lei não permite afastar.`,
    ],
  },
  {
    title: "10. Mudanças, lei aplicável e foro",
    items: [
      "Podemos atualizar estes termos. Mudanças importantes serão avisadas à empresa cliente antes de valer.",
      "Vale a legislação brasileira.",
      `Foro: ${PENDING}.`,
    ],
  },
];

export const PRIVACY: LegalSection[] = [
  {
    title: "1. Quem é responsável pelos dados",
    text: [
      "Esta política segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD). Existem duas situações:",
    ],
    items: [
      `Dados da conta (usuários e empresa cliente): o responsável, chamado de controlador, é a SysOrdem, ${entity}.`,
      "Dados de compradores, corretores, proprietários de áreas e interessados: o controlador é a loteadora que usa o sistema. A SysOrdem apenas guarda e processa esses dados para ela, como operadora.",
    ],
    after: [
      "Se você é comprador ou preencheu o formulário do site de uma loteadora, fale primeiro com ela sobre os seus dados.",
    ],
  },
  {
    title: "2. Quais dados são guardados",
    items: [
      "Usuários: nome, e-mail, senha (guardada de forma que não pode ser lida), perfil de acesso e, se ligada, a verificação em duas etapas.",
      "Empresa cliente: nome, CNPJ ou CPF, plano e faturas da assinatura.",
      "Compradores, corretores e proprietários de áreas: nome, CPF ou CNPJ, e-mail, telefone, cidade e observações, quando informados pela loteadora.",
      "Contratos: lote, valores, parcelas, pagamentos, renegociações e distratos.",
      "Interessados que preenchem o formulário do site: nome, telefone, e-mail, mensagem, lote de interesse e a data da autorização de contato.",
      "Extratos bancários que a loteadora importar para conferir recebimentos.",
      "Registro de alterações: quem fez, o quê e quando.",
      "Registros técnicos de acesso, como endereço IP e páginas acessadas, usados para segurança e correção de falhas.",
    ],
    after: ["Não pedimos dados de cartão nem senha de banco."],
  },
  {
    title: "3. Para que os dados são usados",
    items: [
      "Fazer o sistema funcionar e cumprir o contrato com a empresa cliente.",
      "Emitir e confirmar cobranças.",
      "Proteger as contas, impedir acesso indevido e investigar falhas.",
      "Cumprir obrigações legais.",
      "Permitir que a loteadora responda a quem pediu contato, com a autorização dada no formulário.",
    ],
    after: ["Não vendemos dados e não usamos os dados para publicidade de terceiros."],
  },
  {
    title: "4. Com quem os dados são compartilhados",
    items: [
      "Asaas: para emitir Pix e boleto, recebe nome, CPF ou CNPJ, valor, vencimento e descrição da cobrança.",
      "Provedor do servidor onde o sistema e as cópias de segurança ficam hospedados.",
      "Provedor de envio de e-mail, para mensagens como a de redefinição de senha.",
      "Autoridades, quando a lei ou uma ordem judicial exigir.",
    ],
    after: [`Lista de fornecedores com o país de cada um: ${PENDING}.`],
  },
  {
    title: "5. Cookies",
    text: [
      "Usamos apenas cookies necessários para manter você conectado: um no painel da empresa e outro no portal do comprador. Eles vencem sozinhos. Não usamos cookies de publicidade nem de rastreamento.",
    ],
  },
  {
    title: "6. Por quanto tempo os dados ficam guardados",
    items: [
      "Enquanto a conta da empresa cliente existir. Registros financeiros e de contratos não são apagados pelo uso normal do sistema: correções são feitas por estorno, para manter o histórico.",
      "Cópias de segurança no servidor e registros técnicos de acesso: cerca de 14 dias.",
      `Dados depois do encerramento da conta e cópias de segurança fora do servidor: ${PENDING}.`,
    ],
  },
  {
    title: "7. Como protegemos os dados",
    items: [
      "Conexão sempre criptografada (https).",
      "Dados de cada empresa isolados dos das outras, com barreira também no banco de dados.",
      "Acesso por perfil: cada usuário vê só o que o perfil dele permite.",
      "Verificação em duas etapas disponível e bloqueio de tentativas repetidas de senha.",
      "Cópias de segurança criptografadas e registro das alterações.",
    ],
    after: [
      "Nenhum sistema é totalmente imune. Se houver um incidente que possa causar risco relevante, avisaremos a empresa cliente, as pessoas afetadas e a Autoridade Nacional de Proteção de Dados (ANPD), conforme a lei.",
    ],
  },
  {
    title: "8. Seus direitos",
    text: ["A LGPD garante a você, entre outros, o direito de:"],
    items: [
      "saber se tratamos dados seus e ter acesso a eles;",
      "corrigir dados incompletos, errados ou desatualizados;",
      "pedir a eliminação, o bloqueio ou a portabilidade, nos casos previstos em lei;",
      "saber com quem os dados foram compartilhados;",
      "retirar a autorização de contato a qualquer momento;",
      "reclamar à ANPD.",
    ],
    after: [
      "Alguns dados podem precisar ser mantidos mesmo depois de um pedido de eliminação, por exemplo para cumprir obrigação legal ou contratual.",
    ],
  },
  {
    title: "9. Contato e mudanças",
    items: [
      `Encarregado pelos dados pessoais e pedidos sobre privacidade: ${contact}.`,
      "Podemos atualizar esta política. A data da versão aparece no topo da página, e mudanças importantes serão avisadas à empresa cliente.",
    ],
  },
];
