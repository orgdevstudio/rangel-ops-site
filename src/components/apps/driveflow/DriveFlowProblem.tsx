import { driveflowLanding } from "@/config/driveflow-landing";
import { Icon, type IconName } from "./icons";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

const icons: IconName[] = ["coin", "trend", "clock"];

export function DriveFlowProblem() {
  const { problem } = driveflowLanding;

  return (
    <DfSection tone="light">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeader align="left" eyebrow={problem.eyebrow} title={problem.title} />
            <div className="mt-8 rounded-2xl bg-navy-900 p-7 text-white shadow-[0_24px_48px_-24px_rgba(11,31,63,0.6)]">
              <p className="font-display text-xl font-extrabold leading-snug tracking-tight sm:text-2xl">
                {problem.featured.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fog sm:text-base">
                {problem.featured.description}
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="space-y-4 lg:col-span-7">
          {problem.items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 120}>
              <div className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_-20px_rgba(11,31,63,0.3)] transition-all duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-flame-700/30">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-flame-700/10 text-flame-700">
                  <Icon name={icons[index]} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-navy-900">{item.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </DfSection>
  );
}
