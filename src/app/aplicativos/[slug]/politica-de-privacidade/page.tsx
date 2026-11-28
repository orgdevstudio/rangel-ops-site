import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { apps } from "@/config/apps";
import { appsWithLegalPages } from "@/lib/apps";
import { PoliticaPrivacidadeCiviFlow } from "./PoliticaPrivacidadeCiviFlow";
import { PoliticaPrivacidadeDriveFlow } from "./PoliticaPrivacidadeDriveFlow";
import { PoliticaPrivacidadeRotivy } from "./PoliticaPrivacidadeRotivy";
import { PoliticaPrivacidadePriceMl } from "./PoliticaPrivacidadePriceMl";
import { PoliticaPrivacidadeBiliUp } from "./PoliticaPrivacidadeBiliUp";
import { PoliticaPrivacidadeSellerFlow } from "./PoliticaPrivacidadeSellerFlow";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return appsWithLegalPages.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "sellerflow") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do aplicativo SellerFlow. Conheça como coletamos, utilizamos e protegemos seus dados em conformidade com a LGPD.",
    };
  }
  if (slug === "driveflow") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do DriveFlow: Firebase, dados locais de cálculo, serviço de acessibilidade, overlay e direitos LGPD.",
    };
  }
  if (slug === "civiflow") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do CiviFlow: Firebase, obras e custos, modo offline, minimização de dados e LGPD.",
    };
  }
  if (slug === "rotivy") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do Rotivy: GPS, câmera, scanner, rotas, entregas, Firebase e direitos LGPD.",
    };
  }
  if (slug === "price-ml") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do Price ML: precificação, simulações, Firebase, armazenamento local e direitos LGPD.",
    };
  }
  if (slug === "biliup") {
    return {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do BiliUp: conta, progresso de missões, Firebase, modo visitante e direitos LGPD.",
    };
  }
  return {};
}

export default async function PoliticaPrivacidadePage({ params }: PageProps) {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);

  if (!app) {
    notFound();
  }

  if (slug === "driveflow") {
    return <PoliticaPrivacidadeDriveFlow app={app} />;
  }

  if (slug === "civiflow") {
    return <PoliticaPrivacidadeCiviFlow app={app} />;
  }

  if (slug === "rotivy") {
    return <PoliticaPrivacidadeRotivy app={app} />;
  }

  if (slug === "price-ml") {
    return <PoliticaPrivacidadePriceMl app={app} />;
  }

  if (slug === "biliup") {
    return <PoliticaPrivacidadeBiliUp app={app} />;
  }

  if (slug !== "sellerflow") {
    notFound();
  }

  return <PoliticaPrivacidadeSellerFlow app={app} />;
}
