// Meta tags por página (título, descripción, Open Graph). Usar al inicio de cada page/*
import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

export function SEO({ 
  title, 
  description = "Bienvenidos a la Iglesia RPV. Una comunidad apasionada por la presencia de Dios y la transformación de vidas.", 
  image = "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1200&auto=format&fit=crop", 
  url = "https://rpv.org", 
  type = "website" 
}: SEOProps) {
  const siteTitle = "Iglesia RPV";
  const fullTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} | Restauración, Poder y Vida`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
