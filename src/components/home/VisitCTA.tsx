// Invitación a planificar la primera visita
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function VisitCTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-radial-fx">
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-overlay">
        <img
          src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2940&auto=format&fit=crop"
          alt="Gathering"
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center text-foreground">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-[-3px] uppercase mb-6"
        >
          No fuiste creado para hacer la vida solo.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[18px] text-muted-foreground mb-10 leading-[1.6]"
        >
          Únete a nosotros este domingo. Tenemos un lugar preparado especialmente para ti y tu familia.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link to="/visita">
            <Button size="lg" variant="default">
              Planifica tu visita
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
