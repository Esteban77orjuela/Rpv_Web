// Cabecera de /sermones
import { motion } from "motion/react";

export function SermonsHeader() {
  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-full max-w-[500px] h-full min-h-[500px] md:w-[500px] bg-accent/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Biblioteca de Mensajes
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Nuestros <span className="text-stroke block mt-2">Sermones</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed">
            Sumérgete en nuestra colección de enseñanzas diseñadas para equiparte y fortalecer tu fe en cada temporada de la vida.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
