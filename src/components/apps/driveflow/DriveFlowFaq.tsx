"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { driveflowLanding } from "@/config/driveflow-landing";
import { cn } from "@/lib/utils";
import { DriveFlowFaqVideo } from "./DriveFlowFaqVideo";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

export function DriveFlowFaq() {
  const { faq } = driveflowLanding;
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <DfSection tone="mist" id={faq.id}>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader align="left" eyebrow={faq.eyebrow} title={faq.title} />
          <div className="mt-8 rounded-2xl bg-navy-900 p-6 text-white">
            <p className="font-display text-lg font-bold tracking-tight">{faq.helpTitle}</p>
            <p className="mt-1 text-sm text-fog">{faq.helpText}</p>
            <Link
              href={faq.helpHref}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-flame-500 px-4 py-2.5 text-sm font-bold text-navy-950 transition-colors hover:bg-flame-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
            >
              {faq.helpLabel}
              <Icon name="arrow-right" className="h-4 w-4" />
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
                  isOpen ? "border-navy-900/30 shadow-[0_16px_32px_-20px_rgba(11,31,63,0.4)]" : "border-slate-200"
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold tracking-tight text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame-700"
                  >
                    <span>{item.question}</span>
                    <Icon
                      name="chevron"
                      className={cn("h-5 w-5 shrink-0 transition-transform duration-300", isOpen ? "rotate-180 text-flame-700" : "text-slate-500")}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 px-6 pb-6 pt-4">
                      <p className="text-base leading-relaxed text-slate-600">{item.answer}</p>
                      {isOpen && "video" in item && item.video && (
                        <DriveFlowFaqVideo
                          title={item.video.title}
                          youtubeId={item.video.youtubeId}
                          watchUrl={item.video.watchUrl}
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
    </DfSection>
  );
}
