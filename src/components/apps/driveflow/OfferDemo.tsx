import Image from "next/image";
import type { CSSProperties } from "react";
import { driveflowMedia } from "@/config/driveflow-media";
import { cn } from "@/lib/utils";

type Tone = "go" | "maybe" | "stop";

type Scene = {
  tone: Tone;
  platform: string;
  verdict: string;
  hint: string;
  value: string;
  distance: string;
  time: string;
};

/**
 * Os três indicadores são os do app real (capturas oficiais). O cartão da oferta
 * repete os mesmos valores que aparecem em cada indicador.
 */
const scenes: Scene[] = [
  { tone: "go", platform: "Uber", verdict: "Vale a pena", hint: "Atende aos seus requisitos", value: "R$ 12,07", distance: "5,2 km", time: "18 min" },
  { tone: "maybe", platform: "Uber", verdict: "Atenção", hint: "Algum indicador abaixo do ideal", value: "R$ 8,01", distance: "5,4 km", time: "13 min" },
  { tone: "stop", platform: "99", verdict: "Não vale a pena", hint: "Não atende aos seus critérios", value: "R$ 72,40", distance: "71,0 km", time: "47 min" },
];

const toneStyles: Record<Tone, { halo: string; pill: string; dot: string }> = {
  go: { halo: "bg-go", pill: "border-go/60 bg-go/15 text-go", dot: "bg-go" },
  maybe: { halo: "bg-[#ff9d2e]", pill: "border-[#ff9d2e]/60 bg-[#ff9d2e]/15 text-[#ffb35c]", dot: "bg-[#ff9d2e]" },
  stop: { halo: "bg-stop", pill: "border-stop/60 bg-stop/15 text-[#ff8782]", dot: "bg-stop" },
};

