import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { biliupLanding, GOOGLE_PLAY_URL } from "@/config/biliup-landing";
import {
  BiliUpHero,
  BiliUpStory,
  BiliUpJourney,
  BiliUpFeatures,
  BiliUpLanguages,
  BiliUpCertificate,
  BiliUpFaq,
  BiliUpFinalCta,
  BiliUpStickyCta,
} from "@/components/apps/biliup";

const app = apps.find((a) => a.slug === "biliup")!;

export const metadata: Metadata = {
  title: biliupLanding.meta.title,
  description: biliupLanding.meta.description,
  alternates: { canonical: "/aplicativos/biliup" },
  openGraph: {
    title: biliupLanding.meta.title,
    description: biliupLanding.meta.description,
    images: [
      {
        url: app.ogImage ?? "/images/apps/biliup/og.png",
        alt: "BiliUp: aprenda idiomas por missões do dia a dia",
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
      name: "BiliUp",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Android",
      description: biliupLanding.meta.description,
      url: "https://rangelops.com/aplicativos/biliup",
      downloadUrl: GOOGLE_PLAY_URL,
      publisher: { "@type": "Organization", name: "RangelOps", url: "https://rangelops.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: biliupLanding.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
}

export default function BiliUpLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <BiliUpHero />
      <BiliUpStory />
      <BiliUpJourney />
      <BiliUpFeatures />
      <BiliUpLanguages />
      <BiliUpCertificate />
      <BiliUpFaq />
      <BiliUpFinalCta />
      <BiliUpStickyCta href={biliupLanding.play.href} label={biliupLanding.play.label} />
    </>
  );
}
