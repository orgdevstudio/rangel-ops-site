"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import { biliupLanding } from "@/config/biliup-landing";
import { biliupMedia } from "@/config/biliup-media";
import { Reveal } from "./Reveal";
import { BuSection, SectionHeader } from "./ui";

export function BiliUpCertificate() {
  const { certificate } = biliupLanding;
  const img = biliupMedia.certificate;
  const tiltRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) scale(1.015)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };

  return (
    <BuSection id={certificate.id} tone="night" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_100%,rgba(124,58,237,0.45),transparent_70%),radial-gradient(ellipse_40%_30%_at_85%_10%,rgba(230,185,58,0.16),transparent_70%)]" />
      <div className="relative">
        <Reveal>
          <SectionHeader eyebrow={certificate.eyebrow} title={certificate.title} subtitle={certificate.text} tone="dark" />
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-4xl lg:mt-16">
          <div
            ref={tiltRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="relative rounded-[1.5rem] transition-transform duration-300 ease-out will-change-transform"
          >
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-gold-400/15 blur-3xl" />
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              aria-label={certificate.zoom}
              className="group relative block w-full overflow-hidden rounded-[1.5rem] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-gold-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1024px) 896px, 92vw"
                className="h-auto w-full"
              />
              <span aria-hidden className="bu-gold-sweep pointer-events-none absolute inset-0 opacity-60 motion-reduce:hidden" />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-night-950/85 px-4 py-2 text-sm font-bold text-white backdrop-blur transition-colors group-hover:bg-violet-600">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.3-4.3M11 8v6M8 11h6m7 0a10 10 0 11-20 0 10 10 0 0120 0z" />
                </svg>
                {certificate.zoom}
              </span>
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-violet-200/80">{certificate.caption}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <ul className="grid gap-4 sm:grid-cols-3">
            {certificate.points.map((point) => (
              <li key={point} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-[15px] leading-relaxed text-violet-50 backdrop-blur">
                <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-gold-400" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-violet-200/70">{certificate.note}</p>
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={certificate.title}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto max-h-[94vh] w-[min(96vw,1400px)] max-w-none overflow-auto rounded-2xl bg-transparent p-0 backdrop:bg-night-950/90 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-3 top-3 z-10 rounded-full bg-night-950/85 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20 hover:bg-violet-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            {certificate.close}
          </button>
          <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="96vw" className="h-auto w-full rounded-2xl" />
        </div>
      </dialog>
    </BuSection>
  );
}
