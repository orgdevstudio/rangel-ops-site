"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { biliupLanding } from "@/config/biliup-landing";
import { biliupMedia } from "@/config/biliup-media";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./PhoneFrame";
import { Reveal } from "./Reveal";
import { BuSection, SectionHeader } from "./ui";

const AUTO_MS = 6500;

export function BiliUpJourney() {
  const { journey } = biliupLanding;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % journey.steps.length);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [auto, inView, journey.steps.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <BuSection id={journey.id} tone="white">
      <Reveal>
        <SectionHeader eyebrow={journey.eyebrow} title={journey.title} subtitle={journey.subtitle} />
      </Reveal>

      <div ref={rootRef} className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-[1fr_auto] lg:gap-20">
        {/* Passos */}
        <ol className="order-2 space-y-2 lg:order-1">
          {journey.steps.map((step, i) => {
            const on = i === active;
            return (
              <li key={step.key}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-current={on ? "step" : undefined}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
                    on
                      ? "border-violet-300 bg-violet-50 shadow-[0_16px_32px_-22px_rgba(91,33,182,0.55)]"
                      : "border-transparent hover:bg-violet-50/60"
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-bu-display text-base transition-colors",
                        on ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-violet-100 group-hover:text-violet-700"
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className={cn("font-bu-display text-lg transition-colors", on ? "text-night-900" : "text-slate-600")}>{step.title}</span>
                  </span>
                  <span
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      on ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <span className="overflow-hidden pl-[3.25rem] text-[15px] leading-relaxed text-slate-600">{step.text}</span>
                  </span>
                  {on && auto && inView && (
                    <span
                      aria-hidden
                      key={`bar-${active}`}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-violet-500 motion-reduce:hidden"
                      style={{ animation: `bu-fill ${AUTO_MS}ms linear 1 forwards` }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        {/* Celular */}
        <div className="relative order-1 mx-auto w-[260px] sm:w-[290px] lg:order-2">
          <div aria-hidden className="absolute -inset-8 -z-10 rounded-full bg-violet-200/60 blur-3xl" />
          <PhoneFrame>
            {journey.steps.map((step, i) => {
              const img = biliupMedia.screens[step.key as keyof typeof biliupMedia.screens];
              return (
                <div
                  key={step.key}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 transition-all duration-700 ease-out",
                    i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={i === active ? img.alt : ""}
                    fill
                    sizes="290px"
                    className="object-cover object-top"
                  />
                </div>
              );
            })}
          </PhoneFrame>
        </div>
      </div>
    </BuSection>
  );
}
