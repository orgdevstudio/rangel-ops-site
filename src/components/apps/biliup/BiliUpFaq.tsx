"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { biliupLanding } from "@/config/biliup-landing";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ArrowGlyph, BuSection, SectionHeader } from "./ui";

export function BiliUpFaq() {
  const { faq } = biliupLanding;
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <BuSection id={faq.id} tone="lavender">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader align="left" eyebrow={faq.eyebrow} title={faq.title} />
          <div className="mt-8 rounded-3xl bg-night-900 p-6 text-white">
            <p className="font-bu-display text-xl">{faq.helpTitle}</p>
            <p className="mt-1 text-sm text-violet-200">{faq.helpText}</p>
            <Link
              href={faq.helpHref}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-violet-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              {faq.helpLabel}
              <ArrowGlyph className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <div
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors duration-300",
                  isOpen ? "border-violet-300 shadow-[0_16px_32px_-22px_rgba(91,33,182,0.5)]" : "border-violet-100"
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-bu-display text-lg text-night-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-600"
                  >
                    <span>{item.question}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className={cn("h-5 w-5 shrink-0 transition-transform duration-300", isOpen ? "rotate-180 text-violet-700" : "text-slate-500")}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BuSection>
  );
}
