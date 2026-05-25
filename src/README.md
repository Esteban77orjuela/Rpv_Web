# Cómo está organizado el código

Este proyecto es una SPA con **React + Vite + TypeScript + Tailwind**.

## Carpetas principales

| Carpeta | Qué hay ahí |
|---------|-------------|
| `pages/` | Una página por ruta (Home, Sermones, Oración, etc.) |
| `components/` | Piezas de UI reutilizables, agrupadas por sección (`home/`, `prayer/`, `layout/`…) |
| `data/` | Contenido estático (sermones, eventos, ministerios). Se edita a mano por ahora |
| `lib/` | Lógica compartida: Supabase, chatbot, utilidades |
| `types/` | Interfaces TypeScript del dominio (Sermon, ChurchEvent…) |
| `test/` | Pruebas con Vitest |

## Flujo al abrir el sitio

1. `main.tsx` monta la app y envuelve con tema + SEO (`HelmetProvider`).
2. `App.tsx` define las rutas. Las páginas se cargan con `lazy()` para no traer todo el JS de golpe.
3. `MainLayout` pone navbar, footer y el chat flotante en todas las páginas.

## Base de datos

Los formularios (contacto, visita, oración, pasos) guardan en **Supabase**. El cliente está en `lib/supabase.ts`. Los scripts SQL del esquema están en la raíz del repo.

## Variables de entorno

Copiar `.env.example` a `.env.local`. Las que empiezan con `VITE_` son las que usa el frontend (YouTube en vivo, Supabase).

## Comentarios en el código

Casi todos los archivos `.ts` / `.tsx` tienen una línea al inicio que dice para qué sirve el archivo. Donde hay lógica importante (formularios, Supabase, rutas) hay comentarios extra. No comentamos cada línea de diseño visual para no llenar el archivo de ruido.
