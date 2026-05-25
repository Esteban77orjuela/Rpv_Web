// Métodos de diezmo/ofrenda (transferencia, efectivo, etc.)
import { motion } from "motion/react";
import { CreditCard, Landmark, MapPin, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function GivingMethods() {
  const methods = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Nequi & Daviplata",
      description: "Estamos habilitando este método. Por ahora puedes realizar tu aporte en persona durante nuestras reuniones.",
      footer: (
        <div className="bg-muted p-4 rounded-xl border border-border text-center">
          <p className="text-[10px] uppercase font-bold text-accent tracking-widest mb-2">Próximamente</p>
          <p className="text-sm text-muted-foreground font-medium italic">Publicaremos el número único y el QR oficial.</p>
        </div>
      ),
    },
    {
      icon: <Landmark className="w-8 h-8" />,
      title: "Transferencia",
      description: "Estamos confirmando los datos de la cuenta oficial. Mientras tanto, puedes aportar en persona.",
      footer: (
        <div className="bg-muted p-4 rounded-xl text-left border border-border">
          <p className="text-[10px] uppercase font-bold text-accent tracking-widest mb-1">Datos</p>
          <p className="text-sm text-muted-foreground font-medium italic">Próximamente</p>
        </div>
      ),
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Aporte en Línea",
      description: "Estamos configurando el pago en línea para PSE y tarjetas.",
      footer: (
        <Button size="lg" className="w-full h-14 uppercase tracking-widest text-[11px]" disabled>
          Próximamente
        </Button>
      ),
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "En Persona",
      description: "Puedes entregar tus diezmos y ofrendas en sobre durante nuestras reuniones.",
      footer: (
        <div className="text-center py-4 border border-dashed border-border rounded-xl">
          <p className="text-sm text-muted-foreground font-medium italic">Domingos 10:00 AM</p>
          <p className="text-[10px] uppercase font-bold text-accent mt-1">Sede Principal</p>
        </div>
      ),
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {methods.map((method, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background border border-border p-8 rounded-[32px] flex flex-col text-center hover:shadow-2xl hover:border-accent/20 transition-all shadow-sm h-full"
            >
              <div className="mx-auto w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 transform -rotate-3 group-hover:rotate-0 transition-transform">
                {method.icon}
              </div>
              <h3 className="text-xl font-display font-black uppercase tracking-tight mb-4 leading-tight">
                {method.title}
              </h3>
              <p className="text-muted-foreground text-[13px] leading-relaxed mb-8 flex-grow">
                {method.description}
              </p>
              <div className="mt-4">
                {method.footer}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
