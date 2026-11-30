import Link from "next/link";
import Image from "next/image";
import { listedApps } from "@/lib/apps";
import { homeCompany, getAppTheme } from "@/config/home-company";
import { Reveal } from "./Reveal";

export function HomeApps() {
  const { apps: copy } = homeCompany;

  return (
    <section id={copy.id} className="scroll-mt-24 bg-white py-24 lg:py-36">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
            {copy.eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{copy.subtitle}</p>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {listedApps.map((app, i) => {
            const theme = getAppTheme(app.slug);
            const live = app.status === "disponivel";
            return (
              <Reveal as="li" key={app.id} delay={i * 110}>
                <Link
                  href={app.href ?? "/aplicativos"}
                  className="rh-sheen group relative flex h-full min-h-[420px] flex-col rounded-[28px] p-7 text-white shadow-[0_24px_50px_-24px_rgba(11,31,63,0.55)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-22px_rgba(11,31,63,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-4 lg:p-8"
                  style={{ background: theme.surface }}
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: theme.glow, opacity: 0.7 }}
                    aria-hidden
                  />

                  {theme.screenshot && (
                    <div
                      className="pointer-events-none absolute -bottom-6 -right-6 h-[230px] w-[108px] rotate-[9deg] overflow-hidden rounded-[18px] border-[3px] border-white/20 shadow-[0_26px_44px_-18px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[3deg] sm:h-[260px] sm:w-[122px]"
                      aria-hidden
                    >
                      <Image
                        src={theme.screenshot.src}
                        alt=""
                        fill
                        sizes="130px"
                        className="rh-shot object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="relative flex items-start justify-between gap-3 pr-20 sm:pr-24">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[22px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.45)] ring-1 ring-white/25 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-3">
                      {(theme.icon ?? app.icon) && (
                        <Image
                          src={(theme.icon ?? app.icon) as string}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <span
                      className={
                        live
                          ? "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur"
                          : "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/30 px-3 py-1 text-xs font-semibold text-white/90"
                      }
                    >
                      {live && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden />
                      )}
                      {live ? "Disponível" : "Em breve"}
                    </span>
                  </div>

                  <h3 className="font-display relative mt-auto max-w-[75%] pt-14 text-3xl font-extrabold tracking-tight sm:max-w-[68%]">
                    {app.name}
                  </h3>
                  <p className="relative mt-3 max-w-[78%] text-[15px] leading-relaxed text-white/80 sm:max-w-[70%]">
                    {app.shortDescription ?? app.description}
                  </p>
                  <span
                    className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold"
                    style={{ color: theme.accent }}
                  >
                    {live ? copy.cardCtaLive : copy.cardCtaSoon}
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-12 text-center">
          <Link
            href={copy.footerHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-ink"
          >
            {copy.footerLabel}
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
