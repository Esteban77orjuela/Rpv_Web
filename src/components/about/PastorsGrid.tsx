// Grid del equipo pastoral
import { motion } from "motion/react";
import { PASTORAL_TEAM } from "@/data/about";

export function PastorsGrid() {
  return (
    <section className="py-32 bg-muted/20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-24">
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Nuestros Líderes
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-[-2px] uppercase">
            Equipo Pastoral
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PASTORAL_TEAM.map((pastor, i) => (
            <motion.div
              key={pastor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group flex flex-col md:flex-row gap-8 items-center bg-background border border-border p-8 rounded-2xl hover:shadow-2xl transition-all"
            >
              <div className="w-56 h-72 shrink-0 overflow-hidden rounded-xl">
                <img
                  src={pastor.image}
                  alt={pastor.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-center text-center md:text-left">
                <h3 className="text-2xl font-display font-black uppercase mb-1">{pastor.name}</h3>
                <p className="text-accent font-bold uppercase tracking-[2px] text-[10px] mb-6">{pastor.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed italic">
                  "{pastor.bio}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
