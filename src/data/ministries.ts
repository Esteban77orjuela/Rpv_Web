// Ministerios de la iglesia (RPV Kids, jóvenes, etc.) — página /ministerios
export interface Ministry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  schedule: string;
  ageRange?: string;
  leader: string;
  image: string;
  color: string; // accent color for the card border glow
  emoji: string;
}

export const ALL_MINISTRIES: Ministry[] = [
  {
    id: "kids",
    name: "RPV Kids",
    tagline: "Un lugar donde los niños aman a Dios",
    description:
      "Desde bebés hasta 12 años, RPV Kids es un ambiente seguro, divertido y lleno de fe. Cada semana los niños aprenden la Biblia a través de dinámicas, juegos y adoración diseñada para su edad.",
    schedule: "Domingos 10:00 AM",
    ageRange: "0 – 12 años",
    leader: "Rocio Yaguara",
    image: "https://images.unsplash.com/photo-1540479859555-17af45c78602?q=80&w=2940&auto=format&fit=crop",
    color: "#FFD700",
    emoji: "👶",
  },
  {
    id: "youth",
    name: "RPV Youth",
    tagline: "Una generación que no se dobla",
    description:
      "El ministerio de jóvenes RPV Youth existe para levantar una generación apasionada por Dios, auténtica y sin miedo. Cultos de jóvenes, retiros, grupos de vida y mucho más.",
    schedule: "Sábados 3:00 PM (cada 15 días)",
    ageRange: "13 – 25 años",
    leader: "Esteban Orjuela",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2938&auto=format&fit=crop",
    color: "#D4AF37",
    emoji: "🔥",
  },
  {
    id: "women",
    name: "Mujeres RPV",
    tagline: "Fuertes, plenas y transformadas",
    description:
      "Un espacio de comunidad, sanidad y crecimiento espiritual para mujeres en cada etapa de la vida. Conferencias, estudios bíblicos y grupos de conexión para fortalecer tu identidad en Cristo.",
    schedule: "Sábados 9:00 AM (quincenal)",
    leader: "Ana Niño",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2938&auto=format&fit=crop",
    color: "#E8A0BF",
    emoji: "💜",
  },
  {
    id: "men",
    name: "Hombres RPV",
    tagline: "Líderes que no abandonan",
    description:
      "El ministerio de hombres RPV busca forjar líderes íntegros en el hogar, el trabajo y la iglesia. A través de desayunos, grupos de responsabilidad y retiros, edificamos hombres de carácter.",
    schedule: "Sábados 7:00 AM (mensual)",
    leader: "Samuel García",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop",
    color: "#5B8DB8",
    emoji: "💪",
  },
  {
    id: "worship",
    name: "Alabanza y Adoración",
    tagline: "Su presencia es nuestra prioridad",
    description:
      "El equipo de alabanza RPV es más que música — es una guardia de adoradores apasionados. Si tienes talentos en canto, instrumentos, producción o danza, este es tu lugar.",
    schedule: "Sábados 5:00 PM (Escuela de Música)",
    leader: "Felipe Orjuela",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2940&auto=format&fit=crop",
    color: "#D4AF37",
    emoji: "🎶",
  },
  {
    id: "evangelism",
    name: "Evangelismo",
    tagline: "Llevando esperanza a cada rincón",
    description:
      "El ministerio de evangelismo de RPV tiene el propósito de compartir las buenas nuevas de Jesús de manera práctica y amorosa en nuestra comunidad. Organizamos salidas de ayuda social y brigadas de impacto espiritual.",
    schedule: "Sábados según programación",
    leader: "Lorena Pulido",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2940&auto=format&fit=crop",
    color: "#FF6B6B",
    emoji: "🕊️",
  },
  {
    id: "serve",
    name: "Equipo de Servidores",
    tagline: "La grandeza se mide en el servicio",
    description:
      "Detrás de cada reunión hay un ejército de personas que sirven con amor. Bienvenida, producción, ujieres, café, redes sociales y más. Hay un lugar donde puedes marcar la diferencia.",
    schedule: "Según tu área de servicio",
    leader: "Samuel García",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=2940&auto=format&fit=crop",
    color: "#6BCB77",
    emoji: "🤝",
  },
];
