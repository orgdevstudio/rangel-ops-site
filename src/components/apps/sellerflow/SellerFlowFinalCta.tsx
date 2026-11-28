import Image from "next/image";
import Link from "next/link";
import { sellerflowLanding, WEB_LOGIN_URL } from "@/config/sellerflow-landing";
import { sellerflowMedia } from "@/config/sellerflow-media";
import { Reveal } from "./Reveal";
import { MonitorGlyph, PlayButton } from "./ui";

export function SellerFlowFinalCta() {
  const { finalCta, play, hero } = sellerflowLanding;

  return (
    <section data-sf-final className="relative isolate overflow-hidden bg-sf-ink-950 pb-28 pt-24 text-white md:pb-20 lg:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="sf-ledger absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(229,37,43,0.5),transparent_70%)]" />
        <Image
          src={sellerflowMedia.mark.src}
          alt=""
          width={sellerflowMedia.mark.width}
          height={sellerflowMedia.mark.height}
          className="absolute -bottom-16 left-1/2 w-[640px] max-w-none -translate-x-1/2 opacity-[0.05]"
        />
      </div>

      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <Image
          src={sellerflowMedia.icon.src}
          alt={sellerflowMedia.icon.alt}
          width={96}
          height={96}
          className="mx-auto h-24 w-24 rounded-[1.6rem] shadow-[0_24px_50px_-16px_rgba(229,37,43,0.9)] ring-1 ring-white/25"
        />
        <h2 className="mt-8 font-sf-display text-4xl font-extrabold leading-tight tracking-tight text-balance sm:text-5xl">{finalCta.title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-stone-300">{finalCta.subtitle}</p>
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <PlayButton href={play.href} label={play.label} kicker={play.kicker} />
          <a
            href={WEB_LOGIN_URL}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 px-5 py-4 font-sf-display text-lg font-bold text-white transition-colors hover:border-sf-red-300/70 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
          >
            <MonitorGlyph className="h-5 w-5 text-sf-red-300" />
            {hero.clientLabel}
          </a>
        </div>
        <a
          href={finalCta.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
          </svg>
          {finalCta.instagram.label}
        </a>
      </Reveal>

      <nav aria-label={finalCta.legalTitle} className="mx-auto mt-16 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 px-6 text-sm font-semibold text-stone-400">
        {finalCta.legal.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
