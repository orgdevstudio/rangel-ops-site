import Link from "next/link";
import { cn } from "@/lib/utils";

export function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M5 3.6v16.8a.9.9 0 001.35.78l14.2-8.4a.9.9 0 000-1.56L6.35 2.82A.9.9 0 005 3.6z" />
    </svg>
  );
}

export function ArrowGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
    </svg>
  );
}

export function CheckGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function CrossGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}

export function MonitorGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

/** Botão principal de conversão: leva à Google Play. */
export function PlayButton({
  href,
  label,
  kicker,
  tone = "red",
  className,
}: {
  href: string;
  label: string;
  kicker?: string;
  tone?: "red" | "light";
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-3.5 font-sf-display text-lg font-bold shadow-lg transition-all duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sf-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-sf-ink-950",
        tone === "red"
          ? "bg-sf-red-500 text-white shadow-sf-red-700/40 hover:bg-sf-red-400"
          : "bg-white text-sf-ink-950 shadow-black/30 hover:bg-sf-paper",
        className
      )}
    >
      <PlayGlyph className={cn("h-6 w-6 transition-transform duration-300 group-hover:scale-110", tone === "red" ? "text-white" : "text-sf-red-500")} />
      <span className="flex flex-col items-start leading-none">
        {kicker && <span className="mb-1 font-sf text-[10px] font-bold uppercase tracking-[0.14em] opacity-75">{kicker}</span>}
        <span>{label}</span>
      </span>
    </a>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl")}>
      <p className={cn("flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]", align === "center" && "justify-center", tone === "light" ? "text-sf-red-600" : "text-sf-red-300")}>
        <span aria-hidden className={cn("h-px w-8", tone === "light" ? "bg-sf-red-600/50" : "bg-sf-red-300/50")} />
        {eyebrow}
      </p>
      <h2 className={cn("mt-4 font-sf-display text-[2rem] font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl", tone === "light" ? "text-sf-ink-950" : "text-white")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-lg leading-relaxed", tone === "light" ? "text-stone-600" : "text-stone-300")}>{subtitle}</p>
      )}
    </div>
  );
}

export function SfSection({
  id,
  tone = "paper",
  className,
  children,
}: {
  id?: string;
  tone?: "paper" | "paper2" | "ink";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 py-24 lg:py-32",
        tone === "paper" && "bg-sf-paper text-stone-700",
        tone === "paper2" && "bg-sf-paper-2 text-stone-700",
        tone === "ink" && "bg-sf-ink-950 text-white",
        className
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-sf-red-600 underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}
