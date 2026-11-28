import { sectionIcons } from "@/app/aplicativos/[slug]/politica-de-privacidade/PrivacyCard";

/** Cartão numerado das páginas legais do DriveFlow (mesma API do PrivacyCard legado). */
export function DfLegalCard({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={`df-legal-${number}`}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-navy-900/70 p-7 text-slate-300 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)] sm:p-9"
    >
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.14),transparent_65%)]" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-flame-500/15 text-flame-400 ring-1 ring-flame-500/25">
          {sectionIcons[number]}
        </div>
        <div className="min-w-0 flex-1">
          <h2 id={`df-legal-${number}`} className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {number}. {title}
          </h2>
          <div className="mt-6 space-y-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
