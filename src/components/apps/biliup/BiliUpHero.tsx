import Image from "next/image";
import { biliupLanding } from "@/config/biliup-landing";
import { biliupMedia } from "@/config/biliup-media";
import { PhoneFrame } from "./PhoneFrame";
import { PlayButton } from "./ui";

const heroScreens = [
  { img: biliupMedia.screens.journey, delay: "0s" },
  { img: biliupMedia.screens.vocabulary, delay: "-8s" },
  { img: biliupMedia.screens.completed, delay: "-4s" },
];

const stars = [
  "left-[8%] top-[18%]", "left-[22%] top-[72%]", "left-[46%] top-[10%]",
  "left-[60%] top-[82%]", "left-[88%] top-[16%]", "left-[94%] top-[64%]", "left-[4%] top-[52%]",
];

export function BiliUpHero() {
  const { hero, play } = biliupLanding;

  return (
    <section
      data-bu-hero
      aria-label="Apresentação do BiliUp"
      className="relative isolate overflow-hidden bg-night-950 text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_30%,rgba(124,58,237,0.55),transparent_70%),radial-gradient(ellipse_60%_50%_at_10%_90%,rgba(79,70,229,0.4),transparent_70%)]" />
        {stars.map((pos, i) => (
          <span
            key={pos}
            className={`bu-twinkle absolute h-1.5 w-1.5 rounded-full bg-violet-200 ${pos}`}
            style={{ ["--bu-td" as string]: `${i * 0.55}s` }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-28 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-36 lg:pt-20">
        <div className="min-w-0">
          <p
            className="bu-pop inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-violet-100 backdrop-blur"
            style={{ ["--bu-in" as string]: "0s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            {hero.eyebrow}
          </p>
          <h1
            className="bu-pop mt-6 font-bu-display text-[2.5rem] leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4rem]"
            style={{ ["--bu-in" as string]: "0.08s" }}
          >
            {hero.titleBefore}{" "}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-200 bg-clip-text text-transparent">
              {hero.titleAccent}
            </span>
          </h1>
          <p
            className="bu-pop mt-6 max-w-xl text-lg leading-relaxed text-violet-100/85"
            style={{ ["--bu-in" as string]: "0.18s" }}
          >
            {hero.subtitle}
          </p>
          <div
            className="bu-pop mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ ["--bu-in" as string]: "0.28s" }}
          >
            <PlayButton href={play.href} label={play.label} kicker={play.kicker} />
            <a
              href={hero.secondaryHref}
              className="inline-flex items-center justify-center rounded-2xl border border-white/20 px-6 py-4 font-bu-display text-lg text-white transition-colors hover:border-violet-300/60 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              {hero.secondaryLabel}
            </a>
          </div>
          <ul
            className="bu-pop mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-violet-100/80"
            style={{ ["--bu-in" as string]: "0.4s" }}
          >
            {hero.notes.map((note) => (
              <li key={note} className="flex items-center gap-2">
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-emerald-300" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[320px]">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="bu-pop" style={{ ["--bu-in" as string]: "0.2s" }}>
            <PhoneFrame>
              {heroScreens.map(({ img, delay }, i) => (
                <div
                  key={img.src}
                  className="bu-screen absolute inset-0"
                  style={{ ["--bu-d" as string]: delay }}
                >
                  <Image
                    src={img.src}
                    alt={i === 0 ? img.alt : ""}
                    aria-hidden={i === 0 ? undefined : true}
                    fill
                    sizes="(min-width: 640px) 320px, 290px"
                    priority={i === 0}
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </PhoneFrame>
          </div>

          {hero.bubbles.map((b) => (
            <span
              key={b.text}
              aria-hidden
              className={`bu-bubble absolute hidden rounded-2xl rounded-bl-sm bg-white px-4 py-2 font-bu-display text-lg text-violet-700 shadow-xl shadow-violet-950/40 sm:block ${b.className}`}
              style={{ ["--bu-rot" as string]: b.rot, ["--bu-bd" as string]: b.delay }}
            >
              {b.text}
            </span>
          ))}

          <div
            aria-hidden
            className="bu-bubble absolute -bottom-5 right-[-10%] flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl shadow-violet-950/40 backdrop-blur"
            style={{ ["--bu-bd" as string]: "-1s" }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" /></svg>
            </span>
            <span className="text-left">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">Progresso geral</span>
              <span className="mt-1 block h-1.5 w-28 overflow-hidden rounded-full bg-violet-100">
                <span className="bu-fill block h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />
              </span>
            </span>
          </div>
        </div>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-1px] h-14 w-full text-violet-50 lg:h-20"
      >
        <path fill="currentColor" d="M0 90V40c240 50 480 50 720 20S1200 0 1440 36v54z" />
      </svg>
    </section>
  );
}
