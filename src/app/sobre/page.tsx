import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { dfDisplay } from "@/components/apps/driveflow/font";
import { Reveal } from "@/components/home/Reveal";
import { PageHero } from "@/components/pages/PageHero";
import { PageCta } from "@/components/pages/PageCta";
import { sobreLanding } from "@/config/sobre-landing";
import { getAppTheme } from "@/config/home-company";
import { aplicativosLanding } from "@/config/aplicativos-landing";
import { listedApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: sobreLanding.meta.title,
  description: sobreLanding.meta.description,
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  const { hero, who, missionVision, how, apps, cta } = sobreLanding;
  const live = listedApps.filter((a) => a.status === "disponivel");

  const categories = Array.from(
    new Set(live.map((a) => aplicativosLanding.showcase[a.slug]?.category).filter(Boolean))
  ) as string[];

  return (
    <div className={`${dfDisplay.variable} bg-white text-ink`}>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        accent={hero.accent}
        titleAfter={hero.titleAfter}
        subtitle={hero.subtitle}
      >
        <div className="mx-auto max-w-3xl rounded-[28px] bg-gradient-to-r from-brand-500/45 via-ink/10 to-brand-500/45 p-px shadow-[0_30px_60px_-30px_rgba(11,31,63,0.45)]">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[27px] bg-white/95 px-6 py-6 backdrop-blur sm:flex-row sm:px-9 sm:py-7">
            <div className="flex items-center gap-5">
              <ul className="flex" aria-hidden>
                {live.map((app, i) => {
                  const theme = getAppTheme(app.slug);
                  const icon = theme.icon ?? app.icon;
                  return (
                    <li
                      key={app.id}
                      className="relative h-14 w-14 overflow-hidden rounded-2xl ring-4 ring-white"
                      style={{ marginLeft: i === 0 ? 0 : "-0.5rem", zIndex: live.length - i, boxShadow: `0 12px 22px -10px ${theme.glow}` }}
                    >
                      {icon && <Image src={icon} alt="" fill sizes="56px" className="object-cover" />}
                    </li>
                  );
                })}
              </ul>
              <div className="text-left">
                <p className="font-display text-4xl font-extrabold leading-none tracking-tight text-ink">
                  {live.length}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {live.length === 1 ? "aplicativo no ar" : "aplicativos no ar"}
                </p>
              </div>
            </div>
            <span className="hidden h-12 w-px bg-ink/10 sm:block" aria-hidden />
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Para quem</p>
              <ul className="mt-2.5 flex flex-wrap justify-center gap-2 sm:justify-start">
                {categories.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-brand-500/20 bg-brand-50 px-3.5 py-1.5 text-sm font-semibold text-brand-700"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Quem somos */}
      <section className="relative isolate overflow-hidden bg-[#0A1624] py-24 text-white lg:py-36" aria-labelledby="quem-somos">
        <div className="rh-drift pointer-events-none absolute -left-32 top-0 -z-10 h-[460px] w-[460px] rounded-full bg-brand-600/25 blur-3xl" aria-hidden />
        <div className="rh-drift pointer-events-none absolute -bottom-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-brand-500/15 blur-3xl" aria-hidden />
        <span
          className="font-display pointer-events-none absolute left-4 top-6 -z-10 select-none text-[16rem] font-extrabold leading-none text-white/[0.04] sm:left-16 lg:text-[24rem]"
          aria-hidden
        >
          “
        </span>
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">{who.eyebrow}</p>
            <h2
              id="quem-somos"
              className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              {who.title}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={120}>
            <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
              {who.quote}
            </blockquote>
            <div className="mt-8 h-px w-16 bg-gradient-to-r from-brand-400 to-transparent" aria-hidden />
            <p className="mt-8 text-lg leading-relaxed text-slate-300">{who.body}</p>
          </Reveal>
        </div>
      </section>

      {/* Missão e visão */}
      <section className="bg-white py-24 lg:py-32" aria-label="Missão e visão">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:px-8 lg:grid-cols-2 lg:gap-8">
          <Reveal className="h-full">
            <article className="relative h-full overflow-hidden rounded-[32px] bg-gradient-to-br from-ink via-navy-800 to-navy-950 p-9 text-white shadow-[0_30px_60px_-28px_rgba(11,31,63,0.7)] lg:p-12">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl"
                aria-hidden
              />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-300 ring-1 ring-white/15">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zm0-5a4 4 0 100-8 4 4 0 000 8zm0-2a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </span>
              <p className="relative mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
                {missionVision.mission.eyebrow}
              </p>
              <h3 className="font-display relative mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                {missionVision.mission.title}
              </h3>
              <p className="relative mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {missionVision.mission.body}
              </p>
            </article>
          </Reveal>
          <Reveal delay={120} className="h-full">
            <article className="h-full rounded-[32px] border border-ink/[0.08] bg-brand-50/60 p-9 lg:p-12">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-sm ring-1 ring-ink/[0.06]">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7zm9.5 3a3 3 0 100-6 3 3 0 000 6z" />
                </svg>
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                {missionVision.vision.eyebrow}
              </p>
              <h3 className="font-display mt-4 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                {missionVision.vision.title}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {missionVision.vision.body}
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="bg-mist py-24 lg:py-32" aria-labelledby="como-trabalhamos">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{how.eyebrow}</p>
            <h2
              id="como-trabalhamos"
              className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {how.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{how.subtitle}</p>
          </Reveal>
          <ol className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
            {how.pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 100} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-ink/[0.07] bg-white p-8 shadow-[0_1px_2px_rgba(11,31,63,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_24px_44px_-26px_rgba(21,101,216,0.45)]">
                  <span
                    className="font-display pointer-events-none absolute right-5 -top-3 text-[6rem] font-extrabold leading-none text-brand-50 transition-colors duration-500 group-hover:text-brand-100"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display relative mt-10 text-xl font-bold tracking-tight text-ink">{p.title}</h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Apps da casa */}
      <section className="bg-white py-20 lg:py-28" aria-labelledby="apps-da-casa">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{apps.eyebrow}</p>
              <h2
                id="apps-da-casa"
                className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                {apps.title}
              </h2>
            </div>
            <Link
              href={apps.linkHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-ink"
            >
              {apps.linkLabel}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {listedApps.map((app, i) => {
              const theme = getAppTheme(app.slug);
              const icon = theme.icon ?? app.icon;
              const cat = aplicativosLanding.showcase[app.slug]?.category;
              return (
                <Reveal as="li" key={app.id} delay={i * 90}>
                  <Link
                    href={app.href ?? "/aplicativos"}
                    className="rh-sheen group relative flex min-h-[220px] flex-col overflow-hidden rounded-[26px] p-6 text-white shadow-[0_24px_46px_-24px_rgba(11,31,63,0.55)] transition-all duration-500 ease-out hover:-translate-y-1.5"
                    style={{ background: theme.surface }}
                  >
                    <div
                      className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl"
                      style={{ background: theme.glow, opacity: 0.7 }}
                      aria-hidden
                    />
                    <span className="relative h-14 w-14 overflow-hidden rounded-2xl shadow-[0_14px_26px_-10px_rgba(0,0,0,0.45)] ring-1 ring-white/25 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                      {icon && <Image src={icon} alt="" fill sizes="56px" className="object-cover" />}
                    </span>
                    <span className="relative mt-auto pt-10">
                      <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                        {cat}
                      </span>
                      <span className="font-display mt-1 flex items-center justify-between text-2xl font-extrabold tracking-tight">
                        {app.name}
                        <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <PageCta {...cta} />
    </div>
  );
}
