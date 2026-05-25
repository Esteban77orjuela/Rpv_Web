// Horarios de cultos (datos en data/visit.ts)
import { motion } from "motion/react";
import { Clock } from "lucide-react";
import { SERVICE_TIMES } from "@/data/visit";

export function ServiceTimes() {
  return (
    <section className="py-24 bg-muted/20 border-y border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
            Reuniones
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-black tracking-[-2px] uppercase">
            Horarios de Servicio
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_TIMES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-10 rounded-2xl border text-center transition-all ${
                service.highlight
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-background border-border hover:border-accent/40 hover:shadow-lg"
              }`}
            >
              {service.highlight && (
                <span className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-[2px] bg-accent-foreground/10 px-3 py-1 rounded-full">
                  Principal
                </span>
              )}
              <h3
                className={`text-3xl font-display font-black uppercase tracking-tight mb-2 ${
                  service.highlight ? "text-accent-foreground" : "text-foreground"
                }`}
              >
                {service.day}
              </h3>
              <p
                className={`text-[10px] font-bold uppercase tracking-[3px] mb-8 ${
                  service.highlight ? "text-accent-foreground/70" : "text-muted-foreground"
                }`}
              >
                {service.label}
              </p>
              <div className="space-y-3">
                {service.times.map((time) => (
                  <div
                    key={time}
                    className={`flex items-center justify-center gap-3 text-lg font-bold ${
                      service.highlight ? "text-accent-foreground" : "text-foreground"
                    }`}
                  >
                    <Clock
                      size={18}
                      className={service.highlight ? "text-accent-foreground/60" : "text-accent"}
                    />
                    {time}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          📍 Todos los servicios se realizan en{" "}
          <a
            href="https://maps.app.goo.gl/9wQe4qHa6sH8fvVh8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground font-medium hover:text-accent underline underline-offset-4 transition-colors"
          >
            Transversal 72F Bis # 40 - 26 Sur
          </a>
        </p>
      </div>
    </section>
  );
}
