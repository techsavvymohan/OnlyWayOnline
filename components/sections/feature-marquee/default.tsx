import {
  Blocks,
  Code2,
  Eye,
  FastForward,
  FileEdit,
  Globe,
  Languages,
  LayoutGrid,
  Lock,
  MonitorSmartphone,
  Moon,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Zap,
} from "lucide-react";
import React, { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Badge } from "../../ui/badge";
import { Marquee } from "../../ui/marquee";
import { Section } from "../../ui/section";

interface FeaturePillProps {
  icon: ReactNode;
  label: string;
  badge?: string;
}

const UPPER_ROW_FEATURES: FeaturePillProps[] = [
  {
    icon: <MonitorSmartphone className="size-5" />,
    label: "Responsive design",
  },
  {
    icon: <Moon className="size-5" />,
    label: "Light and dark mode",
  },
  {
    icon: <LayoutGrid className="size-5" />,
    label: "Easy to customize",
  },
  {
    icon: <Eye className="size-5" />,
    label: "Accessibility first",
  },
  {
    icon: <Search className="size-5" />,
    label: "SEO-optimized structure",
  },
  {
    icon: <Blocks className="size-5" />,
    label: "Modular design tokens",
  },
];

const LOWER_ROW_FEATURES: FeaturePillProps[] = [
  {
    icon: <Rocket className="size-5" />,
    label: "Production ready",
  },
  {
    icon: <Languages className="size-5" />,
    label: "Made for localisation",
  },
  {
    icon: <FileEdit className="size-5" />,
    label: "CMS friendly",
  },
  {
    icon: <FastForward className="size-5" />,
    label: "Top-level performance",
  },
  {
    icon: <ShieldCheck className="size-5" />,
    label: "Zero-trust security",
  },
  {
    icon: <Code2 className="size-5" />,
    label: "Full TypeScript support",
  },
];

function FeaturePillCard({ icon, label }: FeaturePillProps) {
  return (
    <div className="glass-1 hover:glass-2 group border-border/70 dark:border-border/20 hover:border-brand/40 relative flex shrink-0 items-center gap-3.5 rounded-2xl border px-6 py-3.5 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl dark:bg-card/40">
      <div className="bg-foreground/10 text-brand group-hover:bg-brand group-hover:text-brand-foreground flex size-10 items-center justify-center rounded-full transition-colors duration-300 shadow-inner">
        {icon}
      </div>
      <span className="text-foreground whitespace-nowrap text-sm font-semibold tracking-tight sm:text-base">
        {label}
      </span>
    </div>
  );
}

interface FeatureMarqueeProps {
  id?: string;
  badge?: ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export default function FeatureMarquee({
  id = "highlights",
  badge = (
    <Badge variant="outline" className="border-brand/40 text-brand">
      <Sparkles className="mr-1.5 size-3" /> Essential Standards & Features
    </Badge>
  ),
  title = "Built with every feature modern applications demand",
  description = "Crafted for speed, flexibility, and longevity across all screen sizes and localizations.",
  className,
}: FeatureMarqueeProps) {
  return (
    <Section id={id} className={cn("line-b relative overflow-hidden py-16 sm:py-24", className)}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-10">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          {badge}
          <h2 className="max-w-[700px] text-center text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="text-muted-foreground max-w-[580px] text-base sm:text-lg">
              {description}
            </p>
          )}
        </div>

        {/* Dual-Row Counter-Rotating Marquee */}
        <div className="fade-x relative flex w-full flex-col gap-4 overflow-hidden py-4">
          {/* Upper Row: Moves Right to Left (reverse = false) */}
          <Marquee reverse={false} pauseOnHover duration="30s" gap="1.5rem">
            {UPPER_ROW_FEATURES.map((feature) => (
              <FeaturePillCard key={feature.label} {...feature} />
            ))}
          </Marquee>

          {/* Lower Row: Moves Left to Right (reverse = true) */}
          <Marquee reverse={true} pauseOnHover duration="30s" gap="1.5rem">
            {LOWER_ROW_FEATURES.map((feature) => (
              <FeaturePillCard key={feature.label} {...feature} />
            ))}
          </Marquee>
        </div>
      </div>
    </Section>
  );
}
