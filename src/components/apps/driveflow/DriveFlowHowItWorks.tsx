import { driveflowLanding } from "@/config/driveflow-landing";
import { PlayButton } from "./DriveFlowPlayButton";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

export function DriveFlowHowItWorks({ googlePlayUrl }: { googlePlayUrl: string }) {
  const { howItWorks, hero } = driveflowLanding;

  return (
    <DfSection tone="mist" id={howItWorks.id}>
      <Reveal>
        <SectionHeader eyebrow={howItWorks.eyebrow} title={howItWorks.title} subtitle={howItWorks.subtitle} />
      </Reveal>

      <ol className="mt-14 grid gap-5 md:grid-cols-3">
        {howItWorks.steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 120} className="list-none">
            <div className="relative h-full overflow-hidden rounded-3xl bg-white p-8 shadow-[0_20px_40px_-24px_rgba(11,31,63,0.35)] ring-1 ring-slate-200">
              <span aria-hidden className="absolute right-6 -top-2 font-display text-[6rem] font-extrabold leading-none text-navy-900/[0.05]">
                {index + 1}
              </span>
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-display text-base font-extrabold text-flame-400">
                {index + 1}
              </span>
              <h3 className="relative mt-6 font-display text-xl font-bold tracking-tight text-navy-900">{step.title}</h3>
              <p className="relative mt-2 text-base leading-relaxed text-slate-600">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12 flex justify-center">
        <PlayButton href={googlePlayUrl} label={hero.primaryCta} tone="light" />
      </Reveal>
    </DfSection>
  );
}
