"use client";

import { type VariantProps } from "class-variance-authority";
import { Menu } from "lucide-react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import LaunchUI from "../../logos/launch-ui";
import { Button, buttonVariants } from "../../ui/button";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../../ui/navbar";
import Navigation from "../../ui/navigation";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../../ui/sheet";

interface NavbarLink {
  text: string;
  href: string;
}

interface NavbarActionProps {
  text: string;
  href: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  icon?: ReactNode;
  iconRight?: ReactNode;
  isButton?: boolean;
}

interface NavbarProps {
  logo?: ReactNode;
  name?: string;
  homeUrl?: string;
  mobileLinks?: NavbarLink[];
  actions?: NavbarActionProps[];
  showNavigation?: boolean;
  customNavigation?: ReactNode;
  className?: string;
}

export default function Navbar({
  logo = <LaunchUI />,
  name = siteConfig.name,
  homeUrl = siteConfig.url,
  mobileLinks = [
    { text: "Services", href: "#services" },
    { text: "About", href: "#about" },
    { text: "Engagement", href: "#pricing" },
    { text: "FAQ", href: "#faq" },
    { text: "Contact", href: "#contact" },
  ],
  actions = [
    { text: "About Us", href: "#about", isButton: false },
    {
      text: "Discuss Project",
      href: "#contact",
      isButton: true,
      variant: "default",
    },
  ],
  showNavigation = true,
  customNavigation,
  className,
}: NavbarProps) {
  return (
    <header className={cn("sticky top-4 z-50 px-4 transition-all duration-300", className)}>
      {/* Floating Glassmorphism Pill Container */}
      <div className="max-w-container mx-auto rounded-full bg-white/75 dark:bg-card/75 border border-border/80 dark:border-border/30 px-5 py-2 shadow-lg shadow-brand/5 backdrop-blur-xl transition-all duration-500 hover:bg-white/90 dark:hover:bg-card/90 hover:border-brand/40">
        <NavbarComponent className="py-1">
          <NavbarLeft className="gap-6">
            <a
              href={homeUrl}
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground hover:opacity-90 transition-opacity"
            >
              {logo}
              <span>{name}</span>
            </a>
            {showNavigation && (customNavigation || <Navigation />)}
          </NavbarLeft>

          <NavbarRight className="gap-3">
            {actions.map((action) =>
              action.isButton ? (
                <Button
                  key={`${action.href}-${action.text}`}
                  variant={action.variant || "default"}
                  className="rounded-full px-5 py-2 text-xs font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                  asChild
                >
                  <a href={action.href}>
                    {action.icon}
                    {action.text}
                    {action.iconRight}
                  </a>
                </Button>
              ) : (
                <a
                  key={`${action.href}-${action.text}`}
                  href={action.href}
                  className="text-muted-foreground hover:text-foreground hidden text-sm font-medium transition-colors duration-200 md:block"
                >
                  {action.text}
                </a>
              ),
            )}

            {/* Mobile Sheet Navigation */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full shrink-0 md:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glass-2 backdrop-blur-2xl">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <nav className="grid gap-6 pt-6 text-lg font-medium">
                  <a
                    href={homeUrl}
                    className="flex items-center gap-2.5 text-xl font-bold"
                  >
                    {logo}
                    <span>{name}</span>
                  </a>
                  {mobileLinks.map((link) => (
                    <a
                      key={`${link.href}-${link.text}`}
                      href={link.href}
                      className="text-muted-foreground hover:text-brand font-medium transition-colors"
                    >
                      {link.text}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}
