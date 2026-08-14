"use client";

import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "zoom-in" | "blur-in";
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.15,
  once = true,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold },
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, once]);

  const animationClasses = {
    "fade-up": isVisible
      ? "opacity-100 translate-y-0 blur-none scale-100"
      : "opacity-0 translate-y-10 blur-xs scale-[0.98]",
    "fade-down": isVisible
      ? "opacity-100 translate-y-0 blur-none"
      : "opacity-0 -translate-y-10 blur-xs",
    "fade-left": isVisible
      ? "opacity-100 translate-x-0 blur-none"
      : "opacity-0 translate-x-10 blur-xs",
    "fade-right": isVisible
      ? "opacity-100 translate-x-0 blur-none"
      : "opacity-0 -translate-x-10 blur-xs",
    "zoom-in": isVisible
      ? "opacity-100 scale-100 blur-none"
      : "opacity-0 scale-90 blur-xs",
    "blur-in": isVisible
      ? "opacity-100 blur-none"
      : "opacity-0 blur-md",
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
      className={cn(
        "transition-all ease-out will-change-transform",
        animationClasses[animation],
        className,
      )}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
