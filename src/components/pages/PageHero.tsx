import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  accent?: string;
  titleAfter?: string;
  subtitle: string;
  children?: ReactNode;
};

/** Abertura das páginas institucionais: mesma linguagem da home (claro, pontilhado, brilho azul). */
export function PageHero({ eyebrow, title, accent, titleAfter, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-white" aria-label={eyebrow}>
      <div className="rh-dots pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="rh-drift pointer-events-none absolute -right-40 -top-44 -z-10 h-[560px] w-[560px] rounded-full bg-brand-100/70 blur-3xl"
        aria-hidden
      />
      <div
        className="rh-drift pointer-events-none absolute -left-44 bottom-[-12rem] -z-10 h-[460px] w-[460px] rounded-full bg-mist blur-3xl"
        aria-hidden
      />
      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-14 text-center sm:px-8 lg:pb-24 lg:pt-24">
        <p
          className="df-enter inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-sm backdrop-blur"
          style={{ ["--df-delay" as string]: "0ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
          {eyebrow}
        </p>
        <h1
          className="df-enter font-display mx-auto mt-6 max-w-4xl text-[2.5rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4rem]"
          style={{ ["--df-delay" as string]: "80ms" }}
        >
          {title}
          {accent && (
            <>
              {" "}
              <span className="bg-gradient-to-r from-brand-600 via-brand-400 to-brand-600 bg-clip-text text-transparent">
                {accent}
              </span>
            </>
          )}
          {titleAfter && <> {titleAfter}</>}
        </h1>
        <p
          className="df-enter mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
          style={{ ["--df-delay" as string]: "170ms" }}
        >
          {subtitle}
        </p>
        {children && (
          <div className="df-enter mt-12" style={{ ["--df-delay" as string]: "280ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
