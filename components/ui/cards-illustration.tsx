"use client";

import { CheckCircle2, GitBranch, GitCommit, GitPullRequest, Rocket } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

interface CardsIllustrationProps {
  className?: string;
  footerText?: string;
}

export function CardsIllustration({
  className,
  footerText = "OnlyWayOnline • info@onlywayonline.com",
}: CardsIllustrationProps) {
  return (
    <div
      className={cn(
        "group relative flex w-full max-w-[480px] flex-col items-center justify-center p-4 py-8",
        className,
      )}
    >
      {/* Background Ambient Radial Glow */}
      <div className="from-brand/30 via-brand/10 dark:from-brand/20 dark:via-brand/5 absolute top-1/2 left-1/2 h-[280px] w-[380px] -translate-x-1/2 -translate-y-1/2 scale-125 rounded-[50%] bg-radial from-10% via-40% to-transparent blur-3xl opacity-75" />

      {/* Stacked Cards Container */}
      <div className="relative z-10 flex w-full flex-col items-center">
        {/* Card 1: Top / Back Card */}
        <div className="glass-1 border-border/80 dark:border-border/20 relative w-[85%] rounded-2xl border p-4 shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-[0.98]">
          <div className="flex items-center gap-3.5">
            <div className="bg-foreground/10 text-brand flex size-10 shrink-0 items-center justify-center rounded-full shadow-inner">
              <GitBranch className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
                Sep 15 2025 12:34 PM
              </span>
              <span className="text-foreground text-sm font-semibold tracking-tight sm:text-base">
                Changes committed and pushed
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Middle Card */}
        <div className="glass-2 border-border/80 dark:border-border/20 relative -mt-6 w-[92%] rounded-2xl border p-4 shadow-xl backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.00]">
          <div className="flex items-center gap-3.5">
            <div className="bg-foreground/10 text-brand flex size-10 shrink-0 items-center justify-center rounded-full shadow-inner">
              <GitPullRequest className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-[11px] font-medium tracking-wide uppercase">
                Sep 20 2025 2:43 PM
              </span>
              <span className="text-foreground text-sm font-semibold tracking-tight sm:text-base">
                Pull Request #2121 merged
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Front / Main Card */}
        <div className="glass-3 border-border/90 dark:border-border/30 border-t-brand/40 relative -mt-6 w-full overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-2xl transition-all duration-500 group-hover:translate-y-1 group-hover:scale-[1.02]">
          <div className="flex items-center gap-3.5 p-5">
            <div className="bg-brand/15 border-brand/30 text-brand flex size-12 shrink-0 items-center justify-center rounded-full border shadow-md">
              <Rocket className="size-6 animate-pulse" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
                Aug 23 2025 6:34 PM
              </span>
              <span className="text-foreground text-base font-bold tracking-tight sm:text-lg">
                Deployed to production
              </span>
            </div>
          </div>

          {/* Sub-footer bar inside bottom card */}
          <div className="bg-foreground/5 border-border/40 text-muted-foreground flex items-center justify-between border-t px-5 py-2.5 font-mono text-xs">
            <span>{footerText}</span>
            <span className="bg-green-500/20 text-green-500 rounded-full px-2 py-0.5 text-[10px] font-bold">
              LIVE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardsIllustration;
