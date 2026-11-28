import { biliupLanding } from "@/config/biliup-landing";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { BuSection, SectionHeader } from "./ui";

const icons: Record<string, React.ReactNode> = {
  journeys: <path strokeLinecap="round" strokeLinejoin="round" d="M5 19V5m0 0l4 3-4 3m4 6h10m-6-4l4 4-4 4M9 8h10" />,
  practice: <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h8M8 13h5m-9 6l2.5-3H18a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v13z" />,
  audio: <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H3v6h3l5 4V5zm4.5 3.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" />,
  progress: <path strokeLinecap="round" strokeLinejoin="round" d="M4 19h16M7 16v-4m5 4V8m5 8v-6" />,
  calm: <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-4.35-7-10a4 4 0 017-2.65A4 4 0 0119 11c0 5.65-7 10-7 10z" />,
};

export function BiliUpFeatures() {
  const { features } = biliupLanding;

  return (
    <BuSection id={features.id} tone="lavender">
      <Reveal>
        <SectionHeader eyebrow={features.eyebrow} title={features.title} />
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6">
        {features.items.map((item, i) => {
          const wide = item.size === "wide";
          const dark = item.key === "journeys";
          return (
            <Reveal as="li" key={item.key} delay={i * 80} className={cn(wide ? "lg:col-span-3" : "lg:col-span-2", i === 0 && "sm:col-span-2")}>
              <div
                className={cn(
                  "group relative h-full overflow-hidden rounded-[1.75rem] p-7 transition-all duration-500 ease-out hover:-translate-y-1",
                  dark
                    ? "bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-[0_28px_50px_-28px_rgba(76,29,149,0.8)]"
                    : "border border-violet-200/70 bg-white shadow-[0_1px_2px_rgba(76,29,149,0.05)] hover:shadow-[0_24px_44px_-28px_rgba(91,33,182,0.5)]"
                )}
              >
                {dark && <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-fuchsia-400/25 blur-2xl" />}
                <span
                  className={cn(
                    "relative flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
                    dark ? "bg-white/15 text-white" : "bg-violet-100 text-violet-700"
                  )}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden>
                    {icons[item.key]}
                  </svg>
                </span>
                <h3 className={cn("relative mt-6 font-bu-display text-2xl", dark ? "text-white" : "text-night-900")}>{item.title}</h3>
                <p className={cn("relative mt-2 text-[15px] leading-relaxed", dark ? "text-violet-100" : "text-slate-600")}>{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </BuSection>
  );
}
