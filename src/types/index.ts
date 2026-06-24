// Tipos compartidos del sitio. Si agregas un campo nuevo al sermón, actualízalo aquí y en data/sermons.ts

export interface Sermon {
  id: string;
  title: string;
  description: string;
  date: string;
  preacher: {
    name: string;
    image: string;
  };
  thumbnail: string;
  videoUrl?: string; // opcional por si luego enlazamos al video de YouTube
}

export interface PrayerRequest {
  id: string;
  name?: string;
  content: string;
  created_at: string;
  status?: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string;
  month: string;
  time: string;
  location: string;
  image: string;
  category?: string;
}
