# 🌐 OnlyWayOnline – Product Requirements Document (PRD) & Comprehensive Technical Documentation

> **Tagline**: *Only means Strategy. Way means Impact. Online means Growth.*  
> **Version**: `v1.0.0` | **Framework**: `Next.js 16.2 (App Router)` | **React**: `19.2` | **Styling**: `Tailwind CSS v4.0` | **Language**: `TypeScript 6.0`

---

## 📌 1. Executive Summary & Business Strategy

### 1.1 Business Overview
**OnlyWayOnline** is a high-performance web development agency specializing in custom corporate websites, SaaS platforms/MVPs, e-commerce applications, and digital product modernization. We unify strategic brand messaging, Apple-grade visual design, and modern web engineering to build digital assets that drive lead generation, conversion, and business growth.

### 1.2 Core Philosophy
- **Only means Strategy**: Every engineering decision begins with business goals, target audience positioning, and clear user journeys before code is written.
- **Way means Impact**: Digital experiences are engineered to build immediate user trust, communicate value clearly, and drive action.
- **Online means Growth**: Foundations are built for high organic search visibility, speed, zero-trust security, and seamless scalability.

### 1.3 Target Audience & Client Personas
1. **Corporate & B2B Enterprises**: Established businesses needing brand authority, clear conversion architecture, and high credibility.
2. **SaaS Founders & Early-Stage Startups**: Product teams needing rapid MVP development, interactive dashboards, user authentication, and scalable Next.js architecture.
3. **E-Commerce Retailers**: Brands requiring high-speed catalog browsing, frictionless checkout flows, and custom product discovery.
4. **Businesses Requiring Legacy Redesign**: Companies with outdated, slow, or low-converting websites looking for modern UI/UX transformation.

