import { homeCompany } from "@/config/home-company";

/** Faixa com os universos em que atuamos; rolagem lenta, estática com reduced-motion. */
export function HomeMarquee() {
  const items = [...homeCompany.tags, ...homeCompany.tags];
  return (
    <div
      className="relative overflow-hidden border-y border-ink/[0.07] bg-mist py-5"
      aria-hidden
    >
      <div className="rh-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {items.concat(items).map((tag, i) => (
          <span
            key={`${tag}-${i}`}
            className="flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400"
          >
            {tag}
            <span className="h-1 w-1 rounded-full bg-brand-500/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
