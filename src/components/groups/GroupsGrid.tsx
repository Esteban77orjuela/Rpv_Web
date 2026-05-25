// Grilla de grupos desde data/groups.ts
import { motion } from "motion/react";
import { Home, Calendar, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function GroupsGrid() {
  return (
    <section className="py-24 bg-muted/10 border-t border-border">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-background border border-border rounded-[40px] p-8 md:p-16 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-[100px] -z-0" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight mb-8">
              Llevamos la <span className="text-accent">bendición</span> a tu hogar
            </h2>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              En RPV creemos que cada hogar es un altar. Por eso, nos movilizamos para realizar cultos personalizados en las casas de nuestra comunidad. No necesitas ser un líder, solo tener el deseo de abrir tus puertas para un tiempo de oración y palabra.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-3xl border border-border">
                <Home className="text-accent mb-4" size={32} />
                <h4 className="font-black uppercase text-[10px] tracking-[2px] mb-2">Tú solicitas</h4>
                <p className="text-xs text-muted-foreground">Pide un culto para tu familia o vecinos.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-3xl border border-border">
                <Calendar className="text-accent mb-4" size={32} />
                <h4 className="font-black uppercase text-[10px] tracking-[2px] mb-2">Programamos</h4>
                <p className="text-xs text-muted-foreground">Acordamos el día y la hora contigo.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-muted/30 rounded-3xl border border-border">
                <Phone className="text-accent mb-4" size={32} />
                <h4 className="font-black uppercase text-[10px] tracking-[2px] mb-2">Visitamos</h4>
                <p className="text-xs text-muted-foreground">Llevamos el equipo y la palabra a tu casa.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contacto">
                <Button size="lg" className="h-16 px-10 uppercase font-black tracking-[2px] flex-grow md:flex-grow-0">
                  Solicitar Culto Familiar
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Link to="/visita">
                <Button variant="outline" size="lg" className="h-16 px-10 uppercase font-black tracking-[2px]">
                  Más información
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
