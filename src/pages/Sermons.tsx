// Biblioteca de sermones (/sermones)
import { SermonsHeader } from "@/components/sermons/SermonsHeader";
import { SermonCard } from "@/components/sermons/SermonCard";
import { ALL_SERMONS } from "@/data/sermons";
import { SEO } from "@/components/layout/SEO";

export function Sermons() {
  return (
    <div className="w-full min-h-screen bg-background pb-32">
      <SEO
        title="Sermones"
        description="Explora nuestra biblioteca de enseñanzas y mensajes bíblicos que transformarán tu vida."
      />
      <SermonsHeader />

      <section className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {ALL_SERMONS.map((sermon, index) => (
            <SermonCard key={sermon.id} sermon={sermon} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
