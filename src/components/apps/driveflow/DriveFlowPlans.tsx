import { driveflowLanding } from "@/config/driveflow-landing";
import { cn } from "@/lib/utils";
import { PlayButton } from "./DriveFlowPlayButton";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

type PlanCopy = {
  name: string;
  perDay: string;
  price: string;
  billing: string;
  badge?: string;
};

function PlanCard({ plan, featured, trial, perDayLabel }: { plan: PlanCopy; featured?: boolean; trial: string; perDayLabel: string }) {
  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-3xl p-8",
        featured
          ? "bg-navy-900 text-white shadow-[0_36px_70px_-28px_rgba(11,31,63,0.85)] ring-2 ring-flame-500 md:-my-3 md:py-11"
          : "border border-slate-200 bg-white text-navy-900"
      )}
    >
      {featured && (
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.34),transparent_65%)]" />
      )}

      <div className="relative flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-bold tracking-tight">{plan.name}</h3>
        {plan.badge && (
          <span className="rounded-full bg-flame-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-950">
            {plan.badge}
          </span>
        )}
      </div>

      <p
        className={cn(
          "relative mt-4 w-fit rounded-full px-3 py-1 text-xs font-semibold",
          featured ? "bg-white/10 text-flame-300" : "bg-flame-500/10 text-flame-700"
        )}
      >
        {trial}
      </p>

      <p className="relative mt-7 flex items-baseline gap-2">
        <span
          className={cn(
            "font-display font-extrabold leading-none tracking-[-0.04em]",
            featured ? "text-[length:clamp(3.4rem,7vw,4.6rem)] text-white" : "text-[length:clamp(3rem,6vw,4rem)] text-navy-900"
          )}
        >
          {plan.perDay}
        </span>
        <span className={cn("text-lg font-semibold", featured ? "text-flame-300" : "text-flame-700")}>{perDayLabel}</span>
      </p>

      <div className={cn("relative mt-6 border-t pt-4", featured ? "border-white/10" : "border-slate-200")}>
        <p className={cn("text-sm font-semibold", featured ? "text-slate-100" : "text-slate-700")}>{plan.price}</p>
        <p className={cn("mt-0.5 text-xs", featured ? "text-fog" : "text-slate-500")}>{plan.billing}</p>
      </div>
    </article>
  );
}

export function DriveFlowPlans({ googlePlayUrl }: { googlePlayUrl: string }) {
  const { plans, hero } = driveflowLanding;

  return (
    <DfSection tone="light" id={plans.id}>
      <Reveal>
        <SectionHeader eyebrow={plans.eyebrow} title={plans.title} subtitle={plans.subtitle} />
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-6 md:grid-cols-2 md:gap-8">
        <Reveal className="h-full">
          <PlanCard plan={plans.monthly} trial={plans.trial} perDayLabel={plans.perDayLabel} />
        </Reveal>
        <Reveal delay={140} className="h-full">
          <PlanCard plan={plans.annual} featured trial={plans.trial} perDayLabel={plans.perDayLabel} />
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-10 max-w-4xl">
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-mist px-6 py-5 text-center sm:flex-row sm:justify-center sm:gap-6 sm:text-left">
          <p className="text-sm font-semibold text-navy-900">{plans.includesTitle}</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {plans.includes.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                <Icon name="check" className="h-4 w-4 shrink-0 text-flame-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="mt-10 flex flex-col items-center gap-4 text-center">
        <PlayButton href={googlePlayUrl} label={hero.primaryCta} tone="light" />
        <p className="text-sm text-slate-600">{plans.note}</p>
      </Reveal>
    </DfSection>
  );
}
