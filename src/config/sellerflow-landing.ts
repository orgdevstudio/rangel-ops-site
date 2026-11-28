/**
 * Conteúdo editorial da landing do SellerFlow.
 *
 * Fatos comerciais (planos, preços, limite gratuito, teste grátis) vêm do
 * código do aplicativo: billing_catalog.dart, subscription_service.dart,
 * paywall_service.dart e web_access_policy.dart. Se o app mudar, ajuste aqui.
 * Mídia: ver sellerflow-media.ts.
 */

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.sellerflow.app";
export const WEB_LOGIN_URL = "https://sellerflow.rangelops.com/login";
export const INSTAGRAM_URL = "https://www.instagram.com/sellerflowbr/";

export const sellerflowLanding = {
  meta: {
    title: "SellerFlow | Calcule o lucro real de cada venda na Shopee",
    description:
      "Precifique com taxa, custo e insumos na conta e acompanhe o resultado dos seus fechamentos. SellerFlow no Android, com acesso ao ERP Web nos planos pagos.",
  },

  play: {
    href: GOOGLE_PLAY_URL,
    label: "Baixar na Google Play",
    kicker: "Disponível para Android",
  },

  hero: {
    eyebrow: "Para vendedores da Shopee",
    title: "Descubra quanto realmente sobra em cada venda.",
    highlight: "realmente sobra",
    subtitle:
      "Calcule o lucro líquido antes de anunciar, importe o fechamento da Shopee e veja o resultado do período. No Android e no ERP Web.",
    secondaryCta: "Ver a conta na prática",
    secondaryHref: "#conta",
    notes: [
      "3 simulações grátis para começar",
      "Teste grátis de 3 dias nas assinaturas elegíveis",
      "ERP Web nos planos pagos",
    ],
    clientLabel: "Já sou cliente",
    backLabel: "Todas as soluções",
  },

  problem: {
    eyebrow: "Sem clareza",
    title: "Vender sem fazer a conta é torcer para dar lucro.",
    lead: "Você vende, mas não sabe quanto realmente sobra. Taxas, custos e margem se misturam, e no fim do mês o número que importa continua sendo um mistério.",
    items: [
      {
        title: "Preço mal calculado",
        description: "Pode parecer venda e virar prejuízo.",
      },
      {
        title: "Planilhas espalhadas",
        description: "Contas em vários lugares, sem uma visão única.",
      },
      {
        title: "Tempo perdido",
        description: "Horas em contas manuais em vez de vender melhor.",
      },
    ],
  },

  /**
   * A conta do exemplo é a da tela real da Calculadora (captura calculator-v1):
   * Pr. Venda 29,99 · Taxa Shopee 10,00 · Impostos 0,00 · Custo unit. 9,99 ·
   * Insumos 2,50 · Lucro por un. 7,50. Se a captura mudar, atualize os valores.
   */
  story: {
    id: "conta",
    eyebrow: "Do preço ao lucro",
    title: "O preço de venda não é o que sobra.",
    text: "Taxa da Shopee, impostos, custo do produto e insumos saem do valor que o cliente paga. O SellerFlow faz essa conta por produto, antes de você anunciar.",
    exampleLabel: "Exemplo da Calculadora do app",
    sale: { label: "Preço de venda", value: 29.99 },
    costs: [
      { label: "Taxa Shopee", value: 10.0 },
      { label: "Impostos", value: 0 },
      { label: "Custo unitário", value: 9.99 },
      { label: "Insumos", value: 2.5 },
    ],
    profit: { label: "Lucro por unidade", value: 7.5 },
    caption:
      "Valores de um produto de exemplo, como aparecem na tela da Calculadora.",
  },

  tour: {
    id: "produto",
    eyebrow: "Por dentro",
    title: "As telas que você usa no dia a dia",
    subtitle: "Capturas reais do aplicativo, sem edição.",
    items: [
      {
        key: "calculator" as const,
        tab: "Calculadora",
        title: "Precifique com o lucro real na tela",
        description:
          "Salve precificações e veja preço de venda e lucro líquido por produto antes de anunciar.",
        plan: "Grátis (3 simulações), Calculadora e Premium",
      },
      {
        key: "products" as const,
        tab: "Produtos",
        title: "Da planilha da Shopee para uma base sob controle",
        description:
          "Importe o fechamento da planilha: custos, insumos e variações organizados por produto.",
        plan: "Premium",
      },
      {
        key: "closing" as const,
        tab: "Resultado",
        title: "Feche períodos com clareza",
        description:
          "Veja faturamento, lucro líquido e margem do período em um só lugar.",
        plan: "Premium",
      },
      {
        key: "home" as const,
        tab: "Início",
        title: "O lucro do último fechamento, logo na entrada",
        description:
          "Abra o app e veja o resultado do período, com atalhos para a Calculadora e o Fechamento.",
        plan: "Todos os planos",
      },
    ],
  },

  web: {
    id: "web",
    eyebrow: "Android + ERP Web",
    title: "Seu SellerFlow também no computador.",
    text: "Com um plano pago (Calculadora ou Premium), você acessa o ERP Web com a mesma conta e continua de onde parou, em uma tela maior.",
    points: [
      "Tela maior e fluxo mais rápido no desktop",
      "Mesma conta em qualquer dispositivo",
      "Produtos salvos e catálogo do fechamento sincronizados automaticamente",
    ],
    note: "Planilhas importadas e fechamentos do período ficam no aparelho em que foram feitos, sob seu controle.",
    imageLabel: "Ilustração",
    cta: "Acessar o ERP Web",
    ctaHint: "Para quem já assina.",
  },

  plans: {
    id: "planos",
    eyebrow: "Planos",
    title: "Comece de graça. Assine quando fizer sentido.",
    subtitle:
      "Você testa a Calculadora com 3 simulações grátis. Para continuar, escolha entre o Plano Calculadora e o Premium.",
    showPrices: true,
    billing: { monthly: "Mensal", yearly: "Anual" },
    items: [
      {
        key: "free" as const,
        name: "Grátis",
        tagline: "Para conhecer a Calculadora",
        price: { monthly: "R$ 0", yearly: "R$ 0" },
        features: [
          { text: "3 simulações gratuitas por conta", included: true },
          { text: "Calculadora ilimitada", included: false },
          { text: "Fechamento Shopee", included: false },
          { text: "ERP Web", included: false },
        ],
      },
      {
        key: "calculator" as const,
        name: "Plano Calculadora",
        tagline: "Para precificar sem limites",
        price: { monthly: "R$ 6,90", yearly: "R$ 69,90" },
        features: [
          { text: "Calculadora ilimitada", included: true },
          { text: "Acesso ao ERP Web", included: true },
          { text: "Fechamento Shopee", included: false },
        ],
      },
      {
        key: "premium" as const,
        name: "Premium",
        tagline: "Para controlar a operação inteira",
        badge: "Mais completo",
        price: { monthly: "R$ 14,90", yearly: "R$ 139,90" },
        features: [
          { text: "Calculadora ilimitada", included: true },
          { text: "Fechamento e importação Shopee", included: true },
          { text: "Exportação e relatórios", included: true },
          { text: "Acesso ao ERP Web", included: true },
        ],
      },
    ],
    cta: "Ver planos no app",
    notes: [
      "Teste grátis de 3 dias nas assinaturas elegíveis, conforme a oferta da Google Play.",
      "Assinatura pela Google Play: cancele quando quiser nas configurações de assinatura da sua conta Google.",
      "Valores de referência. O preço final e a elegibilidade ao teste são exibidos pela Google Play, dentro do app.",
    ],
  },

  faq: {
    id: "faq",
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
    helpTitle: "Ainda com dúvida?",
    helpText: "Fale com a nossa equipe.",
    helpLabel: "Falar com o suporte",
    helpHref: "/contato",
    items: [
      {
        question: "Como funciona o plano gratuito?",
        answer:
          "Você tem 3 simulações gratuitas na Calculadora por conta, para conhecer o app. Para simulações ilimitadas, assine o Plano Calculadora ou o Premium.",
      },
      {
        question: "Qual a diferença entre o Plano Calculadora e o Premium?",
        answer:
          "O Plano Calculadora libera simulações ilimitadas e o acesso ao ERP Web. O Premium inclui tudo isso e também o Fechamento Shopee, com importação da planilha, resultado do período, exportação e relatórios.",
      },
      {
        question: "Existe teste grátis?",
        answer:
          "Algumas assinaturas elegíveis têm teste grátis de 3 dias, conforme a oferta exibida pela Google Play. A elegibilidade é definida pela loja.",
      },
      {
        question: "Onde assino e como cancelo?",
        answer:
          "A assinatura é feita no app, pela Google Play, e pode ser cancelada ou alterada nas configurações de assinatura da sua conta Google, conforme as regras da loja. Excluir a conta no app não cancela a assinatura: cancele também na Google Play para evitar novas cobranças.",
      },
      {
        question: "Preciso de computador para usar o SellerFlow?",
        answer:
          "Não. Você pode usar só o Android. O ERP Web é um benefício dos planos pagos para quem prefere trabalhar no desktop.",
      },
      {
        question: "Preciso de internet o tempo todo?",
        answer:
          "Você pode usar o app no Android sem internet. A conexão é necessária para sincronizar com o ERP Web e manter os dados atualizados.",
      },
      {
        question: "O que acontece com as minhas planilhas?",
        answer:
          "O conteúdo das planilhas importadas permanece no seu dispositivo e não é enviado para servidores. Os detalhes estão na Política de Privacidade.",
      },
      {
        question: "O SellerFlow é só para a Shopee?",
        answer:
          "Ele foi feito para vendedores da Shopee: calcula taxas e importa a planilha de fechamento da plataforma.",
      },
    ],
  },

  finalCta: {
    title: "Ainda calcula suas vendas manualmente?",
    subtitle:
      "Comece com 3 simulações grátis e veja o lucro real de um produto seu.",
    instagram: { label: "@sellerflowbr", href: INSTAGRAM_URL },
    legalTitle: "Documentos do SellerFlow",
    legal: [
      {
        label: "Política de Privacidade",
        href: "/aplicativos/sellerflow/politica-de-privacidade",
      },
      {
        label: "Exclusão de conta e dados",
        href: "/aplicativos/sellerflow/exclusao-de-conta",
      },
    ],
  },
} as const;

export type SellerflowLanding = typeof sellerflowLanding;
