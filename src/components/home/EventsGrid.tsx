// Próximos eventos (máx. 3) con link a /eventos
import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { ChurchEvent } from "@/types";

interface EventsGridProps {
  events: ChurchEvent[];
}

export function EventsGrid({ events }: EventsGridProps) {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-display font-bold tracking-[2px] uppercase text-[11px] text-accent mb-4 block">
              Conéctate
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-black tracking-[-2px] uppercase">
              Próximos Eventos
            </h2>
          </motion.div>
          <Link to="/eventos">
            <Button variant="outline" className="hidden md:flex">
              Ver todo el calendario
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-muted hover:bg-muted/80 backdrop-blur-md rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer border border-border"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-background px-3 py-2 rounded-[4px] text-center shadow-sm border border-border">
                  <span className="block text-[11px] font-bold text-accent uppercase tracking-[1px]">{event.month}</span>
                  <span className="block text-xl font-display font-black text-foreground leading-none mt-1">{event.date}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black font-display uppercase tracking-tight mb-4 group-hover:text-accent transition-colors">{event.title}</h3>
                <div className="space-y-2 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <Link to="/eventos">
          <Button variant="outline" className="w-full mt-8 md:hidden">
            Ver todo el calendario
          </Button>
        </Link>
      </div>
    </section>
  );
}
