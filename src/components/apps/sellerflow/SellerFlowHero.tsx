import Image from "next/image";
import Link from "next/link";
import { sellerflowLanding, WEB_LOGIN_URL } from "@/config/sellerflow-landing";
import { sellerflowMedia } from "@/config/sellerflow-media";
import { PhoneFrame } from "./PhoneFrame";
import { ArrowGlyph, MonitorGlyph, PlayButton } from "./ui";

/** Valores de um produto de exemplo, iguais aos da captura da Calculadora. */
const chips = [
  { label: "Pr. Venda", value: "R$ 29,99", tone: "text-sky-700", pos: "left-[-24%] top-[16%]", d: "0s" },
  { label: "Lucro por un.", value: "R$ 7,50", tone: "text-sf-green-600", pos: "right-[-16%] top-[46%]", d: "-3s" },
] as const;

export function SellerFlowHero() {
  const { hero, play } = sellerflowLanding;
  const { calculator, closings } = sellerflowMedia.showcase;

  return (
    <section
      data-sf-hero
      aria-label="Apresentação do SellerFlow"
      className="relative isolate overflow-hidden bg-sf-ink-950 text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sf-ledger absolute inset-0" />
        <div className="sf-glow absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(229,37,43,0.55),transparent_65%)]" />
        <div className="absolute -bottom-52 left-[-10%] h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(200,21,27,0.3),transparent_65%)]" />
        <Image
          src={sellerflowMedia.mark.src}
          alt=""
          width={sellerflowMedia.mark.width}
          height={sellerflowMedia.mark.height}
          className="absolute -bottom-10 right-[-6%] w-[560px] max-w-none opacity-[0.06]"
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-8 sm:px-8 lg:pb-32">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/aplicativos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
          >
            <span aria-hidden>←</span> {hero.backLabel}
          </Link>
          <a
            href={WEB_LOGIN_URL}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-sm font-bold text-white transition-colors hover:border-sf-red-300/70 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
          >
            <MonitorGlyph className="h-4 w-4 text-sf-red-300" />
            {hero.clientLabel}
          </a>
        </div>

        <div className="mt-12 grid items-center gap-16 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          <div className="min-w-0">
            <p className="sf-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-stone-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-sf-red-400" aria-hidden />
              {hero.eyebrow}
            </p>
            <h1
              className="sf-rise mt-6 font-sf-display text-[2.55rem] font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]"
              style={{ ["--sf-in" as string]: "0.08s" }}
            >
              Descubra quanto{" "}
              <span className="relative inline-block whitespace-nowrap text-sf-red-400">
                {hero.highlight}
                <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-sf-red-500">
                  <path d="M2 9c60-7 140-9 296-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>{" "}
              em cada venda.
            </h1>
            <p
              className="sf-rise mt-7 max-w-xl text-lg leading-relaxed text-stone-300"
              style={{ ["--sf-in" as string]: "0.18s" }}
            >
              {hero.subtitle}
            </p>
            <div
              className="sf-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ ["--sf-in" as string]: "0.28s" }}
            >
              <PlayButton href={play.href} label={play.label} kicker={play.kicker} />
              <a
                href={hero.secondaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-6 py-4 font-sf-display text-lg font-bold text-white transition-colors hover:border-sf-red-300/70 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
              >
                {hero.secondaryCta}
                <ArrowGlyph className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <ul
              className="sf-rise mt-10 flex flex-col gap-2.5 text-sm font-medium text-stone-300 sm:flex-row sm:flex-wrap sm:gap-x-6"
              style={{ ["--sf-in" as string]: "0.4s" }}
            >
              {hero.notes.map((note) => (
                <li key={note} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sf-green-300" />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[310px]">
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-sf-red-500/25 blur-3xl" />

            <div
              className="sf-rise absolute -right-[34%] top-[8%] hidden w-[62%] rotate-[7deg] opacity-90 sm:block"
              style={{ ["--sf-in" as string]: "0.45s" }}
              aria-hidden
            >
              <PhoneFrame className="shadow-[0_30px_60px_-28px_rgba(0,0,0,0.8)]">
                <Image src={closings.src} alt="" fill sizes="220px" className="object-cover object-top" />
              </PhoneFrame>
            </div>

            <div className="sf-rise relative" style={{ ["--sf-in" as string]: "0.2s" }}>
              <PhoneFrame>
                <Image
                  src={calculator.src}
                  alt={calculator.alt}
                  fill
                  sizes="(min-width: 640px) 340px, 300px"
                  priority
                  className="object-cover object-top"
                />
              </PhoneFrame>
            </div>

            {chips.map((chip) => (
              <div
                key={chip.label}
                aria-hidden
                className={`sf-float absolute hidden rounded-2xl bg-white px-4 py-2.5 shadow-xl shadow-black/40 sm:block ${chip.pos}`}
                style={{ ["--sf-fd" as string]: chip.d }}
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-stone-500">{chip.label}</span>
                <span className={`block font-sf-display text-xl font-extrabold tabular-nums ${chip.tone}`}>{chip.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
