"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { sellerflowLanding } from "@/config/sellerflow-landing";
import { sellerflowMedia } from "@/config/sellerflow-media";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./PhoneFrame";
import { Reveal } from "./Reveal";
import { SectionHeader, SfSection } from "./ui";

const screens = {
  calculator: sellerflowMedia.showcase.calculator,
  products: sellerflowMedia.showcase.products,
  closing: sellerflowMedia.showcase.closings,
  home: sellerflowMedia.showcase.home,
} as const;

/** Tour por abas: cada aba troca a captura real do celular e o texto ao lado. */
export function SellerFlowTour() {
  const { tour } = sellerflowLanding;
  const baseId = useId();
  const [active, setActive] = useState(0);
  const current = tour.items[active];

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = tour.items.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <SfSection id={tour.id} tone="paper">
      <Reveal>
        <SectionHeader eyebrow={tour.eyebrow} title={tour.title} subtitle={tour.subtitle} />
      </Reveal>

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_310px_1fr] lg:gap-14">
        <div
          role="tablist"
          aria-label={tour.title}
          aria-orientation="vertical"
          className="order-2 flex gap-2 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {tour.items.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className={cn(
                  "group flex shrink-0 items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-sf-paper lg:w-full",
                  selected
                    ? "border-sf-ink-950 bg-sf-ink-950 text-white shadow-[0_20px_40px_-24px_rgba(21,10,12,0.8)]"
                    : "border-sf-line bg-white text-sf-ink-950 hover:border-sf-red-300"
                )}
              >
                <span
                  aria-hidden
                  className={cn("font-sf-display text-sm font-bold tabular-nums", selected ? "text-sf-red-400" : "text-sf-red-500")}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-sf-display text-lg font-bold">{item.tab}</span>
              </button>
            );
          })}
        </div>

        <div className="order-1 mx-auto w-[280px] sm:w-[310px] lg:order-2">
          <div className="relative">
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-sf-red-500/15 blur-3xl" />
            <PhoneFrame>
              {tour.items.map((item, i) => {
                const img = screens[item.key];
                return (
                  <div
                    key={item.key}
                    aria-hidden={i !== active}
                    className={cn("absolute inset-0 transition-opacity duration-500 ease-out", i === active ? "opacity-100" : "opacity-0")}
                  >
                    <Image
                      src={img.src}
                      alt={i === active ? img.alt : ""}
                      fill
                      sizes="310px"
                      className="object-cover object-top"
                    />
                  </div>
                );
              })}
            </PhoneFrame>
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className="order-3 min-w-0"
        >
          <p className="inline-flex rounded-full border border-sf-line bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-sf-red-600">
            {current.plan}
          </p>
          <h3 key={current.key} className="sf-rise mt-5 font-sf-display text-3xl font-extrabold leading-[1.1] tracking-tight text-sf-ink-950 text-balance sm:text-4xl">
            {current.title}
          </h3>
          <p key={`${current.key}-d`} className="sf-rise mt-5 text-lg leading-relaxed text-stone-600" style={{ ["--sf-in" as string]: "0.08s" }}>
            {current.description}
          </p>
        </div>
      </div>
    </SfSection>
  );
}