### 1.4 Business Contact & Location Data
- **Legal Name**: OnlyWayOnline
- **Email**: `info@onlywayonline.com`
- **Official Website**: [https://onlywayonline.com](https://onlywayonline.com)
- **GitHub Repository**: [https://github.com/techsavvymohan/OnlyWayOnline](https://github.com/techsavvymohan/OnlyWayOnline)
- **Physical Headquarters**: Unit 971, 9th Floor, Aggarwal Millenium Tower 2, Netaji Subhash Place, Pitampura, Delhi 110034, India

---

## 📊 2. Complete Website Data Inventory

This section details all content, text, data points, and structured information rendered across the application.

```mermaid
graph TD
    Root[Root Layout: layout.tsx] --> App[App Container: page.tsx]
    App --> Lines[LayoutLines Background]
    App --> Nav[Navbar Component]
    App --> Hero[Hero Section]
    App --> Logos[Logos Section - Marquee]
    App --> Bento[BentoGrid Section - Capabilities]
    App --> FeatureMarquee[FeatureMarquee Section - Features]
    App --> Services[Items Section - Core Capabilities]
    App --> Stats[Stats Section - Brand Values]
    App --> Pricing[Pricing Section - Engagement Plans]
    App --> FAQ[FAQ Section - Accordion]
    App --> CTA[CTA Section - Contact]
    App --> Footer[Footer Section]
```

### 2.1 Navigation Bar Data
- **Brand Title**: OnlyWayOnline
- **Logo Component**: `LaunchUI` (Custom brand symbol featuring dual-mode responsive blending)
- **Navigation Links**:
  - `Capabilities` (`#services`)
  - `About` (`#about`)
  - `Engagement` (`#pricing`)
  - `FAQ` (`#faq`)
  - `Contact` (`#contact`)
- **Header Actions**:
  - Secondary Link: "About Us" (`#about`)
  - Primary Action Button: "Discuss Project" (`#contact`)

### 2.2 Hero Section Data
- **Badge**: `Only means Strategy · Way means Impact · Online means Growth` (with "Learn more →" link to `#about`)
- **Headline**: "Your website should be more than online. It should move your business forward."
- **Description**: "OnlyWayOnline develops professional websites, SaaS products and e-commerce platforms for businesses that want a clearer message, a better user experience and a stronger technical foundation for growth."
- **Action Buttons**:
  1. Primary Button: "Discuss your project" (`#contact`)
  2. Secondary Glow Button: "Explore our capabilities" (`#services`)
- **Visual Graphic**: Interactive `TilesIllustration` grid featuring floating, animated technology cards (Tailwind, React, TypeScript, Figma, Code, Rocket, Zap, Globe).

### 2.3 Technology Partner Logo Cloud Data
- **Section Title**: "Built with industry-standard technologies and modern web architecture"
- **Section Badge**: "Full-Stack & Technical SEO Foundation"
- **Logos & Badges**:
  1. **Figma** (Badge: `UI/UX`)
  2. **React 19** (Badge: `Modern`)
  3. **TypeScript** (Badge: `Type-Safe`)
  4. **Shadcn/ui** (Badge: `Accessible`)
  5. **Tailwind CSS** (Badge: `v4.0`)
  6. **Launch UI** (Badge: `Pro Components`)
  7. **GitHub** (Badge: `CI/CD`)

### 2.4 Interactive Bento Grid Capabilities Data
- **Badge**: "Interactive Architecture & Capabilities"
- **Section Title**: "Engineered with precision for modern business demands"
- **Section Subtitle**: "Explore the engineering standards, interactive interfaces, and performance optimizations built into every project."
- **5 Bento Grid Cards**:

#### Card 1: Mobile & Responsive Experience (Column Span: 5/12)
- **Tag**: `Responsive First`
- **Title**: "Engineered for every viewport"
- **Description**: "Sub-second load times, fluid layout transitions, and mobile-native UX patterns crafted to maximize retention."
- **Interactive Phone Mockup Features**:
  - Top Speaker Notch / Dynamic Island simulation
  - Header Bar with live pulse indicator and `99.9% Vitals` score tag
  - Gradient Banner: "Modern Web Stack - Strategy · Impact · Growth"
  - Performance Gauges: `0.2s TTFB Speed` & `100/100 SEO Score`
  - Capability List: Sub-second load times (100%), Viewport auto-scaling (Active), Zero-trust security (TLS 1.3), Global edge distribution (Fast)
  - SVG Core Web Vitals Trajectory Chart (100/100 curve)
  - Interactive "Explore Live Portal →" button

#### Card 2: Modern Stack Pipeline & Data Layer (Column Span: 7/12)
- **Tag**: `High-Performance Stack`
- **Title**: "Modern full-stack pipeline & data layer"
- **Description**: "Architected with Next.js 16, React Server Components, TypeScript, and Tailwind CSS v4 for uncompromising speed and scalability."
- **Visual Features**: `BorderBeam` animated edge border glow, connected node graph featuring Next.js 16 (React 19 & SSR), Core Engine (Turbo-Optimized with animated `Beam` and `Zap`), and Global Edge (CDN & Micro-caching).

#### Card 3: Modular Code & Component Architecture (Column Span: 4/12)
- **Tag**: `Modular Code`
- **Title**: "Component Architecture"
- **Description**: "Clean, reusable component tokens built for smooth handoff and seamless scaling."
- **Interactive UI/JSX Switcher**: Toggle between live interactive button ("Click To Test Motion" -> "Interaction Verified!") and JSX code snippet preview.

#### Card 4: Technical SEO & Speed Gauges (Column Span: 4/12)
- **Tag**: `Technical SEO`
- **Title**: "100% Core Web Vitals"
- **Description**: "Crawlable schema metadata, OpenGraph tags, and sub-100ms response times."
- **Metric Cards**:
  - `Performance`: **100**
  - `SEO Hierarchy`: **100**
  - `Accessibility`: **100**
  - `Best Practices`: **100**

#### Card 5: Enterprise Security & Edge Delivery (Column Span: 4/12)
- **Tag**: `Security & Uptime`
- **Title**: "Continuous Reliability"
- **Description**: "Zero-trust access, SSL/TLS automation, and automated global failover routing."
- **Visual Features**: Interactive `CardsIllustration` stack with glassmorphism overlays.

### 2.5 Feature Marquee Standards Data
- **Badge**: "Essential Standards & Features"
- **Title**: "Built with every feature modern applications demand"
- **Description**: "Crafted for speed, flexibility, and longevity across all screen sizes and localizations."
- **Upper Row Feature Pills (Right-to-Left)**:
  1. Responsive design (`MonitorSmartphone`)
  2. Light and dark mode (`Moon`)
  3. Easy to customize (`LayoutGrid`)
  4. Accessibility first (`Eye`)
  5. SEO-optimized structure (`Search`)
  6. Modular design tokens (`Blocks`)
- **Lower Row Feature Pills (Left-to-Right)**:
  1. Production ready (`Rocket`)
  2. Made for localisation (`Languages`)
  3. CMS friendly (`FileEdit`)
  4. Top-level performance (`FastForward`)
  5. Zero-trust security (`ShieldCheck`)
  6. Full TypeScript support (`Code2`)

### 2.6 Core Capabilities (Services) Data
- **Section Badge**: "Core Capabilities"
- **Section Title**: "Web development built for clarity, performance and growth"
- **Section Subtitle**: "Every capability is engineered to elevate your brand authority and deliver measurable business outcomes."
- **8 Services Cards**:
  1. **Business & Corporate Websites**: Explain what you do, who you help and why customers should choose you with clear user journeys and conversion structure.
  2. **SaaS Platforms & Web Apps**: Customer portals, dashboards, internal tools and MVPs built with reliable data handling, server components and scale.
  3. **E-Commerce Experiences**: Catalogue structure, product discovery, smooth checkout flows and operational integrations built to maximize sales.
  4. **Website Redesign & Modernization**: Transform outdated or slow websites into clean, modern assets that enhance credibility, user trust and conversion rates.
  5. **Technical SEO Development**: Crawlable architecture, structured schema metadata, fast loading and page hierarchy baked in from day one.
  6. **Security-Conscious Builds**: Responsible access control, input validation, automated SSL/TLS authentication and risk-reducing configurations.
  7. **Responsive & Mobile-First**: Tested user journeys, legible layouts and smooth micro-interactions across all relevant mobile and desktop screen sizes.
  8. **Continuous Improvement & Scale**: Post-launch bug fixes, updates, real-time performance monitoring and ongoing technical roadmap execution.

### 2.7 Brand Philosophy & Stats Data
- **Stat 1**: `Strategy` (Label: "Only means" | Description: "Business goals and real problems before technology")
- **Stat 2**: `Impact` (Label: "Way means" | Description: "Clear digital paths that help people trust and act")
- **Stat 3**: `Growth` (Label: "Online means" | Description: "Solid foundations for visibility, leads and sales")
- **Stat 4**: `100%` (Label: "Our Standard" | Description: "Commitment to maintainable, secure web delivery")

### 2.8 Engagement Plans / Pricing Data
- **Section Title**: "Clear engagement options tailored to your objectives"
- **Section Subtitle**: "From business websites to custom SaaS platforms and e-commerce experiences, we help define the next practical step without unnecessary complexity."
- **3 Engagement Columns**:
  1. **Website & Redesign**
     - Target: Businesses establishing or modernizing online presence
     - Pricing Note: Custom project scope tailored to business goals
     - CTA: "Discuss Website Build" (`#contact`)
     - Deliverables: Business strategy alignment, content structure, responsive design, technical SEO, testing & handover.
  2. **SaaS MVP & Web Apps** (Highlighted with Brand Glow)
     - Target: Founders & teams turning ideas into working digital products
     - Pricing Note: Agile milestones focused on core workflows and fast validation
     - CTA: "Discuss SaaS MVP" (`#contact`)
     - Deliverables: Core user journey mapping, auth & permissions, scalable architecture, API integration, maintainable foundation.
  3. **E-Commerce & Scale**
     - Target: Brands wanting fewer obstacles between interest and checkout
     - Pricing Note: Engineered for high trust, frictionless buying and continuous growth
     - CTA: "Discuss Online Store" (`#contact`)
     - Deliverables: Catalog filtering, checkout flows, payment/shipping integration, mobile usability testing, ongoing support.

### 2.9 Frequently Asked Questions (FAQ) Data
1. **Do you only create new websites?**  
   *Answer*: No. We build new websites and also improve existing ones through redesigns, technical fixes, performance optimization, SEO foundations, integrations and ongoing development.
2. **Can you guarantee Google rankings?**  
   *Answer*: No responsible agency can guarantee a specific ranking. Search performance depends on competition, content, authority, search intent and ongoing work. We build a technically sound foundation and help clarify the next steps for organic growth.
3. **Will the website be completely bug-free?**  
   *Answer*: Software cannot honestly be guaranteed to contain zero bugs. We reduce avoidable issues through clear requirements, structured implementation and rigorous testing. If an issue appears after launch, we help diagnose and resolve it under the agreed support arrangement.
4. **Can you make our website secure?**  
   *Answer*: We use security-conscious practices and apply controls appropriate to the project. Absolute security cannot be promised because risk also depends on hosting, credentials, third-party services and updates. We communicate those responsibilities clearly.
5. **Can you build a custom SaaS product or MVP?**  
   *Answer*: Yes. We plan and develop customer portals, dashboards, internal tools, membership products, marketplaces and subscription platforms. We begin by defining the core user journeys and the smallest useful version.
6. **Can you work with our current platform or codebase?**  
   *Answer*: Often, yes. We assess whether it is practical to improve, integrate with or gradually replace the current setup based on maintainability, performance, security, budget and future requirements.
7. **What should we send before starting a project?**  
   *Answer*: Share what your business does, who you want to reach, what is not working today, what the website needs to achieve, the features you have in mind and any timeline or technology constraints. A clear starting conversation helps us recommend the right way forward.

### 2.10 Call-To-Action (CTA) Section Data
- **Title**: "Your business deserves a better online path"
- **Description**: "Tell us what you are trying to build, what is holding your current website back and what you want people to do when they arrive. We will review the requirement and discuss a practical next step."
- **CTA Button**: "Discuss your project" (`mailto:info@onlywayonline.com`)
- **Background Effect**: Bottom radial glow with hover displacement.

### 2.11 Footer Data
- **Brand Copyright**: `© 2026 OnlyWayOnline. Only means Strategy. Way means Impact. Online means Growth.`
- **Policy Links**: Privacy Policy, Terms of Service.
- **Interactive Controls**: System Light/Dark Theme Switcher (`ModeToggle`).

---

## 🎨 3. Front-End Architecture, Components & Design Tokens

### 3.1 Design System Color Palette (65/20/10/5 Rule)
The visual identity follows a strict light-blue color architecture:

| Token Name | HSL / Hex Code | Usage Purpose | Balance Share |
|---|---|---|---|
| `--background` (Soft White) | `#F8FAFC` (Dark: `#0B1220`) | Primary canvas background | **65%** |
| `--card` (Pure White) | `#FFFFFF` (Dark: `#111C30`) | Content cards & containers | **20%** |
| `--foreground` (Deep Navy) | `#0F172A` (Dark: `#F8FAFC`) | Primary headlines & titles | **10%** |
| `--brand` (Royal Blue) | `#2563EB` | Primary CTA, links, borders | **5%** |
| `--brand-foreground` (Electric Blue) | `#0EA5E9` | Gradient accents, highlights | Visual Accent |
| `--muted-foreground` (Slate) | `#64748B` (Dark: `#94A3B8`) | Subtitles & paragraph text | Typography Secondary |

### 3.2 Typography System (3 Google Fonts Hierarchy)
- **`Space Grotesk` (`font-display`)**: Main headlines (`<h1>`-`<h6>`), section headers, modal titles.
- **`Inter` (`font-sans`)**: Body paragraphs, buttons, navigation items, card descriptions.
- **`JetBrains Mono` (`font-mono`)**: Numeric scores, metrics (`100/100`), status badges, JSX code snippets.

### 3.3 Glassmorphism & Neumorphism Token Engine

#### Glassmorphism Utilities
- **`glass-1`**: `border-border bg-card/85 shadow-xs backdrop-blur-xl hover:bg-muted/70 hover:border-brand/30`
- **`glass-2`**: `border-border bg-card/90 shadow-sm backdrop-blur-xl hover:bg-muted/80 hover:border-brand/40`
- **`glass-3`**: `border-border bg-background/80 shadow-xs backdrop-blur-lg hover:bg-muted/50`
- **`glass-4`**: `border-border bg-muted/60 hover:bg-muted text-brand backdrop-blur-md`
- **`glass-5`**: `border-border bg-card shadow-md backdrop-blur-2xl`
- **`glass-card`**: `bg-white/80 dark:bg-[#111C30]/80 border border-white/80 dark:border-white/10 shadow-[0_8px_30px_rgb(15,23,42,0.06)] backdrop-blur-xl`

#### Neumorphism Utilities
- **`neu-card`**: 3D extruded card with soft highlights and deep dual shadows:
  - Light mode: `shadow-[6px_6px_18px_#e2e8f0,-6px_-6px_18px_#ffffff]`
  - Dark mode: `shadow-[6px_6px_18px_#060a12,-6px_-6px_18px_#101a2e]`
- **`neu-pressed`**: Inset recessed well for icons and embedded controls:
  - `shadow-[inset_3px_3px_6px_rgba(15,23,42,0.07),inset_-3px_-3px_6px_rgba(255,255,255,0.9)]`
- **`neu-badge`**: Pill container with dual-side ambient highlight.

### 3.4 Component Specifications & Props Reference

#### 1. `<Section>` (`components/ui/section.tsx`)
Wrapper for full-width layout sections with semantic `section` HTML element and automatic padding handles.
```typescript
interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  className?: string;
  children: React.ReactNode;
}
```

#### 2. `<Card>` (`components/ui/card.tsx`)
Composite card container supporting glassmorphism variants (`glass-1`, `glass-card`, `neu-card`), headers, titles, descriptions, visuals, and whole-card clickable overlays (`CardLink`).
```typescript
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass-1" | "glass-2" | "glass-3" | "neu-card";
  className?: string;
}
```

#### 3. `<ScrollReveal>` (`components/ui/scroll-reveal.tsx`)
Scroll-driven animation trigger utilizing native `IntersectionObserver` to trigger entrance effects when elements enter the viewport.
```typescript
interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "zoom-in" | "blur";
  duration?: number; // default: 600ms
  delay?: number;    // default: 0ms
  threshold?: number;// default: 0.1
  className?: string;
}
```

#### 4. `<Marquee>` (`components/ui/marquee.tsx`)
Infinite scrolling marquee wrapper with hardware-accelerated CSS keyframes and hover-pause support.
```typescript
export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  reverse?: boolean;    // default: false
  pauseOnHover?: boolean;// default: true
  vertical?: boolean;   // default: false
  repeat?: number;      // default: 4
  duration?: string;    // default: "35s"
  gap?: string;         // default: "2rem"
}
```

#### 5. `<BorderBeam>` (`components/ui/border-beam.tsx`)
Animated SVG gradient line traveling along the rounded borders of parent cards.
```typescript
interface BorderBeamProps {
  size?: number;        // default: 200
  duration?: number;    // default: 15
  colorFrom?: string;   // default: "#2563EB"
  colorTo?: string;     // default: "#0EA5E9"
  className?: string;
}
```

#### 6. `<Logo>` (`components/ui/logo.tsx`)
Standardized technology logo pill component with version tags and status badges.
```typescript
export interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  image: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  name: string;
  version?: string;
  width?: number;
  height?: number;
  showName?: boolean;
  badge?: string;
}
```

---

## ⚡ 4. Animations & Motion System Specifications

The application uses high-performance, GPU-accelerated CSS animations and interaction behaviors.

```mermaid
graph LR
    UserScroll[User Scroll Action] --> Intersect[IntersectionObserver]
    Intersect --> ScrollReveal[ScrollReveal: opacity 0->1, translateY 1rem->0, blur 0.5rem->0]
    
    CardHover[Card Hover Action] --> Scale[Transform: scale 1.05 & translateY -4px]
    CardHover --> Shadow[Shadow Expansion: 0_12px_40px_rgba]
    
    MarqueeLoop[Continuous Render] --> KeyframeMarquee[@keyframes marquee: translateX 0% -> -100%]
```

### 4.1 Complete CSS Keyframe Definitions (`app/globals.css`)

```css
/* 1. Marquee Forward */
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--gap, 1rem))); }
}

/* 2. Marquee Reverse */
@keyframes marquee-reverse {
  from { transform: translateX(calc(-100% - var(--gap, 1rem))); }
  to { transform: translateX(0); }
}

/* 3. Floating Animation (4s Loop) */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* 4. Entrance Reveal (Appear) */
@keyframes appear {
  0% {
    opacity: 0;
    transform: translateY(1rem);
    filter: blur(0.5rem);
  }
  50% { filter: blur(0); }
  100% {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

/* 5. Entrance Zoom (Appear-Zoom) */
@keyframes appear-zoom {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

/* 6. Radar Pulse Rotation */
@keyframes radar {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 7. Shimmer Sweep */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* 8. Wiggle Rotational Oscillation */
@keyframes wiggle {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
```

### 4.2 Motion & Transition Rules
- **Hover Micro-Interactions**: All primary cards (`TileCard`, `FeaturePillCard`, `Card`) feature `transition-all duration-300` or `duration-500` with subtle scale-up (`scale-[1.02]` to `scale-105`) and upward translation (`-translate-y-2`).
- **Marquee Pause Behavior**: `group-hover:[animation-play-state:paused]` halts marquee movement when the user hovers over feature pills.
- **Subtle Radial Backlight Glow**: Ambient radial background glows (`bg-radial from-[#2563EB]/25`) intensify and expand on card focus/hover.

---

## 🛠️ 5. Technical Architecture & Infrastructure

### 5.1 Technology Stack Summary
- **Core Framework**: `Next.js 16.2.9` (App Router + Turbopack)
- **UI Engine**: `React 19.2.7` (React Server Components)
- **Component Libraries**: `shadcn/ui`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`
- **Styling Architecture**: `Tailwind CSS v4.2.1` + `tw-animate-css`
- **Icon System**: `lucide-react v1.21.0` & Custom SVG Logos
- **Font Optimization**: `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Theme Management**: `next-themes v0.4.6`

### 5.2 Technical SEO Engine & Metadata Setup
- **Server Metadata API** (`app/layout.tsx`):
  - Dynamic Title Templates (`%s - OnlyWayOnline`)
  - Canonical URL Base (`https://onlywayonline.com`)
  - Full Keyword Array covering Web Development, SaaS, E-Commerce, and Technical SEO
  - OpenGraph Image Card (`1200x630px` resolution)
  - Twitter `summary_large_image` Cards
  - Semantic HTML5 document structure (`<main>`, `<header>`, `<section>`, `<footer>`, `<h1>`-`<h6>` tags)

### 5.3 Edge Security & Operations
- **Zero-Trust Access Architecture**: Client-side validation combined with secure HTTPS/TLS 1.3 protocol requirements.
- **Static Site Optimization (SSG / ISR)**: High-speed edge caching with sub-100ms TTFB global delivery.
- **Resource Pre-loading**: Key font variables and hero logo assets are set with Next.js `priority` loading.

---

## 📑 6. Product Requirements Document (PRD)

### 6.1 Functional Requirements

| Req ID | Feature Component | Functional Requirement Description | Acceptance Criteria |
|---|---|---|---|
| **FR-01** | Floating Pill Navbar | Sticky header anchored at top of screen with glassmorphism backdrop blur, navigation links, and action buttons. | Must remain visible on scroll, open right-side mobile drawer on screen width < 768px, and trigger smooth section jumps. |
| **FR-02** | Hero Section | Present company tagline, value proposition, action CTAs, and interactive vector technology tiles. | All CTA buttons must link to `#contact` / `#services`. Tiles must animate seamlessly. |
| **FR-03** | Tech Marquee Cloud | Render counter-scrolling logo band with technology stacks and badges. | Marquee must scroll continuously without stutter and pause on cursor hover. |
| **FR-04** | Bento Grid Capabilities | Display 5 engineering cards highlighting responsive design, stack pipeline, code preview, SEO metrics, and security. | Code switcher card must toggle between interactive live button and JSX preview cleanly. |
| **FR-05** | Phone Mockup Widget | Render complete smartphone frame with scrollable inner screen, live metrics, and trajectory graph. | Inner screen must scroll independently with scrollbar hidden (`scrollbar-none`). |
| **FR-06** | Dual-Row Feature Marquee | Display upper (R-to-L) and lower (L-to-R) counter-rotating feature pills. | Feature pills must change background and text color smoothly on hover. |
| **FR-07** | Core Services Grid | Render 8 service cards with custom icons and clear capability descriptions. | Layout must adjust automatically from 1 column (mobile) to 4 columns (desktop). |
| **FR-08** | Pricing & Engagement | Present 3 structured engagement options (Website, SaaS MVP, E-Commerce) with scope notes and feature checklists. | SaaS MVP column must highlight with brand glow border (`glow-brand`). |
| **FR-09** | FAQ Accordion | Collapsible question & answer accordions addressing agency policies, rankings, security, and onboarding. | Only one accordion item should expand at a time (`type="single"`). |
| **FR-10** | Dark/Light Mode Switcher | Allow users to toggle system visual appearance between Light Blue and Midnight Navy themes. | Theme selection must persist without layout shift or hydration flash (`suppressHydrationWarning`). |

### 6.2 Non-Functional Requirements (NFRs)
1. **Performance**:
   - Google Lighthouse Core Web Vitals target: **100/100** across Performance, SEO, Accessibility, and Best Practices.
   - Initial Page Load Time: **< 1.0 second**.
   - Time to First Byte (TTFB): **< 100 ms** at edge CDN nodes.
2. **Accessibility (a11y)**:
   - Full compliance with **WCAG 2.1 AA** guidelines.
   - Minimum color contrast ratio of **4.5:1** for standard body text and **3:1** for large titles.
   - Screen reader attributes (`aria-hidden="true"`, `sr-only`) on decorative vector graphics and icon buttons.
3. **Cross-Browser & Device Responsiveness**:
   - Seamless rendering across viewport widths from **320px** (mobile) to **1920px+** (ultra-wide desktop).
   - Compatibility with Chrome, Safari, Firefox, Edge, iOS Safari, and Android Chrome.

---

## 🛠️ 7. Maintenance & Operational Protocols

### 7.1 Local Development Commands
```bash
# Install dependencies
pnpm install

# Start local dev server with Turbopack
pnpm dev

# Execute TypeScript type verification
npx tsc --noEmit

# Execute ESLint checks
npx eslint .

# Build production bundle
pnpm build
```

### 7.2 Release Verification Checklist
- [x] All TypeScript compilation checks pass cleanly (`tsc --noEmit` exit code `0`).
- [x] All ESLint code quality checks pass without warnings or errors (`eslint` exit code `0`).
- [x] All internal anchor links (`#services`, `#about`, `#pricing`, `#faq`, `#contact`) scroll to valid section IDs.
- [x] Image assets and SVG icons render correctly in both Light and Dark mode.

---
*Document compiled and verified for OnlyWayOnline Next.js 16 Web Application.*
