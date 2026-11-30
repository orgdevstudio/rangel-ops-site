import Link from "next/link";
import Image from "next/image";
import { homeCompany } from "@/config/home-company";
import { getAppTheme } from "@/config/home-company";
import { listedApps } from "@/lib/apps";

/** Posições da composição: cada app flutua em um ponto próprio do palco. */
const slots = [
  { pos: "left-[4%] top-[18%] h-[38%] w-[38%]", rot: "-8deg", d: "0s", inD: "0.25s" },
  { pos: "right-[6%] top-[4%] h-[42%] w-[42%]", rot: "6deg", d: "-2.4s", inD: "0.4s" },
  { pos: "left-[30%] bottom-[2%] h-[36%] w-[36%]", rot: "-3deg", d: "-4.6s", inD: "0.55s" },
];

export function HomeHero() {
  const { hero } = homeCompany;
  const stage = listedApps.slice(0, slots.length);

  return (
    <section
      className="relative isolate overflow-hidden bg-white"
      aria-label="Apresentação da RangelOps"
    >
      <div className="rh-dots pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="rh-drift pointer-events-none absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-brand-100/70 blur-3xl"
        aria-hidden
      />
      <div
        className="rh-drift pointer-events-none absolute -bottom-52 -left-40 -z-10 h-[520px] w-[520px] rounded-full bg-mist blur-3xl"
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pb-16 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:pb-28 lg:pt-20">
        <div className="min-w-0 lg:col-span-6">
          <p
            className="df-enter inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-sm backdrop-blur"
            style={{ ["--df-delay" as string]: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
            {hero.eyebrow}
          </p>
          <h1
            className="df-enter font-display mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]"
            style={{ ["--df-delay" as string]: "80ms" }}
          >
            {hero.titleBefore}{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-brand-600 via-brand-400 to-brand-600 bg-clip-text text-transparent">
                {hero.titleAccent}
              </span>
              <svg
                className="rh-underline pointer-events-none absolute -bottom-1 left-0 h-[0.18em] w-full"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                style={{ ["--rh-u-delay" as string]: "1050ms" }}
                aria-hidden
              >
                <path
                  d="M1 6.5C18 3, 40 2, 55 4.5S85 8, 99 5"
                  fill="none"
                  stroke="var(--color-brand-500)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  pathLength={1}
                />
              </svg>
            </span>{" "}
            {hero.titleAfter}
          </h1>
          <p
            className="df-enter mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
            style={{ ["--df-delay" as string]: "170ms" }}
          >
            {hero.subtitle}
          </p>
          <div
            className="df-enter mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ ["--df-delay" as string]: "260ms" }}
          >
            <Link
              href={hero.primaryHref}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-ink/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-700 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              {hero.primaryCta}
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
            <Link
              href={hero.secondaryHref}
              className="inline-flex items-center justify-center rounded-xl border border-ink/15 bg-white px-6 py-3.5 text-base font-semibold text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-500/50 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              {hero.secondaryCta}
            </Link>
          </div>
          <ul
            className="df-enter mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-500"
            style={{ ["--df-delay" as string]: "350ms" }}
          >
            {hero.notes.map((note) => (
              <li key={note} className="flex items-center gap-2">
                <svg className="h-4 w-4 text-brand-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path
                    fillRule="evenodd"
                    d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* Palco: os apps da casa, cada um com a sua cor */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden>
            <div className="absolute inset-[6%] rounded-full border border-ink/10" />
            <div className="rh-spin absolute inset-[16%] rounded-full border border-dashed border-brand-500/30" />
            <div className="rh-spin-rev absolute inset-[28%] rounded-full border border-ink/10" />
            <div className="absolute inset-[34%] rounded-full bg-gradient-to-br from-brand-50 to-white shadow-[inset_0_0_40px_rgba(21,101,216,0.08)]" />
            <Image
              src="/images/logo.png"
              alt=""
              width={160}
              height={126}
              priority
              unoptimized
              className="absolute left-1/2 top-1/2 h-auto w-[20%] -translate-x-1/2 -translate-y-1/2"
            />

            {stage.map((app, i) => {
              const slot = slots[i];
              const theme = getAppTheme(app.slug);
              return (
                <div
                  key={app.id}
                  className={`absolute ${slot.pos}`}
                >
                  <div
                    className="rh-pop h-full w-full"
                    style={{ ["--rh-rot" as string]: slot.rot, ["--rh-in" as string]: slot.inD }}
                  >
                    <div
                      className="rh-float h-full w-full"
                      style={{ ["--rh-rot" as string]: slot.rot, ["--rh-d" as string]: slot.d }}
                    >
                      <div
                        className="relative h-full w-full overflow-hidden rounded-[26%] ring-1 ring-black/5"
                        style={{
                          boxShadow: `0 30px 60px -18px ${theme.glow}, 0 12px 24px -12px rgba(11,31,63,0.35)`,
                        }}
                      >
                        {(theme.icon ?? app.icon) && (
                          <Image
                            src={(theme.icon ?? app.icon) as string}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 240px, 40vw"
                            className="object-cover"
                            priority
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
