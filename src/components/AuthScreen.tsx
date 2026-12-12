import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import { AuthUser } from '../types';
import { authService } from '../services/auth';
import { sound } from '../utils/audio';
import { TheaLogo } from './TheaLogo';

interface AuthScreenProps {
  onAuthenticated: (user: AuthUser, pendingCount?: number) => void;
  dbStatusCode?: string;
  initialWarning?: string;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onAuthenticated,
  dbStatusCode,
  initialWarning,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [identifier, setIdentifier] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(initialWarning || null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [lockSeconds, setLockSeconds] = useState(0);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds]);

  const passwordCheck = authService.evaluatePassword(password, username, email);

  const handleModeChange = (nextMode: 'login' | 'register') => {
    sound.playClick();
    setMode(nextMode);
    setError(null);
    setInfoMessage(null);
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || lockSeconds > 0) return;

    setError(null);
    setInfoMessage(null);

    if (mode === 'register') {
      if (!passwordCheck.isValid) {
        sound.playWrong();
        setError('Completa todos los requisitos de contraseña segura antes de continuar.');
        return;
      }
      if (password !== confirmPassword) {
        sound.playWrong();
        setError('Las contraseñas no coinciden.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const result =
        mode === 'login'
          ? await authService.login(identifier, password)
          : await authService.register(username, email, password);

      if (result.authenticated && result.user) {
        sound.playCorrect();
        onAuthenticated(result.user, result.pendingCount);
        return;
      }

      // Registro exitoso pero cuenta pendiente de aprobación del administrador
      if (result.pendingApproval === true) {
        sound.playCorrect();
        setInfoMessage(
          result.message ||
          'Cuenta creada correctamente. Está pendiente de aprobación por el administrador. Podrás iniciar sesión cuando sea aceptada.'
        );
        // Cambiar al modo login para que el usuario pueda intentar entrar y ver el estado
        setMode('login');
        setIdentifier(username);
        setPassword('');
        return;
      }

      // Cuenta bloqueada: pendiente o rechazada por el administrador
      if (result.code === 'ACCOUNT_PENDING' || result.code === 'ACCOUNT_REJECTED') {
        setError(result.error || 'Tu cuenta no está autorizada para iniciar sesión.');
        return;
      }

      sound.playWrong();
      if (result.retryAfterSeconds && result.retryAfterSeconds > 0) {
        setLockSeconds(result.retryAfterSeconds);
      }
      setError(result.error || 'No se pudo completar la autenticación.');
    } catch {
      sound.playWrong();
      setError('Error de conexión con el servidor de autenticación.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatCountdown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`;
  };

  return (
    <div className="min-h-screen bg-[#090814] text-slate-100 flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[360px] h-[220px] bg-blue-600/15 blur-[110px] rounded-full" />

      <div className="w-full max-w-md relative z-10">
        {/* Brand */}
        <div className="flex flex-col items-center mb-6 text-center">
          <TheaLogo size="lg" />
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Plataforma de Simulacros ASIR · Acceso con cuenta personal
          </p>
        </div>

        {/* Cloud DB Setup Warning if applicable */}
        {dbStatusCode === 'DB_NOT_CONFIGURED' && (
          <div className="mb-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
            <div className="flex items-center gap-2 font-bold text-amber-300 mb-1">
              <Database className="w-4 h-4 shrink-0" />
              <span>Base de datos en la nube pendiente de vincular</span>
            </div>
            <p>
              Para registrar usuarios en Vercel, ejecuta{' '}
              <code className="px-1 py-0.5 rounded bg-black/40 text-amber-100">server/supabase_schema.sql</code>{' '}
              en Supabase y añade <code className="px-1 py-0.5 rounded bg-black/40">SUPABASE_URL</code> y{' '}
              <code className="px-1 py-0.5 rounded bg-black/40">SUPABASE_SERVICE_ROLE_KEY</code> en las variables de entorno del proyecto.
            </p>
          </div>
        )}

        {/* Auth Card */}
        <div className="bg-[#0e0d22]/95 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          {/* Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => handleModeChange('login')}
              className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                mode === 'login'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Iniciar Sesión
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('register')}
              className={`py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                mode === 'register'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'login' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Usuario o correo electrónico
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    maxLength={120}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="ej. carlos_asir o correo@dominio.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-purple-500 focus:outline-none text-sm text-white placeholder:text-slate-500"
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre de usuario
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      minLength={3}
                      maxLength={30}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="3-30 caracteres (letras, números, . _ -)"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-purple-500 focus:outline-none text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alumno@ejemplo.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-purple-500 focus:outline-none text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-purple-500 focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  aria-label="Mostrar u ocultar contraseña"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Confirmar contraseña
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      maxLength={128}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repite tu contraseña"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/15 focus:border-purple-500 focus:outline-none text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Live anti-dictionary password policy checklist */}
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5 text-[11px]">
                  <p className="font-semibold text-slate-300 mb-1">Requisitos anti-diccionario:</p>
                  <RequirementRow ok={passwordCheck.minLength} text="Mínimo 10 caracteres" />
                  <RequirementRow
                    ok={passwordCheck.hasUpper && passwordCheck.hasLower}
                    text="Mayúscula y minúscula"
                  />
                  <RequirementRow
                    ok={passwordCheck.hasDigit && passwordCheck.hasSymbol}
                    text="Al menos 1 número y 1 símbolo (!@#$%...)"
                  />
                  <RequirementRow
                    ok={passwordCheck.notCommon}
                    text="Sin palabras típicas de diccionario ni tu usuario"
                  />
                </div>
              </>
            )}

            {infoMessage && (
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/35 text-xs text-amber-200 flex items-start gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-amber-300">{infoMessage}</p>
                </div>
              </div>
            )}
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p>{error}</p>
                  {lockSeconds > 0 && (
                    <p className="font-bold text-rose-300 mt-1">
                      Tiempo restante de bloqueo: {formatCountdown(lockSeconds)}
                    </p>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || lockSeconds > 0}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Verificando...</span>
              ) : lockSeconds > 0 ? (
                <span>Bloqueado ({formatCountdown(lockSeconds)})</span>
              ) : mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Entrar a Kernel Study</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Crear Cuenta Segura</span>
                </>
              )}
            </button>
          </form>

          {/* Security assurances */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Protección Activa</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
              <span>• Cifrado scrypt + sal única</span>
              <span>• Cookies HttpOnly + CSRF</span>
              <span>• Anti-fuerza bruta y bloqueo</span>
              <span>• Anti-XSS, SQLi y diccionario</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RequirementRow: React.FC<{ ok: boolean; text: string }> = ({ ok, text }) => (
  <div className={`flex items-center gap-1.5 ${ok ? 'text-emerald-400' : 'text-slate-400'}`}>
    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${ok ? 'text-emerald-400' : 'text-slate-600'}`} />
    <span>{text}</span>
  </div>
);
