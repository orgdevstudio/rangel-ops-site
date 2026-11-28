import Image from "next/image";
import { sellerflowLanding, WEB_LOGIN_URL } from "@/config/sellerflow-landing";
import { sellerflowMedia } from "@/config/sellerflow-media";
import { Reveal } from "./Reveal";
import { ArrowGlyph, CheckGlyph, MonitorGlyph, SectionHeader, SfSection } from "./ui";

export function SellerFlowWeb() {
  const { web } = sellerflowLanding;
  const img = sellerflowMedia.web.illustration;

  return (
    <SfSection id={web.id} tone="paper2">
      <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <figure className="relative">
            <div aria-hidden className="absolute -inset-4 -z-10 -rotate-1 rounded-[2.2rem] bg-gradient-to-br from-sf-red-500/20 to-transparent" />
            <div className="overflow-hidden rounded-[1.75rem] bg-sf-ink-950 shadow-[0_40px_80px_-36px_rgba(21,10,12,0.85)] ring-1 ring-black/10">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 600px, 90vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
              {web.imageLabel}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={120} className="order-1 min-w-0 lg:order-2">
          <SectionHeader align="left" eyebrow={web.eyebrow} title={web.title} subtitle={web.text} />
          <ul className="mt-8 space-y-4">
            {web.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] leading-relaxed text-stone-700">
                <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sf-red-500 text-white">
                  <CheckGlyph className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-l-2 border-sf-red-500/50 pl-4 text-sm leading-relaxed text-stone-500">{web.note}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={WEB_LOGIN_URL}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-sf-ink-950 px-6 py-3.5 font-sf-display text-base font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-sf-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-sf-paper-2"
            >
              <MonitorGlyph className="h-5 w-5 text-sf-red-400" />
              {web.cta}
              <ArrowGlyph className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <span className="text-sm text-stone-500">{web.ctaHint}</span>
          </div>
        </Reveal>
      </div>
    </SfSection>
  );
}
