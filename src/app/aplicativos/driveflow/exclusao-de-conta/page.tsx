import type { Metadata } from "next";
import { DfLegalPage } from "@/components/apps/driveflow/legal/DfLegalPage";
import { ExclusaoContaContent } from "../../[slug]/exclusao-de-conta/ExclusaoContaContent";

/**
 * Rota estática do DriveFlow (ver política-de-privacidade/page.tsx). O formulário e o
 * texto continuam em ExclusaoContaContent; aqui só se aplica a casca visual do app.
 */
export const metadata: Metadata = {
  title: "Exclusão de conta e dados",
  description:
    "Exclusão de conta DriveFlow: dados em nuvem (Firebase), dados locais no aparelho e solicitação por formulário. LGPD e Google Play.",
};

export default function DriveFlowAccountDeletionPage() {
  return (
    <DfLegalPage
      active="exclusao"
      backHref="/aplicativos/driveflow"
      backLabel="Voltar ao DriveFlow"
      title="Exclusão de conta e dados"
    >
      <ExclusaoContaContent slug="driveflow" />
    </DfLegalPage>
  );
}
