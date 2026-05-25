// Listado de sermones para /sermones. Por ahora son datos de ejemplo, no vienen de YouTube API
import { Sermon } from "../types";

export const ALL_SERMONS: Sermon[] = [
  {
    id: "1",
    title: "Renovando tu mente",
    description: "Descubre cómo transformar tu vida cambiando tu forma de pensar.",
    date: "12 Abr 2026",
    preacher: {
      name: "Ps. Rey Adan Orjuela",
      image: "/images/pastor-adan.png",
    },
    thumbnail: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=2832&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "El poder de la espera",
    description: "Aprendiendo a confiar en los tiempos perfectos de Dios.",
    date: "05 Abr 2026",
    preacher: {
      name: "Ana Niño",
      image: "/images/esposa-ana.png",
    },
    thumbnail: "https://images.unsplash.com/photo-1518935234674-4ae2613e79e2?q=80&w=2832&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Viviendo en propósito",
    description: "Caminando hacia el destino que fue trazado para ti.",
    date: "29 Mar 2026",
    preacher: {
      name: "Ps. Rey Adan Orjuela",
      image: "/images/pastor-adan.png",
    },
    thumbnail: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=2832&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Fuego en el Altar",
    description: "Manteniendo viva la pasión por su presencia cada día.",
    date: "22 Mar 2026",
    preacher: {
      name: "Ps. Samuel García",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2832&auto=format&fit=crop",
    },
    thumbnail: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2832&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Gracia Irresistible",
    description: "Un viaje a través del amor incondicional que nos rescató.",
    date: "15 Mar 2026",
    preacher: {
      name: "Ana Niño",
      image: "/images/esposa-ana.png",
    },
    thumbnail: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2832&auto=format&fit=crop",
  },
  {
    id: "6",
    title: "La Fe que Mueve Montañas",
    description: "Activando lo imposible a través de una confianza radical.",
    date: "08 Mar 2026",
    preacher: {
      name: "Ps. Rey Adan Orjuela",
      image: "/images/pastor-adan.png",
    },
    thumbnail: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2832&auto=format&fit=crop",
  }
];
