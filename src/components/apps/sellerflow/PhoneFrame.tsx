import { cn } from "@/lib/utils";

/** Moldura de celular para capturas reais; não altera a proporção da imagem. */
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
        "relative aspect-[470/1024] rounded-[2.2rem] bg-sf-ink-950 p-[6px] shadow-[0_44px_80px_-34px_rgba(120,10,16,0.75),0_18px_34px_-14px_rgba(0,0,0,0.5)] ring-1 ring-white/15",
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-white">{children}</div>
    </div>
  );
}
