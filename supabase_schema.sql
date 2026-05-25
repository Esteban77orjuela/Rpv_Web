-- ==========================================
-- ESTRUCTURA PROFESIONAL PARA PORTAL RPV
-- Fase 3: Persistencia de Datos
-- ==========================================

-- 1. TABLA DE PETICIONES DE ORACIÓN
CREATE TABLE IF NOT EXISTS public.prayer_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    content TEXT NOT NULL,
    is_public BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Seguridad a Nivel de Fila (RLS)
ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;

-- Política: Cualquiera puede leer oraciones públicas
CREATE POLICY "Oraciones públicas son visibles por todos" 
ON public.prayer_requests FOR SELECT 
USING (is_public = true);

-- Política: Cualquiera puede insertar una nueva oración
CREATE POLICY "Cualquiera puede pedir oración" 
ON public.prayer_requests FOR INSERT 
WITH CHECK (true);


-- 2. TABLA DE SIGUIENTES PASOS (LEADS)
CREATE TABLE IF NOT EXISTS public.next_steps_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    path TEXT NOT NULL, -- 'jesus', 'baptism', etc.
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    details JSONB, -- Para guardar campos variables (etapa de vida, etc)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.next_steps_submissions ENABLE ROW LEVEL SECURITY;

-- Política: Solo el sistema (anon) puede insertar, nadie puede leer (privacidad total)
CREATE POLICY "Privacidad total en leads" 
ON public.next_steps_submissions FOR INSERT 
WITH CHECK (true);

-- Nota: Para leer estos datos, se usaría el dashboard de Supabase o una clave secreta.
