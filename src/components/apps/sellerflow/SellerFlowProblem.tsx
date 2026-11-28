import Image from "next/image";
import { sellerflowLanding } from "@/config/sellerflow-landing";
import { sellerflowMedia } from "@/config/sellerflow-media";
import { Reveal } from "./Reveal";
import { SectionHeader, SfSection } from "./ui";

export function SellerFlowProblem() {
  const { problem } = sellerflowLanding;
  const img = sellerflowMedia.problem;

  return (
    <SfSection tone="paper" className="sf-ledger-light">
      <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="min-w-0">
          <SectionHeader align="left" eyebrow={problem.eyebrow} title={problem.title} subtitle={problem.lead} />
          <ul className="mt-10 divide-y divide-sf-line border-y border-sf-line">
            {problem.items.map((item, i) => (
              <li key={item.title} className="flex items-baseline gap-5 py-5">
                <span aria-hidden className="font-sf-display text-sm font-bold tabular-nums text-sf-red-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-relaxed text-stone-600">
                  <strong className="font-sf-display text-lg font-bold text-sf-ink-950">{item.title}.</strong>{" "}
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative">
          <figure className="relative">
            <div aria-hidden className="absolute -inset-3 -z-10 rotate-[1.5deg] rounded-[2rem] bg-sf-red-500/10" />
            <div className="overflow-hidden rounded-[1.75rem] bg-sf-ink-950 shadow-[0_40px_80px_-40px_rgba(21,10,12,0.8)] ring-1 ring-black/10">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 540px, 90vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
              Ilustração
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </SfSection>
  );
}
