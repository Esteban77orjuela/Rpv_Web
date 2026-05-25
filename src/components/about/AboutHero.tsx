// Hero de la página Nosotros
import { motion } from "motion/react";

export function AboutHero() {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2940&auto=format&fit=crop"
          alt="Community"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Nuestra Historia
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none">
            Somos Una <span className="text-stroke block mt-2 text-foreground">Familia</span>
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
