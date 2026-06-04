// Grupos de conexión (/grupos)
import { GroupsHeader } from "@/components/groups/GroupsHeader";
import { GroupsGrid } from "@/components/groups/GroupsGrid";
import { SEO } from "@/components/layout/SEO";

export function Groups() {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <SEO
        title="Grupos de Conexión"
        description="Únete a un grupo de conexión de RPV y vive la fe en comunidad. Grupos familiares, de jóvenes y más cerca de tu barrio."
      />
      <GroupsHeader />
      <GroupsGrid />
      <section className="py-20 bg-muted/20 border-t border-border">
         <div className="container mx-auto px-6 max-w-4xl text-center">
             <h2 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight mb-4">
                ¿Te gustaría abrir tu hogar?
             </h2>
             <p className="text-muted-foreground leading-relaxed">
                Si sientes el deseo de que RPV visite tu casa y compartir la bendición con tus vecinos y amigos, no dudes en escribirnos. Estamos listos para movilizarnos y llevar la palabra hasta donde estés.
             </p>
         </div>
      </section>
    </div>
  );
}
