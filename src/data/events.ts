// Calendario de eventos (contenido estático). Para actualizar fechas, edita este array.
import { ChurchEvent } from "../types";

export const ALL_EVENTS: ChurchEvent[] = [
  {
    id: "prayer-wed",
    title: "Hora de Oración",
    date: "13",
    month: "MAY",
    time: "7:00 PM",
    location: "Iglesia RPV",
    image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=2832&auto=format&fit=crop",
    category: "Oración"
  },
  {
    id: "fam-cult-fri",
    title: "Culto Familiar",
    date: "08",
    month: "MAY",
    time: "7:00 PM",
    location: "Iglesia RPV",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2940&auto=format&fit=crop",
    category: "Familia"
  },
  {
    id: "youth-sat",
    title: "Reunión de Jóvenes",
    date: "09",
    month: "MAY",
    time: "3:00 PM",
    location: "Salón de Jóvenes",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=2940&auto=format&fit=crop",
    category: "Jóvenes"
  },
  {
    id: "music-sat",
    title: "Clases de Música",
    date: "09",
    month: "MAY",
    time: "5:00 PM",
    location: "Salón de Música",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2940&auto=format&fit=crop",
    category: "Academia"
  },
  {
    id: "sun-service",
    title: "Culto General & RPV Kids",
    date: "10",
    month: "MAY",
    time: "10:00 AM",
    location: "Auditorio Principal",
    image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2832&auto=format&fit=crop",
    category: "General"
  },
  {
    id: "theology-fri",
    title: "Escuela de Biblia (Teología)",
    date: "15",
    month: "MAY",
    time: "7:00 PM",
    location: "Salón de Clases",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2940&auto=format&fit=crop",
    category: "Educación"
  }
];
