import Image from "next/image";
import React from "react";

import { cn } from "@/lib/utils";

export interface OWOLogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export function OWOLogo({
  className = "size-8",
  width = 36,
  height = 36,
}: OWOLogoProps) {
  return (
    <div className={cn("relative flex items-center justify-center shrink-0 overflow-hidden rounded-lg", className)}>
      <Image
        src="/OWO_logo/IMG_20260814_163705.png"
        alt="OnlyWayOnline Logo"
        width={width}
        height={height}
        className="size-full object-contain mix-blend-multiply dark:mix-blend-normal"
        priority
      />
    </div>
  );
}

export default OWOLogo;
