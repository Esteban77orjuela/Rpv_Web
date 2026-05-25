// Hero de la página Dar
import { motion } from "motion/react";

export function GivingHero() {
  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-full max-w-[600px] h-full min-h-[600px] md:w-[600px] bg-accent/5 rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Generosidad
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Nuestra <span className="text-stroke block mt-2 text-foreground">Inversión</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Tu generosidad nos permite llevar el mensaje de Jesús a más personas, restaurar vidas y servir a nuestra comunidad en cada paso.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
