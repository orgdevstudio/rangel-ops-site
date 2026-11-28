import Image from "next/image";
import { driveflowLanding } from "@/config/driveflow-landing";
import { driveflowMedia, type DriveflowMediaAsset } from "@/config/driveflow-media";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";
import { Accent, DfSection, SectionHeader } from "./ui";

function Visual({ asset, muted }: { asset: DriveflowMediaAsset; muted?: boolean }) {
  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      sizes="(max-width: 1024px) 100vw, 380px"
      className={cn("aspect-[3/2] w-full rounded-2xl object-cover", muted && "grayscale-[0.85] brightness-90")}
    />
  );
}

export function DriveFlowTransformation() {
  const { transformation: t } = driveflowLanding;
  const media = driveflowMedia.transformation;
  const [titleStart, titleEnd = ""] = t.title.split(t.titleAccent);

  return (
    <DfSection tone="dark">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,122,26,0.14),transparent_65%)]" />

      <Reveal>
        <SectionHeader
          tone="dark"
          eyebrow={t.eyebrow}
          title={<>{titleStart}<Accent tone="dark">{t.titleAccent}</Accent>{titleEnd}</>}
          subtitle={t.subtitle}
        />
      </Reveal>

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[1fr_1.12fr_1fr] lg:gap-6">
        <Reveal className="h-full">
          <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-fog">{t.before.label}</span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{t.before.title}</h3>
            <div className="mt-4"><Visual asset={media.before} muted /></div>
            <ul className="mt-5 space-y-3">
              {t.before.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-fog">
                  <Icon name="x" className="mt-0.5 h-4 w-4 shrink-0 text-stop" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={120} className="h-full">
          <article className="relative flex h-full flex-col rounded-3xl border border-flame-500/50 bg-navy-800 p-5 shadow-[0_0_80px_-24px_rgba(255,122,26,0.5)]">
            <span className="w-fit rounded-full bg-flame-500 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-950">{t.bridge.label}</span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{t.bridge.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fog">{t.bridge.description}</p>
            <div className="mt-5"><Visual asset={media.bridge} /></div>
          </article>
        </Reveal>

        <Reveal delay={240} className="h-full">
          <article className="flex h-full flex-col rounded-3xl border border-go/30 bg-white/[0.03] p-5">
            <span className="w-fit rounded-full bg-go/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-go">{t.after.label}</span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{t.after.title}</h3>
            <div className="mt-4"><Visual asset={media.after} /></div>
            <ul className="mt-5 space-y-3">
              {t.after.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-200">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-go" />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </DfSection>
  );
}
