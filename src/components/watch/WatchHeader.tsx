// Cabecera de la página En Vivo
import { motion } from "motion/react";
import { Radio, Youtube } from "lucide-react";

interface WatchHeaderProps {
  isLive: boolean;
  youtubeChannelUrl?: string;
}

export function WatchHeader({ isLive, youtubeChannelUrl }: WatchHeaderProps) {
  return (
    <section className="relative pt-36 pb-10 bg-background overflow-hidden">
      <div className="absolute top-0 left-1/2 w-full max-w-[900px] h-[400px] md:w-[900px] bg-accent/5 rounded-full blur-[180px] -z-10 -translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
              Campus Digital
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-[-3px] uppercase leading-none">
              {isLive ? (
                <>
                  Estamos <span className="text-stroke text-foreground block mt-1">En Vivo</span>
                </>
              ) : (
                <>
                  Mira <span className="text-stroke text-foreground block mt-1">Online</span>
                </>
              )}
            </h1>
          </div>

          {isLive && (
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-3 rounded-full self-start md:self-auto"
            >
              <Radio size={16} className="fill-red-400" />
              <span className="text-[11px] font-black uppercase tracking-[3px]">En Vivo Ahora</span>
            </motion.div>
          )}

          {!isLive && (
            youtubeChannelUrl ? (
              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-muted border border-border hover:border-red-500/50 hover:text-red-400 text-muted-foreground px-5 py-3 rounded-full transition-all self-start md:self-auto"
              >
                <Youtube size={18} />
                <span className="text-[11px] font-black uppercase tracking-[3px]">Suscribirse al Canal</span>
              </a>
            ) : null
          )}
        </motion.div>
      </div>
    </section>
  );
}
