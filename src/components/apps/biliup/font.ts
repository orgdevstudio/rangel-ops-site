import localFont from "next/font/local";

/**
 * Tipografia do BiliUp: as mesmas fontes do aplicativo (Outfit para títulos,
 * Manrope para texto; ambas OFL, licenças em ./fonts), self-hosted — sem
 * requisição ao Google. Compartilhada entre a landing e as páginas legais.
 */
export const buDisplay = localFont({
  src: "./fonts/Outfit-Bold.ttf",
  variable: "--bu-font-display",
  weight: "700",
  display: "swap",
});

export const buBody = localFont({
  src: [
    { path: "./fonts/Manrope-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Manrope-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Manrope-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Manrope-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--bu-font-body",
  display: "swap",
});
