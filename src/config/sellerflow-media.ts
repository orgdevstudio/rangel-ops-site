/**
 * Mídia do SellerFlow.
 *
 * - Capturas de tela (showcase): imagens reais do app, sem edição.
 * - `web.illustration` e `problem` são ilustrações geradas (não são capturas);
 *   a landing as identifica como "Ilustração" quando aparecem.
 * - `icon` e `mark` são derivados de assets/ do projeto do app (os originais
 *   não foram alterados).
 * - `hero` é mantido porque seções antigas ainda o referenciam.
 */

export type MediaAspect = "phone" | "desktop" | "landscape" | "composition";

export type SellerflowMediaAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: MediaAspect;
};

const base = "/images/apps/sellerflow";

export const sellerflowMedia = {
  hero: {
    src: `${base}/hero-productivity.png`,
    alt: "Vendedor no desktop com visão clara de lucro, faturamento e margem no SellerFlow",
    width: 1024,
    height: 694,
    aspect: "landscape" as const,
  },

  icon: {
    src: `${base}/icon.png`,
    alt: "Ícone do SellerFlow",
    width: 512,
    height: 512,
    aspect: "composition" as const,
  },

  /** Marca "S" com seta (transparente), usada como marca d'água. */
  mark: {
    src: `${base}/mark.png`,
    alt: "",
    width: 747,
    height: 585,
    aspect: "composition" as const,
  },

  /** Ilustração (gerada) do operador no escuro, em preto e branco. */
  problem: {
    src: `${base}/solution/before-v1.png`,
    alt: "Ilustração: vendedor preocupado à noite diante do notebook, sem clareza do lucro",
    width: 1024,
    height: 682,
    aspect: "landscape" as const,
  },

  web: {
    /** Ilustração (gerada): notebook e celular com o SellerFlow. */
    illustration: {
      src: `${base}/solution/platform-v1.png`,
      alt: "Ilustração: SellerFlow no notebook (ERP Web) e no celular (Android)",
      width: 1024,
      height: 682,
      aspect: "landscape" as const,
    },
  },

  showcase: {
    calculator: {
      src: `${base}/screenshots/calculator-v1.png`,
      alt: "Calculadora do SellerFlow: preço de venda, taxa Shopee, custo, insumos e lucro por unidade",
      width: 470,
      height: 1024,
      aspect: "phone" as const,
    },
    products: {
      src: `${base}/screenshots/products-fechamento-v1.png`,
      alt: "Produtos do fechamento no SellerFlow, importados da planilha da Shopee, com custo e insumos",
      width: 467,
      height: 1024,
      aspect: "phone" as const,
    },
    closings: {
      src: `${base}/screenshots/fechamento-resultado-v1.png`,
      alt: "Resultado do fechamento no SellerFlow: faturamento total, lucro líquido e margem líquida",
      width: 469,
      height: 1024,
      aspect: "phone" as const,
    },
    home: {
      src: `${base}/screenshots/home-v1.png`,
      alt: "Início do SellerFlow: resultado do último fechamento e atalhos para Calculadora e Fechamento",
      width: 468,
      height: 1024,
      aspect: "phone" as const,
    },
    webErp: {
      src: `${base}/screenshots/web-erp-v1.png`,
      alt: "ERP Web do SellerFlow no desktop",
      width: 1024,
      height: 682,
      aspect: "landscape" as const,
    },
  },
} as const;

export type SellerflowMedia = typeof sellerflowMedia;
export type ShowcaseMediaKey = keyof typeof sellerflowMedia.showcase;
