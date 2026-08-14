import { Globe, Layers, ShoppingBag } from "lucide-react";

import { cn } from "@/lib/utils";

import { PricingColumn, PricingColumnProps } from "../../ui/pricing-column";
import { Section } from "../../ui/section";

interface PricingProps {
  id?: string;
  title?: string | false;
  description?: string | false;
  plans?: PricingColumnProps[] | false;
  className?: string;
}


const DEFAULT_PRICING_PLANS: PricingColumnProps[] = [
  {
    name: "Website & Redesign",
    icon: <Globe className="size-4" />,
    description: "For businesses establishing or modernizing their online presence",
    price: 0,
    priceNote: "Custom project scope tailored to your specific business goals.",
    cta: {
      variant: "default",
      label: "Discuss Website Build",
      href: "#contact",
    },
    features: [
      "Business strategy & message alignment",
      "Audience-focused content structure",
      "Responsive, high-performance design",
      "Technical SEO & crawlability foundation",
      "Testing & structured handover guidance",
    ],
    variant: "default",
  },
  {
    name: "SaaS MVP & Web Apps",
    icon: <Layers className="size-4" />,
    description: "For founders and teams turning ideas into working digital products",
    price: 0,
    priceNote: "Agile milestones focused on core workflows and fast validation.",
    cta: {
      variant: "default",
      label: "Discuss SaaS MVP",
      href: "#contact",
    },
    features: [
      "Core user flow & journey mapping",
      "Authentication, permissions & user portals",
      "Clean, scalable web architecture",
      "API & third-party service integrations",
      "Maintainable foundation for rapid iteration",
    ],
    variant: "glow-brand",
  },
  {
    name: "E-Commerce & Scale",
    icon: <ShoppingBag className="size-4" />,
    description: "For brands that want fewer obstacles between interest and checkout",
    price: 0,
    priceNote: "Engineered for high trust, frictionless buying and continuous growth.",
    cta: {
      variant: "default",
      label: "Discuss Online Store",
      href: "#contact",
    },
    features: [
      "Optimized product catalogue & filtering",
      "Frictionless cart & checkout flows",
      "Secure payment & shipping integrations",
      "Performance & mobile usability testing",
      "Ongoing technical maintenance & support",
    ],
    variant: "glow",
  },
];

export default function Pricing({
  id = "pricing",
  title = "Clear engagement options tailored to your objectives",
  description = "From business websites to custom SaaS platforms and e-commerce experiences, we help define the next practical step without unnecessary complexity.",
  plans = DEFAULT_PRICING_PLANS,
  className = "",
}: PricingProps) {
  return (
    <Section id={id} className={cn(className)}>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        {(title || description) && (
          <div className="flex flex-col items-center gap-4 px-4 text-center sm:gap-8">
            {title && (
              <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-md text-muted-foreground max-w-[600px] font-medium sm:text-xl">
                {description}
              </p>
            )}
          </div>
        )}
        {plans !== false && plans.length > 0 && (
          <div className="max-w-container mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <PricingColumn
                key={plan.name}
                name={plan.name}
                icon={plan.icon}
                description={plan.description}
                price={plan.price}
                originalPrice={plan.originalPrice}
                promotionText={plan.promotionText}
                priceNote={plan.priceNote}
                cta={plan.cta}
                features={plan.features}
                variant={plan.variant}
                className={plan.className}
              />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
