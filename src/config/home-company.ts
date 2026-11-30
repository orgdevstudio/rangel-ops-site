/**
 * Home institucional da RangelOps: copy e identidade visual por app.
 * A página é neutra (branco, azul-marinho e azul da marca); cada app aparece
 * com as suas próprias cores. Para um novo app ganhar cor própria, adicione
 * uma entrada em `appThemes` — sem entrada, usa o tema padrão da marca.
 */

export const homeCompany = {
  hero: {
    eyebrow: "Estúdio de aplicativos",
    titleBefore: "Aplicativos que",
    titleAccent: "simplificam",
    titleAfter: "a rotina de quem trabalha",
    subtitle:
      "A RangelOps cria aplicativos objetivos para quem dirige, vende e aprende: um app para motorista de Uber e 99 decidir corridas, uma calculadora de preço para vendedor fechar o dia com lucro certo, e um jeito de aprender idiomas por missões do dia a dia.",
    primaryCta: "Conhecer os aplicativos",
    primaryHref: "#aplicativos",
    secondaryCta: "Falar com a gente",
    secondaryHref: "/contato",
    notes: ["3 aplicativos no ar", "Android e Web", "Evolução contínua"],
  },

  tags: ["Vendas", "Mobilidade", "Aprendizado", "Gestão", "Produtividade", "Finanças"],

  apps: {
    id: "aplicativos",
    eyebrow: "Aplicativos",
    title: "Cada app tem identidade e propósito próprios",
    subtitle:
      "Conheça o que já está no ar e o que vem por aí. Todos nascem do mesmo cuidado com clareza, desempenho e acabamento.",
    cardCtaLive: "Conhecer app",
    cardCtaSoon: "Ver detalhes",
    footerLabel: "Ver todos os aplicativos",
    footerHref: "/aplicativos",
  },

  about: {
    id: "empresa",
    eyebrow: "A RangelOps",
    title: "Software com acabamento de produto, pensado para o dia a dia",
    text: "Somos uma empresa de tecnologia brasileira focada em aplicativos. Em vez de um sistema para tudo, construímos apps enxutos para motorista de aplicativo, vendedor e quem estuda idiomas, cada um excelente em uma tarefa, com o mesmo padrão de qualidade.",
    principles: [
      {
        title: "Clareza antes de tudo",
        description:
          "Interfaces diretas, informação na hora certa e nenhuma complexidade que o usuário não precise ver.",
      },
      {
        title: "Do celular ao computador",
        description:
          "Quando faz sentido, o mesmo app acompanha você em mais de um dispositivo, com dados sincronizados.",
      },
      {
        title: "Privacidade por padrão",
        description:
          "Políticas claras, controle sobre a própria conta e cuidado com cada dado coletado.",
      },
      {
        title: "Em evolução constante",
        description:
          "Lançamos, ouvimos quem usa e melhoramos. Cada versão deixa o produto mais simples e mais confiável.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Contato",
    title: "Vamos conversar?",
    subtitle:
      "Dúvidas sobre os aplicativos, parcerias ou novas ideias. Fale direto com quem desenvolve.",
    buttonLabel: "Falar com a RangelOps",
    buttonHref: "/contato",
  },
} as const;

export type AppTheme = {
  /** Fundo do card (gradiente) */
  surface: string;
  /** Cor de destaque (CTA, brilho) */
  accent: string;
  /** Cor do brilho colorido atrás do ícone */
  glow: string;
  /** Ícone específico para a home, quando o do catálogo não combina com o fundo */
  icon?: string;
  /** Captura de tela real do app, usada como prévia no card da home. */
  screenshot?: { src: string; width: number; height: number };
};

/** Cores fortes por app. Chave: slug do app. */
export const appThemes: Record<string, AppTheme> = {
  sellerflow: {
    surface: "linear-gradient(155deg, #ef2b2d 0%, #c8151b 55%, #8f0d14 100%)",
    accent: "#ffffff",
    glow: "rgba(255, 96, 96, 0.55)",
    screenshot: {
      src: "/images/apps/sellerflow/screenshots/calculator-v1.png",
      width: 470,
      height: 1024,
    },
  },
  driveflow: {
    surface: "linear-gradient(155deg, #12305f 0%, #0b1f3f 55%, #071428 100%)",
    accent: "#ff7a1a",
    glow: "rgba(255, 122, 26, 0.5)",
    icon: "/images/apps/driveflow/icon.png",
    screenshot: {
      src: "/images/apps/driveflow/screenshots/resumo-financeiro.png",
      width: 396,
      height: 889,
    },
  },
  biliup: {
    surface: "linear-gradient(155deg, #8b3cf0 0%, #5b25c9 55%, #35168f 100%)",
    accent: "#ffffff",
    glow: "rgba(186, 120, 255, 0.55)",
    screenshot: {
      src: "/images/apps/biliup/screenshots/missao-intro.png",
      width: 464,
      height: 1046,
    },
  },
};

export const defaultAppTheme: AppTheme = {
  surface: "linear-gradient(155deg, #1b6fe0 0%, #0f4fae 55%, #0b1f3f 100%)",
  accent: "#ffffff",
  glow: "rgba(77, 148, 240, 0.5)",
};

export function getAppTheme(slug: string): AppTheme {
  return appThemes[slug] ?? defaultAppTheme;
}
