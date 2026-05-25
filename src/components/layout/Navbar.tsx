// Menú principal fijo. En móvil abre panel fullscreen; en desktop es la barra redondeada
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cierra el menú móvil al navegar a otra página
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Evita hacer scroll del fondo cuando el menú móvil está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Links del menú agrupados por sección (solo datos, el JSX los pinta)
  const navigation = [
    {
      title: "Nuestra Casa",
      links: [
        { name: "Inicio", path: "/" },
        { name: "Nuestra Historia", path: "/nosotros" },
        { name: "Liderazgo", path: "/nosotros" },
        { name: "Creencias", path: "/nosotros" },
      ]
    },
    {
      title: "Experiencia",
      links: [
        { name: "Sermones", path: "/sermones" },
        { name: "Eventos", path: "/eventos" },
        { name: "Ministerios", path: "/ministerios" },
        { name: "En Vivo", path: "/en-vivo" },
      ]
    },
    {
      title: "Involúcrate",
      links: [
        { name: "Siguientes Pasos", path: "/pasos" },
        { name: "Muro de Oración", path: "/oracion" },
        { name: "Grupos de Conexión", path: "/grupos" },
        { name: "Dar", path: "/dar" },
        { name: "Contacto", path: "/contacto" },
      ]
    }
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 md:top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none transition-all duration-500",
          isScrolled ? "mt-0" : "mt-2"
        )}
      >
        <div 
          className={cn(
            "bg-foreground/95 backdrop-blur-xl border border-background/10 md:rounded-full rounded-2xl h-16 px-6 flex items-center justify-between w-full max-w-7xl pointer-events-auto transition-all duration-500 shadow-2xl text-background",
            isOpen ? "opacity-0 translate-y-[-20px] pointer-events-none" : "opacity-100"
          )}
        >
          <Link to="/" className="flex items-center gap-2 z-50 group">
            <span className="font-display font-black text-xl md:text-2xl tracking-tighter uppercase text-background group-hover:text-accent transition-colors">
              RPV
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <Link to="/en-vivo" className="font-bold uppercase tracking-[2px] text-[11px] text-background/70 hover:text-background transition-colors">
              Ver en vivo
            </Link>
            <div className="w-[4px] h-[4px] rounded-full bg-accent/50 hidden lg:block"></div>
            <Link to="/dar" className="font-bold uppercase tracking-[2px] text-[11px] text-background/70 hover:text-background transition-colors">
              Donaciones
            </Link>
            <div className="w-[4px] h-[4px] rounded-full bg-accent/50 hidden lg:block"></div>
            <Link to="/eventos" className="font-bold uppercase tracking-[2px] text-[11px] text-background/70 hover:text-background transition-colors">
              Eventos
            </Link>
          </div>

          <div className="flex items-center gap-2 md:gap-4 z-50">
            <ThemeToggle className="p-2 rounded-full hover:bg-background/10 transition-colors text-background" />
            <Link to="/visita">
              <Button className="hidden lg:inline-flex font-bold uppercase tracking-[2px] text-[11px] h-10 px-6 rounded-full bg-background text-foreground hover:bg-background/90 transition-colors">
                Planifica tu visita
              </Button>
            </Link>
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-3 text-background hover:text-accent transition-colors group cursor-pointer p-2 rounded-full hover:bg-background/10"
            >
              <div className="flex flex-col gap-[5px] items-end justify-center w-6 h-6">
                <div className="w-6 h-[2px] bg-current transition-all" />
                <div className="w-4 h-[2px] bg-current transition-all group-hover:w-6" />
                <div className="w-2 h-[2px] bg-current transition-all group-hover:w-6" />
              </div>
              <span className="font-bold uppercase tracking-[2px] text-[11px] hidden sm:block">
                Menú
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-foreground/95 backdrop-blur-3xl overflow-y-auto overflow-x-hidden px-6 md:px-12 text-background block"
          >
            <div className="absolute inset-0 z-0 bg-radial-fx opacity-20 pointer-events-none" />
            <motion.button 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 md:top-8 md:right-12 z-[110] flex items-center gap-3 text-background hover:text-accent transition-colors cursor-pointer p-4"
            >
              <span className="font-bold uppercase tracking-[2px] text-[11px] hidden sm:block">
                Cerrar
              </span>
              <div className="relative w-6 h-6 flex items-center justify-center">
                <div className="absolute w-6 h-[2px] bg-current rotate-45" />
                <div className="absolute w-6 h-[2px] bg-current -rotate-45" />
              </div>
            </motion.button>

            <div className="container mx-auto max-w-7xl relative z-10 w-full py-32 min-h-screen flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">

                {navigation.map((section, sectionIdx) => (
                  <motion.div 
                    key={section.title}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + (sectionIdx * 0.1), duration: 0.6, ease: "easeOut" }}
                  >
                    <h3 className="font-display font-bold text-accent uppercase tracking-[4px] text-[12px] mb-8 border-b border-background/10 pb-4">
                      {section.title}
                    </h3>
                    <ul className="flex flex-col gap-5">
                      {section.links.map((link, linkIdx) => (
                        <motion.li 
                          key={link.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + (sectionIdx * 0.1) + (linkIdx * 0.05), duration: 0.5 }}
                        >
                          <Link
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="group relative inline-flex items-center text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] xl:text-[4rem] font-display font-black tracking-tighter uppercase text-background hover:text-accent sm:hover:text-transparent sm:hover:text-stroke-inverted transition-all duration-300 leading-[0.9] py-1"
                          >

                            <span className="absolute -left-12 opacity-0 group-hover:opacity-100 group-hover:left-[-40px] text-accent transition-all duration-300 text-3xl hidden sm:block">
                              →
                            </span>
                            {link.name}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="mt-16 lg:mt-24 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
              >
                <div className="flex flex-wrap gap-8">
                  <a href="https://www.instagram.com/iglesiarpv/reels/" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold uppercase tracking-[2px] text-background/50 hover:text-background transition-colors">Instagram</a>
                  <a href="https://www.facebook.com/IglesiaCristianaRPV/" target="_blank" rel="noopener noreferrer" className="text-[11px] font-bold uppercase tracking-[2px] text-background/50 hover:text-background transition-colors">Facebook</a>
                  <Link to="/en-vivo" onClick={() => setIsOpen(false)} className="text-[11px] font-bold uppercase tracking-[2px] text-background/50 hover:text-background transition-colors">En Vivo</Link>
                </div>
                <a 
                  href="https://maps.app.goo.gl/9wQe4qHa6sH8fvVh8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[11px] font-bold uppercase tracking-[2px] text-accent hover:underline"
                >
                  Domingos 10:00 AM • Trans. 72F Bis # 40 - 26 Sur
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
