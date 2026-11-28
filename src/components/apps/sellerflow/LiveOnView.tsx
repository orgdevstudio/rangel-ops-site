"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Marca o bloco como "ao vivo" (sf-live) ao entrar na tela; dispara as barras do extrato. */
export function LiveOnView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn(live && "sf-live", className)}>
      {children}
    </div>
  );
}
