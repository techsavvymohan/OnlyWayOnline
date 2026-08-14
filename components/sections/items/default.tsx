import {
  Globe,
  Layers,
  MonitorSmartphone,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { ReactNode } from "react";

import { Badge } from "../../ui/badge";
import { Item, ItemDescription, ItemIcon, ItemTitle } from "../../ui/item";
import { Section } from "../../ui/section";

interface ItemProps {
  title: string;
  description: string;
  icon: ReactNode;
}

interface ItemsProps {
  id?: string;
  title?: string;
  badge?: ReactNode;
  description?: string;
  items?: ItemProps[] | false;
  className?: string;
}

const DEFAULT_ITEMS: ItemProps[] = [
  {
    title: "Business & Corporate Websites",
    description:
      "Explain what you do, who you help and why customers should choose you with clear user journeys and conversion structure.",
    icon: <Globe className="size-5 stroke-[1.5]" />,
  },
  {
    title: "SaaS Platforms & Web Apps",
    description:
      "Customer portals, dashboards, internal tools and MVPs built with reliable data handling, server components and scale.",
    icon: <Layers className="size-5 stroke-[1.5]" />,
  },
  {
    title: "E-Commerce Experiences",
    description:
      "Catalogue structure, product discovery, smooth checkout flows and operational integrations built to maximize sales.",
    icon: <ShoppingBag className="size-5 stroke-[1.5]" />,
  },
  {
    title: "Website Redesign & Modernization",
    description:
      "Transform outdated or slow websites into clean, modern assets that enhance credibility, user trust and conversion rates.",
    icon: <RefreshCw className="size-5 stroke-[1.5]" />,
  },
  {
    title: "Technical SEO Development",
    description:
      "Crawlable architecture, structured schema metadata, fast loading and page hierarchy baked in from day one.",
    icon: <Search className="size-5 stroke-[1.5]" />,
  },
  {
    title: "Security-Conscious Builds",
    description:
      "Responsible access control, input validation, automated SSL/TLS authentication and risk-reducing configurations.",
    icon: <ShieldCheck className="size-5 stroke-[1.5]" />,
  },
  {
    title: "Responsive & Mobile-First",
    description:
      "Tested user journeys, legible layouts and smooth micro-interactions across all relevant mobile and desktop screen sizes.",
    icon: <MonitorSmartphone className="size-5 stroke-[1.5]" />,
  },
  {
    title: "Continuous Improvement & Scale",
    description:
      "Post-launch bug fixes, updates, real-time performance monitoring and ongoing technical roadmap execution.",
    icon: <Rocket className="size-5 stroke-[1.5]" />,
  },
];

export default function Items({
  id = "services",
  badge = (
    <Badge variant="outline" className="border-brand/40 text-brand">
      <Sparkles className="mr-1.5 size-3" /> Core Capabilities
    </Badge>
  ),
  title = "Web development built for clarity, performance and growth",
  description = "Every capability is engineered to elevate your brand authority and deliver measurable business outcomes.",
  items = DEFAULT_ITEMS,
  className,
}: ItemsProps) {
  return (
    <Section id={id} className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-10 sm:gap-14">
        <div className="flex flex-col items-center gap-4 text-center">
          {badge}
          <h2 className="max-w-[720px] text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-muted-foreground max-w-[600px] text-base sm:text-lg">
              {description}
            </p>
          )}
        </div>

        {items !== false && items.length > 0 && (
          <div className="grid w-full auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {items.map((item) => (
              <Item key={item.title}>
                <div className="flex flex-col gap-3">
                  <ItemIcon>{item.icon}</ItemIcon>
                  <ItemTitle>{item.title}</ItemTitle>
                </div>
                <ItemDescription>{item.description}</ItemDescription>
              </Item>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
