// Datos de contacto y mapa (lado del formulario)
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export function ContactContent() {
  const contactInfo = [
    {
      icon: <MapPin className="text-accent" />,
      title: "Ubicación",
      content: "Transversal 72F Bis # 40 - 26 Sur",
      link: "https://maps.app.goo.gl/9wQe4qHa6sH8fvVh8",
    },
    {
      icon: <Phone className="text-accent" />,
      title: "Teléfono",
      content: "+57 313 393 7787",
      link: "tel:+573133937787",
    },
    {
      icon: <Mail className="text-accent" />,
      title: "Correo Electrónico",
      content: "reyorjuela25@gmail.com",
      link: "mailto:reyorjuela25@gmail.com",
    },
  ];

  return (
    <div className="space-y-12">
      <div className="space-y-8">
        {contactInfo.map((info, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-6 items-start"
          >
            <div className="mt-1">{info.icon}</div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[3px] text-accent mb-1">
                {info.title}
              </h4>
              {info.link ? (
                <a
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-foreground font-medium hover:text-accent transition-colors duration-300"
                >
                  {info.content}
                </a>
              ) : (
                <p className="text-foreground font-medium">{info.content}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="pt-8 border-t border-border">
        <h4 className="text-[10px] font-bold uppercase tracking-[3px] text-muted-foreground mb-6">
          Síguenos
        </h4>
        <div className="flex gap-6">
          {[
            { icon: <Instagram />, url: "https://www.instagram.com/iglesiarpv/reels/" },
            { icon: <Facebook />, url: "https://www.facebook.com/IglesiaCristianaRPV/" },
            { icon: <Youtube />, url: "/en-vivo" }
          ].map((social, i) => (
            <a 
              key={i} 
              href={social.url} 
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-muted hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
