import Link from "next/link";
import type { CSSProperties } from "react";
import { driveflowLanding } from "@/config/driveflow-landing";
import { Icon } from "./icons";
import { OfferDemo } from "./OfferDemo";
import { PlayButton } from "./DriveFlowPlayButton";

const enter = (ms: number) => ({ "--df-delay": `${ms}ms` }) as CSSProperties;

export function DriveFlowHero({ googlePlayUrl }: { googlePlayUrl: string }) {
  const { hero } = driveflowLanding;
  const [titleStart, titleEnd = ""] = hero.title.split(hero.titleAccent);

  return (
    <section
      data-df-hero=""
      aria-label="DriveFlow — proposta de valor"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(47,91,255,0.26),transparent_65%)]" />
        <div className="absolute -bottom-56 -left-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.16),transparent_65%)]" />
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_65%_35%,black,transparent_72%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-20 pt-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28 lg:pt-10">
        <div className="min-w-0">
          <Link
            href="/aplicativos"
            className="df-enter inline-flex items-center gap-2 text-sm font-medium text-fog transition-colors hover:text-white"
            style={enter(0)}
          >
            <Icon name="arrow-left" className="h-4 w-4" />
            Voltar às soluções
          </Link>

          <div className="df-enter mt-8 flex flex-wrap items-center gap-3" style={enter(80)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-go" aria-hidden />
              {hero.badge}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-fog">
              {hero.eyebrow.split("·")[1]?.trim()}
            </span>
          </div>

          <h1
            className="df-enter mt-6 font-display text-[length:clamp(2.5rem,6.2vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance"
            style={enter(160)}
          >
            {titleStart}
            <span className="text-flame-400">{hero.titleAccent}</span>
            {titleEnd}
          </h1>

          <p className="df-enter mt-6 max-w-xl text-lg leading-relaxed text-fog" style={enter(240)}>
            {hero.subtitle}
          </p>

          <div className="df-enter mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={enter(320)}>
            <PlayButton href={googlePlayUrl} label={hero.primaryCta} size="lg" />
            <Link
              href={hero.secondaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
            >
              {hero.secondaryCta}
              <Icon name="chevron" className="h-4 w-4" />
            </Link>
          </div>

          <p className="df-enter mt-5 text-sm text-fog" style={enter(400)}>
            {hero.microcopy}
          </p>
        </div>

        <div className="df-enter" style={enter(240)}>
          <OfferDemo caption={hero.demoCaption} />
        </div>
      </div>
    </section>
  );
}
