// Diezmos y ofrendas (/dar)
import { GivingHero } from "@/components/giving/GivingHero";
import { GivingMethods } from "@/components/giving/GivingMethods";
import { ShieldCheck, Heart } from "lucide-react";
import { SEO } from "@/components/layout/SEO";

export function Give() {
  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title="Aportes" 
        description="Apoya la visión de RPV. Tu generosidad nos permite seguir transformando vidas y extendiendo el Reino de Dios."
      />
      <GivingHero />
      <GivingMethods />
      <section className="py-24 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="flex justify-center gap-8 mb-10 text-accent">
            <ShieldCheck size={48} strokeWidth={1.5} />
            <Heart size={48} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight mb-6">
            Seguridad y Transparencia
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Todos tus aportes en línea son procesados a través de plataformas encriptadas de alta seguridad. 
            Como iglesia, mantenemos auditorías constantes para asegurar que cada recurso sea administrado 
            con integridad absoluta y destinado al crecimiento del Reino de Dios.
          </p>
        </div>
      </section>
    </div>
  );
}
