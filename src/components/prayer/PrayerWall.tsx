// Muestra las peticiones ya aprobadas. Las nuevas llegan con status "pending" hasta que alguien las apruebe.
import { useState, useEffect } from 'react';
import { PrayerCard } from './PrayerCard';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';
import type { PrayerRequest } from '@/types';

export function PrayerWall() {
  const [prayers, setPrayers] = useState<PrayerRequest[]>([]);
  const [loading, setLoading] = useState(true);

  // Al montar el componente, traemos solo las peticiones ya aprobadas
  useEffect(() => {
    fetchPrayers();
  }, []);

  const fetchPrayers = async () => {
    try {
      const { data, error } = await supabase
        .from('prayer_requests')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        setPrayers(data);
      }
    } catch (error) {
      console.error('Error al cargar oraciones:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-muted/10 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {prayers.map((prayer, idx) => (
              <PrayerCard
                key={prayer.id}
                prayer={{
                  id: prayer.id,
                  author: prayer.name || 'Anónimo',
                  content: prayer.content,
                  date: new Date(prayer.created_at).toLocaleDateString('es-ES', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }),
                  initialPrayers: 0,
                }}
                index={idx}
              />
            ))}
            <div className="bg-background/50 border border-dashed border-border rounded-3xl p-8 flex flex-col items-center justify-center text-center min-h-[300px] hover:border-accent/50 transition-colors">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-display font-black uppercase tracking-tight mb-3">
                ¿No ves tu petición aquí?
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Nuestra comunidad de guerreros de oración está lista para apoyarte de lunes a
                domingo. Escribe tu carga y déjanos llevarla contigo.
              </p>
              <Button
                variant="outline"
                className="w-full text-[10px] uppercase tracking-[2px] font-bold"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Publicar una Oración
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
