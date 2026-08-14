import { ArrowRightIcon } from "lucide-react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { Badge } from "../../ui/badge";
import Glow from "../../ui/glow";
import { LinkButton, type LinkButtonProps } from "../../ui/link-button";
import { Section } from "../../ui/section";
import TilesIllustration from "../../ui/tiles-illustration";

interface HeroButtonProps extends Omit<LinkButtonProps, "children"> {
  text: string;
}

interface HeroProps {
  title?: string;
  description?: string;
  badge?: ReactNode | false;
  buttons?: HeroButtonProps[] | false;
  illustration?: ReactNode | false;
  className?: string;
}

const DEFAULT_HERO_BUTTONS: HeroButtonProps[] = [
  {
    href: "#contact",
    text: "Discuss your project",
    variant: "default",
  },
  {
    href: "#services",
    text: "Explore our capabilities",
    variant: "glow",
  },
];

const DEFAULT_HERO_BADGE = (
  <Badge variant="outline" className="self-start border-[#2563EB]/40 bg-[#EFF6FF] text-[#2563EB] px-3.5 py-1 text-xs font-semibold shadow-xs">
    <span className="text-[#0F172A] font-medium">
      Only means Strategy · Way means Impact · Online means Growth
    </span>
    <a href="#about" className="flex items-center gap-1 font-bold text-[#2563EB] hover:underline ml-1">
      Learn more
      <ArrowRightIcon className="size-3" />
    </a>
  </Badge>
);

export default function Hero({
  title = "Your website should be more than online. It should move your business forward.",
  description = "OnlyWayOnline develops professional websites, SaaS products and e-commerce platforms for businesses that want a clearer message, a better user experience and a stronger technical foundation for growth.",
  badge = DEFAULT_HERO_BADGE,
  buttons = DEFAULT_HERO_BUTTONS,
  illustration = <TilesIllustration />,
  className,
}: HeroProps) {
  return (
    <Section
      className={cn(
        "fade-bottom overflow-hidden pb-12 sm:pb-16 md:pb-24 pt-8 sm:pt-14",
        className,
      )}
    >
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Text Content & Actions */}
          <div className="flex flex-col items-start gap-5 text-left lg:col-span-7 sm:gap-7">
            {badge !== false && badge}

            <h1 className="text-[#0F172A] dark:text-white relative z-10 inline-block text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl sm:leading-tight md:text-6xl md:leading-tight">
              {title}
            </h1>

            {/* Description text - Ultra crisp Deep Slate typography */}
            <p className="text-[#334155] dark:text-slate-200 relative z-10 max-w-[620px] text-base font-semibold leading-relaxed sm:text-xl">
              {description}
            </p>

            {/* Action buttons - Solid high-contrast CTAs */}
            {buttons !== false && buttons.length > 0 && (
              <div className="relative z-10 flex flex-wrap gap-4 pt-2">
                {buttons.map((button) => (
                  <LinkButton
                    key={`${button.href}-${button.text}`}
                    variant={button.variant || "default"}
                    size="lg"
                    href={button.href}
                    icon={button.icon}
                    iconRight={button.iconRight}
                  >
                    {button.text}
                  </LinkButton>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: TilesIllustration matching website palette */}
          {illustration !== false && (
            <div className="relative z-10 flex items-center justify-center lg:col-span-5 lg:justify-end">
              {illustration}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
