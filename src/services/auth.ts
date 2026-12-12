import {
  AuthUser,
  SecurityStatus,
  PendingUser,
  AdminUsersResponse,
  AdminDecisionResult,
} from '../types';

export interface SessionResponse {
  authenticated: boolean;
  user?: AuthUser;
  csrfToken?: string;
  dbMode?: string;
  code?: string;
  error?: string;
  message?: string;
  pendingApproval?: boolean;
  pendingCount?: number;
  retryAfterSeconds?: number;
}

export interface PasswordCheckResult {
  minLength: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasDigit: boolean;
  hasSymbol: boolean;
  notCommon: boolean;
  isValid: boolean;
}

const CLIENT_WEAK_WORDS = [
  '123456', 'password', 'passw0rd', 'admin123', 'qwerty', 'letmein',
  'welcome', 'contrasena', 'usuario', 'clave123', 'asir2026', 'kernelstudy',
];

let memoryCsrfToken = '';

async function requestJson<T>(
  url: string,
  options: { method?: 'GET' | 'POST'; body?: Record<string, unknown>; includeCsrf?: boolean } = {}
): Promise<T & { _status: number }> {
  const headers: Record<string, string> = {
    'X-Requested-With': 'KernelStudy',
  };

  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.includeCsrf && memoryCsrfToken) {
    headers['X-CSRF-Token'] = memoryCsrfToken;
  }

  const res = await fetch(url, {
    method: options.method || 'GET',
    credentials: 'same-origin',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  return { ...data, _status: res.status };
}

export const authService = {
  evaluatePassword(password: string, username = '', email = ''): PasswordCheckResult {
    const minLength = password.length >= 10 && password.length <= 128;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9\s]/.test(password);

    const lower = password.toLowerCase();
    const cleanUser = username.trim().toLowerCase();
    const emailLocal = email.trim().toLowerCase().split('@')[0] || '';
    const hasDictionaryWord =
      CLIENT_WEAK_WORDS.some((w) => lower.includes(w)) ||
      /(.)\1{3,}/.test(password) ||
      (cleanUser.length >= 3 && lower.includes(cleanUser)) ||
      (emailLocal.length >= 3 && lower.includes(emailLocal));

    const notCommon = password.length > 0 && !hasDictionaryWord;
    const isValid = minLength && hasUpper && hasLower && hasDigit && hasSymbol && notCommon;

    return { minLength, hasUpper, hasLower, hasDigit, hasSymbol, notCommon, isValid };
  },

  async checkSession(): Promise<SessionResponse> {
    try {
      const res = await requestJson<SessionResponse>('/api/auth/session');
      if (res.csrfToken) {
        memoryCsrfToken = res.csrfToken;
      }
      if (res._status === 503 && res.code === 'DB_NOT_CONFIGURED') {
        return { authenticated: false, code: 'DB_NOT_CONFIGURED', error: res.error, dbMode: 'unconfigured' };
      }
      if (!res.authenticated) {
        memoryCsrfToken = '';
      }
      return res;
    } catch {
      return {
        authenticated: false,
        code: 'AUTH_SERVER_UNREACHABLE',
        error: 'No se pudo conectar con el servidor de autenticación.',
      };
    }
  },

  async register(username: string, email: string, password: string): Promise<SessionResponse> {
    const res = await requestJson<SessionResponse>('/api/auth/register', {
      method: 'POST',
      body: { username, email, password },
    });
    if (res.csrfToken) {
      memoryCsrfToken = res.csrfToken;
    }
    return res;
  },

  async login(identifier: string, password: string): Promise<SessionResponse> {
    const res = await requestJson<SessionResponse>('/api/auth/login', {
      method: 'POST',
      body: { identifier, password },
    });
    if (res.csrfToken) {
      memoryCsrfToken = res.csrfToken;
    }
    return res;
  },

  async logout(): Promise<void> {
    await requestJson('/api/auth/logout', {
      method: 'POST',
      body: {},
      includeCsrf: true,
    }).catch(() => null);
    memoryCsrfToken = '';
  },

  async logoutAll(): Promise<void> {
    await requestJson('/api/auth/logout-all', {
      method: 'POST',
      body: {},
      includeCsrf: true,
    }).catch(() => null);
    memoryCsrfToken = '';
  },

  async getSecurityStatus(): Promise<SecurityStatus | null> {
    const res = await requestJson<SecurityStatus & { error?: string }>('/api/auth/security-status');
    if (res._status !== 200) return null;
    return res;
  },

  // ── Admin: listar usuarios (pendientes, aprobados, rechazados) ─────────────
  async listUsersForAdmin(): Promise<AdminUsersResponse> {
    const res = await requestJson<AdminUsersResponse & { error?: string }>('/api/auth/admin/users', {
      method: 'GET',
      includeCsrf: true,
    });
    if (res._status !== 200 || !Array.isArray(res.users) || typeof res.pendingCount !== 'number') {
      throw new Error(res.error || 'No se pudieron cargar las solicitudes de acceso.');
    }

    return { users: res.users, pendingCount: res.pendingCount };
  },

  // ── Admin: aprobar o rechazar un usuario ───────────────────────────────────
  async adminDecision(targetUserId: string, decision: 'approved' | 'rejected'): Promise<AdminDecisionResult> {
    const res = await requestJson<AdminDecisionResult>('/api/auth/admin/decision', {
      method: 'POST',
      body: { targetUserId, decision },
      includeCsrf: true,
    });
    return res;
  },
};
