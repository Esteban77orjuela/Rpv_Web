// Cabecera de /ministerios
import { motion } from "motion/react";

export function MinistriesHeader() {
  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 w-full max-w-[500px] h-full min-h-[500px] md:w-[500px] bg-accent/5 rounded-full blur-[150px] -z-10 -translate-x-1/2 -translate-y-1/3" />
      <div className="absolute top-0 right-0 w-full max-w-[400px] h-[400px] md:w-[400px] bg-accent/5 rounded-full blur-[130px] -z-10 translate-x-1/2 -translate-y-1/3" />

      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
            Comunidad
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-8xl font-display font-black tracking-[-3px] uppercase leading-none mb-8">
            Encuentra<br />
            <span className="text-stroke text-foreground">Tu Lugar</span>
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl">
            En RPV creemos que cada persona tiene un propósito único. Nuestros ministerios son el espacio donde ese propósito cobra vida dentro de una comunidad que te impulsa.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap gap-12 mt-16 pt-12 border-t border-border"
        >
          {[
            { value: "6", label: "Ministerios Activos" },
            { value: "200+", label: "Voluntarios Sirviendo" },
            { value: "5", label: "Días de Reunión / Semana" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-4xl font-display font-black text-accent">{stat.value}</p>
              <p className="text-muted-foreground text-sm font-medium mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

