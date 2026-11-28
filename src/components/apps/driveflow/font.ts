import localFont from "next/font/local";

/**
 * Fonte de display do DriveFlow (Plus Jakarta Sans, OFL), self-hosted:
 * sem dependência de rede no build e sem requisição ao Google.
 * Compartilhada entre a landing e as páginas legais do app.
 */
export const dfDisplay = localFont({
  src: "../../../app/aplicativos/driveflow/fonts/PlusJakartaSans-latin-variable.woff2",
  variable: "--font-df-display",
  weight: "200 800",
  display: "swap",
});
