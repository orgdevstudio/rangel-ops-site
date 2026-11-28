import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const legalLinks = [
  { id: "privacidade", href: "/aplicativos/biliup/politica-de-privacidade", label: "Política de Privacidade" },
  { id: "exclusao", href: "/aplicativos/biliup/exclusao-de-conta", label: "Exclusão de conta e dados" },
] as const;

type BuLegalPageProps = {
  active: (typeof legalLinks)[number]["id"];
  backHref: string;
  backLabel: string;
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/**
 * Casca visual das páginas legais do BiliUp (noite violeta, Outfit/Manrope).
 * Não contém texto jurídico: o conteúdo continua nos componentes de cada
 * documento. A fonte vem de app/aplicativos/biliup/layout.tsx.
 */
export function BuLegalPage({ active, backHref, backLabel, title, updated, children }: BuLegalPageProps) {
  return (
    <div
      data-app-theme="biliup"
      className="bg-night-950 text-white [--cta-bg-hover:var(--color-violet-400)] [--cta-bg:var(--color-violet-500)] [--cta-fg:#fff]"
    >
      <header className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(124,58,237,0.5),transparent_65%)]" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-6 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-violet-100 transition-colors hover:border-violet-300/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>

          <div className="mt-10 flex items-center gap-3">
            <Image src="/images/apps/biliup/icon.png" alt="" width={44} height={44} className="h-11 w-11 rounded-xl ring-1 ring-white/20" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">BiliUp · Documento legal</p>
          </div>

          <h1 className="mt-5 font-bu-display text-[length:clamp(2rem,5vw,3.2rem)] leading-[1.1] tracking-tight text-balance">{title}</h1>
          {updated && <p className="mt-4 inline-flex rounded-full bg-white/[0.07] px-3 py-1 text-sm text-violet-100">{updated}</p>}

          <nav aria-label="Documentos do BiliUp" className="mt-8 flex flex-wrap gap-2.5">
            {legalLinks.map((link) => {
              const current = link.id === active;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300",
                    current ? "border-violet-400 bg-violet-500 text-white" : "border-white/15 text-violet-100 hover:border-violet-300/60 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-6 pb-24 sm:px-8">
        {children}
        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
