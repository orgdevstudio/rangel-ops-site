import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DfTone = "light" | "mist" | "dark" | "deep";

const sectionTone: Record<DfTone, string> = {
  light: "bg-white text-navy-900",
  mist: "bg-mist text-navy-900",
  dark: "bg-navy-900 text-white",
  deep: "bg-navy-950 text-white",
};

export const isDarkTone = (tone: DfTone) => tone === "dark" || tone === "deep";

type DfSectionProps = {
  tone?: DfTone;
  id?: string;
  label?: string;
  className?: string;
  children: ReactNode;
} & Record<`data-${string}`, string | undefined>;

/** Seção padrão: ritmo vertical consistente + container único. */
export function DfSection({
  tone = "light",
  id,
  label,
  className,
  children,
  ...rest
}: DfSectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn(
        "relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-28",
        sectionTone[tone],
        className
      )}
      {...rest}
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  tone?: DfTone;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "center",
  className,
}: SectionHeaderProps) {
  const dark = isDarkTone(tone);
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-bold uppercase tracking-[0.18em]",
          dark ? "text-flame-400" : "text-flame-700"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-[length:clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-0.03em]",
          dark ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-fog" : "text-slate-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Realça uma parte do título (ex.: "controle") com a cor de destaque. */
export function Accent({ children, tone = "light" }: { children: ReactNode; tone?: DfTone }) {
  return (
    <span className={isDarkTone(tone) ? "text-flame-400" : "text-flame-700"}>
      {children}
    </span>
  );
}
