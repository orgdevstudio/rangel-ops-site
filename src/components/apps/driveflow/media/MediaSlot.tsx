import Image from "next/image";
import { cn } from "@/lib/utils";
import type { DriveflowMediaAsset } from "@/config/driveflow-media";
import { DeviceFrame } from "./DeviceFrame";

export type MediaSlotProps = {
  asset: DriveflowMediaAsset;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

/** Renderiza um asset do registry (driveflow-media.ts) dentro da moldura adequada. */
export function MediaSlot({ asset, priority = false, className, sizes }: MediaSlotProps) {
  const isPhone = asset.aspect === "phone";

  const media = asset.ready ? (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      className="h-auto w-full"
      sizes={sizes ?? (isPhone ? "(max-width: 768px) 70vw, 300px" : "(max-width: 1024px) 100vw, 520px")}
    />
  ) : (
    <div
      className={cn("flex w-full items-center justify-center bg-navy-900 p-6 text-center text-xs font-semibold uppercase tracking-widest text-fog", isPhone ? "aspect-[9/19]" : "aspect-[3/2]")}
      role="img"
      aria-label={asset.slotLabel}
    >
      {asset.slotLabel}
    </div>
  );

  return (
    <DeviceFrame variant={isPhone ? "phone" : "composition"} className={className}>
      {media}
    </DeviceFrame>
  );
}
