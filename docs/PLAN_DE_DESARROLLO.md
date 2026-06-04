# Plan de Desarrollo y Bitácora del Proyecto (RPV WebApp)

## 🎯 Idea General (Visión de Negocio)
El proyecto es el **Portal Web Oficial de la Iglesia Restauración, Poder y Vida (RPV)**. 
**El objetivo de negocio y la finalidad principal** es proporcionar una plataforma digital completa que permita a la congregación y a nuevos visitantes conectar con la iglesia desde cualquier lugar. Esto se logra mediante:
1. **Acceso a contenido espiritual:** Sermones (audio/video), devocionales y recursos.
2. **Interacción comunitaria:** Muro de oración interactivo y registro a eventos.
3. **Soporte a la iglesia:** Sistema seguro y claro para donaciones/diezmos.
4. **Alcance global:** Transmisión en vivo de los servicios.

Todo código, librería o componente que agreguemos debe apuntar a que la experiencia de un miembro de la iglesia o un visitante sea rápida, intuitiva y espiritualmente edificante, cumpliendo con alta disponibilidad y seguridad (protegiendo los datos de los usuarios).

## 🧩 Idea Particular (Ejecución Técnica)
Técnicamente, estamos construyendo una **Single Page Application (SPA)** usando:
- **Frontend:** React 19 + Vite + TypeScript.
- **Estilos:** Tailwind CSS v4 para diseño moderno y responsivo.
- **Backend/Base de datos (BaaS):** Supabase (PostgreSQL, Autenticación, Row Level Security para moderación del muro de oración).
- **Despliegue/Hosting:** Vercel (con CI/CD integrado vía GitHub Actions).
- **Metodología:** Desarrollo Iterativo Ágil (Scrum/Kanban) siguiendo las 14 fases del SDLC moderno.

---

## 📖 Bitácora de Cambios e Implementaciones (Registro Continuo)

| Fecha | Fase SDLC | Acción / Implementación | Razón / Idea Particular | Estado |
|-------|-----------|-------------------------|-------------------------|--------|
| 2026-06-04 | Fase 0-2 | Definición de Visión, Arquitectura y Creación de Bitácora | Alinear el código con el objetivo de la Iglesia RPV y establecer el estándar profesional. | ✅ Completado |
| 2026-06-04 | Fase 0 | Guardado de metodología SDLC en `docs/SDLC_METODOLOGIA.md` | Documentar las 14 fases del ciclo de vida del software como estándar del proyecto. | ✅ Completado |
| 2026-06-04 | Fase 1-4 | Diagnóstico completo del proyecto (Sprint 1) | Auditar qué páginas están completas, cuáles son stub, y si hay rastros de IA en el código. | ✅ Completado |
| 2026-06-04 | Fase 7 | Escaneo de seguridad: búsqueda de rastros de IA (AI Studio, Gemini, use client) | Garantizar que ningún vestigio de herramientas de IA sea visible en el código público de GitHub. | ✅ Limpio — Cero rastros |

---

## 🗺️ Mapa del Proyecto (Estado Actual)

### ✅ Páginas COMPLETAS (con componentes reales)
| Ruta | Página | Componentes |
|------|--------|-------------|
| `/` | Home | Hero (video), FeaturedSermon, EventsGrid, VisitCTA |
| `/sermones` | Sermones | SermonsHeader, SermonCard (datos estáticos) |
| `/eventos` | Eventos | EventsHeader, EventCard (datos estáticos) |
| `/nosotros` | Nosotros | AboutHero, VisionSection, PastorsGrid |
| `/dar` | Dar | GivingHero, GivingMethods, sección de transparencia |
| `/contacto` | Contacto | Formulario con Supabase |
| `/visita` | Visita | Formulario con Supabase |
| `/en-vivo` | En Vivo | WatchHeader, LivePlayer (YouTube API), SermonArchive |
| `/ministerios` | Ministerios | Componentes propios |
| `/grupos` | Grupos | GroupsHeader, GroupsGrid |
| `/oracion` | Muro de Oración | PrayerHeader (form + Supabase), PrayerWall |
| `/pasos` | Siguientes Pasos | NextStepsFlow (11.8KB — complejo) |

### ⚙️ Infraestructura
| Componente | Estado |
|------------|--------|
| Navbar fullscreen animado | ✅ Completo |
| Footer | ✅ Completo |
| Chatbot flotante (reglas locales, sin API externa) | ✅ Completo |
| SEO por página | ✅ Completo |
| Dark/Light mode | ✅ Completo |
| CI/CD GitHub Actions | ✅ Configurado |
| PWA (vite-plugin-pwa) | ✅ Instalado |
| Vercel deploy config | ✅ Configurado |
| Supabase (formularios + muro de oración) | ✅ Configurado |

---

## 🚀 Sprints

### Sprint 1 — Estabilizar y Subir a GitHub ✅ COMPLETADO (2026-06-04)
- [x] Auditar páginas y componentes — 12 páginas con componentes reales
- [x] Escanear código por rastros de IA → LIMPIO (0 rastros en código fuente)
- [x] Commit limpio: `6f08111` — 2 docs, 144 líneas
- [x] Push a GitHub: `7fbcf83..6f08111 main -> main`
- [x] CI/CD verificado: GitHub Actions ejecuta lint + tests + build en cada push

| 2026-06-04 | Fase 6 | `npm test` — 42/42 tests pasando (chatbot, utils, Button, SEO, NotFound) | Verificar que ninguna funcionalidad existente se rompa antes de subir cambios. | ✅ Completado |
| 2026-06-04 | Fase 1 (SEO) | SEO agregado a: `/nosotros`, `/visita`, `/ministerios`, `/grupos`, `/pasos` | 5 páginas no tenían `<title>` ni `<meta description>` — sin esto Google no puede indexarlas. | ✅ Completado |

### Sprint 2 — Calidad y SEO Completo ✅ En progreso (2026-06-04)
- [x] Agregar SEO a todas las páginas → 12/12 páginas con metadata
- [x] Tests: 42/42 passing
- [ ] Verificar build de producción (`npm run build`) sin errores
- [ ] Commit y push de los cambios del Sprint 2
