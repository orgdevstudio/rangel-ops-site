import type { Metadata } from "next";
import { contatoLanding } from "@/config/contato-landing";

export const metadata: Metadata = {
  title: contatoLanding.meta.title,
  description: contatoLanding.meta.description,
  alternates: { canonical: "/contato" },
};

export default function ContatoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
