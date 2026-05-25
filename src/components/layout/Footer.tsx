// Pie de página con redes, contacto y links rápidos
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background text-muted-foreground py-16 md:py-24 border-t border-border">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex flex-col mb-6 leading-[0.9]">
              <span className="font-display font-black text-2xl tracking-tighter uppercase text-foreground">
                Restauración
              </span>
              <span className="font-display font-bold text-[12px] tracking-[5px] uppercase text-accent ml-0.5">
                Poder y Vida
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed mb-8">
              Somos una comunidad apasionada por ver vidas transformadas por el poder y el amor de Jesús. Existimos para conectar a las personas con Dios y su propósito.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/iglesiarpv/reels/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="https://www.facebook.com/IglesiaCristianaRPV/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <Link to="/en-vivo" className="hover:text-white transition-colors"><Youtube size={20} /></Link>
            </div>
          </div>
          <div>
            <h4 className="text-accent font-display font-bold uppercase tracking-[2px] text-[11px] mb-6">Explorar</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/sermones" className="hover:text-white transition-colors">Sermones</Link></li>
              <li><Link to="/eventos" className="hover:text-white transition-colors">Eventos</Link></li>
              <li><Link to="/nosotros" className="hover:text-white transition-colors">Nuestra Historia</Link></li>
              <li><Link to="/ministerios" className="hover:text-white transition-colors">Ministerios</Link></li>
              <li><Link to="/dar" className="hover:text-white transition-colors">Dar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-accent font-display font-bold uppercase tracking-[2px] text-[11px] mb-6">Contacto</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a 
                  href="https://maps.app.goo.gl/9wQe4qHa6sH8fvVh8" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <MapPin size={18} className="shrink-0 mt-0.5 text-accent" />
                  <span>Transversal 72F Bis # 40 - 26 Sur</span>
                </a>
              </li>
              <li>
                <a href="tel:+573133937787" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone size={18} className="shrink-0 text-accent" />
                  <span>+57 313 393 7787</span>
                </a>
              </li>
              <li>
                <a href="mailto:reyorjuela25@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail size={18} className="shrink-0 text-accent" />
                  <span>reyorjuela25@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-medium">
          <p>&copy; {new Date().getFullYear()} Restauración Poder y Vida. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/privacidad" className="hover:text-white transition-colors">Privacidad</Link>
            <Link to="/terminos" className="hover:text-white transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
