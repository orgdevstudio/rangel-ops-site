import { homeCompany } from "@/config/home-company";
import { Reveal } from "./Reveal";

const icons = [
  <path key="a" strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3M3 12h3m12 0h3M7 7l-1-1m12 0l-1 1m0 10l1 1M6 18l1-1M12 8a4 4 0 100 8 4 4 0 000-8z" />,
  <path key="b" strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.5h6v-1.5M12 18.75V21M7.5 3h9A1.5 1.5 0 0118 4.5v10.5a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 016 15V4.5A1.5 1.5 0 017.5 3z" />,
  <path key="c" strokeLinecap="round" strokeLinejoin="round" d="M12 3l7.5 3v5.25c0 4.5-3.1 8.2-7.5 9.75-4.4-1.55-7.5-5.25-7.5-9.75V6L12 3zm-2.5 9l2 2 3.5-4" />,
  <path key="d" strokeLinecap="round" strokeLinejoin="round" d="M4 16l5-5 4 4 7-8m0 0h-5m5 0v5" />,
];

export function HomeAbout() {
  const { about } = homeCompany;

  return (
    <section id={about.id} className="scroll-mt-24 bg-mist py-24 lg:py-36">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
            {about.eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            {about.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">{about.text}</p>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {about.principles.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <div className="group h-full rounded-3xl border border-ink/[0.07] bg-white p-7 shadow-[0_1px_2px_rgba(11,31,63,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-[0_24px_40px_-24px_rgba(21,101,216,0.35)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24" aria-hidden>
                    {icons[i % icons.length]}
                  </svg>
                </span>
                <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
