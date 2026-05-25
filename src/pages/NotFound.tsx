// Página 404 — ruta no definida en App.tsx
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/layout/SEO";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <SEO title="Página no encontrada" description="La página que buscas no existe o fue movida." />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <h1 className="text-[120px] sm:text-[180px] font-display font-black leading-none tracking-tighter text-foreground opacity-10">
          404
        </h1>
        <h2 className="text-3xl sm:text-4xl font-display font-black uppercase tracking-tight -mt-8 mb-4">
          Página no encontrada
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10">
          Lo sentimos, la página que estás buscando no existe o ha sido movida a otra dirección.
        </p>
        <Link to="/">
          <Button size="lg" className="uppercase font-black tracking-[2px]">
            Volver al Inicio
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
