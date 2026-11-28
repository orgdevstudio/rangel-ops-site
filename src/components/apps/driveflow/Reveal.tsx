"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Atraso em ms — use para escalonar itens de uma lista. */
  delay?: number;
  as?: "div" | "li" | "article" | "ul";
};

/**
 * Entrada ao rolar: sobe + aparece uma única vez.
 * Sem JS o conteúdo fica visível (ver `.df-reveal` em globals.css);
 * respeita prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("df-reveal", shown && "is-in", className)}
      style={{ "--df-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