function SceneLayer({ scene, index }: { scene: Scene; index: number }) {
  const t = toneStyles[scene.tone];
  const overlay = driveflowMedia.overlays[scene.tone];

  return (
    <div className="df-verdict absolute inset-0" style={{ "--df-d": `${index * 3.2}s` } as CSSProperties}>
      {/* Indicador real do app, caindo sobre a oferta */}
      <div className="absolute inset-x-2.5 top-10">
        <div aria-hidden className={cn("df-halo absolute inset-x-6 -bottom-2 top-2 rounded-full opacity-50 blur-2xl", t.halo)} />
        <Image
          src={overlay.src}
          alt=""
          width={overlay.width}
          height={overlay.height}
          sizes="260px"
          className="df-drop relative h-auto w-full drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
        />
        <div className="df-pill mx-auto mt-2.5 flex w-fit flex-col items-center gap-1 rounded-2xl bg-[#081326]/80 px-4 py-2 backdrop-blur-sm">
          <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em]", t.pill)}>
            <span className={cn("h-1.5 w-1.5 rounded-full", t.dot)} aria-hidden />
            {scene.verdict}
          </span>
          <span className="text-[9px] font-medium text-slate-300/80">{scene.hint}</span>
        </div>
      </div>

      {/* Chip "analisando" e a oferta de corrida */}
      <div className="df-chip absolute inset-x-0 bottom-[172px] flex justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-flame-500 px-3 py-1 text-[10px] font-bold text-navy-950 shadow-lg">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-navy-950" aria-hidden />
          Analisando a oferta…
        </span>
      </div>

      <div className="df-offer absolute inset-x-2.5 bottom-3">
        <div className="relative overflow-hidden rounded-2xl bg-white p-3.5 text-navy-900 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold text-slate-500">Nova oferta · {scene.platform}</p>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-600">0:12</span>
          </div>
          <p className="mt-0.5 font-display text-[26px] font-extrabold leading-none tracking-tight">{scene.value}</p>
          <p className="mt-1 text-[10px] text-slate-500">
            {scene.time} · {scene.distance}
          </p>
          <div className="mt-2.5 rounded-lg bg-navy-900 py-2 text-center text-[11px] font-bold text-white">Aceitar</div>
          <div aria-hidden className="df-scan pointer-events-none absolute inset-x-0 h-10 -translate-y-full bg-gradient-to-t from-flame-500/35 to-transparent">
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-flame-500 shadow-[0_0_12px_2px_rgba(255,122,26,0.8)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mapa noturno em SVG: ruas, quadras, rota animada e posição do motorista. */
function NightMap() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 640"
      preserveAspectRatio="xMidYMid slice"
      className="df-pan absolute left-0 top-0 h-[116%] w-full"
    >
      <defs>
        <linearGradient id="df-map-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c1c36" />
          <stop offset="1" stopColor="#081326" />
        </linearGradient>
        <filter id="df-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect width="300" height="640" fill="url(#df-map-bg)" />

      {/* quadras */}
      <g fill="rgba(148,163,184,0.055)">
        <rect x="14" y="30" width="74" height="58" rx="6" />
        <rect x="104" y="22" width="62" height="74" rx="6" />
        <rect x="190" y="40" width="86" height="52" rx="6" />
        <rect x="14" y="116" width="52" height="86" rx="6" />
        <rect x="222" y="118" width="62" height="64" rx="6" />
        <rect x="14" y="244" width="86" height="66" rx="6" />
        <rect x="132" y="250" width="58" height="92" rx="6" />
        <rect x="224" y="226" width="58" height="78" rx="6" />
        <rect x="14" y="346" width="60" height="96" rx="6" />
        <rect x="104" y="378" width="84" height="58" rx="6" />
        <rect x="214" y="352" width="70" height="92" rx="6" />
        <rect x="14" y="474" width="92" height="70" rx="6" />
        <rect x="136" y="468" width="60" height="86" rx="6" />
        <rect x="226" y="480" width="58" height="64" rx="6" />
        <rect x="14" y="570" width="70" height="60" rx="6" />
        <rect x="110" y="580" width="80" height="50" rx="6" />
      </g>
      <rect x="104" y="116" width="106" height="110" rx="10" fill="rgba(47,210,122,0.07)" />

      {/* ruas */}
      <g fill="none" stroke="rgba(148,163,184,0.2)" strokeLinecap="round">
        <path d="M-10 100 H310" strokeWidth="9" />
        <path d="M-10 214 H310" strokeWidth="6" />
        <path d="M-10 330 H310" strokeWidth="9" />
        <path d="M-10 458 H310" strokeWidth="6" />
        <path d="M-10 556 H310" strokeWidth="9" />
        <path d="M96 -10 V650" strokeWidth="9" />
        <path d="M200 -10 V650" strokeWidth="6" />
        <path d="M70 -10 V650" strokeWidth="3" />
        <path d="M-10 640 C 80 560, 180 470, 310 300" strokeWidth="5" />
      </g>

      {/* rota: brilho + traço base + fluxo animado */}
      <path d="M96 640 V556 H200 V330 H96 V214 H200 V100" fill="none" stroke="#ff7a1a" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" opacity="0.55" filter="url(#df-glow)" />
      <path d="M96 640 V556 H200 V330 H96 V214 H200 V100" fill="none" stroke="#ff7a1a" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      <path className="df-route" d="M96 640 V556 H200 V330 H96 V214 H200 V100" fill="none" stroke="#ffd9bd" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      {/* motorista */}
      <g>
        <circle className="df-pulse" cx="96" cy="556" r="9" fill="rgba(255,122,26,0.5)" />
        <circle cx="96" cy="556" r="6.5" fill="#fff" />
        <circle cx="96" cy="556" r="3.6" fill="#ff7a1a" />
      </g>
      {/* destino */}
      <g>
        <circle cx="200" cy="100" r="9" fill="rgba(255,255,255,0.14)" />
        <circle cx="200" cy="100" r="4.5" fill="#fff" />
      </g>
    </svg>
  );
}

/** Mockup em CSS puro: mapa noturno + oferta + indicador real alternando entre os três resultados. */
export function OfferDemo({ caption }: { caption: string }) {
  return (
    <figure className="relative mx-auto w-full max-w-[340px]">
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.3),rgba(47,91,255,0.16)_45%,transparent_70%)] blur-2xl" />
      <div aria-hidden className="df-ring absolute left-1/2 top-1/2 -z-10 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-flame-400/30" />

      <div
        role="img"
        aria-label="Simulação do DriveFlow: sobre a oferta de corrida, o indicador alterna entre verde (vale a pena), amarelo (atenção) e vermelho (não vale a pena)"
        className="df-hover relative rounded-[2.7rem] border border-white/20 bg-gradient-to-b from-navy-700 to-navy-800 p-2.5 shadow-[0_44px_90px_-24px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.12)]"
      >
        {/* botões laterais */}
        <span aria-hidden className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-navy-700" />
        <span aria-hidden className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-navy-700" />
        <span aria-hidden className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-navy-700" />

        <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.2rem] bg-[#081326] ring-1 ring-black/60">
          <NightMap />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,19,38,0.7),transparent_22%,transparent_70%,rgba(8,19,38,0.75))]" />

          {/* barra de status */}
          <div aria-hidden className="absolute inset-x-5 top-3 flex items-center justify-between text-[9px] font-semibold text-white/80">
            <span>16:33</span>
            <span className="absolute left-1/2 top-0 h-[18px] w-16 -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-3 rounded-[2px] bg-white/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            </span>
          </div>

          <div className="absolute inset-0">
            {scenes.map((scene, i) => (
              <SceneLayer key={scene.tone} scene={scene} index={i} />
            ))}
          </div>

          {/* reflexo do vidro */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07),transparent_28%)]" />
        </div>
      </div>

      <Chip className="-left-4 top-[52%] lg:-left-16">Seus critérios</Chip>
      <Chip className="-right-4 top-[34%] [animation-delay:-3s] lg:-right-14">Antes do aceite</Chip>

      <figcaption className="mt-5 text-center text-xs text-fog">{caption}</figcaption>
    </figure>
  );
}

function Chip({ className, children }: { className?: string; children: string }) {
  return (
    <div
      className={cn(
        "df-float absolute hidden items-center gap-2 rounded-full border border-white/15 bg-navy-800/90 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur sm:flex",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-flame-400" aria-hidden />
      {children}
    </div>
  );
}
