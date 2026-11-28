import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { PoliticaPrivacidadeSellerFlow } from "../../[slug]/politica-de-privacidade/PoliticaPrivacidadeSellerFlow";

/**
 * Rota estática do SellerFlow: fica dentro de sellerflow/layout.tsx (fontes e tema
 * da landing) e tem precedência sobre a rota dinâmica [slug]. A URL não muda.
 * O conteúdo jurídico continua em PoliticaPrivacidadeSellerFlow.
 */
export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade do aplicativo SellerFlow. Conheça como coletamos, utilizamos e protegemos seus dados em conformidade com a LGPD.",
};

export default function SellerFlowPrivacyPage() {
  const app = apps.find((a) => a.slug === "sellerflow");
  if (!app) notFound();
  return <PoliticaPrivacidadeSellerFlow app={app} />;
}
