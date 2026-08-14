import Link from "next/link";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import { Section } from "../../ui/section";

interface FAQItemProps {
  question: string;
  answer: ReactNode;
  value?: string;
}

interface FAQProps {
  id?: string;
  title?: string;
  items?: FAQItemProps[] | false;
  className?: string;
}


export default function FAQ({
  id = "faq",
  title = "Frequently Asked Questions",
  items = [

    {
      question: "Do you only create new websites?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          No. We build new websites and also improve existing ones through redesigns,
          technical fixes, performance optimization, SEO foundations, integrations and
          ongoing development.
        </p>
      ),
    },
    {
      question: "Can you guarantee Google rankings?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          No responsible agency can guarantee a specific ranking. Search performance
          depends on competition, content, authority, search intent and ongoing work. We
          build a technically sound foundation and help clarify the next steps for organic
          growth.
        </p>
      ),
    },
    {
      question: "Will the website be completely bug-free?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          Software cannot honestly be guaranteed to contain zero bugs. We reduce avoidable
          issues through clear requirements, structured implementation and rigorous
          testing. If an issue appears after launch, we help diagnose and resolve it under
          the agreed support arrangement.
        </p>
      ),
    },
    {
      question: "Can you make our website secure?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          We use security-conscious practices and apply controls appropriate to the project.
          Absolute security cannot be promised because risk also depends on hosting,
          credentials, third-party services and updates. We communicate those responsibilities
          clearly.
        </p>
      ),
    },
    {
      question: "Can you build a custom SaaS product or MVP?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          Yes. We plan and develop customer portals, dashboards, internal tools,
          membership products, marketplaces and subscription platforms. We begin by
          defining the core user journeys and the smallest useful version.
        </p>
      ),
    },
    {
      question: "Can you work with our current platform or codebase?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          Often, yes. We assess whether it is practical to improve, integrate with or
          gradually replace the current setup based on maintainability, performance,
          security, budget and future requirements.
        </p>
      ),
    },
    {
      question: "What should we send before starting a project?",
      answer: (
        <p className="text-muted-foreground mb-4 max-w-[640px] text-balance">
          Share what your business does, who you want to reach, what is not working today,
          what the website needs to achieve, the features you have in mind and any timeline or
          technology constraints. A clear starting conversation helps us recommend the right
          way forward.
        </p>
      ),
    },
  ],
  className,
}: FAQProps) {

  return (
    <Section id={id} className={className}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8">

        <h2 className="text-center text-3xl font-semibold sm:text-5xl">
          {title}
        </h2>
        {items !== false && items.length > 0 && (
          <Accordion type="single" collapsible className="w-full max-w-[800px]">
            {items.map((item, index) => (
              <AccordionItem
                key={item.value ?? item.question}
                value={item.value || `item-${index + 1}`}
              >
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </Section>
  );
}
