# Restauración, Poder y Vida — Portal web

Sitio web oficial de la iglesia RPV: sermones, eventos, ministerios, oración, donaciones y transmisión en vivo.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación local

1. Clonar el repositorio e instalar dependencias:

```bash
npm install
```

2. Copiar las variables de entorno y completar los valores:

```bash
cp .env.example .env.local
```

3. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Vista previa del build |
| `npm run lint` | Verificación de tipos (TypeScript) |
| `npm test` | Pruebas unitarias |

## Variables de entorno

Ver `.env.example` para la lista completa. Se requiere un proyecto en [Supabase](https://supabase.com) para formularios y el muro de oración.

## Guía del código

En `src/README.md` hay un mapa de carpetas y flujo de la app. Los archivos tienen comentarios en español donde la lógica no es obvia.

Antes de compartir el repo, revisa **`docs/REVISION-GITHUB.md`** (comprobar GitHub, seguridad y push).

Los scripts SQL de base de datos están en `supabase_schema.sql`, `supabase_nuevas_tablas.sql` y `supabase_moderacion.sql`.

## Despliegue

El proyecto está preparado para Vercel (`vercel.json`) y ejecuta CI en GitHub Actions al hacer push a `main`.
