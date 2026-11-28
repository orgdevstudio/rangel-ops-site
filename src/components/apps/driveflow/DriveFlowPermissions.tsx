import Link from "next/link";
import { driveflowLanding } from "@/config/driveflow-landing";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { DfSection, SectionHeader } from "./ui";

export function DriveFlowPermissions() {
  const { permissions } = driveflowLanding;

  return (
    <DfSection tone="deep">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(47,91,255,0.2),transparent_65%)]" />

      <Reveal>
        <SectionHeader tone="deep" eyebrow={permissions.eyebrow} title={permissions.title} subtitle={permissions.subtitle} />
      </Reveal>

      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {permissions.items.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 120} className="list-none">
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-flame-500/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-flame-500/10 text-flame-400 ring-1 ring-flame-500/30">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-fog">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex justify-center">
        <Link
          href={permissions.linkHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-flame-400 underline-offset-4 transition-colors hover:text-flame-300 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-flame-300"
        >
          {permissions.linkLabel}
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      </Reveal>
    </DfSection>
  );
}
