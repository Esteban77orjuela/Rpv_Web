// Tarjeta de una petición en el muro. El contador "oré por ti" es solo local (no guarda en BD aún)
import { useState } from "react";
import { motion } from "motion/react";
import { Heart, HandHeart, CheckCircle2 } from "lucide-react";
import { PrayerRequest } from "@/data/prayers";

export function PrayerCard({ prayer, index }: { prayer: PrayerRequest; index: number }) {
  const [hasPrayed, setHasPrayed] = useState(false);
  const [prayersCount, setPrayersCount] = useState(prayer.initialPrayers);

  const handlePrayClick = () => {
    if (!hasPrayed) {
      setHasPrayed(true);
      setPrayersCount((prev) => prev + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-background border border-border rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden group hover:shadow-2xl hover:border-accent/30 transition-all duration-500"
    >
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center border border-border shrink-0">
            <span className="font-display font-bold text-accent uppercase text-sm">
              {prayer.author.substring(0, 1)}
            </span>
          </div>
          <div>
            <h4 className="font-bold text-foreground text-sm uppercase tracking-wider">{prayer.author}</h4>
            <span className="text-xs text-muted-foreground font-medium">{prayer.date}</span>
          </div>
        </div>
        <div className="bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-full flex items-center gap-2">
          <HandHeart size={14} className="text-accent" />
          <span className="text-accent text-xs font-bold">{prayersCount}</span>
        </div>
      </div>
      <p className="text-muted-foreground text-[15px] md:text-base leading-relaxed flex-grow font-medium">
        "{prayer.content}"
      </p>
      {prayer.tags && prayer.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-6">
          {prayer.tags.map(tag => (
            <span key={tag} className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground bg-muted px-2.5 py-1 rounded-md">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="h-px w-full bg-border mt-8 mb-6" />
      <button
        onClick={handlePrayClick}
        disabled={hasPrayed}
        className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-black uppercase text-[11px] tracking-[2px] transition-all duration-300 ${
          hasPrayed 
          ? "bg-accent/10 text-accent cursor-default border border-accent/30" 
          : "bg-foreground text-background hover:bg-accent hover:text-accent-foreground shadow-lg shadow-foreground/20 hover:shadow-accent/30"
        }`}
      >
        {hasPrayed ? (
          <>
            <CheckCircle2 size={18} />
            Has orado por esto
          </>
        ) : (
          <>
            <Heart size={18} />
            Estoy orando por ti
          </>
        )}
      </button>
    </motion.div>
  );
}
