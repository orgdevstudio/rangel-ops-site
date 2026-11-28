import type { Metadata } from "next";
import { sellerflowLanding, GOOGLE_PLAY_URL } from "@/config/sellerflow-landing";
import {
  SellerFlowHero,
  SellerFlowProblem,
  SellerFlowStory,
  SellerFlowTour,
  SellerFlowWeb,
  SellerFlowPlans,
  SellerFlowFaq,
  SellerFlowFinalCta,
  SellerFlowStickyCta,
} from "@/components/apps/sellerflow";

export const metadata: Metadata = {
  title: sellerflowLanding.meta.title,
  description: sellerflowLanding.meta.description,
  alternates: { canonical: "/aplicativos/sellerflow" },
  openGraph: {
    title: sellerflowLanding.meta.title,
    description: sellerflowLanding.meta.description,
    images: [
      {
        url: "/images/apps/sellerflow/hero-productivity.png",
        alt: "SellerFlow: precificação e lucro na Shopee",
      },
    ],
  },
};

/** Dados estruturados (SEO): app Android + FAQ, a partir do mesmo conteúdo da página. */
function buildJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "SellerFlow",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android",
      description: sellerflowLanding.meta.description,
      url: "https://rangelops.com/aplicativos/sellerflow",
      downloadUrl: GOOGLE_PLAY_URL,
      publisher: { "@type": "Organization", name: "RangelOps", url: "https://rangelops.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: sellerflowLanding.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
}

export default function SellerFlowLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <SellerFlowHero />
      <SellerFlowProblem />
      <SellerFlowStory />
      <SellerFlowTour />
      <SellerFlowWeb />
      <SellerFlowPlans />
      <SellerFlowFaq />
      <SellerFlowFinalCta />
      <SellerFlowStickyCta href={sellerflowLanding.play.href} label={sellerflowLanding.play.label} />
    </>
  );
}
