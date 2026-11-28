import { sectionIcons } from "@/app/aplicativos/[slug]/politica-de-privacidade/PrivacyCard";

/** Cartão numerado das páginas legais do BiliUp (mesma API do PrivacyCard legado). */
export function BuLegalCard({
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
      aria-labelledby={`bu-legal-${number}`}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-night-900/80 p-7 text-slate-300 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)] sm:p-9"
    >
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.2),transparent_65%)]" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/30">
          {sectionIcons[number]}
        </div>
        <div className="min-w-0 flex-1">
          <h2 id={`bu-legal-${number}`} className="font-bu-display text-xl tracking-tight text-white sm:text-2xl">
            {number}. {title}
          </h2>
          <div className="mt-6 space-y-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
