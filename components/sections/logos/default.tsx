import { ReactNode } from "react";

import Figma from "../../logos/figma";
import GitHub from "../../logos/github";
import LaunchUi from "../../logos/launch-ui";
import ReactLogo from "../../logos/react";
import ShadcnUi from "../../logos/shadcn-ui";
import Tailwind from "../../logos/tailwind";
import TypeScript from "../../logos/typescript";
import { Badge } from "../../ui/badge";
import Logo from "../../ui/logo";
import { Marquee } from "../../ui/marquee";
import { Section } from "../../ui/section";

interface LogosProps {
  title?: string;
  badge?: ReactNode | false;
  logos?: ReactNode[] | false;
  className?: string;
}

export default function Logos({
  title = "Built with industry-standard technologies and modern web architecture",
  badge = (
    <Badge variant="outline" className="border-brand/30 text-brand">
      Full-Stack & Technical SEO Foundation
    </Badge>
  ),
  logos = [
    <Logo key="figma" image={Figma} name="Figma" badge="UI/UX" />,
    <Logo key="react" image={ReactLogo} name="React 19" badge="Modern" />,
    <Logo key="typescript" image={TypeScript} name="TypeScript" badge="Type-Safe" />,
    <Logo key="shadcn" image={ShadcnUi} name="Shadcn/ui" badge="Accessible" />,
    <Logo key="tailwind" image={Tailwind} name="Tailwind CSS" badge="v4.0" />,
    <Logo key="launch-ui" image={LaunchUi} name="Launch UI" badge="Pro Components" />,
    <Logo key="github" image={GitHub} name="GitHub" badge="CI/CD" />,
  ],
  className,
}: LogosProps) {
  return (
    <Section className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          {badge !== false && badge}
          <h2 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase sm:text-base">
            {title}
          </h2>
        </div>

        {logos !== false && logos.length > 0 && (
          <div className="fade-x relative w-full overflow-hidden py-4">
            <Marquee pauseOnHover duration="25s" gap="3rem">
              {logos}
            </Marquee>
          </div>
        )}
      </div>
    </Section>
  );
}
