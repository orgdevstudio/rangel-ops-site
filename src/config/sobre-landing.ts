/**
 * Copy editorial da página Sobre (institucional).
 * Sem números, datas ou compromissos que não estejam no produto: os indicadores
 * do topo são derivados do catálogo de apps na própria página.
 */

export const sobreLanding = {
  meta: {
    title: "Sobre",
    description:
      "A RangelOps é uma empresa brasileira de tecnologia focada em aplicativos para quem vende, dirige e aprende. Conheça a nossa missão, visão e como trabalhamos.",
  },

  hero: {
    eyebrow: "Sobre a RangelOps",
    title: "Aplicativos com acabamento de",
    accent: "produto",
    titleAfter: "para o dia a dia",
    subtitle:
      "Somos uma empresa brasileira de tecnologia. Em vez de um sistema para tudo, criamos apps enxutos, cada um excelente em uma tarefa, com o mesmo padrão de clareza e cuidado.",
  },

  who: {
    eyebrow: "Quem somos",
    title: "Feita para quem resolve a operação no dia a dia",
    quote:
      "Negócios e pessoas perdem tempo em planilhas, ferramentas dispersas e decisões no feeling. A gente transforma isso em aplicativos diretos, que mostram a informação certa na hora certa.",
    body: "A RangelOps nasceu desse problema recorrente. Cada aplicativo parte de uma situação real, como precificar uma venda, decidir uma corrida ou praticar um idioma, e é desenhado para ser entendido logo no primeiro uso, no celular ou no computador.",
  },

  missionVision: {
    mission: {
      eyebrow: "Missão",
      title: "Dar clareza e controle a quem decide todos os dias",
      body: "Entregar aplicativos que devolvem tempo: menos tarefa que trava, mais decisão que move o negócio e a rotina.",
    },
    vision: {
      eyebrow: "Visão",
      title: "Uma família de apps que cresce junto",
      body: "Ser referência em soluções digitais no Brasil, com aplicativos que se complementam e acompanham as pessoas ao longo do tempo.",
    },
  },

  how: {
    eyebrow: "Como trabalhamos",
    title: "Produto, privacidade e proximidade",
    subtitle: "Três princípios que guiam o que construímos, do primeiro uso à evolução contínua.",
    pillars: [
      {
        title: "Produto que evolui",
        description:
          "Cada solução começa simples, permanece estável e cresce sem trocar de base. Lançamos, ouvimos quem usa e melhoramos a cada versão.",
      },
      {
        title: "Privacidade por padrão",
        description:
          "Política de privacidade e exclusão de conta ficam em páginas próprias de cada app, com controle do usuário sobre a própria conta.",
      },
      {
        title: "Suporte direto",
        description:
          "Você fala com quem desenvolve. Dúvidas, sugestões e problemas chegam à equipe pelo formulário ou pelo e-mail de suporte.",
      },
    ],
  },

  apps: {
    eyebrow: "Os apps da casa",
    title: "O que já está no ar",
    linkLabel: "Ver todos os aplicativos",
    linkHref: "/aplicativos",
  },

  cta: {
    eyebrow: "Contato",
    title: "Quer conversar com a equipe?",
    subtitle: "Dúvidas, parcerias ou ideias. Fale direto com quem desenvolve.",
    primaryLabel: "Falar com a RangelOps",
    primaryHref: "/contato",
    secondaryLabel: "Ver aplicativos",
    secondaryHref: "/aplicativos",
  },
} as const;

export type SobreLanding = typeof sobreLanding;
