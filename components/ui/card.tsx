import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface CardProps extends React.ComponentProps<"div"> {
  variant?: "default" | "glass-1" | "glass-2" | "glass-3" | "glass-4" | "glass-5" | "glow";
  interactive?: boolean;
}

function Card({
  className,
  variant = "default",
  interactive = false,
  ...props
}: CardProps) {
  const variantClasses = {
    default: "bg-card text-card-foreground border shadow-sm",
    "glass-1": "glass-1 hover:glass-2 text-card-foreground shadow-xl",
    "glass-2": "glass-2 text-card-foreground shadow-xl",
    "glass-3": "glass-3 text-card-foreground shadow-xl",
    "glass-4": "glass-4 hover:glass-5 text-card-foreground shadow-xl",
    "glass-5": "glass-5 text-card-foreground shadow-2xl",
    glow: "glass-1 hover:glass-2 text-card-foreground shadow-xl hover:shadow-2xl hover:border-brand/30",
  };

  return (
    <div
      data-slot="card"
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl p-6 transition-all duration-300",
        variantClasses[variant],
        interactive && "cursor-pointer hover:-translate-y-1",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col space-y-1.5", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("text-2xl leading-none font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-muted-foreground text-sm font-normal text-balance",
        className,
      )}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center pt-4", className)}
      {...props}
    />
  );
}

function CardVisual({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-visual"
      className={cn("relative flex grow items-center justify-center overflow-hidden", className)}
      {...props}
    />
  );
}

interface CardLinkProps extends React.ComponentProps<"a"> {
  href?: string;
  external?: boolean;
}

function CardLink({
  className,
  href,
  external = false,
  children,
  ...props
}: CardLinkProps) {
  return (
    <a
      data-slot="card-link"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        "bg-foreground/5 hover:bg-foreground/10 absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full text-foreground/70 opacity-0 backdrop-blur-sm transition-all duration-300 hover:text-foreground group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0",
        className,
      )}
      {...props}
    >
      {children || <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </a>
  );
}

function CardGlow({
  className,
  color = "brand",
  ...props
}: React.ComponentProps<"div"> & { color?: "brand" | "primary" | "accent" }) {
  return (
    <div
      data-slot="card-glow"
      className={cn(
        "pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 h-32 w-3/4 rounded-full bg-radial from-brand/25 via-brand/10 to-transparent blur-2xl opacity-60 transition-all duration-700 group-hover:opacity-100 group-hover:scale-125",
        color === "primary" && "from-primary/25 via-primary/10",
        color === "accent" && "from-accent-foreground/20 via-accent-foreground/5",
        className,
      )}
      {...props}
    />
  );
}

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardGlow,
  CardHeader,
  CardLink,
  CardTitle,
  CardVisual,
};
