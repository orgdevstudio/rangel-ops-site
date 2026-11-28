"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { PlayButton } from "./ui";

/** Barra de conversão fixa no mobile: aparece depois do hero e some no CTA final. */
export function BiliUpStickyCta({ href, label }: { href: string; label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-bu-hero]");
    const final = document.querySelector("[data-bu-final]");
    if (!hero || !final) return;
    let heroOut = false;
    let finalIn = false;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) heroOut = !entry.isIntersecting;
        if (entry.target === final) finalIn = entry.isIntersecting;
      }
      setVisible(heroOut && !finalIn);
    });
    observer.observe(hero);
    observer.observe(final);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-night-950/92 px-4 pt-3 backdrop-blur-md transition-transform duration-300 ease-out md:hidden",
        "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <PlayButton href={href} label={label} tone="violet" className="w-full" />
    </div>
  );
}
