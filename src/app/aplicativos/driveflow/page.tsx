import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { driveflowLanding } from "@/config/driveflow-landing";
import {
  DriveFlowHero,
  DriveFlowTrustBar,
  DriveFlowProblem,
  DriveFlowHowItWorks,
  DriveFlowTransformation,
  DriveFlowCriteria,
  DriveFlowShowcase,
  DriveFlowPermissions,
  DriveFlowPlans,
  DriveFlowFaq,
  DriveFlowFinalCta,
  DriveFlowStickyCta,
} from "@/components/apps/driveflow";

const app = apps.find((a) => a.slug === "driveflow")!;

export const metadata: Metadata = {
  title: driveflowLanding.meta.title,
  description: driveflowLanding.meta.description,
  alternates: { canonical: "/aplicativos/driveflow" },
  openGraph: {
    title: driveflowLanding.meta.title,
    description: driveflowLanding.meta.description,
    images: [
      {
        url: app.ogImage ?? "/images/apps/driveflow/hero-driver.png",
        alt: "DriveFlow — decida melhor antes de aceitar uma corrida",
      },
    ],
  },
};

/** Dados estruturados (SEO): app Android + FAQ. Montados a partir do mesmo conteúdo da página. */
function buildJsonLd(googlePlayUrl: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "DriveFlow",
      operatingSystem: "Android",
      applicationCategory: "BusinessApplication",
      description: driveflowLanding.meta.description,
      url: "https://rangelops.com/aplicativos/driveflow",
      downloadUrl: googlePlayUrl,
      publisher: { "@type": "Organization", name: "RangelOps", url: "https://rangelops.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: driveflowLanding.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
}

export default function DriveFlowLandingPage() {
  const googlePlayUrl = app.googlePlayUrl!;
  // "<" escapado para o JSON nunca fechar a tag <script> por engano.
  const jsonLd = JSON.stringify(buildJsonLd(googlePlayUrl)).replace(/</g, "\\u003c");

  return (
    <>
      <DriveFlowHero googlePlayUrl={googlePlayUrl} />
      <DriveFlowTrustBar />
      <DriveFlowProblem />
      <DriveFlowHowItWorks googlePlayUrl={googlePlayUrl} />
      <DriveFlowTransformation />
      <DriveFlowCriteria />
      <DriveFlowShowcase />
      <DriveFlowPermissions />
      <DriveFlowPlans googlePlayUrl={googlePlayUrl} />
      <DriveFlowFaq />
      <DriveFlowFinalCta googlePlayUrl={googlePlayUrl} />
      <DriveFlowStickyCta href={googlePlayUrl} label={driveflowLanding.hero.primaryCta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
