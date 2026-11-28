import Link from "next/link";
import { dfDisplay } from "@/components/apps/driveflow/font";
import { Reveal } from "@/components/home/Reveal";
import { PageCta } from "@/components/pages/PageCta";
import { legalLanding, type LegalDocument } from "@/config/legal-landing";
import { cn } from "@/lib/utils";

type LegalPageShellProps = {
  document: LegalDocument;
};

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Páginas legais da RangelOps: claras, com índice lateral e leitura confortável. */
export function LegalPageShell({ document }: LegalPageShellProps) {
  const { cta } = document;
  // Os títulos do conteúdo já vêm numerados ("1. Aceitação..."); a numeração é mostrada à parte.
  const sections = document.sections.map((section, i) => ({
    ...section,
    title: section.title.replace(/^\d+\.\s*/, ""),
    id: `${i + 1}-${slugify(section.title.replace(/^\d+\.\s*/, ""))}`,
    number: String(i + 1).padStart(2, "0"),
  }));

  return (
    <div className={`${dfDisplay.variable} bg-white text-ink`}>
      <section className="relative isolate overflow-hidden bg-white" aria-label={document.title}>
        <div className="rh-dots pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div
          className="rh-drift pointer-events-none absolute -right-40 -top-44 -z-10 h-[520px] w-[520px] rounded-full bg-brand-100/70 blur-3xl"
          aria-hidden
        />
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-14 text-center sm:px-8 lg:pb-16 lg:pt-20">
          <p
            className="df-enter inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-sm backdrop-blur"
            style={{ ["--df-delay" as string]: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
            {document.eyebrow}
          </p>
          <h1
            className="df-enter font-display mx-auto mt-6 max-w-3xl text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            style={{ ["--df-delay" as string]: "80ms" }}
          >
            {document.title}
          </h1>
          <p
            className="df-enter mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
            style={{ ["--df-delay" as string]: "170ms" }}
          >
            {document.lead}
          </p>
          <p
            className="df-enter mt-5 inline-flex items-center gap-2 rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium text-slate-500"
            style={{ ["--df-delay" as string]: "240ms" }}
          >
            {document.updatedLabel}
          </p>
          <nav
            className="df-enter mt-8 flex flex-wrap items-center justify-center gap-2.5"
            aria-label="Documentos legais"
            style={{ ["--df-delay" as string]: "300ms" }}
          >
            {legalLanding.nav.map((item) => {
              const active = item.id === document.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ease-out",
                    active
                      ? "border-ink bg-ink text-white shadow-md shadow-ink/20"
                      : "border-ink/15 bg-white text-slate-600 hover:border-brand-500/50 hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Neste documento" className="sticky top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Neste documento</p>
              <ol className="mt-4 space-y-1 border-l border-ink/10">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-slate-500 transition-colors duration-200 hover:border-brand-500 hover:text-ink"
                    >
                      <span className="font-semibold tabular-nums text-brand-600">{s.number}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <Reveal className="lg:col-span-9">
            <article className="rounded-[28px] border border-ink/[0.07] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(11,31,63,0.35)] sm:p-10 lg:p-14">
              <div className="divide-y divide-ink/[0.07]">
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28 py-9 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-sm font-extrabold tabular-nums text-brand-600">
                        {section.number}
                      </span>
                      <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-5 space-y-4 sm:pl-9">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)} className="text-base leading-[1.75] text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <PageCta
        eyebrow="Contato"
        title={cta.title}
        subtitle={cta.subtitle}
        primaryLabel={cta.primaryLabel}
        primaryHref={cta.primaryHref}
        secondaryLabel={cta.secondaryLabel}
        secondaryHref={cta.secondaryHref}
      />
    </div>
  );
}
