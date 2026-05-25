// Transmisión en vivo (/en-vivo). Configuración de YouTube en .env.local
import { WatchHeader } from "@/components/watch/WatchHeader";
import { LivePlayer } from "@/components/watch/LivePlayer";
import { SermonArchive } from "@/components/watch/SermonArchive";
import { InteractionBar } from "@/components/watch/InteractionBar";
import { Bell, Youtube } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/layout/SEO";

// "true" cuando hay culto en vivo; si no, muestra el último video o pantalla de espera
const IS_LIVE = import.meta.env.VITE_RPV_IS_LIVE === "true";
const YOUTUBE_CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;
const YOUTUBE_VIDEO_ID = import.meta.env.VITE_YOUTUBE_LATEST_VIDEO_ID;
const YOUTUBE_CHANNEL_URL = import.meta.env.VITE_YOUTUBE_CHANNEL_URL;

export function Watch() {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <SEO 
        title="En Vivo" 
        description="Únete a nuestra transmisión en vivo y vive la experiencia RPV desde cualquier parte del mundo."
      />
      <WatchHeader isLive={IS_LIVE} youtubeChannelUrl={YOUTUBE_CHANNEL_URL} />
      <LivePlayer
        isLive={IS_LIVE}
        youtubeChannelId={YOUTUBE_CHANNEL_ID}
        youtubeVideoId={YOUTUBE_VIDEO_ID}
        youtubeChannelUrl={YOUTUBE_CHANNEL_URL}
        nextServiceDate="Domingo a las 10:00 AM"
      />
      {IS_LIVE && <InteractionBar />} {/* botones rápidos: nuevo, oración, dar… solo durante el vivo */}
      {YOUTUBE_CHANNEL_URL && (
        <div className="border-y border-border bg-muted/20 py-10 mb-6">
          <div className="container mx-auto px-6 max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                <Youtube size={22} />
              </div>
              <div>
                <p className="font-display font-black text-base uppercase tracking-tight">Suscríbete al canal</p>
                <p className="text-muted-foreground text-sm">Recibe una notificación cada vez que transmitamos en vivo</p>
              </div>
            </div>
            <div className="flex gap-3">
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="default" className="gap-2">
                  <Youtube size={16} /> Suscribirse
                </Button>
              </a>
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="gap-2">
                  <Bell size={16} /> Activar Notificaciones
                </Button>
              </a>
            </div>
          </div>
        </div>
      )}

      <SermonArchive />
    </div>
  );
}
