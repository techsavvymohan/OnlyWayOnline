import * as React from "react";

import { cn } from "@/lib/utils";

function Item({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item"
      className={cn(
        "neu-card group text-card-foreground relative flex flex-col justify-between gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 sm:p-6",
        className,
      )}
      {...props}
    />
  );
}

function ItemTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="item-title"
      className={cn(
        "text-base leading-snug font-bold tracking-tight text-foreground transition-colors group-hover:text-[#2563EB] sm:text-lg",
        className,
      )}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-description"
      className={cn(
        "text-slate-600 dark:text-slate-300 flex flex-col gap-2 text-xs font-medium leading-relaxed sm:text-sm text-pretty",
        className,
      )}
      {...props}
    />
  );
}

function ItemIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-icon"
      className={cn(
        "neu-pressed text-[#2563EB] flex size-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white group-hover:shadow-lg",
        className,
      )}
      {...props}
    />
  );
}

export { Item, ItemDescription, ItemIcon, ItemTitle };
