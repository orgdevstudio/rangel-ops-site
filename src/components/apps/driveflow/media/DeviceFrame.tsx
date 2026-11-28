import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type DeviceFrameProps = {
  variant?: "phone" | "landscape" | "composition";
  children: ReactNode;
  className?: string;
};

/** Moldura de aparelho (celular) ou painel arredondado para composições. */
export function DeviceFrame({ variant = "composition", children, className }: DeviceFrameProps) {
  if (variant === "phone") {
    return (
      <div
        className={cn(
          "relative mx-auto w-full max-w-[280px] rounded-[2.2rem] border border-white/15 bg-navy-800 p-2 sm:max-w-[300px]",
          "shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]",
          className
        )}
      >
        <div className="overflow-hidden rounded-[1.75rem] bg-[#0a1424] ring-1 ring-black/40">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-navy-800 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      {children}
    </div>
  );
}
