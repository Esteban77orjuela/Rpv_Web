// Tarjeta individual de un ministerio
import { motion } from "motion/react";
import { Clock, User, ChevronRight } from "lucide-react";
import { Ministry } from "@/data/ministries";

interface MinistryCardProps {
  ministry: Ministry;
  index: number;
}

export function MinistryCard({ ministry, index }: MinistryCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative bg-background border border-border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full"
      style={{
        ["--ministry-color" as string]: ministry.color,
      }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={ministry.image}
          alt={ministry.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute top-4 left-4 text-3xl bg-background/80 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center border border-border shadow-lg">
          {ministry.emoji}
        </div>
        {ministry.ageRange && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-[9px] font-black uppercase tracking-[2px] px-3 py-1.5 rounded-full">
            {ministry.ageRange}
          </div>
        )}
      </div>
      <div className="flex flex-col flex-grow p-7">
        <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-1 group-hover:text-accent transition-colors">
          {ministry.name}
        </h3>
        <p className="text-accent text-[10px] font-bold uppercase tracking-[3px] mb-4">
          {ministry.tagline}
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
          {ministry.description}
        </p>
        <div className="mt-6 space-y-2.5 pt-5 border-t border-border">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Clock size={14} className="text-accent shrink-0" />
            <span>{ministry.schedule}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <User size={14} className="text-accent shrink-0" />
            <span>{ministry.leader}</span>
          </div>
        </div>
        <button className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-border hover:border-accent hover:bg-accent hover:text-accent-foreground text-foreground font-black uppercase text-[11px] tracking-[2px] transition-all duration-300 group/btn">
          Quiero Participar
          <ChevronRight
            size={16}
            className="transition-transform group-hover/btn:translate-x-1"
          />
        </button>
      </div>
    </motion.article>
  );
}
