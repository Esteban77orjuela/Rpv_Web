// Contacto (/contacto) — formulario guarda en Supabase tabla contact_messages
import { ContactHeader } from "@/components/contact/ContactHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactContent } from "@/components/contact/ContactContent";

export function Contact() {
  return (
    <div className="w-full min-h-screen bg-background pb-32">
      <ContactHeader />
      <section className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <ContactContent />
          <ContactForm />
        </div>
      </section>

      <section className="container mx-auto px-6 max-w-7xl mt-24">
        <div className="w-full h-[420px] bg-muted/20 border border-border rounded-2xl overflow-hidden hover:border-accent/40 hover:shadow-lg transition-all">
          <iframe
            src="https://www.google.com/maps?q=Transversal%2072F%20Bis%20%23%2040%20-%2026%20Sur&output=embed"
            title="Ubicación Iglesia RPV"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="text-center mt-6">
          <a
            href="https://maps.app.goo.gl/cWz3ExQ21BSLTzkP6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase font-bold tracking-[3px] text-foreground hover:text-accent underline underline-offset-4 transition-colors"
          >
            Abrir en Google Maps →
          </a>
        </div>
      </section>
    </div>
  );
}
