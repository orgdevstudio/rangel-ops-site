"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Marca o bloco como "aceso" (bu-lit) quando entra na tela; usado no mascote. */
export function LightOnView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn(lit && "bu-lit", className)}>
      {children}
    </div>
  );
}
