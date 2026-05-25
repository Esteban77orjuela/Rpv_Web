// Formulario de contacto → tabla Supabase "contact_messages"
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import DOMPurify from "dompurify";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const formData = new FormData(e.currentTarget);
      // DOMPurify quita HTML/scripts por si alguien pega código raro en el input
      const cleanName    = DOMPurify.sanitize(formData.get("name")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanEmail   = DOMPurify.sanitize(formData.get("email")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanSubject = DOMPurify.sanitize(formData.get("subject")?.toString() || "", { ALLOWED_TAGS: [] });
      const cleanMessage = DOMPurify.sanitize(formData.get("message")?.toString() || "", { ALLOWED_TAGS: [] });

      if (!cleanName || !cleanEmail || !cleanMessage) {
        setError("Por favor completa todos los campos requeridos.");
        return;
      }

      const { error: supabaseError } = await supabase
        .from("contact_messages")
        .insert([{ name: cleanName, email: cleanEmail, subject: cleanSubject, message: cleanMessage }]);

      if (supabaseError) throw supabaseError;

      setIsSubmitted(true);
    } catch (err) {
      console.error("Error al enviar mensaje:", err);
      setError("Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pantalla de confirmación después de enviar
  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-muted/30 p-8 md:p-12 rounded-2xl border border-border text-center py-20"
      >
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✉️</span>
        </div>
        <h3 className="text-2xl font-display font-black uppercase mb-3">¡Mensaje Recibido!</h3>
        <p className="text-muted-foreground">
          Gracias por escribirnos. El equipo de RPV revisará tu mensaje y te responderá pronto.
        </p>
        <Button className="mt-8" onClick={() => setIsSubmitted(false)}>
          Enviar otro mensaje
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-muted/30 p-8 md:p-12 rounded-2xl border border-border"
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Nombre *</label>
            <input
              required
              name="name"
              type="text"
              placeholder="Tu nombre completo"
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Email *</label>
            <input
              required
              name="email"
              type="email"
              placeholder="tu@correo.com"
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Asunto</label>
          <select
            name="subject"
            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors appearance-none"
          >
            <option value="Consulta General">Consulta General</option>
            <option value="Pedido de Oración">Pedido de Oración</option>
            <option value="Culto Familiar">Solicitar Culto Familiar</option>
            <option value="Información de Eventos">Información de Eventos</option>
            <option value="Voluntariado">Voluntariado</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Mensaje *</label>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="¿En qué podemos ayudarte?"
            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm font-medium">{error}</p>
        )}

        <Button className="w-full h-14" size="lg" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
        </Button>
      </form>
    </motion.div>
  );
}
