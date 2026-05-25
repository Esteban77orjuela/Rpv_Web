// Flujo en 3 pasos: elegir camino → formulario → confirmación. Guarda en next_steps_submissions
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Droplets, Users, HandHeart, ChevronLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import DOMPurify from "dompurify";

type StepPath = "jesus" | "baptism" | "groups" | "serve" | null;

export function NextStepsFlow() {
  const [currentPath, setCurrentPath] = useState<StepPath>(null); // jesus | baptism | groups | serve
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tarjetas de la pantalla inicial (cada una abre el formulario con un path distinto)
  const paths = [
    {
      id: "jesus",
      title: "Acepté a Jesús",
      description: "Tomaste la mejor decisión de tu vida. Queremos regalarte material para empezar.",
      icon: Heart,
      color: "text-red-500",
      bgHover: "hover:bg-red-500/10 hover:border-red-500/50"
    },
    {
      id: "baptism",
      title: "Bautismo",
      description: "Da el paso público de fe. Conoce nuestras próximas fechas de bautismo.",
      icon: Droplets,
      color: "text-blue-500",
      bgHover: "hover:bg-blue-500/10 hover:border-blue-500/50"
    },
    {
      id: "groups",
      title: "Grupos Pequeños",
      description: "No camines solo. Encuentra una comunidad cerca de tu casa.",
      icon: Users,
      color: "text-green-500",
      bgHover: "hover:bg-green-500/10 hover:border-green-500/50"
    },
    {
      id: "serve",
      title: "Servir",
      description: "Usa tus dones para bendecir a otros. Únete a uno de nuestros equipos.",
      icon: HandHeart,
      color: "text-accent",
      bgHover: "hover:bg-accent/10 hover:border-accent/50"
    }
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!currentPath) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const rawName = formData.get("fullName")?.toString() || "";
      const rawPhone = formData.get("phone")?.toString() || "";
      const rawEmail = formData.get("email")?.toString() || "";
      const rawDetails = formData.get("details")?.toString() || "";
      const cleanName = DOMPurify.sanitize(rawName, { ALLOWED_TAGS: [] });
      const cleanPhone = DOMPurify.sanitize(rawPhone, { ALLOWED_TAGS: [] });
      const cleanEmail = DOMPurify.sanitize(rawEmail, { ALLOWED_TAGS: [] });
      const cleanDetails = DOMPurify.sanitize(rawDetails, { ALLOWED_TAGS: [] });

      const { error } = await supabase
        .from('next_steps_submissions')
        .insert([
          { 
            path: currentPath, 
            full_name: cleanName, 
            phone: cleanPhone, 
            email: cleanEmail,
            details: cleanDetails ? { selection: cleanDetails } : null // JSON con la opción del select si aplica
          }
        ]);

      if (error) throw error;
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error al guardar en next_steps_submissions:", error);
      alert("Hubo un error al procesar tu solicitud. Por favor intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFlow = () => {
    setCurrentPath(null);
    setIsSubmitted(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-6 min-h-[600px] flex flex-col justify-center">
      {/* AnimatePresence anima al cambiar entre: elegir camino / formulario / gracias */}
      <AnimatePresence mode="wait">
        {!currentPath && !isSubmitted && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center mb-16">
              <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-4 block">
                Tu Camino de Crecimiento
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-[-2px] uppercase leading-none mb-6">
                Siguientes <span className="text-stroke text-foreground">Pasos</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
                Dios siempre tiene un próximo paso para nosotros. No importa si llevas un día o diez años caminando con Él. ¿En qué etapa te encuentras hoy?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paths.map((path) => (
                <button
                  key={path.id}
                  onClick={() => setCurrentPath(path.id as StepPath)}
                  className={`group bg-background border border-border p-8 rounded-3xl text-left transition-all duration-300 flex flex-col ${path.bgHover}`}
                >
                  <path.icon size={42} strokeWidth={1.5} className={`${path.color} mb-6 transition-transform group-hover:scale-110`} />
                  <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-2">
                    {path.title}
                  </h3>
                  <p className="text-muted-foreground flex-grow mb-6">
                    {path.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-foreground group-hover:text-accent transition-colors mt-auto">
                    Comenzar <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
        {currentPath && !isSubmitted && (
          <motion.div
            key="form"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="bg-background border border-border p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl mx-auto w-full relative"
          >
            <button 
              onClick={() => setCurrentPath(null)}
              className="absolute top-8 left-8 text-muted-foreground hover:text-foreground flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] transition-colors"
            >
              <ChevronLeft size={16} /> Volver
            </button>

            <div className="mt-12 mb-8">
              {currentPath === "jesus" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-display font-black uppercase tracking-tight mb-4">¡Celebramos Contigo!</h2>
                  <p className="text-muted-foreground">Déjanos tus datos para enviarte una guía de primeros pasos y un regalo especial de bienvenida a la familia de Dios.</p>
                </>
              )}
              {currentPath === "baptism" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-display font-black uppercase tracking-tight mb-4">Paso de Obediencia</h2>
                  <p className="text-muted-foreground">Inscríbete a nuestra próxima clase pre-bautismal y entérate de las fechas de celebración.</p>
                </>
              )}
              {currentPath === "groups" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-display font-black uppercase tracking-tight mb-4">Encuentra Tu Tribu</h2>
                  <p className="text-muted-foreground">Dinos qué tipo de grupo buscas y te conectaremos con el líder más cercano a tu etapa de vida.</p>
                </>
              )}
              {currentPath === "serve" && (
                <>
                  <h2 className="text-3xl md:text-4xl font-display font-black uppercase tracking-tight mb-4">Únete al Equipo</h2>
                  <p className="text-muted-foreground">La grandeza se mide en el servicio. Cuéntanos en qué áreas te gustaría servir y aportar.</p>
                </>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input required name="fullName" type="text" placeholder="Nombre completo" className="w-full bg-muted/50 border border-border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-accent" />
                <input required name="phone" type="tel" placeholder="Teléfono" className="w-full bg-muted/50 border border-border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-accent" />
              </div>
              <input required name="email" type="email" placeholder="Correo electrónico" className="w-full bg-muted/50 border border-border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-accent" />
              {currentPath === "groups" && (
                <select name="details" className="w-full bg-muted/50 border border-border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-accent text-muted-foreground">
                  <option value="">Selecciona tu etapa de vida...</option>
                  <option value="jovenes">Jóvenes (13-25)</option>
                  <option value="matrimonios">Matrimonios</option>
                  <option value="mujeres">Solo Mujeres</option>
                  <option value="hombres">Solo Hombres</option>
                  <option value="general">General / Familiar</option>
                </select>
              )}

              {currentPath === "serve" && (
                <select name="details" className="w-full bg-muted/50 border border-border rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-accent text-muted-foreground">
                  <option value="">Área de interés...</option>
                  <option value="kids">Niños / RPV Kids</option>
                  <option value="worship">Alabanza y Sonido</option>
                  <option value="media">Cámaras y Redes Sociales</option>
                  <option value="welcome">Bienvenida y Ujieres</option>
                </select>
              )}

              <Button type="submit" size="lg" className="w-full h-14 mt-4 uppercase font-black tracking-[2px]" disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Completar Paso"}
              </Button>
            </form>
          </motion.div>
        )}
        {isSubmitted && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-lg mx-auto py-20"
          >
            <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart size={40} className="text-accent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight mb-6">
              ¡Estamos muy emocionados por ti!
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Hemos recibido tus datos con éxito. Alguien de nuestro equipo pastoral se pondrá en contacto contigo muy pronto para acompañarte en tu decisión.
            </p>
            <Button variant="outline" onClick={resetFlow} className="uppercase font-bold tracking-[2px]">
              Volver al inicio
            </Button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
