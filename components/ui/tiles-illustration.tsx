"use client";

import {
  Code2,
  Figma,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

import FigmaLogo from "../logos/figma";
import ReactLogo from "../logos/react";
import TailwindLogo from "../logos/tailwind";
import TypeScriptLogo from "../logos/typescript";

interface TileProps {
  icon: React.ReactNode;
  className?: string;
  delay?: string;
  glow?: boolean;
}

function TileCard({ icon, className, delay = "0s", glow = false }: TileProps) {
  return (
    <div
      style={{ animationDelay: delay }}
      className={cn(
        "group relative flex size-16 sm:size-20 lg:size-24 items-center justify-center rounded-2xl border border-[#E2E8F0] dark:border-white/10 bg-white/85 dark:bg-[#111C30]/85 p-3.5 shadow-[0_8px_25px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:-translate-y-2 hover:bg-[#EFF6FF] hover:border-[#2563EB]/50 hover:shadow-[0_14px_35px_rgba(37,99,235,0.18)] animate-float",
        glow && "border-[#2563EB]/40 shadow-[0_0_25px_-4px_rgba(37,99,235,0.25)]",
        className,
      )}
    >
      <div className="text-[#2563EB] dark:text-[#38BDF8] group-hover:text-[#1D4ED8] flex size-full items-center justify-center transition-colors duration-300">
        {icon}
      </div>

      {/* Subtle inner tile shine */}
      <div className="from-[#2563EB]/10 pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-br to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

export function TilesIllustration({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden py-6 sm:py-10",
        className,
      )}
    >
      {/* Background Ambient Radial Light Blue Glow */}
      <div className="from-[#2563EB]/25 via-[#0EA5E9]/12 dark:from-[#2563EB]/20 dark:via-[#0EA5E9]/5 absolute top-1/2 left-1/2 h-[350px] w-[600px] -translate-x-1/2 -translate-y-1/2 scale-125 rounded-[50%] bg-radial from-10% via-40% to-transparent blur-3xl opacity-80 sm:h-[450px] sm:w-[800px]" />

      {/* Floating Tiles Grid Container */}
      <div className="relative z-10 grid grid-cols-4 items-center justify-center gap-3 sm:grid-cols-5 sm:gap-6 lg:gap-7">
        {/* Row 1 */}
        <TileCard
          icon={<TailwindLogo className="size-8 sm:size-10 text-[#0EA5E9]" />}
          delay="0s"
          glow
          className="col-span-1"
        />

        <TileCard
          icon={<ReactLogo className="size-8 sm:size-10 text-[#2563EB]" />}
          delay="0.6s"
          glow
          className="col-span-1 -translate-y-4"
        />

        <TileCard
          icon={<Code2 className="size-7 sm:size-9 text-[#2563EB]" />}
          delay="1.2s"
          className="col-span-1 translate-y-3"
        />

        <TileCard
          icon={<FigmaLogo className="size-8 sm:size-10 text-[#0EA5E9]" />}
          delay="1.8s"
          glow
          className="col-span-1 -translate-y-2"
        />

        {/* Row 2 */}
        <TileCard
          icon={<TypeScriptLogo className="size-8 sm:size-10 text-[#2563EB]" />}
          delay="0.4s"
          glow
          className="hidden sm:flex col-span-1 translate-y-4"
        />

        <TileCard
          icon={<Rocket className="size-7 sm:size-9 text-[#2563EB]" />}
          delay="1s"
          className="col-span-1 -translate-y-3"
        />

        <TileCard
          icon={<Zap className="size-7 sm:size-9 text-[#0EA5E9]" />}
          delay="1.5s"
          glow
          className="col-span-1 translate-y-2"
        />

        <TileCard
          icon={<Globe className="size-7 sm:size-9 text-[#2563EB]" />}
          delay="2s"
          className="col-span-1 -translate-y-5"
        />
      </div>
    </div>
  );
}

export default TilesIllustration;
