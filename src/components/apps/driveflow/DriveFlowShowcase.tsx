"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { driveflowLanding } from "@/config/driveflow-landing";
import { driveflowMedia } from "@/config/driveflow-media";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

/** Jornada do app em abas: uma tela por vez, em vez de quatro blocos empilhados. */
export function DriveFlowShowcase() {
  const { showcase } = driveflowLanding;
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + showcase.items.length) % showcase.items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1);
    }
  };

  return (
    <DfSection tone="mist" id={showcase.id}>
      <Reveal>
        <SectionHeader eyebrow={showcase.eyebrow} title={showcase.title} subtitle={showcase.subtitle} />
      </Reveal>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_290px] lg:gap-20">
        <div role="tablist" aria-orientation="vertical" aria-label={showcase.title} className="order-2 space-y-3 lg:order-1">
          {showcase.items.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.mediaKey}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "w-full rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-700",
                  selected
                    ? "border-navy-900 bg-navy-900 text-white shadow-[0_24px_48px_-24px_rgba(11,31,63,0.6)]"
                    : "border-slate-200 bg-white text-navy-900 hover:border-navy-900/30"
                )}
              >
                <span className={cn("text-xs font-bold uppercase tracking-[0.16em]", selected ? "text-flame-400" : "text-flame-700")}>
                  {item.eyebrow}
                </span>
                <span className="mt-1.5 block font-display text-lg font-bold leading-snug tracking-tight">{item.title}</span>
                <span
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                    selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <span className="overflow-hidden">
                    <span className="mt-2 block text-sm leading-relaxed text-fog">{item.description}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className="order-1 mx-auto w-full max-w-[290px] lg:order-2"
        >
          <div className="relative rounded-[2.2rem] border border-white/15 bg-navy-800 p-2 shadow-[0_40px_80px_-30px_rgba(11,31,63,0.8)]">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[1.75rem] bg-[#0a1424] ring-1 ring-black/40">
              {showcase.items.map((item, index) => {
                const asset = driveflowMedia.showcase[item.mediaKey];
                return (
                  <Image
                    key={item.mediaKey}
                    src={asset.src}
                    alt={index === active ? asset.alt : ""}
                    aria-hidden={index !== active}
                    width={asset.width}
                    height={asset.height}
                    sizes="290px"
                    className={cn(
                      "absolute inset-0 h-full w-full object-contain transition-all duration-500 ease-out",
                      index === active ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DfSection>
  );
}
