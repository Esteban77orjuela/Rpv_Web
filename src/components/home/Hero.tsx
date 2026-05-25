// Banner principal de la home con CTA a visita y en vivo
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-radial-fx">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2946&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-50 transition-opacity duration-1000"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-hands-of-people-at-a-concert-clapping-23000-large.mp4" 
            type="video/mp4" 
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 container mx-auto px-6 max-w-7xl text-center text-foreground flex flex-col items-center mt-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold tracking-[4px] uppercase text-[14px] mb-6 text-accent"
        >
          Bienvenidos a casa
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-[100px] font-display font-black tracking-[-4px] uppercase mb-8 max-w-5xl leading-[0.85]"
        >
          Restauración, <span className="text-stroke block mt-2">Poder y Vida</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[18px] text-muted-foreground max-w-[500px] leading-[1.6] mb-10"
        >
          Somos una comunidad apasionada por la presencia de Dios y la transformación de vidas en el corazón de la ciudad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <Link to="/en-vivo">
            <Button size="lg" variant="default">
              Ver Último Mensaje
            </Button>
          </Link>
          <Link to="/visita">
            <Button size="lg" variant="outline">
              Planear Visita
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
