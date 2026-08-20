import Image from "next/image";
import React from "react";

import { cn } from "@/lib/utils";

export interface OWOLogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  width?: number | string;
  height?: number | string;
}

export function OWOLogo({
  className = "size-8",
  width = 36,
  height = 36,
}: OWOLogoProps) {
  const numWidth = typeof width === "number" ? width : parseInt(String(width), 10) || 36;
  const numHeight = typeof height === "number" ? height : parseInt(String(height), 10) || 36;

  return (
    <div className={cn("relative flex items-center justify-center shrink-0 overflow-hidden rounded-lg", className)}>
      <Image
        src="/OWO_logo/IMG_20260814_163705.png"
        alt="OnlyWayOnline Logo"
        width={numWidth}
        height={numHeight}
        className="size-full object-contain mix-blend-multiply dark:mix-blend-normal"
        priority
      />
    </div>
  );
}

export default OWOLogo;
