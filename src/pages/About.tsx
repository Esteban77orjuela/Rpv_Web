// Nosotros: historia, visión y pastores (/nosotros)
import { AboutHero } from "@/components/about/AboutHero";
import { VisionSection } from "@/components/about/VisionSection";
import { PastorsGrid } from "@/components/about/PastorsGrid";

export function About() {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <AboutHero />
      <VisionSection />
      <PastorsGrid />
    </div>
  );
}
