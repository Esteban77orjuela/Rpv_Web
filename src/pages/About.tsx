// Nosotros: historia, visión y pastores (/nosotros)
import { AboutHero } from "@/components/about/AboutHero";
import { VisionSection } from "@/components/about/VisionSection";
import { PastorsGrid } from "@/components/about/PastorsGrid";
import { SEO } from "@/components/layout/SEO";

export function About() {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <SEO
        title="Nuestra Historia"
        description="Conoce quiénes somos, nuestra visión y el equipo pastoral de Restauración, Poder y Vida. Una comunidad apasionada por transformar vidas."
      />
      <AboutHero />
      <VisionSection />
      <PastorsGrid />
    </div>
  );
}
