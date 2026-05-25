// Cabecera de /visita
import { motion } from "motion/react";

export function VisitHeader() {
  return (
    <section className="relative pt-40 pb-24 bg-background overflow-hidden">
      <div className="absolute top-0 left-1/2 w-full max-w-[800px] h-[500px] md:w-[800px] bg-accent/5 rounded-full blur-[160px] -z-10 -translate-x-1/2 -translate-y-1/3" />

      <div className="container mx-auto px-6 max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Primera visita
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Te estamos{" "}
            <span className="text-stroke text-foreground block mt-2">Esperando</span>
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl mx-auto">
            Queremos que tu primera visita sea inolvidable. Aquí encontrarás todo lo que necesitas saber antes de llegar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
