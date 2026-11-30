import type { Metadata } from "next";
import { dfDisplay } from "@/components/apps/driveflow/font";
import { siteConfig } from "@/config/site";
import { listedApps } from "@/lib/apps";
import {
  HomeHero,
  HomeMarquee,
  HomeApps,
  HomeAbout,
  HomeFinalCta,
} from "@/components/home";

export const metadata: Metadata = {
  title: {
    absolute:
      "RangelOps | App para motorista de aplicativo, calculadora de preço e idiomas por missões",
  },
  description:
    "A RangelOps desenvolve aplicativos objetivos: DriveFlow para motorista de Uber e 99 decidir corridas, SellerFlow com calculadora de preço e fechamento para vendedor, e BiliUp para aprender idiomas por missões do dia a dia.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "RangelOps — aplicativos para quem dirige, vende e aprende",
    description:
      "DriveFlow (motorista de app), SellerFlow (precificação e fechamento para vendedor) e BiliUp (idiomas por missões), em um só estúdio de software.",
    url: siteConfig.urls.base,
    type: "website",
  },
};

function HomeJsonLd() {
  const base = siteConfig.urls.base;
  const organization = {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: siteConfig.brand.name,
    url: base,
    logo: `${base}${siteConfig.brand.logo.src}`,
    description: siteConfig.brand.description,
  };
  const website = {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    url: base,
    name: siteConfig.metadata.title.default,
    publisher: { "@id": `${base}/#organization` },
    inLanguage: "pt-BR",
  };
  const apps = listedApps.map((app) => ({
    "@type": "SoftwareApplication",
    name: app.name,
    url: `${base}${app.href ?? "/aplicativos"}`,
    description: app.shortDescription ?? app.description,
    operatingSystem: "Android",
    applicationCategory: "BusinessApplication",
    ...(app.googlePlayUrl ? { installUrl: app.googlePlayUrl } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [organization, website, ...apps],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function HomePage() {
  return (
    <div data-page="home" className={`${dfDisplay.variable} bg-white text-ink`}>
      <HomeJsonLd />
      <HomeHero />
      <HomeMarquee />
      <HomeApps />
      <HomeAbout />
      <HomeFinalCta />
    </div>
  );
}
