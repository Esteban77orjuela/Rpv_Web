# Plan de Desarrollo y Bitácora del Proyecto (RPV WebApp)

## Idea General (Visión de Negocio)

El proyecto es el **Portal Web Oficial de la Iglesia Restauración, Poder y Vida (RPV)**.
**El objetivo de negocio y la finalidad principal** es proporcionar una plataforma digital completa que permita a la congregación y a nuevos visitantes conectar con la iglesia desde cualquier lugar. Esto se logra mediante:

1. **Acceso a contenido espiritual:** Sermones (audio/video), devocionales y recursos.
2. **Interacción comunitaria:** Muro de oración interactivo y registro a eventos.
3. **Soporte a la iglesia:** Sistema seguro y claro para donaciones/diezmos.
4. **Alcance global:** Transmisión en vivo de los servicios.

Todo código, librería o componente que agreguemos debe apuntar a que la experiencia de un miembro de la iglesia o un visitante sea rápida, intuitiva y espiritualmente edificante, cumpliendo con alta disponibilidad y seguridad (protegiendo los datos de los usuarios).

## Idea Particular (Ejecución Técnica)

Técnicamente, estamos construyendo una **Single Page Application (SPA)** usando:

- **Frontend:** React 19 + Vite + TypeScript.
- **Estilos:** Tailwind CSS v4 para diseño moderno y responsivo.
- **Backend/Base de datos (BaaS):** Supabase (PostgreSQL, Autenticación, Row Level Security para moderación del muro de oración).
- **Despliegue/Hosting:** Vercel (con CI/CD integrado vía GitHub Actions).
- **Metodología:** Desarrollo Iterativo Ágil (Scrum/Kanban) siguiendo las 14 fases del SDLC moderno.

---

## Bitácora de Cambios e Implementaciones (Registro Continuo)

| Fecha      | Fase SDLC | Acción / Implementación                                                                                | Razón / Idea Particular                                                                            | Estado     |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | ---------- |
| 2026-06-04 | Fase 0-2  | Definición de Visión, Arquitectura y Creación de Bitácora                                              | Alinear el código con el objetivo de la Iglesia RPV y establecer el estándar profesional.          | Completado |
| 2026-06-04 | Fase 0    | Guardado de metodología SDLC en `docs/SDLC_METODOLOGIA.md`                                             | Documentar las 14 fases del ciclo de vida del software como estándar del proyecto.                 | Completado |
| 2026-06-04 | Fase 1-4  | Diagnóstico completo del proyecto (Sprint 1)                                                           | Auditar qué páginas están completas, cuáles son stub, y si hay rastros de IA en el código.         | Completado |
| 2026-06-04 | Fase 7    | Escaneo de seguridad: búsqueda de rastros de IA (AI Studio, Gemini, use client)                        | Garantizar que ningún vestigio de herramientas de IA sea visible en el código público de GitHub.   | Completo   |
| 2026-06-23 | Fase 5    | **Sprint 3: Estándares, Seguridad y Profesionalismo**                                                  | Ver abajo                                                                                          | Completado |
| 2026-06-23 | Fase 4    | ESLint + Prettier + Husky configurados                                                                 | Estandarizar calidad de código antes de cada commit.                                               | Completado |
| 2026-06-23 | Fase 7    | Dependabot configurado para npm y GitHub Actions                                                       | Escaneo automático semanal de vulnerabilidades.                                                    | Completado |
| 2026-06-23 | Fase 8    | Script `tools/strip-png-meta.mjs` para limpiar metadatos                                               | Las imágenes tenían metadatos C2PA de OpenAI ("OpenAI Media Service API") incrustados. Eliminados. | Completado |
| 2026-06-23 | Fase 4    | CI/CD actualizado: ahora corre ESLint + Prettier check                                                 | El pipeline de GitHub Actions verifica calidad automáticamente.                                    | Completado |
| 2026-06-23 | Fase 4    | TypeScript: tipos `vite/client` añadidos, config de vitest separada, advertencias de ESLint eliminadas | Cero errores, cero warnings en lint.                                                               | Completado |
| 2026-06-23 | Fase 4    | Hook de `useTheme` movido a `src/hooks/`                                                               | Separación de responsabilidades para compatibilidad con Fast Refresh.                              | Completado |

---

