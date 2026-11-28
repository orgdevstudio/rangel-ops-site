"use client";

import { useState } from "react";
import { sellerflowLanding, GOOGLE_PLAY_URL } from "@/config/sellerflow-landing";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { ArrowGlyph, CheckGlyph, CrossGlyph, SectionHeader, SfSection } from "./ui";

type Billing = "monthly" | "yearly";

export function SellerFlowPlans() {
  const { plans } = sellerflowLanding;
  const [billing, setBilling] = useState<Billing>("monthly");
  const showPrices = plans.showPrices;

  return (
    <SfSection id={plans.id} tone="ink" className="isolate overflow-hidden">
      <div aria-hidden className="sf-ledger pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-0 -z-10 h-[520px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(229,37,43,0.3),transparent_65%)]" />

      <Reveal>
        <SectionHeader tone="dark" eyebrow={plans.eyebrow} title={plans.title} subtitle={plans.subtitle} />
      </Reveal>

      {showPrices && (
        <Reveal delay={80} className="mt-10 flex justify-center">
          <div role="group" aria-label="Periodicidade" className="inline-flex rounded-full border border-white/15 bg-white/[0.05] p-1">
            {(["monthly", "yearly"] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={billing === key}
                onClick={() => setBilling(key)}
                className={cn(
                  "rounded-full px-6 py-2 font-sf-display text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300",
                  billing === key ? "bg-white text-sf-ink-950" : "text-stone-300 hover:text-white"
                )}
              >
                {plans.billing[key]}
              </button>
            ))}
          </div>
        </Reveal>
      )}

      <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {plans.items.map((plan, i) => {
          const featured = plan.key === "premium";
          const priceText = plan.price[billing];
          const isFree = plan.key === "free";
          return (
            <Reveal key={plan.key} delay={i * 90} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-7 sm:p-8",
                  featured
                    ? "bg-white text-sf-ink-950 shadow-[0_40px_90px_-40px_rgba(229,37,43,0.7)] ring-2 ring-sf-red-500 lg:-my-3 lg:py-11"
                    : "border border-white/12 bg-white/[0.04] text-white"
                )}
              >
                {"badge" in plan && plan.badge && (
                  <span className="absolute -top-3.5 left-8 rounded-full bg-sf-red-500 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    {plan.badge}
                  </span>
                )}
                <h3 className="font-sf-display text-2xl font-extrabold tracking-tight">{plan.name}</h3>
                <p className={cn("mt-1 text-sm", featured ? "text-stone-500" : "text-stone-400")}>{plan.tagline}</p>

                {(showPrices || isFree) && (
                  <p className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-sf-display text-4xl font-extrabold tabular-nums">{priceText}</span>
                    {!isFree && (
                      <span className={cn("text-sm font-medium", featured ? "text-stone-500" : "text-stone-400")}>
                        {billing === "monthly" ? "/mês" : "/ano"}
                      </span>
                    )}
                  </p>
                )}

                <ul className={cn("mt-7 flex-1 space-y-3.5 border-t pt-7 text-[15px]", featured ? "border-sf-line" : "border-white/10")}>
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          f.included
                            ? featured ? "bg-sf-red-500 text-white" : "bg-sf-green-500/20 text-sf-green-300"
                            : featured ? "bg-stone-100 text-stone-400" : "bg-white/[0.06] text-stone-500"
                        )}
                      >
                        {f.included ? <CheckGlyph className="h-3 w-3" /> : <CrossGlyph className="h-3 w-3" />}
                      </span>
                      <span className={cn(!f.included && (featured ? "text-stone-400 line-through decoration-stone-300" : "text-stone-500 line-through decoration-white/20"))}>
                        {!f.included && <span className="sr-only">Não inclui: </span>}
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={120} className="mx-auto mt-14 max-w-2xl text-center">
        <a
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 rounded-2xl bg-sf-red-500 px-7 py-3.5 font-sf-display text-lg font-bold text-white shadow-lg shadow-sf-red-700/40 transition-all hover:-translate-y-0.5 hover:bg-sf-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-sf-ink-950"
        >
          {plans.cta}
          <ArrowGlyph className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <ul className="mt-8 space-y-2 text-sm leading-relaxed text-stone-400">
          {plans.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Reveal>
    </SfSection>
  );
}
