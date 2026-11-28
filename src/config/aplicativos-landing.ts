/**
 * Página /aplicativos: copy editorial e apresentação de cada app do catálogo.
 * Os dados do app (nome, link, Play, ícone) vêm de `config/apps.ts`; aqui ficam
 * só os textos de vitrine e o print usado no card. Tudo a partir do que o app faz.
 */

export type AppShowcase = {
  category: string;
  platforms: string[];
  audience: string;
  highlights: string[];
  /** Print do app usado no card (caminho público). */
  shot: string;
  shotAlt: string;
};

export const aplicativosLanding = {
  meta: {
    title: "Aplicativos",
    description:
      "Conheça os aplicativos da RangelOps: SellerFlow para precificação e fechamento de vendas, DriveFlow para decidir corridas e BiliUp para aprender idiomas por missões.",
  },
  hero: {
    eyebrow: "Aplicativos",
    title: "Um app para cada",
    accent: "necessidade",
    subtitle:
      "Cada aplicativo da RangelOps resolve um problema real com clareza e acabamento. Escolha o que combina com a sua rotina.",
  },
  commonTrait: {
    eyebrow: "Em todos os apps",
    title: "O mesmo cuidado, em cada detalhe",
    items: [
      {
        title: "Na Google Play",
        text: "Instale pelo Android e acompanhe as atualizações pela própria loja.",
      },
      {
        title: "Páginas legais claras",
        text: "Cada app tem política de privacidade e página de exclusão de conta no site.",
      },
      {
        title: "Suporte direto",
        text: "Fale com a equipe pelo formulário de contato ou pelo e-mail de suporte.",
      },
    ],
  },
  cta: {
    eyebrow: "Contato",
    title: "Não sabe qual app é o seu?",
    subtitle: "Conte a sua rotina e a equipe indica o caminho.",
    primaryLabel: "Falar com a RangelOps",
    primaryHref: "/contato",
  },
  showcase: {
    sellerflow: {
      category: "Vendas",
      platforms: ["Android", "Web"],
      audience: "Para quem vende online e precisa saber o lucro real de cada venda.",
      highlights: [
        "Preço, custos, taxas e lucro líquido por produto",
        "Fechamentos para acompanhar o resultado das vendas",
        "A mesma conta no Android e no ERP Web",
      ],
      shot: "/images/apps/sellerflow/screenshots/calculator-v1.png",
      shotAlt: "Calculadora de preço e lucro do SellerFlow",
    },
    driveflow: {
      category: "Mobilidade",
      platforms: ["Android"],
      audience: "Para motoristas de Uber e 99 que querem decidir melhor antes de aceitar uma corrida.",
      highlights: [
        "Indicador na tela: vale a pena, avaliar ou não vale",
        "Os seus critérios: ganho por km, por hora e por minuto",
        "Fechamento do dia, metas e histórico",
      ],
      shot: "/images/apps/driveflow/screenshots/home.png",
      shotAlt: "Tela inicial do DriveFlow",
    },
    biliup: {
      category: "Aprendizado",
      platforms: ["Android"],
      audience: "Para quem quer aprender idiomas praticando situações do dia a dia.",
      highlights: [
        "Missões curtas com situações reais, como pedir um café",
        "Seis idiomas, com jornada e progresso por idioma",
        "Certificado de conclusão do curso",
      ],
      shot: "/images/apps/biliup/screenshots/jornada.png",
      shotAlt: "Jornada de missões do BiliUp",
    },
  } as Record<string, AppShowcase>,
} as const;
