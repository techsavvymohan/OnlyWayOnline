import BentoGrid from "../components/sections/bento-grid/default";
import CTA from "../components/sections/cta/default";
import FAQ from "../components/sections/faq/default";
import FeatureMarquee from "../components/sections/feature-marquee/default";
import Footer from "../components/sections/footer/default";
import Hero from "../components/sections/hero/default";
import Items from "../components/sections/items/default";
import Logos from "../components/sections/logos/default";
import Navbar from "../components/sections/navbar/default";
import Pricing from "../components/sections/pricing/default";
import Stats from "../components/sections/stats/default";
import { LayoutLines } from "../components/ui/layout-lines";
import ScrollReveal from "../components/ui/scroll-reveal";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full overflow-x-hidden">
      <LayoutLines />
      <Navbar />

      <Hero />

      <ScrollReveal animation="fade-up" delay={100}>
        <Logos />
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={150}>
        <BentoGrid />
      </ScrollReveal>

      <ScrollReveal animation="fade-up" delay={150}>
        <FeatureMarquee />
      </ScrollReveal>

      <ScrollReveal animation="fade-up" delay={150}>
        <Items />
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={150}>
        <Stats />
      </ScrollReveal>

      <ScrollReveal animation="fade-up" delay={150}>
        <Pricing />
      </ScrollReveal>

      <ScrollReveal animation="fade-up" delay={150}>
        <FAQ />
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={150}>
        <CTA />
      </ScrollReveal>

      <Footer />
    </main>
  );
}
