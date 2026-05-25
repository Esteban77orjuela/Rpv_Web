-- =====================================================
-- TABLA: contact_messages
-- Para el formulario de Contacto
-- =====================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Habilitar RLS (seguridad por fila)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Solo se permiten inserciones públicas (nadie puede leer desde la web)
CREATE POLICY "Allow public insert" ON public.contact_messages
  FOR INSERT TO anon WITH CHECK (true);

-- =====================================================
-- TABLA: visit_registrations
-- Para el formulario de Pre-Registro de Visita
-- =====================================================
CREATE TABLE IF NOT EXISTS public.visit_registrations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name text NOT NULL,
  last_name text NOT NULL,
  phone text NOT NULL,
  planned_service text,
  bringing_kids boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.visit_registrations ENABLE ROW LEVEL SECURITY;

-- Solo se permiten inserciones públicas
CREATE POLICY "Allow public insert" ON public.visit_registrations
  FOR INSERT TO anon WITH CHECK (true);
