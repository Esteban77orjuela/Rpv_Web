// Página principal (/)
import { Hero } from "@/components/home/Hero";
import { FeaturedSermon } from "@/components/home/FeaturedSermon";
import { EventsGrid } from "@/components/home/EventsGrid";
import { VisitCTA } from "@/components/home/VisitCTA";
import { FEATURED_SERMON, UPCOMING_EVENTS } from "@/data/home";
import { SEO } from "@/components/layout/SEO";

export function Home() {
  return (
    <div className="w-full">
      <SEO 
        title="Inicio" 
        description="Bienvenidos a RPV Church. Un lugar para restaurar tu fe, encontrar poder en el Espíritu y vivir una vida abundante."
      />
      <Hero />
      <FeaturedSermon sermon={FEATURED_SERMON} />
      <EventsGrid events={UPCOMING_EVENTS} />
      <VisitCTA />
    </div>
  );
}
