// Sección RPV Kids en la página de visita
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Baby, Shield, Smile } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function KidsMinistry() {
  const features = [
    { icon: <Baby size={24} />, label: "Bebés hasta 12 años" },
    { icon: <Shield size={24} />, label: "Ambiente 100% seguro" },
    { icon: <Smile size={24} />, label: "Maestros capacitados" },
  ];

  return (
    <section className="py-24 bg-muted/20 border-y border-border overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[450px] rounded-2xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1540479859555-17af45c78602?q=80&w=2940&auto=format&fit=crop"
              alt="RPV Kids Ministry"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <span className="bg-accent text-accent-foreground font-black uppercase tracking-[2px] text-[10px] px-4 py-2 rounded-full">
                RPV Kids
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
              Para los más pequeños
            </span>
            <h2 className="text-5xl font-display font-black tracking-[-2px] uppercase leading-none mb-6">
              Ministerio de Niños
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              En <strong className="text-foreground">RPV Kids</strong> los niños no solo "esperan" mientras sus padres están en el servicio — ellos tienen su propia experiencia de adoración y enseñanza bíblica diseñada especialmente para su edad. ¡Un lugar donde los niños aman ir!
            </p>

            <div className="space-y-4 mb-10">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-4 text-foreground font-medium">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                    {f.icon}
                  </div>
                  {f.label}
                </div>
              ))}
            </div>

            <div className="p-6 bg-background border border-border rounded-xl">
              <p className="text-sm font-bold text-foreground mb-1">⏰ Check-in disponible</p>
              <p className="text-muted-foreground text-sm">
                30 minutos antes de cada servicio dominical. El área de check-in está ubicada en la entrada principal.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
