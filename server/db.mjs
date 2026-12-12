import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RAW_SUPABASE_URL = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const SUPABASE_URL = RAW_SUPABASE_URL.replace(/\/rest\/v1$/i, '');
const SUPABASE_SERVICE_KEY = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const IS_VERCEL = Boolean(process.env.VERCEL);

export function getDbMode() {
  if (SUPABASE_URL && SUPABASE_SERVICE_KEY) return 'supabase';
  if (IS_VERCEL) return 'unconfigured';
  return 'sqlite';
}

// ---------------------------------------------------------------------------
// Driver 1: Local SQLite (Node 24 built-in node:sqlite, zero native compile)
// ---------------------------------------------------------------------------
let sqliteInstance = null;

async function getSqlite() {
  if (sqliteInstance) return sqliteInstance;

  const { DatabaseSync } = await import('node:sqlite');
  const dataDir = path.join(__dirname, 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = process.env.SQLITE_PATH || path.join(dataDir, 'kernel_study.db');

  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      username_lower TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL,
      email_lower TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'student',
      status TEXT NOT NULL DEFAULT 'pending',
      failed_attempts INTEGER NOT NULL DEFAULT 0,
      locked_until TEXT NULL,
      created_at TEXT NOT NULL,
      last_login_at TEXT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_users_username_lower ON users (username_lower);
    CREATE INDEX IF NOT EXISTS idx_users_email_lower ON users (email_lower);

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      csrf_token TEXT NOT NULL,
      ip_address TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL,
      last_seen_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions (user_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions (expires_at);

    CREATE TABLE IF NOT EXISTS rate_limits (
      bucket_key TEXT PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0,
      window_start INTEGER NOT NULL,
      blocked_until INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS security_audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      username_lower TEXT,
      ip_address TEXT,
      details TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_audit_created_at ON security_audit_logs (created_at DESC);
  `);

  const userCols = db.prepare("PRAGMA table_info('users')").all();
  if (!userCols.some((c) => c.name === 'status')) {
    db.exec("ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'");
    db.exec(`
      UPDATE users
      SET role = 'admin', status = 'approved'
      WHERE id = (SELECT id FROM users ORDER BY created_at ASC LIMIT 1)
    `);
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_users_status ON users (status)');

  sqliteInstance = db;
  return db;
}

// ---------------------------------------------------------------------------
// Driver 2: Cloud PostgreSQL via Supabase REST (HTTPS + Parameterized Filters)
// ---------------------------------------------------------------------------
async function supabaseFetch(endpoint, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}`;
  const headers = {
    apikey: SUPABASE_SERVICE_KEY,
    'Content-Type': 'application/json',
    ...options.headers,
  };
  // Legacy JWT service_role keys (eyJ...) use Authorization: Bearer;
  // New Supabase opaque sb_secret_ keys must ONLY use the apikey header.
  if (!SUPABASE_SERVICE_KEY.startsWith('sb_secret_')) {
    headers.Authorization = `Bearer ${SUPABASE_SERVICE_KEY}`;
  }

  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const error = new Error(`Supabase error (${res.status}): ${errText}`);
    error.status = res.status;
    throw error;
  }

  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

function ensureConfigured() {
  const mode = getDbMode();
  if (mode === 'unconfigured') {
    const err = new Error(
      'Base de datos en la nube no configurada en Vercel. Añade SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY.'
    );
    err.code = 'DB_NOT_CONFIGURED';
    throw err;
  }
  return mode;
}

// ---------------------------------------------------------------------------
// Unified Repository API
// ---------------------------------------------------------------------------
export const dbRepo = {
  async findUserByIdentifier(identifierLower) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      return (
        db
          .prepare('SELECT * FROM users WHERE username_lower = ? OR email_lower = ? LIMIT 1')
          .get(identifierLower, identifierLower) || null
      );
    }

    const encoded = encodeURIComponent(identifierLower);
    const rows = await supabaseFetch(
      `users?or=(username_lower.eq.${encoded},email_lower.eq.${encoded})&limit=1`
    );
    return rows?.[0] || null;
  },

  async findUserByUsernameOrEmail(usernameLower, emailLower) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      return (
        db
          .prepare('SELECT id, username_lower, email_lower FROM users WHERE username_lower = ? OR email_lower = ? LIMIT 1')
          .get(usernameLower, emailLower) || null
      );
    }

    const u = encodeURIComponent(usernameLower);
    const e = encodeURIComponent(emailLower);
    const rows = await supabaseFetch(
      `users?select=id,username_lower,email_lower&or=(username_lower.eq.${u},email_lower.eq.${e})&limit=1`
    );
    return rows?.[0] || null;
  },

  async findUserById(userId) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      return db.prepare('SELECT * FROM users WHERE id = ? LIMIT 1').get(userId) || null;
    }

    const rows = await supabaseFetch(`users?id=eq.${encodeURIComponent(userId)}&limit=1`);
    return rows?.[0] || null;
  },

  async countUsers() {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      const row = db.prepare('SELECT COUNT(*) AS total FROM users').get();
      return Number(row?.total || 0);
    }

    const rows = await supabaseFetch('users?select=id');
    return Array.isArray(rows) ? rows.length : 0;
  },

  async countPendingUsers() {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      const row = db.prepare("SELECT COUNT(*) AS total FROM users WHERE status = 'pending'").get();
      return Number(row?.total || 0);
    }

    const rows = await supabaseFetch("users?select=id&status=eq.pending");
    return Array.isArray(rows) ? rows.length : 0;
  },

  async listUsersForAdmin() {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      return db
        .prepare(
          `SELECT id, username, email, role, status, failed_attempts, created_at, last_login_at
           FROM users
           ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, created_at DESC
           LIMIT 200`
        )
        .all();
    }

    const rows = await supabaseFetch(
      'users?select=id,username,email,role,status,failed_attempts,created_at,last_login_at&order=created_at.desc&limit=200'
    );
    const list = Array.isArray(rows) ? rows : [];
    const rank = { pending: 0, approved: 1, rejected: 2 };
    return list.sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3));
  },

  async updateUserStatus(userId, status) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('UPDATE users SET status = ? WHERE id = ?').run(status, userId);
      return this.findUserById(userId);
    }

    const rows = await supabaseFetch(`users?id=eq.${encodeURIComponent(userId)}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=representation' },
      body: { status },
    });
    return rows?.[0] || null;
  },

  async createUser({ id, username, usernameLower, email, emailLower, passwordHash, role = 'student', status = 'pending', createdAt }) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare(
        `INSERT INTO users (id, username, username_lower, email, email_lower, password_hash, role, status, failed_attempts, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?)`
      ).run(id, username, usernameLower, email, emailLower, passwordHash, role, status, createdAt);
      return this.findUserById(id);
    }

    const rows = await supabaseFetch('users', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: {
        id,
        username,
        username_lower: usernameLower,
        email,
        email_lower: emailLower,
        password_hash: passwordHash,
        role,
        status,
        failed_attempts: 0,
        created_at: createdAt,
      },
    });
    return rows?.[0] || null;
  },

  async recordFailedLogin(user, maxAttempts = 5) {
    const mode = ensureConfigured();
    const nextAttempts = Number(user.failed_attempts || 0) + 1;
    let lockedUntil = null;

    if (nextAttempts >= maxAttempts) {
      const exponent = Math.min(nextAttempts - maxAttempts, 2);
      const lockMinutes = 15 * Math.pow(2, exponent); // 15m -> 30m -> 60m
      lockedUntil = new Date(Date.now() + lockMinutes * 60 * 1000).toISOString();
    }

    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('UPDATE users SET failed_attempts = ?, locked_until = ? WHERE id = ?').run(
        nextAttempts,
        lockedUntil,
        user.id
      );
    } else {
      await supabaseFetch(`users?id=eq.${encodeURIComponent(user.id)}`, {
        method: 'PATCH',
        body: { failed_attempts: nextAttempts, locked_until: lockedUntil },
      });
    }

    return { failedAttempts: nextAttempts, lockedUntil };
  },

  async resetLoginFailures(userId, nowIso) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare(
        'UPDATE users SET failed_attempts = 0, locked_until = NULL, last_login_at = ? WHERE id = ?'
      ).run(nowIso, userId);
      return;
    }

    await supabaseFetch(`users?id=eq.${encodeURIComponent(userId)}`, {
      method: 'PATCH',
      body: { failed_attempts: 0, locked_until: null, last_login_at: nowIso },
    });
  },

  async createSession({ tokenHash, userId, csrfToken, ipAddress, userAgent, nowIso, expiresAt }) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(nowIso);
      db.prepare(
        `INSERT INTO sessions (token_hash, user_id, csrf_token, ip_address, user_agent, created_at, last_seen_at, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(tokenHash, userId, csrfToken, ipAddress, userAgent, nowIso, nowIso, expiresAt);
      return;
    }

    await supabaseFetch('sessions', {
      method: 'POST',
      body: {
        token_hash: tokenHash,
        user_id: userId,
        csrf_token: csrfToken,
        ip_address: ipAddress,
        user_agent: userAgent,
        created_at: nowIso,
        last_seen_at: nowIso,
        expires_at: expiresAt,
      },
    });
  },

  async getSessionWithUser(tokenHash, nowIso) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      const session = db
        .prepare('SELECT * FROM sessions WHERE token_hash = ? LIMIT 1')
        .get(tokenHash);
      if (!session) return null;

      if (session.expires_at <= nowIso) {
        db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
        return null;
      }

      const user = db.prepare('SELECT * FROM users WHERE id = ? LIMIT 1').get(session.user_id);
      if (!user) return null;
      return { session, user };
    }

    const sessions = await supabaseFetch(
      `sessions?token_hash=eq.${encodeURIComponent(tokenHash)}&limit=1`
    );
    const session = sessions?.[0];
    if (!session) return null;

    if (new Date(session.expires_at).getTime() <= new Date(nowIso).getTime()) {
      await this.deleteSession(tokenHash);
      return null;
    }

    const user = await this.findUserById(session.user_id);
    if (!user) return null;
    return { session, user };
  },

  async touchSession(tokenHash, nowIso) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('UPDATE sessions SET last_seen_at = ? WHERE token_hash = ?').run(nowIso, tokenHash);
      return;
    }

    await supabaseFetch(`sessions?token_hash=eq.${encodeURIComponent(tokenHash)}`, {
      method: 'PATCH',
      body: { last_seen_at: nowIso },
    });
  },

  async deleteSession(tokenHash) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
      return;
    }

    await supabaseFetch(`sessions?token_hash=eq.${encodeURIComponent(tokenHash)}`, {
      method: 'DELETE',
    });
  },

  async deleteAllUserSessions(userId) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare('DELETE FROM sessions WHERE user_id = ?').run(userId);
      return;
    }

    await supabaseFetch(`sessions?user_id=eq.${encodeURIComponent(userId)}`, {
      method: 'DELETE',
    });
  },

  async countUserSessions(userId, nowIso) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      const row = db
        .prepare('SELECT COUNT(*) AS total FROM sessions WHERE user_id = ? AND expires_at > ?')
        .get(userId, nowIso);
      return Number(row?.total || 0);
    }

    const rows = await supabaseFetch(
      `sessions?select=token_hash&user_id=eq.${encodeURIComponent(userId)}&expires_at=gt.${encodeURIComponent(nowIso)}`
    );
    return Array.isArray(rows) ? rows.length : 0;
  },

  async consumeRateLimit(bucketKey, maxRequests, windowMs, blockDurationMs) {
    const mode = ensureConfigured();
    const now = Date.now();

    let current = null;
    if (mode === 'sqlite') {
      const db = await getSqlite();
      current = db.prepare('SELECT * FROM rate_limits WHERE bucket_key = ? LIMIT 1').get(bucketKey) || null;
    } else {
      const rows = await supabaseFetch(`rate_limits?bucket_key=eq.${encodeURIComponent(bucketKey)}&limit=1`);
      current = rows?.[0] || null;
    }

    if (current && Number(current.blocked_until) > now) {
      const retryAfterSeconds = Math.max(1, Math.ceil((Number(current.blocked_until) - now) / 1000));
      return { allowed: false, retryAfterSeconds, remaining: 0 };
    }

    const isExpiredWindow = !current || now - Number(current.window_start) >= windowMs;
    const nextCount = isExpiredWindow ? 1 : Number(current.count) + 1;
    const nextWindowStart = isExpiredWindow ? now : Number(current.window_start);
    let nextBlockedUntil = 0;
    let allowed = true;

    if (nextCount > maxRequests) {
      allowed = false;
      nextBlockedUntil = now + blockDurationMs;
    }

    if (mode === 'sqlite') {
      const db = await getSqlite();
      db.prepare(
        `INSERT INTO rate_limits (bucket_key, count, window_start, blocked_until)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(bucket_key) DO UPDATE SET
           count = excluded.count,
           window_start = excluded.window_start,
           blocked_until = excluded.blocked_until`
      ).run(bucketKey, nextCount, nextWindowStart, nextBlockedUntil);
    } else {
      await supabaseFetch('rate_limits?on_conflict=bucket_key', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates' },
        body: {
          bucket_key: bucketKey,
          count: nextCount,
          window_start: nextWindowStart,
          blocked_until: nextBlockedUntil,
        },
      });
    }

    return {
      allowed,
      retryAfterSeconds: allowed ? 0 : Math.max(1, Math.ceil(blockDurationMs / 1000)),
      remaining: Math.max(0, maxRequests - nextCount),
    };
  },

  async logSecurityEvent({ eventType, usernameLower = null, ipAddress = null, details = null }) {
    try {
      const mode = ensureConfigured();
      const nowIso = new Date().toISOString();
      if (mode === 'sqlite') {
        const db = await getSqlite();
        db.prepare(
          `INSERT INTO security_audit_logs (event_type, username_lower, ip_address, details, created_at)
           VALUES (?, ?, ?, ?, ?)`
        ).run(eventType, usernameLower, ipAddress, details, nowIso);
        return;
      }

      await supabaseFetch('security_audit_logs', {
        method: 'POST',
        body: {
          event_type: eventType,
          username_lower: usernameLower,
          ip_address: ipAddress,
          details,
          created_at: nowIso,
        },
      });
    } catch (err) {
      console.error('Audit log error:', err?.message || err);
    }
  },

  async getRecentAuditLogs(usernameLower, limit = 8) {
    const mode = ensureConfigured();
    if (mode === 'sqlite') {
      const db = await getSqlite();
      return db
        .prepare(
          `SELECT id, event_type, ip_address, details, created_at
           FROM security_audit_logs
           WHERE username_lower = ?
           ORDER BY id DESC
           LIMIT ?`
        )
        .all(usernameLower, limit);
    }

    const rows = await supabaseFetch(
      `security_audit_logs?select=id,event_type,ip_address,details,created_at&username_lower=eq.${encodeURIComponent(
        usernameLower
      )}&order=id.desc&limit=${limit}`
    );
    return rows || [];
  },
};
