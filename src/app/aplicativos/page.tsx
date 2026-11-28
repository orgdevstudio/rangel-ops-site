import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { dfDisplay } from "@/components/apps/driveflow/font";
import { Reveal } from "@/components/home/Reveal";
import { PageHero } from "@/components/pages/PageHero";
import { PageCta } from "@/components/pages/PageCta";
import { aplicativosLanding } from "@/config/aplicativos-landing";
import { getAppTheme } from "@/config/home-company";
import { listedApps } from "@/lib/apps";

export const metadata: Metadata = {
  title: aplicativosLanding.meta.title,
  description: aplicativosLanding.meta.description,
  alternates: { canonical: "/aplicativos" },
};

const check = (
  <svg className="mt-1 h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    <path
      fillRule="evenodd"
      d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
      clipRule="evenodd"
    />
  </svg>
);

export default function AplicativosPage() {
  const { hero, commonTrait, cta, showcase } = aplicativosLanding;
  const items = listedApps.filter((app) => showcase[app.slug]);

  return (
    <div className={`${dfDisplay.variable} bg-white text-ink`}>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} accent={hero.accent} subtitle={hero.subtitle}>
        <ul className="mx-auto flex max-w-md items-center justify-center gap-4" aria-label="Aplicativos">
          {items.map((app, i) => {
            const theme = getAppTheme(app.slug);
            const icon = theme.icon ?? app.icon;
            return (
              <li key={app.id}>
                <a
                  href={`#${app.slug}`}
                  aria-label={`Ir para ${app.name}`}
                  className="rh-float relative block h-16 w-16 overflow-hidden rounded-[22px] ring-1 ring-black/5 transition-transform duration-300 hover:scale-110 sm:h-20 sm:w-20"
                  style={{
                    ["--rh-d" as string]: `${-i * 1.6}s`,
                    boxShadow: `0 22px 40px -14px ${theme.glow}`,
                  }}
                >
                  {icon && <Image src={icon} alt="" fill sizes="80px" className="object-cover" />}
                </a>
              </li>
            );
          })}
        </ul>
      </PageHero>

      <section className="bg-mist py-20 lg:py-28" aria-label="Catálogo de aplicativos">
        <ul className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-6 sm:px-8 lg:gap-9">
          {items.map((app, i) => {
            const theme = getAppTheme(app.slug);
            const icon = theme.icon ?? app.icon;
            const info = showcase[app.slug];
            const live = app.status === "disponivel";
            const flip = i % 2 === 1;
            return (
              <Reveal as="li" key={app.id}>
                <article
                  id={app.slug}
                  className="rh-sheen relative scroll-mt-28 overflow-hidden rounded-[32px] text-white shadow-[0_30px_60px_-28px_rgba(11,31,63,0.6)]"
                  style={{ background: theme.surface }}
                >
                  <div
                    className="pointer-events-none absolute -top-24 h-80 w-80 rounded-full blur-3xl"
                    style={{
                      background: theme.glow,
                      opacity: 0.6,
                      [flip ? "left" : "right"]: "-5rem",
                    }}
                    aria-hidden
                  />
                  <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
                    <div
                      className={`p-8 sm:p-10 lg:col-span-7 lg:p-14 ${flip ? "lg:order-2" : ""}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="relative h-16 w-16 overflow-hidden rounded-[20px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.45)] ring-1 ring-white/25">
                          {icon && <Image src={icon} alt="" fill sizes="64px" className="object-cover" />}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                            {info.category}
                          </span>
                          {info.platforms.map((p) => (
                            <span
                              key={p}
                              className="rounded-full border border-white/30 px-3 py-1 text-xs font-semibold text-white/90"
                            >
                              {p}
                            </span>
                          ))}
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                            {live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden />}
                            {live ? "Disponível" : "Em breve"}
                          </span>
                        </div>
                      </div>

                      <h2 className="font-display mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {app.name}
                      </h2>
                      <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">{info.audience}</p>

                      <ul className="mt-7 space-y-3">
                        {info.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-white/90">
                            <span style={{ color: theme.accent }}>{check}</span>
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                          href={app.href ?? "/aplicativos"}
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-ink shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                        >
                          Conhecer o {app.name}
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                        {app.googlePlayUrl && (
                          <a
                            href={app.googlePlayUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                          >
                            Baixar na Google Play
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Print do app, cortado na base do card */}
                    <div
                      className={`relative h-[340px] overflow-hidden sm:h-[420px] lg:col-span-5 lg:h-[500px] ${
                        flip ? "lg:order-1" : ""
                      }`}
                    >
                      <div
                        className={`absolute left-1/2 top-8 w-[230px] -translate-x-1/2 sm:w-[250px] lg:top-14 lg:w-[270px] ${
                          flip ? "lg:-rotate-3" : "lg:rotate-3"
                        }`}
                      >
                        <div className="rh-float" style={{ ["--rh-rot" as string]: "0deg", ["--rh-d" as string]: `${-i * 2}s` }}>
                          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.2rem] border-[7px] border-[#0b0d14] bg-[#0b0d14] shadow-[0_40px_70px_-20px_rgba(0,0,0,0.65)]">
                            <Image
                              src={info.shot}
                              alt={info.shotAlt}
                              fill
                              sizes="(min-width: 1024px) 270px, 250px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="bg-white py-24 lg:py-32" aria-labelledby="em-todos-os-apps">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{commonTrait.eyebrow}</p>
            <h2
              id="em-todos-os-apps"
              className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {commonTrait.title}
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-3">
            {commonTrait.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 100}>
                <div className="group h-full rounded-3xl border border-ink/[0.07] bg-white p-7 shadow-[0_1px_2px_rgba(11,31,63,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_24px_44px_-26px_rgba(21,101,216,0.45)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                  <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <PageCta {...cta} />
    </div>
  );
}
