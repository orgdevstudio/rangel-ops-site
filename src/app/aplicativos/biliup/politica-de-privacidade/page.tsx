import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { PoliticaPrivacidadeBiliUp } from "../../[slug]/politica-de-privacidade/PoliticaPrivacidadeBiliUp";

/**
 * Rota estática do BiliUp: fica dentro de biliup/layout.tsx (fontes e tema da landing)
 * e tem precedência sobre a rota dinâmica [slug]. A URL não muda.
 * O conteúdo jurídico continua em PoliticaPrivacidadeBiliUp.
 */
export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade do BiliUp: conta, progresso de aprendizado, Firebase, dados locais e direitos LGPD.",
};

export default function BiliUpPrivacyPage() {
  const app = apps.find((a) => a.slug === "biliup");
  if (!app) notFound();
  return <PoliticaPrivacidadeBiliUp app={app} />;
}
