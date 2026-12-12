import React, { useEffect, useState } from 'react';
import { ShieldAlert, X, Loader2 } from 'lucide-react';
import { authService } from '../services/auth';
import { PendingUser, AdminDecisionResult } from '../types';
import { sound } from '../utils/audio';

interface AdminApprovalPanelProps {
  open: boolean;
  onClose: () => void;
  onPendingCountChange?: (count: number) => void;
}

export const AdminApprovalPanel: React.FC<AdminApprovalPanelProps> = ({
  open,
  onClose,
  onPendingCountChange,
}) => {
  const [users, setUsers] = useState<PendingUser[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [decidingUserId, setDecidingUserId] = useState<string | null>(null);
  const [decidingAction, setDecidingAction] = useState<'approved' | 'rejected' | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const fetchUsers = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await authService.listUsersForAdmin();
      setUsers(res.users);
      setPendingCount(res.pendingCount);
      if (onPendingCountChange) onPendingCountChange(res.pendingCount);
    } catch (err) {
      console.error('Error cargando usuarios pendientes:', err);
      setUsers([]);
      setPendingCount(0);
      setLoadError(
        err instanceof Error ? err.message : 'No se pudieron cargar las solicitudes de acceso.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchUsers();
    }
  }, [open]);

  const handleDecision = async (userId: string, decision: 'approved' | 'rejected') => {
    setDecidingUserId(userId);
    setDecidingAction(decision);
    try {
      const res: AdminDecisionResult = await authService.adminDecision(userId, decision);
      setMessage(
        decision === 'approved'
          ? `Usuario "${res.user.username}" aprobado correctamente.`
          : `Usuario "${res.user.username}" rechazado.`
      );
      setMessageType('success');
      sound.playCorrect();
      await fetchUsers();
    } catch (err: any) {
      setMessage(
        decision === 'approved'
          ? 'No se pudo aprobar el usuario. Inténtalo de nuevo.'
          : 'No se pudo rechazar el usuario. Inténtalo de nuevo.'
      );
      setMessageType('error');
      sound.playWrong();
    } finally {
      setDecidingUserId(null);
      setDecidingAction(null);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  if (!open) return null;

  const pendingUsers = users.filter((u) => u.status === 'pending');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-[#0e0d22] border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 animate-fadeIn">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Solicitudes de Acceso Pendientes</h3>
              <p className="text-xs text-slate-400">
                Revisa y aprueba o rechaza cada nueva cuenta antes de permitir el ingreso.
              </p>
            </div>
          </div>
          <button
            onClick={() => { sound.playClick(); onClose(); }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6 flex items-center gap-3 px-3 py-2 rounded-2xl bg-white/[0.02] border border-white/10">
          <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
          <span className="text-sm font-semibold text-slate-200">
            {pendingCount} solicitud{pendingCount !== 1 ? 'es' : ''} pendiente{pendingCount !== 1 ? 's' : ''}
          </span>
        </div>

        {message && (
          <div className={`mb-5 p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
            messageType === 'success'
              ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-200'
              : 'bg-rose-500/15 border border-rose-500/30 text-rose-200'
          }`}>
            <span>{message}</span>
          </div>
        )}

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
          {loading ? (
            <div className="p-4 text-center text-slate-400 text-xs">
              Cargando solicitudes...
            </div>
          ) : loadError ? (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center text-xs text-rose-200">
              {loadError}
            </div>
          ) : pendingUsers.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
              <p className="text-xs text-slate-400">No hay solicitudes de acceso pendientes.</p>
            </div>
          ) : (
            pendingUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center text-xs font-bold shrink-0">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user.username}</p>
                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                    <span className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      Registrado: {new Date(user.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDecision(user.id, 'approved')}
                    disabled={decidingUserId === user.id}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600/90 hover:bg-emerald-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                  >
                    Aprobar
                  </button>
                  <button
                    onClick={() => handleDecision(user.id, 'rejected')}
                    disabled={decidingUserId === user.id}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600/90 hover:bg-rose-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                  >
                    Rechazar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={() => { sound.playClick(); onClose(); }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
