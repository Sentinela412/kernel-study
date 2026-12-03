import React, { useEffect, useState } from 'react';
import { Database, LogOut, ShieldCheck, User, X } from 'lucide-react';
import { AuthUser, SecurityStatus } from '../types';
import { authService } from '../services/auth';
import { sound } from '../utils/audio';

interface SecurityModalProps {
  user: AuthUser;
  onClose: () => void;
  onLogoutAll: () => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({
  user,
  onClose,
  onLogoutAll,
}) => {
  const [status, setStatus] = useState<SecurityStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    authService.getSecurityStatus().then((data) => {
      if (mounted) {
        setStatus(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[#0e0d22] border border-purple-500/40 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-100">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Cuenta y Seguridad</h3>
              <p className="text-xs text-slate-400">Sesión protegida con cookie HttpOnly</p>
            </div>
          </div>
          <button
            onClick={() => { sound.playClick(); onClose(); }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-white font-semibold">
              <User className="w-4 h-4 text-purple-400" />
              <span>{user.username}</span>
              <span className="text-slate-400 font-normal">({user.email})</span>
            </div>
            {!loading && status && (
              <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  BD: {status.dbMode === 'supabase' ? 'Supabase PostgreSQL' : 'SQLite Local'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  Sesiones activas: {status.activeSessions}
                </span>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Registro de auditoría reciente
            </h4>
            {loading ? (
              <p className="text-xs text-slate-400 py-3">Cargando actividad...</p>
            ) : status && status.recentEvents.length > 0 ? (
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {status.recentEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-2.5 rounded-xl bg-black/30 border border-white/5 flex items-center justify-between gap-2 text-[11px]"
                  >
                    <div>
                      <span className="font-semibold text-slate-200">{ev.event_type}</span>
                      {ev.ip_address && (
                        <span className="text-slate-500 ml-2">IP: {ev.ip_address}</span>
                      )}
                    </div>
                    <span className="text-slate-400 shrink-0">
                      {new Date(ev.created_at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">Sin eventos recientes.</p>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              onClick={() => {
                sound.playClick();
                onLogoutAll();
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Cerrar sesión en todos los dispositivos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
