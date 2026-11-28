import { cn } from "@/lib/utils";

/** Moldura de celular para telas reais; não altera a proporção da captura. */
export function PhoneFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[465/1045] rounded-[2.3rem] bg-night-950 p-[6px] shadow-[0_40px_80px_-30px_rgba(46,16,120,0.7),0_16px_30px_-12px_rgba(0,0,0,0.45)] ring-1 ring-white/15",
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.95rem] bg-violet-50">{children}</div>
    </div>
  );
}
