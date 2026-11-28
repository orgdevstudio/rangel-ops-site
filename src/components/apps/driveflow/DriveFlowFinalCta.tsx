import Link from "next/link";
import { driveflowLanding } from "@/config/driveflow-landing";
import { PlayButton } from "./DriveFlowPlayButton";
import { Reveal } from "./Reveal";

const InstagramIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const linkClass =
  "text-sm font-medium text-fog transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300";

export function DriveFlowFinalCta({ googlePlayUrl }: { googlePlayUrl: string }) {
  const { finalCta, instagram } = driveflowLanding;

  return (
    <section
      data-df-final=""
      aria-label="Baixar o DriveFlow"
      className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,122,26,0.22),transparent_65%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />
      </div>

      <Reveal className="mx-auto max-w-3xl px-6 text-center sm:px-8">
        <h2 className="font-display text-[length:clamp(2.2rem,5vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-balance">
          {finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fog">{finalCta.subtitle}</p>
        <div className="mt-10 flex justify-center">
          <PlayButton href={googlePlayUrl} label={finalCta.ctaLabel} size="lg" />
        </div>
        <p className="mt-4 text-sm text-fog">{finalCta.microcopy} · 3 dias de teste pela Google Play</p>

        <a
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3 text-left transition-colors hover:border-flame-400/60 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-flame-500 text-navy-950">
            <InstagramIcon />
          </span>
          <span>
            <span className="block text-xs text-fog">{instagram.ctaLabel}</span>
            <span className="block text-base font-semibold text-white group-hover:text-flame-300">{instagram.handle}</span>
          </span>
        </a>

        <nav
          aria-label="Links do DriveFlow"
          className="mt-14 flex flex-col items-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-center sm:gap-8"
        >
          <Link href="/aplicativos/driveflow/politica-de-privacidade" className={linkClass}>
            Política de Privacidade
          </Link>
          <Link href="/aplicativos/driveflow/exclusao-de-conta" className={linkClass}>
            Exclusão de conta e dados
          </Link>
        </nav>
      </Reveal>
    </section>
  );
}
