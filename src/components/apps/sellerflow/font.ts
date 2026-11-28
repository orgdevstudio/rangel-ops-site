import localFont from "next/font/local";

/**
 * Tipografia do SellerFlow, self-hosted (sem requisição ao Google; licenças OFL
 * em ./fonts): Bricolage Grotesque nos títulos e DM Sans no texto. Compartilhada
 * entre a landing e as páginas legais pelo layout da rota.
 */
export const sfDisplay = localFont({
  src: [
    { path: "./fonts/bricolage-grotesque-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/bricolage-grotesque-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--sf-font-display",
  display: "swap",
});

export const sfBody = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dm-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--sf-font-body",
  display: "swap",
});
