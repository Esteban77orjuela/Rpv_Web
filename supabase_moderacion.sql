-- =====================================================
-- CORRECCIÓN DE MODERACIÓN PARA PRAYER_REQUESTS
-- =====================================================

-- 1. Añadir columna de estado si no existe
ALTER TABLE public.prayer_requests 
ADD COLUMN IF NOT EXISTS status text DEFAULT 'pending';

-- 2. Limpiar restricción antigua si existe y crear la nueva
-- PostgreSQL no soporta IF NOT EXISTS para constraints, usamos DROP primero
ALTER TABLE public.prayer_requests 
DROP CONSTRAINT IF EXISTS check_status;

ALTER TABLE public.prayer_requests 
ADD CONSTRAINT check_status 
CHECK (status IN ('pending', 'approved', 'rejected'));

-- 3. Actualizar políticas de seguridad RLS
DROP POLICY IF EXISTS "Allow public insert" ON public.prayer_requests;
CREATE POLICY "Allow public insert" ON public.prayer_requests
  FOR INSERT TO anon WITH CHECK (status = 'pending');

DROP POLICY IF EXISTS "Allow public select" ON public.prayer_requests;
CREATE POLICY "Allow public select" ON public.prayer_requests
  FOR SELECT TO anon USING (status = 'approved');
