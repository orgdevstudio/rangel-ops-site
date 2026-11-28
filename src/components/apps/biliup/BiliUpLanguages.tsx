import { biliupLanding } from "@/config/biliup-landing";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { BuSection, SectionHeader } from "./ui";

const tierStyles = {
  free: "bg-emerald-100 text-emerald-800",
  essential: "bg-indigo-100 text-indigo-800",
  complete: "bg-violet-100 text-violet-800",
} as const;

export function BiliUpLanguages() {
  const { languages } = biliupLanding;

  return (
    <BuSection id={languages.id} tone="white">
      <Reveal>
        <SectionHeader eyebrow={languages.eyebrow} title={languages.title} subtitle={languages.subtitle} />
      </Reveal>

      <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
        {languages.items.map((lang, i) => (
          <Reveal as="li" key={lang.name} delay={i * 70}>
            <div className="group relative flex h-full flex-col items-center rounded-3xl border border-violet-200/70 bg-violet-50/50 px-4 py-6 text-center transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-violet-300 hover:bg-white hover:shadow-[0_24px_40px_-26px_rgba(91,33,182,0.55)]">
              <span className="text-5xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" aria-hidden>
                {lang.flag}
              </span>
              <p className="mt-4 font-bu-display text-xl text-night-900">{lang.name}</p>
              <p className="text-sm text-slate-500">{lang.native}</p>
              <span className={cn("mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold", tierStyles[lang.tier])}>
                {languages.tiers[lang.tier]}
                {"note" in lang && (
                  <span className="group/tip static">
                    <button
                      type="button"
                      aria-label={`${languages.tiers[lang.tier]}: ${lang.note}`}
                      className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-[10px] font-extrabold leading-none text-white outline-none transition-transform duration-200 hover:scale-110 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-1"
                    >
                      !
                    </button>
                    <span
                      role="tooltip"
                      aria-hidden
                      className="pointer-events-none absolute inset-x-2 bottom-[calc(100%+0.5rem)] z-30 translate-y-1 rounded-xl bg-night-900 px-3 py-2.5 text-left text-xs font-medium leading-snug text-white opacity-0 shadow-xl transition-all duration-200 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100"
                    >
                      {lang.note}
                    </span>
                  </span>
                )}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>

      {languages.showPrices && (
        <>
          <ul className="mt-16 grid gap-5 lg:grid-cols-3">
            {languages.packs.map((pack, i) => {
              const featured = "featured" in pack && pack.featured;
              return (
                <Reveal as="li" key={pack.key} delay={i * 100}>
                  <div
                    className={cn(
                      "relative h-full rounded-[1.75rem] p-8 transition-all duration-500 ease-out hover:-translate-y-1",
                      featured
                        ? "bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-700 text-white shadow-[0_32px_60px_-30px_rgba(76,29,149,0.85)]"
                        : "border border-violet-200 bg-white"
                    )}
                  >
                    <p className={cn("font-bu-display text-xl", featured ? "text-violet-100" : "text-violet-700")}>{pack.name}</p>
                    <p className={cn("mt-3 font-bu-display text-5xl tracking-tight", featured ? "text-white" : "text-night-900")}>{pack.price}</p>
                    <p className={cn("mt-1 text-sm font-semibold", featured ? "text-violet-200" : "text-slate-500")}>{pack.note}</p>
                    <ul className="mt-6 space-y-3">
                      {pack.includes.map((line) => (
                        <li key={line} className="flex gap-3 text-[15px] leading-relaxed">
                          <svg viewBox="0 0 20 20" className={cn("mt-1 h-4 w-4 shrink-0", featured ? "text-emerald-300" : "text-violet-600")} fill="currentColor" aria-hidden>
                            <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                          </svg>
                          <span className={featured ? "text-violet-50" : "text-slate-600"}>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-8 text-center">
            <p className="font-semibold text-night-900">{languages.upgrade}</p>
            <p className="mt-2 text-sm text-slate-500">{languages.fineprint}</p>
          </Reveal>
        </>
      )}
    </BuSection>
  );
}