## Mapa del Proyecto (Estado Actual)

### Paginas COMPLETAS (con componentes reales)

| Ruta           | Pagina           | Componentes                                          |
| -------------- | ---------------- | ---------------------------------------------------- |
| `/`            | Home             | Hero (video), FeaturedSermon, EventsGrid, VisitCTA   |
| `/sermones`    | Sermones         | SermonsHeader, SermonCard (datos estáticos)          |
| `/eventos`     | Eventos          | EventsHeader, EventCard (datos estáticos)            |
| `/nosotros`    | Nosotros         | AboutHero, VisionSection, PastorsGrid                |
| `/dar`         | Dar              | GivingHero, GivingMethods, seccion de transparencia  |
| `/contacto`    | Contacto         | Formulario con Supabase                              |
| `/visita`      | Visita           | Formulario con Supabase                              |
| `/en-vivo`     | En Vivo          | WatchHeader, LivePlayer (YouTube API), SermonArchive |
| `/ministerios` | Ministerios      | Componentes propios                                  |
| `/grupos`      | Grupos           | GroupsHeader, GroupsGrid                             |
| `/oracion`     | Muro de Oracion  | PrayerHeader (form + Supabase), PrayerWall           |
| `/pasos`       | Siguientes Pasos | NextStepsFlow                                        |

### Infraestructura

| Componente                                                     | Estado   |
| -------------------------------------------------------------- | -------- |
| Navbar fullscreen animado                                      | Completo |
| Footer                                                         | Completo |
| Chatbot flotante (reglas locales, sin API externa)             | Completo |
| SEO por pagina                                                 | Completo |
| Dark/Light mode                                                | Completo |
| CI/CD GitHub Actions (lint + eslint + prettier + test + build) | Completo |
| PWA (vite-plugin-pwa)                                          | Completo |
| Vercel deploy config con headers de seguridad                  | Completo |
| Supabase (formularios + muro de oracion)                       | Completo |
| ESLint + Prettier + Husky + lint-staged                        | Completo |
| Dependabot (seguridad de dependencias)                         | Completo |
| Imagenes sin metadatos de IA                                   | Completo |

---

## Sprints

### Sprint 1 - Estabilizar y Subir a GitHub COMPLETADO (2026-06-04)

- Auditar paginas y componentes - 12 paginas con componentes reales
- Escanear codigo por rastros de IA -> LIMPIO (0 rastros en codigo fuente)
- Commit limpio y push a GitHub

### Sprint 2 - Calidad y SEO Completo COMPLETADO (2026-06-04)

- SEO agregado a todas las paginas (12/12 con metadata)
- Tests: 42/42 passing
- Build de produccion verificado

### Sprint 3 - Estandares, Seguridad y Profesionalismo COMPLETADO (2026-06-23)

- [x] Escaneo completo: C2PA/OpenAI metadata en imagenes detectado y eliminado
- [x] ESLint configurado con flat config (0 errores, 0 warnings)
- [x] Prettier configurado con scripts de formato
- [x] Husky + lint-staged para pre-commit hooks
- [x] Dependabot para escaneo semanal de vulnerabilidades
- [x] CI/CD actualizado con ESLint + Prettier check
- [x] TypeScript: tipos `vite/client` y config de vitest separada
- [x] Tipos `PrayerRequest`, `LucideIcon`, `Theme` anadidos
- [x] Hook `useTheme` separado en `src/hooks/`
- [x] Importaciones no usadas eliminadas
- [x] .gitignore mejorado
- [x] 42 tests pasando, build exitoso con PWA

---

## Próximos Sprints (Planificados)

### Sprint 4 - Funcionalidades Faltantes (Pendiente)

- [ ] Formulario de contacto: validacion y feedback al usuario
- [ ] Pagina de dar: integracion con pasarela de pagos real
- [ ] Muro de oracion: notificaciones de respuesta
- [ ] Pagina "En Vivo": deteccion automatica de live streaming

### Sprint 5 - Testing Avanzado (Pendiente)

- [ ] Tests de integracion para componentes con Supabase
- [ ] Tests E2E con Playwright
- [ ] Reporte de cobertura

### Sprint 6 - Docker y Despliegue (Pendiente)

- [ ] Dockerfile multi-stage
- [ ] docker-compose para desarrollo local
- [ ] Documentacion de despliegue
