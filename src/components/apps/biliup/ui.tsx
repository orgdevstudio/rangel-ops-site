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

/** Botão principal de conversão: leva à Google Play. */
export function PlayButton({
  href,
  label,
  kicker,
  tone = "light",
  className,
}: {
  href: string;
  label: string;
  kicker?: string;
  tone?: "light" | "violet";
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-2xl px-6 py-3.5 font-bu-display text-lg shadow-lg transition-all duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950",
        tone === "light"
          ? "bg-white text-night-950 shadow-black/30 hover:bg-violet-50"
          : "bg-violet-600 text-white shadow-violet-900/30 hover:bg-violet-500",
        className
      )}
    >
      <PlayGlyph className={cn("h-6 w-6 transition-transform duration-300 group-hover:scale-110", tone === "light" ? "text-violet-600" : "text-white")} />
      <span className="flex flex-col items-start leading-none">
        {kicker && <span className="mb-1 font-bu text-[10px] font-semibold uppercase tracking-[0.14em] opacity-70">{kicker}</span>}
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
      <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", tone === "light" ? "text-violet-700" : "text-violet-300")}>
        {eyebrow}
      </p>
      <h2 className={cn("mt-4 font-bu-display text-[2rem] leading-[1.1] tracking-tight text-balance sm:text-5xl", tone === "light" ? "text-night-900" : "text-white")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-lg leading-relaxed", tone === "light" ? "text-slate-600" : "text-violet-100/80")}>{subtitle}</p>
      )}
    </div>
  );
}

export function BuSection({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: "white" | "lavender" | "night";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 py-24 lg:py-32",
        tone === "white" && "bg-white text-slate-700",
        tone === "lavender" && "bg-violet-50 text-slate-700",
        tone === "night" && "bg-night-950 text-white",
        className
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-semibold text-violet-700 underline-offset-4 hover:underline">
      {children}
    </Link>
  );
}
