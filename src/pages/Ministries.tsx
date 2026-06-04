// Ministerios (/ministerios)
import { MinistriesHeader } from "@/components/ministries/MinistriesHeader";
import { MinistriesGrid } from "@/components/ministries/MinistriesGrid";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Heart } from "lucide-react";
import { SEO } from "@/components/layout/SEO";

export function Ministries() {
  return (
    <div className="w-full min-h-screen bg-background pb-24">
      <SEO
        title="Ministerios"
        description="Descubre los ministerios de RPV: música, jóvenes, niños, intercesóres y más. Encuentra dónde puedes servir y marcar la diferencia."
      />
      <MinistriesHeader />
      <MinistriesGrid />
      {/* CTA al final por si alguien no sabe qué ministerio elegir */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <Heart size={48} strokeWidth={1.5} className="text-accent mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-[-2px] uppercase mb-6">
            ¿No sabes por dónde empezar?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">
            Escríbenos y con gusto te ayudamos a encontrar el ministerio que se alinea con tus dones, tu tiempo y tu etapa de vida.
          </p>
          <Link to="/contacto">
            <Button size="lg" className="h-14 px-12 font-black uppercase tracking-[2px]">
              Contáctanos
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
