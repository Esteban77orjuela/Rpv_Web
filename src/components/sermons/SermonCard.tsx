// Tarjeta de sermón en la grilla de /sermones
import { motion } from "motion/react";
import { PlayCircle } from "lucide-react";
import { Sermon } from "@/types";

interface SermonCardProps {
  sermon: Sermon;
  index: number;
}

export function SermonCard({ sermon, index }: SermonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-video overflow-hidden rounded-lg mb-6">
        <img
          src={sermon.thumbnail}
          alt={sermon.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
          <PlayCircle 
            className="text-white w-12 h-12 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" 
            strokeWidth={1.5} 
          />
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-[2px] px-2 py-1 rounded-[2px]">
            {sermon.date}
          </span>
        </div>
      </div>
      <h3 className="text-xl font-display font-black uppercase tracking-tight mb-2 group-hover:text-accent transition-colors">
        {sermon.title}
      </h3>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full overflow-hidden bg-muted">
          <img src={sermon.preacher.image} alt={sermon.preacher.name} className="w-full h-full object-cover" />
        </div>
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {sermon.preacher.name}
        </span>
      </div>
    </motion.div>
  );
}
