// Grupos de conexión / células — página /grupos
export interface Group {
  id: string;
  name: string;
  description: string;
  category: string;
  imageUrl: string;
}

export const ALL_GROUPS: Group[] = [
  {
    id: "culto-familiar",
    name: "Cultos Familiares",
    description: "Llevamos la bendición de la casa a tu hogar. Un tiempo de oración, palabra y comunión diseñado para bendecir a tu familia y amigos.",
    category: "Presencial",
    imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2940&auto=format&fit=crop"
  }
];
