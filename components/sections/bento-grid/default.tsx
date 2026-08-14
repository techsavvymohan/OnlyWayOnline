"use client";

import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Eye,
  Globe,
  Layers,
  Lock,
  MonitorSmartphone,
  Rocket,
  Search,
  Server,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import React, { useState } from "react";

import { cn } from "@/lib/utils";

import { Badge } from "../../ui/badge";
import { Beam } from "../../ui/beam";
import { BorderBeam } from "../../ui/border-beam";
import {
  Card,
  CardContent,
  CardDescription,
  CardGlow,
  CardHeader,
  CardLink,
  CardTitle,
  CardVisual,
} from "../../ui/card";
import CardsIllustration from "../../ui/cards-illustration";
import Glow from "../../ui/glow";
import { Section } from "../../ui/section";

interface BentoGridProps {
  id?: string;
  badge?: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export default function BentoGrid({
  id = "capabilities",
  badge = (
    <Badge variant="outline" className="border-brand/40 text-brand">
      <Sparkles className="mr-1.5 size-3 text-brand" />
      Interactive Architecture & Capabilities
    </Badge>
  ),
  title = "Engineered with precision for modern business demands",
  description = "Explore the engineering standards, interactive interfaces, and performance optimizations built into every project.",
  className,
}: BentoGridProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [demoClicked, setDemoClicked] = useState(false);

  return (
    <Section id={id} className={cn("line-b relative overflow-hidden py-16 sm:py-24", className)}>
      <div className="max-w-container mx-auto flex flex-col items-center gap-12">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 text-center sm:gap-6">
          {badge}
          <h2 className="max-w-[760px] text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-[620px] text-base sm:text-lg">
            {description}
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1: Mobile & Responsive Experience (Col span 12 lg:5) */}
          <Card
            variant="glass-1"
            className="group relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-5"
          >
            <CardLink href="#contact" />
            <CardHeader className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-brand/10 text-brand inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold">
                  <MonitorSmartphone className="size-3.5" /> Responsive First
                </span>
              </div>
              <CardTitle className="text-2xl sm:text-3xl">
                Engineered for every viewport
              </CardTitle>
              <CardDescription className="text-muted-foreground text-sm sm:text-base">
                Sub-second load times, fluid layout transitions, and mobile-native UX patterns crafted to maximize retention.
              </CardDescription>
            </CardHeader>

            <CardVisual className="mt-6 min-h-[440px] sm:min-h-[480px]">
              <div className="relative flex w-full justify-center">
                {/* Complete Mobile Phone Screen Mockup */}
                <div className="relative z-10 flex h-[440px] w-[265px] flex-col rounded-[44px] border-4 border-[#0F172A]/15 bg-white p-3 shadow-2xl transition-all duration-700 ease-out group-hover:-translate-y-3 group-hover:scale-[1.02] dark:border-border/40 dark:bg-[#111C30] sm:w-[285px]">
                  {/* Top Speaker Notch / Dynamic Island */}
                  <div className="relative flex justify-center pb-2 pt-0.5">
                    <div className="bg-[#0F172A]/80 flex h-3.5 w-20 items-center justify-center gap-1.5 rounded-full px-2 dark:bg-white/20">
                      <div className="bg-white/40 size-1 rounded-full" />
                      <div className="bg-white/20 h-1 w-6 rounded-full" />
                    </div>
                  </div>

                  {/* Scrollable Inner Screen Content */}
                  <div className="bg-[#F8FAFC] border-border/50 flex max-h-[380px] flex-1 flex-col gap-3 overflow-y-auto rounded-[32px] border p-3.5 text-left shadow-inner transition-colors dark:bg-[#0B1220] scrollbar-none">
                    {/* Header Bar */}
                    <div className="flex items-center justify-between border-b border-border/40 pb-2">
                      <div className="flex items-center gap-1.5">
                        <div className="size-2.5 rounded-full bg-[#2563EB] animate-pulse" />
                        <span className="font-mono text-[10px] font-bold tracking-wider text-[#0F172A] uppercase dark:text-white">
                          OnlyWayOnline
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-600 dark:text-emerald-400">
                        99.9% Vitals
                      </span>
                    </div>

                    {/* Banner Widget */}
                    <div className="from-[#2563EB] to-[#0EA5E9] space-y-1.5 rounded-xl bg-linear-to-br p-3 text-white shadow-md">
                      <div className="text-[10px] font-semibold tracking-wide uppercase opacity-90">
                        Modern Web Stack
                      </div>
                      <div className="text-xs font-bold leading-tight">
                        Strategy · Impact · Growth
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[9px] font-medium opacity-90">
                        <span>Responsive UI Engine</span>
                        <span className="font-bold underline">Explore →</span>
                      </div>
                    </div>

                    {/* Performance Gauges Row */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="glass-1 flex flex-col gap-0.5 rounded-xl p-2.5 text-center shadow-xs">
                        <span className="font-mono text-xs font-bold text-[#2563EB]">0.2s</span>
                        <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400">TTFB Speed</span>
                      </div>
                      <div className="glass-1 flex flex-col gap-0.5 rounded-xl p-2.5 text-center shadow-xs">
                        <span className="font-mono text-xs font-bold text-emerald-500">100/100</span>
                        <span className="text-[9px] font-medium text-slate-500 dark:text-slate-400">SEO Score</span>
                      </div>
                    </div>

                    {/* Scrollable Capabilities List */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Core Capabilities
                      </div>
                      <div className="glass-2 flex items-center justify-between rounded-lg p-2 text-xs font-medium">
                        <span className="text-slate-700 dark:text-slate-200">⚡ Sub-second load times</span>
                        <span className="text-[10px] font-bold text-[#2563EB]">100%</span>
                      </div>
                      <div className="glass-2 flex items-center justify-between rounded-lg p-2 text-xs font-medium">
                        <span className="text-slate-700 dark:text-slate-200">📱 Viewport auto-scaling</span>
                        <span className="text-[10px] font-bold text-emerald-500">Active</span>
                      </div>
                      <div className="glass-2 flex items-center justify-between rounded-lg p-2 text-xs font-medium">
                        <span className="text-slate-700 dark:text-slate-200">🔒 Zero-trust security</span>
                        <span className="text-[10px] font-bold text-[#2563EB]">TLS 1.3</span>
                      </div>
                      <div className="glass-2 flex items-center justify-between rounded-lg p-2 text-xs font-medium">
                        <span className="text-slate-700 dark:text-slate-200">🌐 Global edge distribution</span>
                        <span className="text-[10px] font-bold text-emerald-500">Fast</span>
                      </div>
                    </div>

                    {/* Performance Trajectory Graph Widget */}
                    <div className="glass-1 space-y-1 rounded-xl p-2.5">
                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-600 dark:text-slate-300">
                        <span>Core Web Vitals Trajectory</span>
                        <span className="text-[#2563EB]">100/100</span>
                      </div>
                      <svg viewBox="0 0 100 25" className="h-6 w-full stroke-[#2563EB] fill-none stroke-[2]">
                        <path d="M 0 20 Q 25 15, 50 10 T 100 3" />
                      </svg>
                    </div>

                    {/* Interactive CTA Button inside Phone Screen */}
                    <button
                      type="button"
                      className="bg-[#2563EB] text-white hover:bg-[#1D4ED8] mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold shadow-md transition-all active:scale-95"
                    >
                      <span>Explore Live Portal</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>

                  {/* Bottom Home Indicator Bar */}
                  <div className="bg-[#0F172A]/20 mx-auto mt-2 h-1 w-24 rounded-full dark:bg-white/30" />
                </div>

                {/* Backlight Ambient Glow */}
                <div className="pointer-events-none absolute bottom-0 h-48 w-72 rounded-full bg-radial from-[#2563EB]/30 via-[#0EA5E9]/10 to-transparent blur-3xl opacity-60 transition-all duration-700 group-hover:scale-125 group-hover:opacity-90" />
              </div>
            </CardVisual>
          </Card>

          {/* Card 2: Modern Stack Pipeline & Interactive Beam (Col span 12 lg:7) */}
          <Card
            variant="glass-1"
            className="group relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-8 lg:col-span-7"
          >
            <BorderBeam size={220} duration={14} colorFrom="var(--brand)" colorTo="var(--brand-foreground)" />
            <CardLink href="#about" />
            <CardHeader className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-brand/10 text-brand inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold">
                  <Cpu className="size-3.5" /> High-Performance Stack
                </span>
              </div>
              <CardTitle className="text-2xl sm:text-3xl">
                Modern full-stack pipeline & data layer
              </CardTitle>
              <CardDescription className="text-muted-foreground text-sm sm:text-base">
                Architected with Next.js 16, React Server Components, TypeScript, and Tailwind CSS v4 for uncompromising speed and scalability.
              </CardDescription>
            </CardHeader>

            <CardVisual className="mt-8 min-h-[260px] sm:min-h-[300px]">
              <div className="relative flex w-full items-center justify-around py-4">
                {/* Node 1: Frontend Layer */}
                <div className="flex flex-col items-center gap-2 transition-all duration-500 group-hover:-translate-x-1">
                  <div className="border-border/60 dark:border-border/20 flex items-center justify-center rounded-full border p-2 shadow-md backdrop-blur-md">
                    <div className="glass-4 flex size-12 items-center justify-center rounded-full sm:size-16">
                      <Layers className="size-5 text-brand sm:size-7" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold">Next.js 16</span>
                  <span className="text-muted-foreground text-[10px]">React 19 & SSR</span>
                </div>

                {/* Central Beam & Pulse Node */}
                <div className="relative flex flex-col items-center gap-2">
                  <div className="border-brand/40 flex items-center justify-center rounded-full border-2 p-3 shadow-xl backdrop-blur-lg">
                    <div className="glass-5 relative flex size-16 items-center justify-center rounded-full transition-transform duration-700 group-hover:scale-110 sm:size-20">
                      <Beam tone="brandLight">
                        <Zap className="size-7 text-brand animate-pulse sm:size-9" />
                      </Beam>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-foreground">Core Engine</span>
                  <span className="bg-brand/10 text-brand rounded-full px-2 py-0.5 text-[10px] font-medium">
                    Turbo-Optimized
                  </span>
                </div>

                {/* Node 3: Cloud & SEO Layer */}
                <div className="flex flex-col items-center gap-2 transition-all duration-500 group-hover:translate-x-1">
                  <div className="border-border/60 dark:border-border/20 flex items-center justify-center rounded-full border p-2 shadow-md backdrop-blur-md">
                    <div className="glass-4 flex size-12 items-center justify-center rounded-full sm:size-16">
                      <Rocket className="size-5 text-brand sm:size-7" />
                    </div>
                  </div>
                  <span className="text-xs font-semibold">Global Edge</span>
                  <span className="text-muted-foreground text-[10px]">CDN & Micro-caching</span>
                </div>

                {/* Connecting Pulse Line */}
                <div className="from-transparent via-brand/40 to-transparent absolute top-[38%] left-10 right-10 -z-10 h-0.5 bg-linear-to-r" />
              </div>
            </CardVisual>
          </Card>

          {/* Card 3: Interactive Code / Component Switcher (Col span 12 md:6 lg:4) */}
          <Card
            variant="glass-1"
            className="group relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-7 md:col-span-6 lg:col-span-4"
          >
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="bg-brand/10 text-brand inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold">
                  <Code2 className="size-3.5" /> Modular Code
                </span>

                {/* Interactive Tab Switch */}
                <div className="bg-muted/70 flex rounded-lg p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setActiveTab("preview")}
                    className={cn(
                      "flex items-center gap-1 rounded-md px-2 py-1 transition-colors",
                      activeTab === "preview"
                        ? "bg-background text-foreground shadow-xs font-semibold"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Eye className="size-3" /> UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("code")}
                    className={cn(
                      "flex items-center gap-1 rounded-md px-2 py-1 transition-colors",
                      activeTab === "code"
                        ? "bg-background text-foreground shadow-xs font-semibold"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Code2 className="size-3" /> JSX
                  </button>
                </div>
              </div>

              <CardTitle className="text-xl sm:text-2xl">
                Component Architecture
              </CardTitle>
              <CardDescription>
                Clean, reusable component tokens built for smooth handoff and seamless scaling.
              </CardDescription>
            </CardHeader>

            <CardVisual className="mt-6 min-h-[160px]">
              {activeTab === "preview" ? (
                <div className="glass-2 flex w-full flex-col items-center justify-center gap-3 rounded-xl border p-4 shadow-sm transition-all duration-300">
                  <div className="flex items-center gap-2">
                    <span className="bg-brand/15 text-brand rounded-full px-2.5 py-0.5 text-xs font-semibold">
                      Interactive Live State
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDemoClicked(!demoClicked)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 shadow-md",
                      demoClicked
                        ? "bg-green-600 text-white scale-105"
                        : "bg-brand text-brand-foreground hover:scale-102",
                    )}
                  >
                    {demoClicked ? (
                      <>
                        <CheckCircle2 className="size-4 animate-bounce" />
                        <span>Interaction Verified!</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="size-4" />
                        <span>Click To Test Motion</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="bg-foreground/5 w-full overflow-hidden rounded-xl border p-3 font-mono text-[11px] leading-relaxed shadow-inner">
                  <div className="text-brand font-semibold">&lt;FeatureCard&gt;</div>
                  <div className="pl-3 text-muted-foreground">&lt;CardHeader&gt;</div>
                  <div className="pl-6 text-foreground/80">&lt;Title&gt;OnlyWayOnline&lt;/Title&gt;</div>
                  <div className="pl-3 text-muted-foreground">&lt;/CardHeader&gt;</div>
                  <div className="text-brand font-semibold">&lt;/FeatureCard&gt;</div>
                </div>
              )}
            </CardVisual>
          </Card>

          {/* Card 4: Technical SEO & Speed Gauges (Col span 12 md:6 lg:4) */}
          <Card
            variant="glass-1"
            className="group relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-7 md:col-span-6 lg:col-span-4"
          >
            <CardHeader className="space-y-2">
              <span className="bg-brand/10 text-brand inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-xs font-semibold">
                <Search className="size-3.5" /> Technical SEO
              </span>
              <CardTitle className="text-xl sm:text-2xl">
                100% Core Web Vitals
              </CardTitle>
              <CardDescription>
                Crawlable schema metadata, OpenGraph tags, and sub-100ms response times.
              </CardDescription>
            </CardHeader>

            <CardVisual className="mt-6 min-h-[160px]">
              <div className="grid w-full grid-cols-2 gap-2.5">
                {[
                  { label: "Performance", score: "100", color: "text-green-500" },
                  { label: "SEO Hierarchy", score: "100", color: "text-green-500" },
                  { label: "Accessibility", score: "100", color: "text-green-500" },
                  { label: "Best Practices", score: "100", color: "text-green-500" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-2 flex flex-col items-center justify-center rounded-xl p-3 text-center transition-all duration-300 group-hover:scale-102"
                  >
                    <span className={cn("font-mono text-xl font-black sm:text-2xl", stat.color)}>
                      {stat.score}
                    </span>
                    <span className="text-muted-foreground mt-0.5 text-[11px] font-medium">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </CardVisual>
          </Card>

          {/* Card 5: Enterprise Security & Edge Delivery (Col span 12 lg:4) */}
          <Card
            variant="glass-1"
            className="group relative col-span-12 flex flex-col justify-between overflow-hidden p-6 sm:p-7 lg:col-span-4"
          >
            <CardHeader className="space-y-2">
              <span className="bg-brand/10 text-brand inline-flex items-center gap-1.5 self-start rounded-full px-2.5 py-1 text-xs font-semibold">
                <Shield className="size-3.5" /> Security & Uptime
              </span>
              <CardTitle className="text-xl sm:text-2xl">
                Continuous Reliability
              </CardTitle>
              <CardDescription>
                Zero-trust access, SSL/TLS automation, and automated global failover routing.
              </CardDescription>
            </CardHeader>

            <CardVisual className="mt-4 min-h-[220px]">
              <CardsIllustration />
            </CardVisual>
          </Card>
        </div>
      </div>
    </Section>
  );
}
