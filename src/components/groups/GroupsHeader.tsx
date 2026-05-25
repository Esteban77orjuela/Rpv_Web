// Cabecera de /grupos
import { motion } from "motion/react";

export function GroupsHeader() {
  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden text-center">
      <div className="absolute top-0 left-1/2 w-full max-w-[800px] h-[500px] md:w-[800px] bg-accent/10 rounded-full blur-[150px] -z-10 -translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Iglesia en Casa
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Cultos <span className="text-stroke block mt-2 text-foreground">Familiares</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Nuestra iglesia se moviliza hasta tu hogar. Un tiempo especial de oración y palabra diseñado para bendecir a tu familia y vecinos. Tú lo solicitas, nosotros vamos.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
