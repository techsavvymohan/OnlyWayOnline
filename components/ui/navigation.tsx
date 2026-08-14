"use client";

import Link from "next/link";
import * as React from "react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import LaunchUI from "../logos/launch-ui";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./navigation-menu";

interface ComponentItem {
  title: string;
  href: string;
  description: string;
}

interface MenuItem {
  title: string;
  href?: string;
  isLink?: boolean;
  content?: ReactNode;
}

interface NavigationProps {
  menuItems?: MenuItem[];
  components?: ComponentItem[];
  logo?: ReactNode;
  logoTitle?: string;
  logoDescription?: string;
  logoHref?: string;
  introItems?: {
    title: string;
    href: string;
    description: string;
  }[];
}

export default function Navigation({
  menuItems = [
    {
      title: "Services",
      content: "services",
    },
    {
      title: "Approach",
      content: "default",
    },
    {
      title: "Engagement",
      isLink: true,
      href: "#pricing",
    },
    {
      title: "FAQ",
      isLink: true,
      href: "#faq",
    },
  ],
  components = [
    {
      title: "Business & Corporate Websites",
      href: "#services",
      description:
        "Explain what you do, build credibility, and convert qualified visitors into leads.",
    },
    {
      title: "SaaS Platforms & MVPs",
      href: "#services",
      description:
        "Custom portals, dashboards, and scalable web apps built with solid architecture.",
    },
    {
      title: "E-Commerce Experiences",
      href: "#services",
      description:
        "Frictionless catalogue, cart, checkout, and payment integrations built to sell.",
    },
    {
      title: "Website Redesign",
      href: "#services",
      description:
        "Modernize underperforming websites to improve speed, usability, and conversions.",
    },
    {
      title: "Technical SEO Development",
      href: "#services",
      description:
        "Crawlable page structure, metadata, indexability, and performance-aware builds.",
    },
    {
      title: "Continuous Improvement",
      href: "#services",
      description:
        "Post-launch support, security maintenance, bug fixes, and feature evolution.",
    },
  ],
  logo = <LaunchUI />,
  logoTitle = "OnlyWayOnline",
  logoDescription = "Only means Strategy. Way means Impact. Online means Growth.",
  logoHref = "#about",
  introItems = [
    {
      title: "Only = Strategy",
      href: "#about",
      description: "We understand the business goal, audience, and real problem first.",
    },
    {
      title: "Way = Impact",
      href: "#about",
      description: "We create a clear digital path that helps people trust and act.",
    },
    {
      title: "Online = Growth",
      href: "#about",
      description: "We build a solid technical foundation for long-term visibility & sales.",
    },
  ],
}: NavigationProps) {

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        {menuItems.map((item) => (
          <NavigationMenuItem key={item.title}>
            {item.isLink ? (
              <NavigationMenuLink
                className={navigationMenuTriggerStyle()}
                asChild
              >
                <Link href={item.href || ""}>{item.title}</Link>
              </NavigationMenuLink>
            ) : (
              <>
                <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  {item.content === "default" ? (
                    <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="from-muted/30 to-muted/10 flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                            href={logoHref}
                          >
                            {logo}
                            <div className="mt-4 mb-2 text-lg font-medium">
                              {logoTitle}
                            </div>
                            <p className="text-muted-foreground text-sm leading-tight">
                              {logoDescription}
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      {introItems.map((intro) => (
                        <ListItem
                          key={intro.title}
                          href={intro.href}
                          title={intro.title}
                        >
                          {intro.description}
                        </ListItem>
                      ))}
                    </ul>
                  ) : item.content === "components" ? (
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {components.map((component) => (
                        <ListItem
                          key={component.title}
                          title={component.title}
                          href={component.href}
                        >
                          {component.description}
                        </ListItem>
                      ))}
                    </ul>
                  ) : (
                    item.content
                  )}
                </NavigationMenuContent>
              </>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ListItem({
  className,
  title,
  children,
  ...props
}: React.ComponentProps<"a"> & { title: string }) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          data-slot="list-item"
          className={cn(
            "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block space-y-1 rounded-md p-3 leading-none no-underline outline-hidden transition-colors select-none",
            className,
          )}
          {...props}
        >
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
}
