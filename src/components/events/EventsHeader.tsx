// Cabecera de /eventos
import { motion } from "motion/react";

export function EventsHeader() {
  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden text-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-accent/5 rounded-full blur-[120px] -z-10 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            No camines solo
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Nuestros <span className="text-stroke block mt-2 text-foreground">Eventos</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Desde noches de adoración hasta reuniones grupales, siempre hay un lugar para ti en nuestra familia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
