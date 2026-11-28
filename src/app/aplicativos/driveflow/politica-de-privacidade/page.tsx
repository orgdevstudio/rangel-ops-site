import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { PoliticaPrivacidadeDriveFlow } from "../../[slug]/politica-de-privacidade/PoliticaPrivacidadeDriveFlow";

/**
 * Rota estática do DriveFlow: fica dentro de driveflow/layout.tsx (fonte e tema da
 * landing) e tem precedência sobre a rota dinâmica [slug]. A URL não muda.
 * O conteúdo jurídico continua em PoliticaPrivacidadeDriveFlow.
 */
export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade do DriveFlow: Firebase, dados locais de cálculo, serviço de acessibilidade, overlay e direitos LGPD.",
};

export default function DriveFlowPrivacyPage() {
  const app = apps.find((a) => a.slug === "driveflow");
  if (!app) notFound();
  return <PoliticaPrivacidadeDriveFlow app={app} />;
}
