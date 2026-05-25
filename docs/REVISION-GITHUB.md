# Revisión antes de compartir el repo en GitHub

Guía para comprobar que no queden restos de plantillas de IA y que el repo esté listo para un ingeniero.

## 1. Qué hay hoy en GitHub vs en tu PC

| Ubicación | Estado |
|-----------|--------|
| **GitHub** (`origin/main`) | Un solo commit inicial con README de AI Studio, `metadata.json`, `GEMINI_API_KEY`, badge "AI Powered", `"use client"`, etc. |
| **Tu carpeta local** | Ya corregido (README en español, sin metadata.json, comentarios, seguridad). **Eso aún no está subido** — `git status` muestra muchos cambios sin commit. |

Hasta que no hagas `git add`, `git commit` y `git push`, GitHub sigue mostrando la versión vieja.

## 2. Cómo revisar tú mismo (en la terminal)

Desde la raíz del proyecto:

```powershell
cd "c:\Programacion\RPV\WebApp"

# Ver qué hay en el último commit de GitHub (remoto)
git fetch origin
git show origin/main:README.md

# Buscar palabras sospechosas en el commit remoto
git grep -i "ai studio" origin/main
git grep -i "gemini" origin/main
git grep -i "AI Powered" origin/main
git grep -i "metadata.json" origin/main

# Buscar en tu código local (lo que vas a subir)
git grep -i "ai studio" 
git grep -i "gemini"
git grep -i "AI Powered"
```

Si los `git grep` contra `origin/main` devuelven resultados, GitHub aún tiene restos hasta que subas los cambios nuevos.

## 3. Revisar en la web de GitHub

1. Abre: https://github.com/Esteban77orjuela/Rpv_Web  
2. Lee el **README** en la página principal.  
3. Busca en el repo (barra de búsqueda o `t` + buscar): `AI Studio`, `Gemini`, `AI Powered`, `metadata.json`, `SPDX`.  
4. En **Settings → Secrets and variables** confirma que no hay claves pegadas por error.

## 4. Seguridad antes del push

- [ ] No existe `.env.local` en el repo (`git status` no debe listarlo).  
- [ ] Solo está `.env.example` con valores de ejemplo.  
- [ ] Supabase: en producción usa la **anon key** (pública con RLS), nunca la `service_role` en el frontend.  
- [ ] Revisa `supabase_moderacion.sql` y políticas RLS en Supabase Dashboard.  
- [ ] El repo es **privado** si aún no quieres que sea público.

## 5. Subir la versión limpia (recomendado)

```powershell
git add -A
git status   # revisa que NO aparezca .env.local

git commit -m "Portal RPV: React, Supabase, PWA y documentación para el equipo"

git push origin main
```

Vuelve a ejecutar los `git grep` contra `origin/main`; no deberían salir AI Studio ni Gemini.

## 6. Borrar el historial viejo del primer commit (opcional)

Si quieres que en GitHub **no exista** ni en el historial el commit con AI Studio (solo un commit limpio):

```powershell
# Solo si eres el único usando el repo y aceptas reescribir historial
git checkout --orphan main-limpio
git add -A
git commit -m "Portal web iglesia RPV"
git branch -D main
git branch -m main
git push -f origin main
```

`git push -f` reemplaza todo el historial remoto. Úsalo solo si nadie más clonó el repo o están de acuerdo.

## 7. Qué puede ver un ingeniero (y no es “huella de IA”)

- **“Asistente virtual”** en el chat: es el nombre del widget de ayuda con reglas fijas (`chatbotEngine.ts`), no integración con ChatGPT.  
- **`Apache-2.0` en package-lock.json**: licencias de dependencias npm, normal.  
- **Comentarios en español** en el código: documentación del equipo.

## 8. Para el handoff al ingeniero

Indícale:

1. Clonar el repo y copiar `.env.example` → `.env.local`.  
2. Leer `README.md` y `src/README.md`.  
3. Ejecutar `npm install`, `npm test`, `npm run build`.  
4. Scripts SQL en la raíz para Supabase.  
5. Que el muro de oración usa `status: pending` hasta moderación en BD.
