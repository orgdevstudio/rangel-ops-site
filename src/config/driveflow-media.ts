/**
 * Registry tipado de mídia do DriveFlow.
 * Coloque os arquivos em public/ com o mesmo nome e defina `ready: true`.
 * Enquanto `ready` for false, a landing renderiza placeholders — sem next/image.
 */

export type MediaAspect = "phone" | "landscape" | "composition";

export type DriveflowMediaAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: MediaAspect;
  ready: boolean;
  slotLabel: string;
};

export const driveflowMedia = {
  hero: {
    src: "/images/apps/driveflow/hero-driver.png",
    alt: "Motorista no carro utilizando o DriveFlow para decidir uma corrida",
    width: 1024,
    height: 622,
    aspect: "composition" as const,
    ready: true,
    slotLabel: "Motorista no carro · DriveFlow",
  },

  transformation: {
    before: {
      src: "/images/apps/driveflow/solution/before.png",
      alt: "Motorista no carro à noite decidindo uma corrida no achismo, só com a oferta na tela",
      width: 1024,
      height: 681,
      aspect: "landscape" as const,
      ready: true,
      slotLabel: "Antes · achismo",
    },
    bridge: {
      src: "/images/apps/driveflow/solution/platform.png",
      alt: "DriveFlow no celular, no suporte do carro — aplicativo Android para motoristas",
      width: 1024,
      height: 681,
      aspect: "landscape" as const,
      ready: true,
      slotLabel: "DriveFlow · plataforma",
    },
    after: {
      src: "/images/apps/driveflow/solution/after.png",
      alt: "Motorista decidindo com clareza — números da corrida à vista no DriveFlow",
      width: 1024,
      height: 681,
      aspect: "landscape" as const,
      ready: true,
      slotLabel: "Depois · controle",
    },
  },

  /** Indicadores reais do app (recortados da captura oficial), um por resultado. */
  overlays: {
    go: {
      src: "/images/apps/driveflow/overlays/vale-a-pena.png",
      alt: "Indicador verde do DriveFlow: R$ 2,32 por km, R$ 40,23 por hora, nota 4,89 — vale a pena",
      width: 360,
      height: 122,
    },
    maybe: {
      src: "/images/apps/driveflow/overlays/atencao.png",
      alt: "Indicador amarelo do DriveFlow: R$ 1,48 por km, R$ 36,97 por hora, nota 4,92 — atenção",
      width: 360,
      height: 120,
    },
    stop: {
      src: "/images/apps/driveflow/overlays/nao-vale.png",
      alt: "Indicador vermelho do DriveFlow: R$ 1,02 por km, R$ 16,00 por hora, nota 4,82 — não vale a pena",
      width: 360,
      height: 121,
    },
  },

  criteria: {
    definirGanhos: {
      src: "/images/apps/driveflow/screenshots/definir-decisao.png",
      alt: "Definir Decisão no DriveFlow — faixas ruim, atenção e bom para ganho por km e ganho por hora",
      width: 437,
      height: 991,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Definir Decisão",
    },
    overlayStudio: {
      src: "/images/apps/driveflow/screenshots/personalizar-indicador-v2.png",
      alt: "Personalizar indicador no DriveFlow — prévia do indicador, comportamento, arrasto e transparência",
      width: 489,
      height: 1057,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Personalizar indicador",
    },
  },

  showcase: {
    home: {
      src: "/images/apps/driveflow/screenshots/home.png",
      alt: "Home do DriveFlow — leitura de tela, botão flutuante e jornada de trabalho",
      width: 396,
      height: 697,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Home · monitoramento",
    },
    resumoFinanceiro: {
      src: "/images/apps/driveflow/screenshots/resumo-financeiro.png",
      alt: "Resumo financeiro do DriveFlow — lucro do dia, faturamento e meta",
      width: 396,
      height: 889,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Resumo financeiro",
    },
    fechamento: {
      src: "/images/apps/driveflow/screenshots/fechamento-do-dia.png",
      alt: "Fechamento do Dia no DriveFlow — faturamento, gastos e lucro",
      width: 397,
      height: 722,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Fechamento do Dia",
    },
    historico: {
      src: "/images/apps/driveflow/screenshots/historico-fechamentos-v2.png",
      alt: "Histórico de fechamentos no DriveFlow — dias encerrados com lucro e gastos",
      width: 477,
      height: 1032,
      aspect: "phone" as const,
      ready: true,
      slotLabel: "Histórico de fechamentos",
    },
  },
} as const;

export type DriveflowMedia = typeof driveflowMedia;
export type ShowcaseMediaKey = keyof typeof driveflowMedia.showcase;
export type CriteriaMediaKey = keyof typeof driveflowMedia.criteria;
