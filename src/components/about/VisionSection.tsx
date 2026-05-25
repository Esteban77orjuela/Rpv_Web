// Pilares de visión de la iglesia
import { motion } from "motion/react";
import { VISION_PILLARS } from "@/data/about";

export function VisionSection() {
  return (
    <section className="py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {VISION_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <h3 className="text-4xl font-display font-black uppercase tracking-tight mb-6 text-accent">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
