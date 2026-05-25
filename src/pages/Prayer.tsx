// Muro de oración (/oracion): formulario arriba, tarjetas aprobadas abajo
import { PrayerHeader } from "@/components/prayer/PrayerHeader";
import { PrayerWall } from "@/components/prayer/PrayerWall";
import { SEO } from "@/components/layout/SEO";

export function Prayer() {
  return (
    <div className="w-full min-h-screen bg-background">
      <SEO 
        title="Muro de Oración" 
        description="Comparte tus peticiones y únete en oración con nuestra comunidad. No estás solo, estamos orando por ti."
      />
      <PrayerHeader />
      <PrayerWall />
    </div>
  );
}
