// Cabecera de /contacto
import { motion } from "motion/react";

export function ContactHeader() {
  return (
    <section className="relative pt-40 pb-16 bg-background overflow-hidden text-center md:text-left">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Conéctate
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none">
            Escríbenos <span className="text-stroke block mt-2 text-foreground">un mensaje</span>
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
