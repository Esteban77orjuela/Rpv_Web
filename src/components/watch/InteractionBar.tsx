// Acciones rápidas durante el culto en vivo (ir a pasos, oración, dar…)
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Heart, UserPlus, MessageCircle, HandCoins, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export function InteractionBar() {
  const [showCelebration, setShowCelebration] = useState(false);

  const handleDecision = () => {
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 5000);
  };

  const actions = [
    { 
      label: "Soy Nuevo", 
      icon: UserPlus, 
      color: "bg-blue-500", 
      path: "/pasos",
      description: "Queremos conocerte" 
    },
    { 
      label: "Acepté a Jesús", 
      icon: Sparkles, 
      color: "bg-accent", 
      onClick: handleDecision,
      description: "¡La mejor decisión!" 
    },
    { 
      label: "Pedir Oración", 
      icon: MessageCircle, 
      color: "bg-purple-500", 
      path: "/oracion",
      description: "No estás solo" 
    },
    { 
      label: "Dar / Ofrendar", 
      icon: HandCoins, 
      color: "bg-green-500", 
      path: "/dar",
      description: "Apoya la visión" 
    },
  ];

  return (
    <div className="relative">
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center bg-accent/10 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-background border-4 border-accent p-10 rounded-[40px] shadow-2xl text-center max-w-md mx-6"
            >
              <div className="w-24 h-24 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={48} fill="currentColor" />
              </div>
              <h2 className="text-4xl font-display font-black uppercase leading-none mb-4">¡Cielo de Fiesta!</h2>
              <p className="text-muted-foreground text-lg mb-8">
                Hoy es el primer día de tu nueva vida. Nos encantaría caminar contigo.
              </p>
              <Link 
                to="/pasos" 
                className="inline-block bg-foreground text-background px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform pointer-events-auto"
              >
                Mis Siguientes Pasos
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="container mx-auto px-6 max-w-7xl py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {actions.map((action, i) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {action.path ? (
                <Link to={action.path} className="group block h-full">
                  <div className="h-full bg-muted/30 border border-border rounded-3xl p-6 hover:bg-background hover:border-accent transition-all hover:shadow-xl">
                    <div className={`w-12 h-12 ${action.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <action.icon size={24} />
                    </div>
                    <h3 className="font-display font-black uppercase text-xl mb-2 leading-tight">{action.label}</h3>
                    <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                      {action.description}
                    </p>
                  </div>
                </Link>
              ) : (
                <button onClick={action.onClick} className="group block w-full text-left h-full">
                  <div className="h-full bg-muted/30 border border-border rounded-3xl p-6 hover:bg-background hover:border-accent transition-all hover:shadow-xl">
                    <div className={`w-12 h-12 ${action.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <action.icon size={24} />
                    </div>
                    <h3 className="font-display font-black uppercase text-xl mb-2 leading-tight">{action.label}</h3>
                    <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                      {action.description}
                    </p>
                  </div>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
