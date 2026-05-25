// Formulario para enviar petición de oración (queda en moderación antes de verse en el muro)
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import DOMPurify from "dompurify";
import { supabase } from "@/lib/supabase";

export function PrayerHeader() {
  const [submitted, setSubmitted] = useState(false); // true = mostramos mensaje de éxito en vez del form
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Aquí puedes poner palabras a filtrar; la moderación final también está en Supabase
    const forbiddenWords: string[] = [];
    try {
      const formData = new FormData(e.currentTarget);
      const rawName = formData.get("name")?.toString() || "Anónimo"; // si dejan el nombre vacío
      const rawContent = formData.get("content")?.toString() || "";
      const isPublic = formData.get("public") === "on"; // checkbox "publicar en el muro"
      const cleanName = DOMPurify.sanitize(rawName, { ALLOWED_TAGS: [] });
      const cleanContent = DOMPurify.sanitize(rawContent, { ALLOWED_TAGS: [] });
      const hasBadWords = forbiddenWords.some(word => 
        cleanContent.toLowerCase().includes(word.toLowerCase())
      );

      if (hasBadWords) {
        alert("Tu mensaje contiene lenguaje no permitido. Por favor, sé respetuoso.");
        return;
      }

      if (!cleanContent) return;

      const { error } = await supabase
        .from('prayer_requests')
        .insert([
          { 
            name: cleanName, 
            content: cleanContent, 
            is_public: isPublic,
            status: 'pending' // un admin aprueba en Supabase antes de que salga en PrayerWall
          }
        ]);

      if (error) throw error;

      setSubmitted(true);
    } catch (error) {
      console.error("Error al guardar la petición:", error);
      alert("Hubo un error al enviar tu petición. Por favor, intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative pt-40 pb-20 bg-background overflow-hidden">
      <div className="absolute top-0 right-1/4 w-full max-w-[600px] h-full min-h-[600px] md:w-[600px] bg-accent/5 rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-6 block">
              Comunidad que ora
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-[-2px] uppercase leading-none mb-8">
              Llevamos tus <br />
              <span className="text-stroke text-foreground block mt-2">Cargas</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg">
              Creemos en el poder innegable de la oración. Sea grande o pequeño aquello que atraviesas hoy, nuestra iglesia entera quiere cubrirte. Escribe tu petición y verás cómo cientos se unen en fe por ti.
            </p>

            <div className="flex gap-6 border-l-2 border-accent pl-6">
              <div>
                <p className="text-4xl font-display font-black text-foreground">3k+</p>
                <p className="text-xs uppercase font-bold tracking-[2px] text-muted-foreground mt-1">Oraciones Contestadas</p>
              </div>
              <div>
                <p className="text-4xl font-display font-black text-foreground">24/7</p>
                <p className="text-xs uppercase font-bold tracking-[2px] text-muted-foreground mt-1">Soporte Espiritual</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background border border-border p-8 md:p-10 rounded-3xl shadow-2xl relative"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">🙏</span>
                </div>
                <h3 className="text-2xl font-display font-black uppercase mb-4">Petición Recibida</h3>
                <p className="text-muted-foreground">
                  Tu petición ha sido añadida de forma segura a nuestro Muro de Oración. Nuestra comunidad comenzará a orar por ti hoy mismo.
                </p>
                <Button 
                  className="mt-8" 
                  onClick={() => setSubmitted(false)}
                >
                  Enviar otra petición
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-2">Pide Oración</h3>
                  <p className="text-sm text-muted-foreground">Puedes escoger permanecer en el anonimato si lo deseas.</p>
                </div>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Tu nombre (o déjalo en blanco para Anónimo)" 
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                  <textarea 
                    required
                    name="content"
                    placeholder="¿Cómo podemos orar por ti?" 
                    rows={4}
                    className="w-full bg-muted/50 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                  />
                  <div className="flex items-center gap-3 bg-muted/30 p-3 rounded-lg border border-border">
                    <input type="checkbox" id="public" name="public" className="accent-accent w-4 h-4" defaultChecked />
                    <label htmlFor="public" className="text-xs text-muted-foreground font-medium">
                      Publicar en el Muro de Oración público
                    </label>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full h-14 uppercase font-black tracking-[2px]" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar Petición"}
                </Button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
