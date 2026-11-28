import Link from "next/link";
import { homeCompany } from "@/config/home-company";
import { Reveal } from "./Reveal";

export function HomeFinalCta() {
  const { finalCta } = homeCompany;

  return (
    <section className="relative isolate overflow-hidden bg-[#0A1624] py-24 text-white lg:py-36">
      <div
        className="rh-drift pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden
      />
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
          {finalCta.eyebrow}
        </p>
        <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">{finalCta.subtitle}</p>
        <Link
          href={finalCta.buttonHref}
          className="mt-9 inline-flex items-center justify-center rounded-xl bg-white px-7 py-4 text-base font-bold text-ink shadow-lg shadow-black/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1624]"
        >
          {finalCta.buttonLabel}
        </Link>
      </Reveal>
    </section>
  );
}
