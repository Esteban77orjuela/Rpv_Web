// Registro de visitantes → tabla "visit_registrations"
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import DOMPurify from "dompurify";

export function VisitForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);
      const cleanFirstName = DOMPurify.sanitize(formData.get("firstName")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanLastName  = DOMPurify.sanitize(formData.get("lastName")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanPhone     = DOMPurify.sanitize(formData.get("phone")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanService   = DOMPurify.sanitize(formData.get("service")?.toString() || "", { ALLOWED_TAGS: [] });
      const bringingKids   = formData.get("kids") === "Sí"; // radio del formulario

      if (!cleanFirstName || !cleanLastName || !cleanPhone) {
        setError("Por favor completa todos los campos requeridos.");
        return;
      }

      const { error: supabaseError } = await supabase
        .from("visit_registrations")
        .insert([{
          first_name: cleanFirstName,
          last_name: cleanLastName,
          phone: cleanPhone,
          planned_service: cleanService,
          bringing_kids: bringingKids,
        }]);

      if (supabaseError) throw supabaseError;

      setIsSubmitted(true);
    } catch (err) {
      console.error("Error al registrar visita:", err);
      setError("Hubo un error al enviar tu registro. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-muted/20 border-t border-border">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
            Cuéntanos
          </span>
          <h2 className="text-5xl font-display font-black tracking-[-2px] uppercase leading-none mb-4">
            Pre-Regístrate
          </h2>
          <p className="text-muted-foreground">
            No es obligatorio, pero si nos avisas, nos aseguraremos de que alguien del equipo esté listo para darte la bienvenida personalmente.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background border border-border rounded-2xl p-8 md:p-12"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">🙌</span>
              </div>
              <h3 className="text-2xl font-display font-black uppercase mb-3">¡Te esperamos!</h3>
              <p className="text-muted-foreground">
                Hemos recibido tu registro. El equipo de bienvenida de RPV estará preparado para recibirte.
              </p>
              <Button className="mt-8" onClick={() => setIsSubmitted(false)}>
                Registrar otra visita
              </Button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Nombre *
                  </label>
                  <input
                    required
                    name="firstName"
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full bg-muted/20 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Apellido *
                  </label>
                  <input
                    required
                    name="lastName"
                    type="text"
                    placeholder="Tu apellido"
                    className="w-full bg-muted/20 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  WhatsApp / Teléfono *
                </label>
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+57 300 000 0000"
                  className="w-full bg-muted/20 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  ¿Cuándo planeas visitarnos?
                </label>
                <select
                  name="service"
                  className="w-full bg-muted/20 border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors appearance-none"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="Domingo 10:00 AM">Domingo 10:00 AM – Culto General</option>
                  <option value="Miércoles 7:00 PM">Miércoles 7:00 PM – Hora de Oración</option>
                  <option value="Viernes 7:00 PM">Viernes 7:00 PM – Escuela de Biblia / Culto Familiar</option>
                  <option value="Sábado 3:00 PM">Sábado 3:00 PM – Jóvenes</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  ¿Vienes con niños?
                </label>
                <div className="flex gap-4">
                  {["Sí", "No"].map((opt) => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="kids"
                        value={opt}
                        defaultChecked={opt === "No"}
                        className="accent-accent w-4 h-4"
                      />
                      <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                        {opt}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-sm font-medium">{error}</p>
              )}

              <Button className="w-full h-14" size="lg" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "¡Ya voy para allá! 🙌"}
              </Button>

              <p className="text-center text-[11px] text-muted-foreground">
                Tu información es privada y solo será usada por el equipo de bienvenida.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
