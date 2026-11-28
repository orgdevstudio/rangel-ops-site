import Image from "next/image";
import Link from "next/link";
import { dfDisplay } from "@/components/apps/driveflow/font";
import { Reveal } from "@/components/home/Reveal";
import { ContactForm } from "@/components/contato/ContactForm";
import { contatoLanding } from "@/config/contato-landing";
import { getAppTheme } from "@/config/home-company";
import { listedApps } from "@/lib/apps";

export default function ContatoPage() {
  const { hero, email, responseTime, appsHelp } = contatoLanding;

  return (
    <div className={`${dfDisplay.variable} bg-white text-ink`}>
      <section className="relative isolate overflow-hidden bg-white" aria-label="Contato">
        <div className="rh-dots pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div
          className="rh-drift pointer-events-none absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-brand-100/70 blur-3xl"
          aria-hidden
        />
        <div
          className="rh-drift pointer-events-none absolute -bottom-52 -left-40 -z-10 h-[480px] w-[480px] rounded-full bg-mist blur-3xl"
          aria-hidden
        />

        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 pb-24 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-24">
          <div className="min-w-0 lg:col-span-5">
            <p
              className="df-enter inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 shadow-sm backdrop-blur"
              style={{ ["--df-delay" as string]: "0ms" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
              {hero.eyebrow}
            </p>
            <h1
              className="df-enter font-display mt-6 text-[2.5rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-5xl xl:text-6xl"
              style={{ ["--df-delay" as string]: "80ms" }}
            >
              {hero.title}{" "}
              <span className="bg-gradient-to-r from-brand-600 via-brand-400 to-brand-600 bg-clip-text text-transparent">
                {hero.accent}
              </span>
            </h1>
            <p
              className="df-enter mt-6 max-w-md text-lg leading-relaxed text-slate-600"
              style={{ ["--df-delay" as string]: "170ms" }}
            >
              {hero.subtitle}
            </p>

            <ul
              className="df-enter mt-10 space-y-4"
              style={{ ["--df-delay" as string]: "260ms" }}
            >
              <li>
                <a
                  href={`mailto:${email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-ink/[0.08] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,63,0.04)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-500/30 hover:shadow-[0_20px_40px_-26px_rgba(21,101,216,0.45)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5l9 6 9-6M4.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11A1.5 1.5 0 014.5 5z" />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      E-mail
                    </span>
                    <span className="block truncate text-[15px] font-semibold text-ink">{email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4 rounded-2xl border border-ink/[0.08] bg-white p-4 shadow-[0_1px_2px_rgba(11,31,63,0.04)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m5-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Prazo
                  </span>
                  <span className="block text-[15px] font-semibold text-ink">{responseTime}</span>
                </span>
              </li>
            </ul>

            <div className="df-enter mt-10" style={{ ["--df-delay" as string]: "350ms" }}>
              <p className="text-sm font-semibold text-ink">{appsHelp.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{appsHelp.text}</p>
              <ul className="mt-4 flex gap-3">
                {listedApps.map((app) => {
                  const theme = getAppTheme(app.slug);
                  const icon = theme.icon ?? app.icon;
                  return (
                    <li key={app.id}>
                      <Link
                        href={app.href ?? "/aplicativos"}
                        aria-label={`Página do ${app.name}`}
                        title={app.name}
                        className="relative block h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
                        style={{ boxShadow: `0 14px 26px -12px ${theme.glow}` }}
                      >
                        {icon && <Image src={icon} alt="" fill sizes="48px" className="object-cover" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <div className="rounded-[32px] border border-ink/[0.08] bg-white p-7 shadow-[0_40px_80px_-40px_rgba(11,31,63,0.45)] sm:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
