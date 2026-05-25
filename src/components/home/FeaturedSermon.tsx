// Bloque del sermón destacado en la home
import { motion } from "motion/react";
import { PlayCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Sermon } from "@/types";

interface FeaturedSermonProps {
  sermon: Sermon;
}

export function FeaturedSermon({ sermon }: FeaturedSermonProps) {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group cursor-pointer"
          >
            <div className="aspect-video overflow-hidden rounded-xl">
              <img
                src={sermon.thumbnail}
                alt={sermon.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 rounded-xl flex items-center justify-center">
              <PlayCircle className="text-white w-20 h-20 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" strokeWidth={1.5} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-display font-bold tracking-[2px] uppercase text-[11px] text-accent mb-4 block">
              Último Mensaje
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-black tracking-[-2px] uppercase mb-6">
              {sermon.title}
            </h2>
            <p className="text-muted-foreground text-[18px] mb-8 leading-[1.6]">
              {sermon.description}
            </p>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                <img src={sermon.preacher.image} alt={sermon.preacher.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <p className="font-bold text-foreground">{sermon.preacher.name}</p>
                <p className="text-sm text-muted-foreground">{sermon.date}</p>
              </div>
            </div>
            <Link to="/en-vivo">
              <Button className="group" variant="outline">
                Ver Mensaje Completo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
