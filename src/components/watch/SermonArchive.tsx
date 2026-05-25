// Listado de sermones bajo el player, con buscador por título
import { useState } from "react";
import { motion } from "motion/react";
import { PlayCircle, Search } from "lucide-react";
import { ALL_SERMONS } from "@/data/sermons";

export function SermonArchive() {
  const [query, setQuery] = useState("");
  const filtered = ALL_SERMONS.filter((s) => {
    const matchesQuery =
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase());
    return matchesQuery;
  });

  return (
    <section className="py-20 border-t border-border bg-muted/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div>
            <span className="font-display font-bold tracking-[4px] uppercase text-[12px] text-accent mb-3 block">
              Archivo De Sermones
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black tracking-[-2px] uppercase">
              Mensajes Anteriores
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar sermón..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-foreground text-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg font-display font-black uppercase">No se encontraron sermones</p>
            <p className="text-sm mt-2">Intenta con otro término de búsqueda</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sermon, i) => (
              <motion.div
                key={sermon.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group bg-background border border-border rounded-2xl overflow-hidden hover:border-accent/40 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <PlayCircle size={52} strokeWidth={1.5} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-accent mb-2">{sermon.date}</p>
                  <h3 className="font-display font-black text-lg uppercase tracking-tight leading-tight mb-2 group-hover:text-accent transition-colors">
                    {sermon.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{sermon.description}</p>
                  <div className="flex items-center gap-2 mt-4">
                    <img
                      src={sermon.preacher.image}
                      alt={sermon.preacher.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-[11px] text-muted-foreground font-medium">{sermon.preacher.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
