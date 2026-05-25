// Peticiones de ejemplo para desarrollo. En producción el muro lee desde Supabase (PrayerWall)
export interface PrayerRequest {
  id: string;
  author: string;
  date: string;
  content: string;
  initialPrayers: number;
  tags?: string[];
}

export const INITIAL_PRAYERS: PrayerRequest[] = [
  {
    id: "p1",
    author: "María G.",
    date: "Hace 2 horas",
    content: "Pido oración por la salud de mi madre, mañana entra a cirugía de corazón abierto. Que Dios guíe a los doctores y le dé completa sanidad.",
    initialPrayers: 14,
    tags: ["Salud", "Familia"]
  },
  {
    id: "p2",
    author: "Anónimo",
    date: "Hace 5 horas",
    content: "Estoy pasando por un momento muy oscuro de ansiedad y depresión. Siento que ya no tengo fuerzas para seguir intentando. Necesito paz en mi mente.",
    initialPrayers: 42,
    tags: ["Sanidad Mental", "Paz"]
  },
  {
    id: "p3",
    author: "Carlos P.",
    date: "Ayer",
    content: "Agradezco a Dios por mi nuevo empleo. Habíamos orado por esto hace 3 semanas y el milagro se dio. Ahora pido sabiduría para este nuevo rol.",
    initialPrayers: 89,
    tags: ["Agradecimiento", "Provisión"]
  },
  {
    id: "p4",
    author: "Familia Torres",
    date: "Ayer",
    content: "Oración por la restauración de nuestro matrimonio. Que el Señor ponga perdón y amor donde ahora hay distancia y dolor.",
    initialPrayers: 56,
    tags: ["Matrimonio"]
  },
  {
    id: "p5",
    author: "Anónimo",
    date: "Hace 2 días",
    content: "Tengo una entrevista de visa muy importante la próxima semana y los nervios me están ganando. Pido gracia y favor.",
    initialPrayers: 5,
  },
  {
    id: "p6",
    author: "Juana M.",
    date: "Hace 2 días",
    content: "Para que mi hijo adolescente pueda encontrar su camino de vuelta a Dios. Está rodeado de malas influencias y me preocupa mucho su futuro.",
    initialPrayers: 121,
    tags: ["Hijos", "Salvación"]
  }
];
