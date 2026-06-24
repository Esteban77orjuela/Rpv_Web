// Tarjeta de un evento del calendario
import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';
import { ChurchEvent } from '@/types';

interface EventCardProps {
  event: ChurchEvent;
  index: number;
}

export function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-muted hover:bg-muted/80 border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-[2px] px-3 py-1.5 rounded-full">
            {event.category || 'Evento'}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 bg-background px-4 py-2 rounded-xl text-center shadow-2xl border border-border backdrop-blur-md">
          <span className="block text-xs font-bold text-accent uppercase tracking-wider">
            {event.month}
          </span>
          <span className="block text-2xl font-display font-black text-foreground leading-none">
            {event.date}
          </span>
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-6 group-hover:text-accent transition-colors leading-tight">
          {event.title}
        </h3>
        <div className="space-y-4 mt-auto">
          <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
            <Clock size={16} className="text-accent" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
            <MapPin size={16} className="text-accent" />
            <span>{event.location}</span>
          </div>
        </div>
        <button className="w-full mt-8 py-4 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-[2px] hover:bg-white text-background bg-foreground transition-all">
          Registrarme
        </button>
      </div>
    </motion.div>
  );
}
