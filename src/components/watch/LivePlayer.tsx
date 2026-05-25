// Reproductor de YouTube: en vivo usa el stream del canal; si no, el último video configurado en .env
import { motion } from "motion/react";
import { PlayCircle, Calendar } from "lucide-react";

interface LivePlayerProps {
  isLive: boolean;
  youtubeChannelId?: string;
  youtubeVideoId?: string;
  youtubeChannelUrl?: string;
  nextServiceDate?: string;
}

export function LivePlayer({
  isLive,
  youtubeChannelId,
  youtubeVideoId,
  youtubeChannelUrl,
  nextServiceDate = "Domingo a las 10:00 AM",
}: LivePlayerProps) {
  const channelId = youtubeChannelId?.trim();
  const videoId = youtubeVideoId?.trim();
  const embedSrc =
    isLive && channelId
      ? `https://www.youtube.com/embed/live_stream?channel=${channelId}&autoplay=1`
      : videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : null; // null = mostramos la pantalla "no hay transmisión"

  return (
    <section className="pb-6">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-full rounded-2xl overflow-hidden border border-border bg-black"
          style={{ aspectRatio: "16/9" }}
        >
          {embedSrc ? (
            <iframe
              src={embedSrc}
              title="RPV En Vivo"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 text-white">
              <div className="text-center px-6">
                <PlayCircle size={72} strokeWidth={1} className="mx-auto mb-6 text-accent opacity-60" />
                <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-3">
                  No hay transmisión activa
                </h3>
                <p className="text-zinc-400 text-sm mb-6">
                  Únete al próximo servicio en vivo y experimenta la presencia de Dios junto a toda la familia.
                </p>
                <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 text-white px-5 py-3 rounded-full">
                  <Calendar size={16} className="text-accent" />
                  <span className="text-[11px] font-bold uppercase tracking-[2px]">
                    Próximo servicio: {nextServiceDate}
                  </span>
                </div>
              </div>
            </div>
          )}

          {isLive && (
            <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] font-black uppercase tracking-[2px] px-3 py-1.5 rounded-full flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-ping" />
              En Vivo
            </div>
          )}
        </motion.div>

        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-1">
          <div>
            <p className="font-display font-black text-lg uppercase tracking-tight">
              {isLive ? "Servicio Dominical en Vivo" : "Último Servicio"}
            </p>
            <p className="text-muted-foreground text-sm">Restauración, Poder y Vida</p>
          </div>
          {youtubeChannelUrl && (
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-bold uppercase tracking-[2px] text-muted-foreground hover:text-accent transition-colors underline underline-offset-4"
            >
              Ver en YouTube →
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
