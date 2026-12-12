-- ============================================================================
-- KERNEL STUDY - Esquema de Base de Datos Segura de Usuarios (PostgreSQL/Supabase)
-- ============================================================================
-- Ejecuta este script en el SQL Editor de tu proyecto Supabase para activar
-- el registro con aprobación del administrador, inicio de sesión, sesiones HttpOnly
-- y protección anti-fuerza bruta en producción (Vercel).
-- En desarrollo local, el servidor usa SQLite automáticamente sin configurar nada.

CREATE TABLE IF NOT EXISTS public.users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  username_lower TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  email_lower TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student',
  status TEXT NOT NULL DEFAULT 'pending',
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMPTZ NULL
);

-- Migración segura si la tabla ya existía antes de añadir aprobación
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending';

CREATE INDEX IF NOT EXISTS idx_users_username_lower ON public.users (username_lower);
CREATE INDEX IF NOT EXISTS idx_users_email_lower ON public.users (email_lower);
CREATE INDEX IF NOT EXISTS idx_users_status ON public.users (status);

-- Si ya existía una cuenta previa (la primera creada), la marca automáticamente como admin aprobado
UPDATE public.users
SET role = 'admin', status = 'approved'
WHERE id = (
  SELECT id FROM public.users ORDER BY created_at ASC LIMIT 1
)
AND NOT EXISTS (
  SELECT 1 FROM public.users WHERE role = 'admin' AND status = 'approved'
);

CREATE TABLE IF NOT EXISTS public.sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  csrf_token TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON public.sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON public.sessions (expires_at);

CREATE TABLE IF NOT EXISTS public.rate_limits (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  window_start BIGINT NOT NULL,
  blocked_until BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.security_audit_logs (
  id BIGSERIAL PRIMARY KEY,
  event_type TEXT NOT NULL,
  username_lower TEXT,
  ip_address TEXT,
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_created_at ON public.security_audit_logs (created_at DESC);

-- Activar Row Level Security (RLS) para bloquear cualquier acceso público directo
-- desde la clave anónima del navegador. Solo el backend (service_role / sb_secret_) puede acceder.
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.security_audit_logs ENABLE ROW LEVEL SECURITY;
