import type { Metadata } from "next";
import { BuLegalPage } from "@/components/apps/biliup/legal/BuLegalPage";
import { ExclusaoContaContent } from "../../[slug]/exclusao-de-conta/ExclusaoContaContent";

/**
 * Rota estática do BiliUp (ver política-de-privacidade/page.tsx). O formulário e o
 * texto continuam em ExclusaoContaContent; aqui só se aplica a casca visual do app.
 */
export const metadata: Metadata = {
  title: "Exclusão de conta e dados",
  description:
    "Exclusão de conta BiliUp: Firebase, perfil, progresso de missões, dias de estudo e solicitação por formulário. LGPD.",
};

export default function BiliUpAccountDeletionPage() {
  return (
    <BuLegalPage
      active="exclusao"
      backHref="/aplicativos/biliup"
      backLabel="Voltar ao BiliUp"
      title="Exclusão de conta e dados"
    >
      <ExclusaoContaContent slug="biliup" />
    </BuLegalPage>
  );
}
