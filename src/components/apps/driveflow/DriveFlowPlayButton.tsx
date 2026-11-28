import { cn } from "@/lib/utils";

const GooglePlayIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden>
    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.302 2.302-8.636-8.634z" />
  </svg>
);

type PlayButtonProps = {
  href: string;
  label: string;
  /** "dark": sobre fundo azul-marinho · "light": sobre fundo claro */
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
};

/** CTA principal da landing (laranja). Sheen no hover; sem animação com reduced-motion. */
export function PlayButton({
  href,
  label,
  tone = "dark",
  size = "md",
  className,
}: PlayButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl font-bold",
        "shadow-[0_10px_30px_-10px_rgba(255,122,26,0.65)] transition-all duration-300 ease-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0",
        size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3.5 text-base",
        tone === "dark"
          ? "bg-flame-500 text-navy-950 hover:bg-flame-400 focus-visible:ring-flame-300 focus-visible:ring-offset-navy-950"
          : "bg-flame-700 text-white hover:bg-flame-800 focus-visible:ring-flame-700 focus-visible:ring-offset-white",
        className
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] bg-white/30 motion-safe:group-hover:animate-[df-sheen_0.9s_ease]"
      />
      <GooglePlayIcon />
      <span className="relative">{label}</span>
    </a>
  );
}
