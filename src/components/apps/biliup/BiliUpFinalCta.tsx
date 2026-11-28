"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { biliupLanding } from "@/config/biliup-landing";
import { biliupMedia } from "@/config/biliup-media";
import { Reveal } from "./Reveal";
import { PlayButton } from "./ui";

export function BiliUpFinalCta() {
  const { finalCta, play } = biliupLanding;
  const [soon, setSoon] = useState(false);

  return (
    <section data-bu-final className="relative isolate overflow-hidden bg-night-950 pb-28 pt-24 text-white md:pb-20 lg:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(124,58,237,0.5),transparent_70%)]" />
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <Image
          src={biliupMedia.icon.src}
          alt={biliupMedia.icon.alt}
          width={96}
          height={96}
          className="mx-auto h-24 w-24 rounded-[1.6rem] shadow-[0_24px_50px_-16px_rgba(124,58,237,0.9)] ring-1 ring-white/25"
        />
        <h2 className="mt-8 font-bu-display text-4xl leading-tight text-balance sm:text-5xl">{finalCta.title}</h2>
        <p className="mt-5 text-lg leading-relaxed text-violet-100/85">{finalCta.subtitle}</p>
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <PlayButton href={play.href} label={play.label} kicker={play.kicker} />
          <button
            type="button"
            onClick={() => setSoon((v) => !v)}
            aria-expanded={soon}
            aria-controls="bu-instagram-soon"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-4 font-bu-display text-lg text-white transition-colors hover:border-violet-300/60 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
            </svg>
            {finalCta.instagram.label}
            <span className="rounded-full bg-violet-500/30 px-2.5 py-0.5 text-xs font-bold text-violet-100">{finalCta.instagram.soon}</span>
          </button>
        </div>
        <p id="bu-instagram-soon" role="status" aria-live="polite" className="mt-4 h-6 text-sm font-semibold text-violet-200">
          {soon ? finalCta.instagram.message : ""}
        </p>
      </Reveal>

      <nav aria-label={finalCta.legalTitle} className="mx-auto mt-16 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 px-6 text-sm font-semibold text-violet-200/80">
        {finalCta.legal.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
            {link.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
