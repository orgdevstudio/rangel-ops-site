import Image from "next/image";
import { biliupLanding } from "@/config/biliup-landing";
import { biliupMedia } from "@/config/biliup-media";
import { LightOnView } from "./LightOnView";
import { Reveal } from "./Reveal";
import { BuSection, SectionHeader } from "./ui";

export function BiliUpStory() {
  const { story } = biliupLanding;
  const img = biliupMedia.mascotNight;

  return (
    <BuSection id={story.id} tone="lavender" className="pt-16 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeader align="left" eyebrow={story.eyebrow} title={story.title} subtitle={story.lead} />
          </Reveal>
          <ul className="mt-10 space-y-4">
            {story.points.map((point, i) => (
              <Reveal as="li" key={point.title} delay={i * 90}>
                <div className="flex gap-4 rounded-2xl border border-violet-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(76,29,149,0.05)]">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 font-bu-display text-violet-700">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bu-display text-lg text-night-900">{point.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal>
          <LightOnView className="relative mx-auto w-full max-w-md">
            <div className="relative overflow-hidden rounded-[2rem] bg-night-950 shadow-[0_40px_80px_-36px_rgba(46,16,120,0.75)] ring-1 ring-violet-900/20">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 420px, 90vw"
                className="bu-light-img h-auto w-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night-950/90 to-transparent p-6 pt-20">
                <span className="relative block h-7 font-bu-display text-lg text-white">
                  <span className="bu-light-label bu-light-label-dark absolute inset-0">{story.imageLabelDark}</span>
                  <span className="bu-light-label bu-light-label-lit absolute inset-0 text-violet-200">{story.imageLabelLit}</span>
                </span>
              </div>
            </div>
          </LightOnView>
        </Reveal>
      </div>

      <Reveal className="mt-16 lg:mt-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-700 p-8 text-white shadow-[0_30px_60px_-30px_rgba(76,29,149,0.7)] sm:p-12">
          <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-fuchsia-400/25 blur-3xl" />
          <h3 className="relative max-w-2xl font-bu-display text-2xl leading-tight sm:text-4xl">{story.resolve.title}</h3>
          <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-violet-100">{story.resolve.text}</p>
        </div>
      </Reveal>
    </BuSection>
  );
}
