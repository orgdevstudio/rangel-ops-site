import type { App } from "@/types";

/**
 * Lista de aplicativos da RangelOps
 * Centraliza dados para reutilização em grids e páginas individuais
 */
export const apps: App[] = [
  {
    id: "1",
    name: "SellerFlow",
    slug: "sellerflow",
    description:
      "SellerFlow é uma solução inteligente para vendedores que precisam controlar precificação, acompanhar fechamentos e consolidar resultados de vendas com precisão.\n\nO aplicativo permite calcular preços corretamente, organizar custos, analisar lucro líquido e visualizar o desempenho consolidado dos produtos de forma prática e estratégica. Com a mesma conta do Android, a versão Web leva essa rotina para o computador — com sincronização automática entre os dispositivos.\n\nIdeal para quem vende em marketplaces (Shopee) e quer transformar dados em decisões mais lucrativas, no celular ou no desktop.",
    shortDescription:
      "Precifique, acompanhe resultados e feche períodos com uma única conta entre Android e ERP Web.",
    icon: "/images/apps/sellerflow.png",
    status: "disponivel",
    href: "/aplicativos/sellerflow",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.sellerflow.app",
    hasLegalPages: true,
    ogImage: "/images/apps/sellerflow/hero-productivity.png",
    webAccess: {
      loginUrl: "https://sellerflow.rangelops.com/login",
    },
    featureHighlights: [
      "Precificação, custos e lucro líquido com clareza para cada produto e fechamento.",
      "Assinatura com acesso Android e Web na mesma conta — continue de onde parou.",
      "Sincronização automática entre celular e computador, sem retrabalho.",
      "Produtividade no desktop para analisar, consolidar e decidir com mais conforto.",
    ],
  },
  {
    id: "2",
    name: "CiviFlow",
    slug: "civiflow",
    description:
      "CiviFlow reúne em um só fluxo a gestão de obras civis e o acompanhamento do que acontece no canteiro: etapas, responsáveis e prazos ficam organizados para reduzir retrabalho e falhas de comunicação.\n\nVocê controla materiais (pedidos, entradas, saídas e saldo), despesas por fase da obra e indicadores de avanço físico frente ao planejado, com leitura clara de custo e progresso.\n\nO app apoia construtoras, empreiteiros e equipes de campo que precisam alinhar tarefas diárias, estoque e orçamento sem depender de planilhas dispersas.",
    shortDescription:
      "Gestão de obras: tarefas, materiais, custos e progresso da construção em um só lugar.",
    status: "em-breve",
    listed: false,
    href: "/aplicativos/civiflow",
    hasLegalPages: true,
    featureHighlights: [
      "Visão integrada da obra: etapas, responsáveis e organização de tarefas para manter equipes e prazos alinhados ao planejamento.",
      "Controle de materiais com rastreio de entradas, saídas e saldo, reduzindo desperdício e falta de insumos no canteiro.",
      "Custos por fase e leitura de despesas frente ao orçamento, com apoio a decisões financeiras durante a construção.",
      "Acompanhamento de progresso físico da obra e indicadores de avanço para comparar execução com o que foi planejado.",
    ],
  },
  {
    id: "3",
    name: "DriveFlow",
    slug: "driveflow",
    description:
      "DriveFlow é o aplicativo Android para motoristas de Uber e 99 que precisam decidir melhor antes de aceitar uma corrida.\n\nQuando a oferta aparece, o DriveFlow analisa valor, distância e tempo e mostra se vale a pena — de acordo com os ganhos que você mesmo definiu.\n\nDepois da jornada, você registra o dia no Fechamento: lucro, faturamento, gastos, metas e histórico, no seu ritmo.",
    shortDescription:
      "Decida melhor antes de aceitar uma corrida. O DriveFlow analisa a oferta e mostra se vale a pena — com os seus critérios.",
    icon: "/images/apps/driveflow.png",
    status: "disponivel",
    href: "/aplicativos/driveflow",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.rangel.driveflow",
    hasLegalPages: true,
    ogImage: "/images/apps/driveflow/hero-driver.png",
    featureHighlights: [
      "A oferta aparece, o DriveFlow analisa e você decide com números claros — antes de aceitar.",
      "Você define o que vale a pena: ganho por km, por hora, por minuto e valor mínimo.",
      "Indicador na tela sobre Uber e 99, com vale a pena, avaliar ou não vale a pena.",
      "Fechamento do Dia, metas e histórico para acompanhar a jornada depois das corridas.",
    ],
  },
  {
    id: "4",
    name: "Rotivy",
    slug: "rotivy",
    description:
      "Rotivy é uma plataforma premium de roteirização inteligente e gestão de entregas para operações que precisam organizar paradas, otimizar deslocamentos e executar entregas com precisão no dia a dia.\n\nO aplicativo reúne mapa operacional em tempo real, otimização de rotas, scanner de etiquetas com leitura on-device e importação de planilhas para montar rotas rapidamente — tudo pensado para reduzir retrabalho e ganhar visibilidade sobre a operação.\n\nIdeal para motoristas, entregadores e equipes de campo que precisam acompanhar paradas, registrar execução e tomar decisões operacionais com clareza, sem depender de ferramentas dispersas.",
    shortDescription:
      "Roteirização inteligente, mapa operacional e gestão de entregas para motoristas e entregadores.",
    icon: "/images/apps/rotivy.png",
    status: "em-breve",
    listed: false,
    href: "/aplicativos/rotivy",
    hasLegalPages: true,
    ogImage: "/images/apps/rotivy.png",
    featureHighlights: [
      "Roteirização inteligente com otimização da sequência de paradas para reduzir tempo e distância percorrida.",
      "Mapa operacional em tempo real com GPS para visualizar rotas, paradas e execução no campo.",
      "Scanner de etiquetas com leitura on-device (câmera e OCR) para cadastrar entregas com agilidade.",
      "Gestão de entregas com controle de paradas, status e acompanhamento da execução em campo.",
      "Importação de planilhas CSV e XLSX para montagem rápida de rotas com múltiplas paradas.",
      "Painel operacional voltado a motoristas e entregadores que precisam de clareza na rotina diária.",
    ],
  },
  {
    id: "5",
    name: "Price ML",
    slug: "price-ml",
    description:
      "Price ML é uma calculadora inteligente de precificação desenvolvida para vendedores do Mercado Livre que precisam saber, com clareza e rapidez, quanto realmente lucram em cada venda e qual preço cobrar com margem profissional.\n\nO aplicativo reúne simulação em tempo real, cálculo automático das taxas do marketplace, modos Automático e Manual, margem desejada com preço recomendado, breakdown completo dos custos e um workspace para salvar e versionar decisões de precificação — tudo pensado para transformar um processo complexo em uma experiência simples, confiável e produtiva.\n\nIdeal para pequenos e médios empreendedores que vendem no Mercado Livre e querem precificar com inteligência, precisão e confiança, sem depender de planilhas ou cálculos manuais dispersos.",
    shortDescription:
      "Calculadora inteligente de precificação para vendedores do Mercado Livre.",
    icon: "/images/apps/price-ml.png",
    status: "em-breve",
    // Oculto das listagens por ora; a rota direta e as páginas legais continuam ativas.
    listed: false,
    href: "/aplicativos/price-ml",
    hasLegalPages: true,
    ogImage: "/images/apps/price-ml.png",
    featureHighlights: [
      "Simulação em tempo real com lucro, margem e ROI calculados enquanto você ajusta preço e custos.",
      "Modo Automático com regras do Mercado Livre por categoria e tipo de anúncio (Clássico ou Premium).",
      "Modo Manual com controle total de comissão (%) e taxa fixa (R$) para cenários personalizados.",
      "Margem desejada com preço recomendado aplicável em um toque, para atingir sua meta de lucratividade.",
      "Breakdown completo da composição de custos e do fluxo de dinheiro, da venda ao lucro líquido.",
      "Análise da precificação com indicador de saúde da margem e orientações objetivas para decisão.",
      "Workspace de produtos para salvar, versionar, filtrar e recalcular simulações com regras atualizadas.",
      "Funciona offline após o login — simule e decida sem depender de conexão com a internet.",
    ],
  },
  {
    id: "6",
    name: "BiliUp",
    slug: "biliup",
    description:
      "BiliUp é um aplicativo premium de aprendizado de idiomas baseado em missões do dia a dia. Em vez de estudar listas isoladas, você aprende fazendo: pedir um café, se apresentar, fazer compras ou pegar um transporte — em situações reais, com lições curtas e feedback imediato.\n\nA jornada é organizada por níveis e temas. Cada missão combina vocabulário, escuta, montagem de frases, compreensão e conversas contextualizadas, com apoio de tradução quando você precisa e progresso claro do que já consegue fazer.\n\nIdeal para quem quer usar o idioma de verdade, em sessões práticas no celular — com uma experiência visual, leve e motivadora.",
    shortDescription:
      "Aprenda idiomas por missões do dia a dia — situações reais, lições curtas e progresso claro.",
    icon: "/images/apps/biliup.png",
    status: "disponivel",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.rangel.biliup",
    href: "/aplicativos/biliup",
    hasLegalPages: true,
    ogImage: "/images/apps/biliup/og.png",
    featureHighlights: [
      "Missões baseadas em situações reais: saudações, café, restaurante, compras e transporte.",
      "Lições curtas com vocabulário, associação por imagens, escuta, montagem de frases e conversação.",
      "Jornada organizada por níveis, com progresso e domínio perceptíveis a cada missão.",
      "Cursos de inglês, espanhol, francês, alemão, português e hindi — com interface em vários idiomas.",
      "Tradução de apoio e dicas quando você trava, sem tirar o foco de usar o idioma.",
      "Feedback imediato, microinterações e uma experiência premium pensada para aprender rápido.",
    ],
  },
];
