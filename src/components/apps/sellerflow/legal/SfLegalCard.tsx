import { sectionIcons } from "@/app/aplicativos/[slug]/politica-de-privacidade/PrivacyCard";

/** Cartão numerado das páginas legais do SellerFlow (mesma API do PrivacyCard legado). */
export function SfLegalCard({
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
      aria-labelledby={`sf-legal-${number}`}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-sf-ink-900/80 p-7 text-stone-300 shadow-[0_24px_48px_-28px_rgba(0,0,0,0.8)] sm:p-9"
    >
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(239,83,88,0.2),transparent_65%)]" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sf-red-500/20 text-sf-red-300 ring-1 ring-sf-red-400/30">
          {sectionIcons[number]}
        </div>
        <div className="min-w-0 flex-1">
          <h2 id={`sf-legal-${number}`} className="font-sf-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            {number}. {title}
          </h2>
          <div className="mt-6 space-y-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
