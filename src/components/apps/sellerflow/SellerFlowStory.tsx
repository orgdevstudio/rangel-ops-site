import { sellerflowLanding } from "@/config/sellerflow-landing";
import { cn } from "@/lib/utils";
import { CountUp } from "./CountUp";
import { LiveOnView } from "./LiveOnView";
import { Reveal } from "./Reveal";
import { SectionHeader, SfSection } from "./ui";

const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type Row = {
  label: string;
  value: number;
  left: number;
  width: number;
  kind: "sale" | "cost" | "profit";
  sign: "" | "−";
};

/** Cascata (waterfall) do preço de venda até o lucro; posições em % do preço. */
function buildRows(): Row[] {
  const { sale, costs, profit } = sellerflowLanding.story;
  const total: number = sale.value;
  const rows: Row[] = [
    { label: sale.label, value: sale.value as number, left: 0, width: 100, kind: "sale", sign: "" },
  ];
  let remaining: number = total;
  for (const c of costs) {
    const after = remaining - c.value;
    rows.push({
      label: c.label,
      value: c.value,
      left: (after / total) * 100,
      width: (c.value / total) * 100,
      kind: "cost",
      sign: "−",
    });
    remaining = after;
  }
  rows.push({
    label: profit.label,
    value: profit.value,
    left: 0,
    width: (profit.value / total) * 100,
    kind: "profit",
    sign: "",
  });
  return rows;
}

export function SellerFlowStory() {
  const { story } = sellerflowLanding;
  const rows = buildRows();

  return (
    <SfSection id={story.id} tone="ink" className="isolate overflow-hidden">
      <div aria-hidden className="sf-ledger pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="pointer-events-none absolute left-[-15%] top-1/3 -z-10 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(229,37,43,0.28),transparent_65%)]" />

      <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="min-w-0">
          <SectionHeader align="left" tone="dark" eyebrow={story.eyebrow} title={story.title} subtitle={story.text} />
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <LiveOnView>
            <div className="rounded-[1.75rem] border border-white/10 bg-sf-ink-900/80 p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400">{story.exampleLabel}</p>

              <ol className="mt-6 space-y-4">
                {rows.map((row, i) => (
                  <li key={row.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[9.5rem_1fr_auto]">
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        row.kind === "profit" ? "text-sf-green-300" : row.kind === "sale" ? "text-white" : "text-stone-300"
                      )}
                    >
                      {row.label}
                    </span>
                    <span
                      className={cn(
                        "font-sf-display text-base font-bold tabular-nums sm:order-3",
                        row.kind === "profit" ? "text-sf-green-300" : row.kind === "sale" ? "text-white" : "text-sf-red-300"
                      )}
                    >
                      {row.value === 0 ? brl(0) : `${row.sign}${brl(row.value)}`}
                    </span>
                    <span aria-hidden className="relative col-span-2 h-3 overflow-hidden rounded-full bg-white/[0.06] sm:order-2 sm:col-span-1">
                      {row.width > 0 && (
                        <span
                          className={cn(
                            "sf-bar absolute inset-y-0 rounded-full",
                            row.kind === "sale" && "bg-stone-200",
                            row.kind === "cost" && "bg-sf-red-500",
                            row.kind === "profit" && "bg-sf-green-500 shadow-[0_0_18px_rgba(23,163,74,0.7)]"
                          )}
                          style={{
                            left: `${row.left}%`,
                            width: `${row.width}%`,
                            ["--sf-bd" as string]: `${0.15 + i * 0.28}s`,
                          }}
                        />
                      )}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-white/15 pt-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-400">{story.profit.label}</p>
                  <CountUp value={story.profit.value} className="mt-1 block font-sf-display text-5xl font-extrabold tabular-nums text-sf-green-300 sm:text-6xl" />
                </div>
                <p className="max-w-[16rem] text-xs leading-relaxed text-stone-400">{story.caption}</p>
              </div>
            </div>
          </LiveOnView>
        </Reveal>
      </div>
    </SfSection>
  );
}
