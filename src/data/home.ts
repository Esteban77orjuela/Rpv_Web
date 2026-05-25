// Datos de la página de inicio. Los eventos salen del mismo listado que /eventos (primeros 3)
import { Sermon, ChurchEvent } from "../types";
import { ALL_EVENTS } from "./events";

export const FEATURED_SERMON: Sermon = {
  id: "1",
  title: "Renovando tu mente",
  description: "Descubre cómo transformar tu vida cambiando tu forma de pensar. Un mensaje poderoso sobre la identidad y el propósito que Dios tiene para ti.",
  date: "12 de Abril, 2026",
  preacher: {
    name: "Ps. Rey Adan Orjuela",
    image: "/images/pastor-adan.png",
  },
  thumbnail: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=2832&auto=format&fit=crop",
};

export const UPCOMING_EVENTS: ChurchEvent[] = ALL_EVENTS.slice(0, 3); // cambia el 3 si quieres mostrar más en home
