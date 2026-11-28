import Link from "next/link";
import { Reveal } from "@/components/home/Reveal";

type PageCtaProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

/** Bloco final escuro das páginas institucionais (contínuo com o rodapé). */
export function PageCta({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: PageCtaProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0A1624] py-24 text-white lg:py-32">
      <div
        className="rh-drift pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden
      />
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">{eyebrow}</p>
        <h2 className="font-display mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">{subtitle}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex w-full items-center justify-center rounded-xl bg-white px-7 py-4 text-base font-bold text-ink shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1624] sm:w-auto"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              {secondaryLabel}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  );
}
