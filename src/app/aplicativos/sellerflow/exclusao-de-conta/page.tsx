import type { Metadata } from "next";
import { SfLegalPage } from "@/components/apps/sellerflow/legal/SfLegalPage";
import { ExclusaoContaContent } from "../../[slug]/exclusao-de-conta/ExclusaoContaContent";

/**
 * Rota estática do SellerFlow (ver política-de-privacidade/page.tsx). O formulário e o
 * texto continuam em ExclusaoContaContent; aqui só se aplica a casca visual do app.
 */
export const metadata: Metadata = {
  title: "Exclusão de conta e dados",
  description:
    "Solicite a exclusão da sua conta e dados do SellerFlow. Conformidade com LGPD e Google Play. Exclusão pelo app ou formulário.",
};

export default function SellerFlowAccountDeletionPage() {
  return (
    <SfLegalPage
      active="exclusao"
      backHref="/aplicativos/sellerflow"
      backLabel="Voltar ao SellerFlow"
      title="Exclusão de conta e dados"
    >
      <ExclusaoContaContent slug="sellerflow" />
    </SfLegalPage>
  );
}
