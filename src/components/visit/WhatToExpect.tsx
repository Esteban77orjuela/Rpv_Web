// Qué esperar en la primera visita
import { motion } from "motion/react";
import { WHAT_TO_EXPECT } from "@/data/visit";

export function WhatToExpect() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
            Sin sorpresas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-display font-black tracking-[-2px] uppercase">
            Qué Esperar
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHAT_TO_EXPECT.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group p-8 bg-muted/20 border border-border rounded-2xl hover:border-accent/40 hover:bg-muted/40 transition-all"
            >
              <span className="text-4xl mb-6 block">{item.icon}</span>
              <h3 className="text-lg font-display font-black uppercase tracking-tight mb-3 group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
