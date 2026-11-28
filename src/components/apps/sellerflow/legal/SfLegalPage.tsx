import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const legalLinks = [
  { id: "privacidade", href: "/aplicativos/sellerflow/politica-de-privacidade", label: "Política de Privacidade" },
  { id: "exclusao", href: "/aplicativos/sellerflow/exclusao-de-conta", label: "Exclusão de conta e dados" },
] as const;

type SfLegalPageProps = {
  active: (typeof legalLinks)[number]["id"];
  backHref: string;
  backLabel: string;
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/**
 * Casca visual das páginas legais do SellerFlow (tinta quente, vermelho da marca).
 * Não contém texto jurídico: o conteúdo continua nos componentes de cada
 * documento. A fonte vem de app/aplicativos/sellerflow/layout.tsx.
 */
export function SfLegalPage({ active, backHref, backLabel, title, updated, children }: SfLegalPageProps) {
  return (
    <div
      data-app-theme="sellerflow"
      className="bg-sf-ink-950 text-white [--cta-bg-hover:var(--color-sf-red-400)] [--cta-bg:var(--color-sf-red-500)] [--cta-fg:#fff]"
    >
      <header className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="sf-ledger absolute inset-0" />
          <div className="absolute left-1/2 top-0 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(229,37,43,0.45),transparent_65%)]" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-6 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-stone-200 transition-colors hover:border-sf-red-300/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>

          <div className="mt-10 flex items-center gap-3">
            <Image src="/images/apps/sellerflow/icon.png" alt="" width={44} height={44} className="h-11 w-11 rounded-xl ring-1 ring-white/20" />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sf-red-300">SellerFlow · Documento legal</p>
          </div>

          <h1 className="mt-5 font-sf-display text-[length:clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.08] tracking-tight text-balance">{title}</h1>
          {updated && <p className="mt-4 inline-flex rounded-full bg-white/[0.07] px-3 py-1 text-sm text-stone-200">{updated}</p>}

          <nav aria-label="Documentos do SellerFlow" className="mt-8 flex flex-wrap gap-2.5">
            {legalLinks.map((link) => {
              const current = link.id === active;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300",
                    current ? "border-sf-red-400 bg-sf-red-500 text-white" : "border-white/15 text-stone-200 hover:border-sf-red-300/60 hover:text-white"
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
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
