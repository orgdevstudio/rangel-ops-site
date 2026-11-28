import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const legalLinks = [
  { id: "privacidade", href: "/aplicativos/driveflow/politica-de-privacidade", label: "Política de Privacidade" },
  { id: "exclusao", href: "/aplicativos/driveflow/exclusao-de-conta", label: "Exclusão de conta e dados" },
] as const;

type DfLegalPageProps = {
  /** Qual documento está aberto (destaca o chip correspondente). */
  active: (typeof legalLinks)[number]["id"];
  backHref: string;
  backLabel: string;
  title: string;
  updated?: string;
  children: React.ReactNode;
};

/**
 * Casca visual das páginas legais do DriveFlow: mesma identidade da landing
 * (azul-marinho, laranja, Plus Jakarta Sans). Não contém texto jurídico —
 * o conteúdo continua nos componentes de cada documento. A fonte vem de
 * app/aplicativos/driveflow/layout.tsx, que envolve estas rotas.
 */
export function DfLegalPage({ active, backHref, backLabel, title, updated, children }: DfLegalPageProps) {
  return (
    <div
      data-app-theme="driveflow"
      className="bg-navy-950 text-white [--cta-bg-hover:var(--color-flame-400)] [--cta-bg:var(--color-flame-500)] [--cta-fg:var(--color-navy-950)]"
    >
      <header className="relative isolate overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,122,26,0.2),transparent_65%)]" />
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-6 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-fog transition-colors hover:border-flame-400/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>

          <div className="mt-10 flex items-center gap-3">
            <Image
              src="/images/apps/driveflow/icon.png"
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl ring-1 ring-white/20"
            />
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-flame-400">DriveFlow · Documento legal</p>
          </div>

          <h1 className="mt-5 font-display text-[length:clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-balance">
            {title}
          </h1>
          {updated && (
            <p className="mt-4 inline-flex rounded-full bg-white/[0.06] px-3 py-1 text-sm text-fog">{updated}</p>
          )}

          <nav aria-label="Documentos do DriveFlow" className="mt-8 flex flex-wrap gap-2.5">
            {legalLinks.map((link) => {
              const current = link.id === active;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300",
                    current
                      ? "border-flame-500 bg-flame-500 text-navy-950"
                      : "border-white/15 text-fog hover:border-flame-400/50 hover:text-white"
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
            className="inline-flex items-center gap-2 text-sm font-medium text-fog transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
          >
            <span aria-hidden>←</span> {backLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
