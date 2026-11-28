import { driveflowLanding } from "@/config/driveflow-landing";
import { driveflowMedia } from "@/config/driveflow-media";
import { MediaSlot } from "./media";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

export function DriveFlowCriteria() {
  const { criteria } = driveflowLanding;

  return (
    <DfSection tone="light">
      <Reveal>
        <SectionHeader eyebrow={criteria.eyebrow} title={criteria.title} subtitle={criteria.subtitle} />
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {criteria.items.map((item, index) => (
          <Reveal key={item.mediaKey} delay={index * 140} className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-900 px-8 pt-9 text-white shadow-[0_30px_60px_-30px_rgba(11,31,63,0.7)]">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.22),transparent_65%)]" />
              <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-flame-400">{item.eyebrow}</p>
              <h3 className="relative mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight">{item.title}</h3>
              <p className="relative mt-3 max-w-md text-base leading-relaxed text-fog">{item.description}</p>
              <div className="relative mt-8 max-h-[380px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_72%,transparent)]">
                <MediaSlot asset={driveflowMedia.criteria[item.mediaKey]} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </DfSection>
  );
}
