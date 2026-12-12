import crypto from 'node:crypto';
import { dbRepo, getDbMode } from './db.mjs';
import {
  generateRandomToken,
  getClientIp,
  getSecurityHeaders,
  hashPassword,
  parseCookies,
  safeEqualString,
  sanitizePlainObject,
  serializeCookie,
  sha256Hex,
  validateEmail,
  validatePasswordStrength,
  validateUsername,
  verifyPassword,
} from './security.mjs';

const SESSION_COOKIE_NAME = 'ks_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const MAX_BODY_BYTES = 16 * 1024; // 16 KB max payload to block payload-flooding DoS

function isHttpsRequest(req) {
  const proto = req.headers['x-forwarded-proto'];
  if (typeof proto === 'string') {
    return proto.split(',')[0].trim().toLowerCase() === 'https';
  }
  return Boolean(req.socket?.encrypted);
}

function sendJson(req, res, statusCode, payload, extraHeaders = {}) {
  const headers = {
    ...getSecurityHeaders(isHttpsRequest(req)),
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  };
  res.writeHead(statusCode, headers);
  res.end(JSON.stringify(payload));
}

function formatUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role || 'student',
    status: user.status || 'approved',
    createdAt: user.created_at,
    lastLoginAt: user.last_login_at || null,
  };
}

async function notifyAdminNewRequest({ username, email, ipAddress }) {
  const webhookUrl = (process.env.ADMIN_WEBHOOK_URL || '').trim();
  if (!webhookUrl) return;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const message = `Nuevo registro pendiente en Kernel Study: ${username} (${email}) desde IP ${ipAddress}`;

    if (webhookUrl.includes('ntfy.sh/')) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { Title: 'Nueva solicitud - Kernel Study', Priority: 'high' },
        body: message,
        signal: controller.signal,
      });
    } else {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: message, text: message }),
        signal: controller.signal,
      });
    }
    clearTimeout(timer);
  } catch (err) {
    console.warn('Webhook notification failed (non-fatal):', err?.message || err);
  }
}

function verifyOriginAndHeaders(req) {
  if (req.method === 'GET' || req.method === 'HEAD') return true;

  const customHeader = req.headers['x-requested-with'];
  if (customHeader !== 'KernelStudy') {
    return false;
  }

  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase();
  const origin = req.headers.origin;
  const allowedEnv = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      if (originHost !== host && !allowedEnv.includes(origin.toLowerCase())) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}

async function readJsonBody(req) {
  // Vercel or upstream middleware may already parse req.body
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return sanitizePlainObject(req.body);
    }
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        throw err;
      }
      return sanitizePlainObject(JSON.parse(req.body));
    }
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > MAX_BODY_BYTES) {
    const err = new Error('Payload too large');
    err.statusCode = 413;
    throw err;
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        req.destroy();
        const err = new Error('Payload too large');
        err.statusCode = 413;
        reject(err);
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          const err = new Error('Invalid JSON body');
          err.statusCode = 400;
          reject(err);
          return;
        }
        resolve(sanitizePlainObject(parsed));
      } catch {
        const err = new Error('Invalid JSON syntax');
        err.statusCode = 400;
        reject(err);
      }
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

function buildSessionCookie(req, rawToken, maxAgeSeconds) {
  return serializeCookie(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: isHttpsRequest(req),
    sameSite: 'Strict',
    path: '/',
    maxAge: maxAgeSeconds,
  });
}

async function resolveSession(req) {
  const cookies = parseCookies(req.headers.cookie || '');
  const rawToken = cookies[SESSION_COOKIE_NAME];
  if (!rawToken || typeof rawToken !== 'string' || rawToken.length < 32 || rawToken.length > 128) {
    return null;
  }

  const tokenHash = sha256Hex(rawToken);
  const nowIso = new Date().toISOString();
  const data = await dbRepo.getSessionWithUser(tokenHash, nowIso);
  if (!data) return null;

  return {
    tokenHash,
    session: data.session,
    user: data.user,
  };
}

export async function handleAuthRequest(req, res, actionPath) {
  const ipAddress = getClientIp(req);
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 200);
  const action = String(actionPath || '').replace(/^\/+|\/+$/g, '');

  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, getSecurityHeaders(isHttpsRequest(req)));
      res.end();
      return;
    }

    if (!verifyOriginAndHeaders(req)) {
      await dbRepo.logSecurityEvent({
        eventType: 'CSRF_OR_ORIGIN_REJECTED',
        ipAddress,
        details: `Action=${action}`,
      });
      sendJson(req, res, 403, {
        error: 'Solicitud bloqueada por protección CSRF / Origen no autorizado.',
      });
      return;
    }

    // Global per-IP DoS shield on auth routes (max 100 req / 15 min)
    if (action !== 'health') {
      const globalLimit = await dbRepo.consumeRateLimit(
        `ip:global:${ipAddress}`,
        100,
        15 * 60 * 1000,
        5 * 60 * 1000
      );
      if (!globalLimit.allowed) {
        await dbRepo.logSecurityEvent({
          eventType: 'RATE_LIMIT_GLOBAL',
          ipAddress,
          details: `RetryAfter=${globalLimit.retryAfterSeconds}s`,
        });
        sendJson(
          req,
          res,
          429,
          {
            error: `Demasiadas peticiones desde tu IP. Espera ${globalLimit.retryAfterSeconds} segundos.`,
            retryAfterSeconds: globalLimit.retryAfterSeconds,
          },
          { 'Retry-After': String(globalLimit.retryAfterSeconds) }
        );
        return;
      }
    }

    // ── GET /api/auth/health ────────────────────────────────────────────────
    if (req.method === 'GET' && action === 'health') {
      sendJson(req, res, 200, { ok: true, dbMode: getDbMode() });
      return;
    }

    // ── GET /api/auth/session ───────────────────────────────────────────────
    if (req.method === 'GET' && action === 'session') {
      const resolved = await resolveSession(req);
      if (!resolved) {
        sendJson(req, res, 200, { authenticated: false, dbMode: getDbMode() });
        return;
      }
      if ((resolved.user.status || 'approved') !== 'approved') {
        await dbRepo.deleteSession(resolved.tokenHash);
        sendJson(
          req,
          res,
          200,
          { authenticated: false, dbMode: getDbMode() },
          { 'Set-Cookie': buildSessionCookie(req, '', 0) }
        );
        return;
      }
      await dbRepo.touchSession(resolved.tokenHash, new Date().toISOString());
      const pendingCount =
        resolved.user.role === 'admin' ? await dbRepo.countPendingUsers() : 0;
      sendJson(req, res, 200, {
        authenticated: true,
        user: formatUser(resolved.user),
        pendingCount,
        csrfToken: resolved.session.csrf_token,
        dbMode: getDbMode(),
      });
      return;
    }

    // ── GET /api/auth/admin/users ───────────────────────────────────────────
    if (req.method === 'GET' && action === 'admin/users') {
      const resolved = await resolveSession(req);
      if (!resolved || resolved.user.role !== 'admin' || (resolved.user.status || 'approved') !== 'approved') {
        sendJson(req, res, 403, { error: 'Acceso restringido al administrador.' });
        return;
      }

      const users = await dbRepo.listUsersForAdmin();
      const pendingCount = users.filter((u) => u.status === 'pending').length;
      sendJson(req, res, 200, { pendingCount, users });
      return;
    }

    // ── GET /api/auth/security-status ───────────────────────────────────────
    if (req.method === 'GET' && action === 'security-status') {
      const resolved = await resolveSession(req);
      if (!resolved) {
        sendJson(req, res, 401, { error: 'Sesión no válida o expirada.' });
        return;
      }

      const nowIso = new Date().toISOString();
      const [activeSessions, recentEvents] = await Promise.all([
        dbRepo.countUserSessions(resolved.user.id, nowIso),
        dbRepo.getRecentAuditLogs(resolved.user.username_lower, 8),
      ]);

      sendJson(req, res, 200, {
        activeSessions,
        lastLoginAt: resolved.user.last_login_at,
        dbMode: getDbMode(),
        recentEvents,
      });
      return;
    }

    // Enforce JSON content-type on POST endpoints
    if (req.method === 'POST') {
      const contentType = String(req.headers['content-type'] || '').toLowerCase();
      if (!contentType.includes('application/json')) {
        sendJson(req, res, 415, { error: 'Content-Type debe ser application/json.' });
        return;
      }
    }

    // ── POST /api/auth/register ─────────────────────────────────────────────
    if (req.method === 'POST' && action === 'register') {
      const regLimit = await dbRepo.consumeRateLimit(
        `ip:register:${ipAddress}`,
        6,
        60 * 60 * 1000,
        30 * 60 * 1000
      );
      if (!regLimit.allowed) {
        await dbRepo.logSecurityEvent({
          eventType: 'REGISTER_RATE_LIMITED',
          ipAddress,
          details: `RetryAfter=${regLimit.retryAfterSeconds}s`,
        });
        sendJson(
          req,
          res,
          429,
          {
            error: `Límite de registros alcanzado. Inténtalo de nuevo en ${Math.ceil(
              regLimit.retryAfterSeconds / 60
            )} minutos.`,
            retryAfterSeconds: regLimit.retryAfterSeconds,
          },
          { 'Retry-After': String(regLimit.retryAfterSeconds) }
        );
        return;
      }

      const body = await readJsonBody(req);
      const userCheck = validateUsername(body.username);
      if (!userCheck.valid) {
        sendJson(req, res, 400, { error: userCheck.error });
        return;
      }

      const emailCheck = validateEmail(body.email);
      if (!emailCheck.valid) {
        sendJson(req, res, 400, { error: emailCheck.error });
        return;
      }

      const passCheck = validatePasswordStrength(body.password, userCheck.value, emailCheck.value);
      if (!passCheck.valid) {
        await dbRepo.logSecurityEvent({
          eventType: 'WEAK_OR_DICTIONARY_PASSWORD_REJECTED',
          usernameLower: userCheck.lower,
          ipAddress,
          details: passCheck.error,
        });
        sendJson(req, res, 400, { error: passCheck.error });
        return;
      }

      const existing = await dbRepo.findUserByUsernameOrEmail(userCheck.lower, emailCheck.lower);
      if (existing) {
        sendJson(req, res, 409, {
          error:
            existing.username_lower === userCheck.lower
              ? 'Ese nombre de usuario ya está registrado.'
              : 'Ese correo electrónico ya está registrado.',
        });
        return;
      }

      const passwordHash = await hashPassword(body.password);
      const userId = crypto.randomUUID();
      const nowIso = new Date().toISOString();
      const existingCount = await dbRepo.countUsers();
      const isFirstAdmin = existingCount === 0;
      const role = isFirstAdmin ? 'admin' : 'student';
      const status = isFirstAdmin ? 'approved' : 'pending';

      const createdUser = await dbRepo.createUser({
        id: userId,
        username: userCheck.value,
        usernameLower: userCheck.lower,
        email: emailCheck.value,
        emailLower: emailCheck.lower,
        passwordHash,
        role,
        status,
        createdAt: nowIso,
      });

      if (!isFirstAdmin) {
        await dbRepo.logSecurityEvent({
          eventType: 'REGISTER_PENDING_APPROVAL',
          usernameLower: userCheck.lower,
          ipAddress,
          details: 'Solicitud pendiente de aprobación del administrador',
        });

        await notifyAdminNewRequest({
          username: userCheck.value,
          email: emailCheck.value,
          ipAddress,
        });

        sendJson(req, res, 201, {
          authenticated: false,
          pendingApproval: true,
          message:
            'Tu cuenta ha sido registrada y está pendiente de aprobación por el administrador. Podrás iniciar sesión en cuanto acepte tu solicitud.',
          dbMode: getDbMode(),
        });
        return;
      }

      const rawToken = generateRandomToken(32);
      const tokenHash = sha256Hex(rawToken);
      const csrfToken = generateRandomToken(24);
      const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

      await dbRepo.createSession({
        tokenHash,
        userId,
        csrfToken,
        ipAddress,
        userAgent,
        nowIso,
        expiresAt,
      });

      await dbRepo.logSecurityEvent({
        eventType: 'REGISTER_ADMIN_BOOTSTRAP',
        usernameLower: userCheck.lower,
        ipAddress,
        details: 'Primer usuario creado como administrador aprobado',
      });

      sendJson(
        req,
        res,
        201,
        {
          authenticated: true,
          user: formatUser(createdUser),
          pendingCount: 0,
          csrfToken,
          dbMode: getDbMode(),
        },
        { 'Set-Cookie': buildSessionCookie(req, rawToken, SESSION_TTL_SECONDS) }
      );
      return;
    }

    // ── POST /api/auth/login ────────────────────────────────────────────────
    if (req.method === 'POST' && action === 'login') {
      const ipLoginLimit = await dbRepo.consumeRateLimit(
        `ip:login:${ipAddress}`,
        10,
        15 * 60 * 1000,
        15 * 60 * 1000
      );
      if (!ipLoginLimit.allowed) {
        await dbRepo.logSecurityEvent({
          eventType: 'LOGIN_IP_RATE_LIMITED',
          ipAddress,
          details: `RetryAfter=${ipLoginLimit.retryAfterSeconds}s`,
        });
        sendJson(
          req,
          res,
          429,
          {
            error: `Demasiados intentos fallidos desde tu IP. Bloqueo temporal de ${Math.ceil(
              ipLoginLimit.retryAfterSeconds / 60
            )} minutos.`,
            retryAfterSeconds: ipLoginLimit.retryAfterSeconds,
          },
          { 'Retry-After': String(ipLoginLimit.retryAfterSeconds) }
        );
        return;
      }

      const body = await readJsonBody(req);
      const rawIdentifier = typeof body.identifier === 'string' ? body.identifier.trim() : '';
      const rawPassword = typeof body.password === 'string' ? body.password : '';

      if (!rawIdentifier || rawIdentifier.length > 120 || !rawPassword || rawPassword.length > 128) {
        sendJson(req, res, 400, { error: 'Introduce tu usuario/correo y contraseña.' });
        return;
      }

      const identifierLower = rawIdentifier.toLowerCase();
      const pairLimit = await dbRepo.consumeRateLimit(
        `pair:login:${ipAddress}:${sha256Hex(identifierLower).slice(0, 16)}`,
        6,
        15 * 60 * 1000,
        15 * 60 * 1000
      );
      if (!pairLimit.allowed) {
        sendJson(
          req,
          res,
          429,
          {
            error: `Demasiados intentos para esta cuenta. Inténtalo de nuevo en ${Math.ceil(
              pairLimit.retryAfterSeconds / 60
            )} minutos.`,
            retryAfterSeconds: pairLimit.retryAfterSeconds,
          },
          { 'Retry-After': String(pairLimit.retryAfterSeconds) }
        );
        return;
      }

      const user = await dbRepo.findUserByIdentifier(identifierLower);

      if (user && user.locked_until) {
        const lockMs = new Date(user.locked_until).getTime() - Date.now();
        if (lockMs > 0) {
          const retryAfterSeconds = Math.ceil(lockMs / 1000);
          await dbRepo.logSecurityEvent({
            eventType: 'LOGIN_BLOCKED_ACCOUNT_LOCKED',
            usernameLower: user.username_lower,
            ipAddress,
            details: `Remaining=${retryAfterSeconds}s`,
          });
          sendJson(
            req,
            res,
            429,
            {
              error: `Cuenta bloqueada temporalmente por múltiples intentos fallidos. Espera ${Math.ceil(
                retryAfterSeconds / 60
              )} minutos.`,
              retryAfterSeconds,
            },
            { 'Retry-After': String(retryAfterSeconds) }
          );
          return;
        }
      }

      // Always verify in constant time (executes dummy scrypt if user is null)
      const passwordOk = await verifyPassword(rawPassword, user?.password_hash);
      if (!user || !passwordOk) {
        if (user) {
          const lockResult = await dbRepo.recordFailedLogin(user, 5);
          await dbRepo.logSecurityEvent({
            eventType: lockResult.lockedUntil ? 'ACCOUNT_LOCKED_BRUTE_FORCE' : 'LOGIN_FAILED',
            usernameLower: user.username_lower,
            ipAddress,
            details: `FailedAttempts=${lockResult.failedAttempts}`,
          });

          if (lockResult.lockedUntil) {
            const retryAfterSeconds = Math.max(
              1,
              Math.ceil((new Date(lockResult.lockedUntil).getTime() - Date.now()) / 1000)
            );
            sendJson(
              req,
              res,
              429,
              {
                error: `Demasiados intentos fallidos. Cuenta bloqueada temporalmente durante ${Math.ceil(
                  retryAfterSeconds / 60
                )} minutos.`,
                retryAfterSeconds,
              },
              { 'Retry-After': String(retryAfterSeconds) }
            );
            return;
          }
        } else {
          await dbRepo.logSecurityEvent({
            eventType: 'LOGIN_FAILED_UNKNOWN_USER',
            usernameLower: identifierLower.slice(0, 64),
            ipAddress,
          });
        }

        sendJson(req, res, 401, {
          error: 'Usuario o contraseña incorrectos.',
        });
        return;
      }

      const nowIso = new Date().toISOString();
      await dbRepo.resetLoginFailures(user.id, nowIso);

      const userStatus = user.status || 'approved';
      if (userStatus === 'pending') {
        await dbRepo.logSecurityEvent({
          eventType: 'LOGIN_BLOCKED_PENDING',
          usernameLower: user.username_lower,
          ipAddress,
        });
        sendJson(req, res, 403, {
          authenticated: false,
          code: 'ACCOUNT_PENDING',
          error:
            'Tu cuenta aún está pendiente de aprobación por el administrador. Te dará acceso cuando acepte tu solicitud.',
        });
        return;
      }

      if (userStatus === 'rejected') {
        await dbRepo.logSecurityEvent({
          eventType: 'LOGIN_BLOCKED_REJECTED',
          usernameLower: user.username_lower,
          ipAddress,
        });
        sendJson(req, res, 403, {
          authenticated: false,
          code: 'ACCOUNT_REJECTED',
          error: 'Tu solicitud de acceso ha sido rechazada por el administrador.',
        });
        return;
      }

      // Issue a brand new session token (session rotation against session fixation)
      const rawToken = generateRandomToken(32);
      const tokenHash = sha256Hex(rawToken);
      const csrfToken = generateRandomToken(24);
      const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();

      await dbRepo.createSession({
        tokenHash,
        userId: user.id,
        csrfToken,
        ipAddress,
        userAgent,
        nowIso,
        expiresAt,
      });

      await dbRepo.logSecurityEvent({
        eventType: 'LOGIN_SUCCESS',
        usernameLower: user.username_lower,
        ipAddress,
      });

      const pendingCount =
        user.role === 'admin' ? await dbRepo.countPendingUsers() : 0;

      const updatedUser = { ...user, last_login_at: nowIso };
      sendJson(
        req,
        res,
        200,
        {
          authenticated: true,
          user: formatUser(updatedUser),
          pendingCount,
          csrfToken,
          dbMode: getDbMode(),
        },
        { 'Set-Cookie': buildSessionCookie(req, rawToken, SESSION_TTL_SECONDS) }
      );
      return;
    }

    // ── POST /api/auth/admin/decision ───────────────────────────────────────
    if (req.method === 'POST' && action === 'admin/decision') {
      const resolved = await resolveSession(req);
      if (!resolved || resolved.user.role !== 'admin' || (resolved.user.status || 'approved') !== 'approved') {
        sendJson(req, res, 403, { error: 'Acceso restringido al administrador.' });
        return;
      }

      const headerCsrf = String(req.headers['x-csrf-token'] || '');
      if (!safeEqualString(headerCsrf, resolved.session.csrf_token)) {
        await dbRepo.logSecurityEvent({
          eventType: 'CSRF_TOKEN_MISMATCH',
          usernameLower: resolved.user.username_lower,
          ipAddress,
          details: 'Action=admin/decision',
        });
        sendJson(req, res, 403, { error: 'Token CSRF inválido.' });
        return;
      }

      const body = await readJsonBody(req);
      const targetUserId = typeof body.targetUserId === 'string' ? body.targetUserId.trim() : '';
      const decision = body.decision;

      if (!targetUserId || targetUserId.length > 64 || (decision !== 'approved' && decision !== 'rejected')) {
        sendJson(req, res, 400, { error: 'Parámetros de decisión inválidos.' });
        return;
      }

      if (targetUserId === resolved.user.id) {
        sendJson(req, res, 400, { error: 'No puedes cambiar tu propio estado de administrador.' });
        return;
      }

      const targetUser = await dbRepo.findUserById(targetUserId);
      if (!targetUser) {
        sendJson(req, res, 404, { error: 'Usuario no encontrado.' });
        return;
      }

      const updatedTarget = await dbRepo.updateUserStatus(targetUserId, decision);
      if (decision === 'rejected') {
        await dbRepo.deleteAllUserSessions(targetUserId);
      }

      await dbRepo.logSecurityEvent({
        eventType: decision === 'approved' ? 'ADMIN_USER_APPROVED' : 'ADMIN_USER_REJECTED',
        usernameLower: targetUser.username_lower,
        ipAddress,
        details: `ByAdmin=${resolved.user.username_lower}`,
      });

      const pendingCount = await dbRepo.countPendingUsers();
      sendJson(req, res, 200, {
        ok: true,
        user: formatUser(updatedTarget),
        pendingCount,
      });
      return;
    }

    // ── POST /api/auth/logout & /api/auth/logout-all ────────────────────────
    if (req.method === 'POST' && (action === 'logout' || action === 'logout-all')) {
      const resolved = await resolveSession(req);
      if (resolved) {
        const headerCsrf = String(req.headers['x-csrf-token'] || '');
        if (!safeEqualString(headerCsrf, resolved.session.csrf_token)) {
          await dbRepo.logSecurityEvent({
            eventType: 'CSRF_TOKEN_MISMATCH',
            usernameLower: resolved.user.username_lower,
            ipAddress,
            details: `Action=${action}`,
          });
          sendJson(req, res, 403, { error: 'Token CSRF inválido.' });
          return;
        }

        if (action === 'logout-all') {
          await dbRepo.deleteAllUserSessions(resolved.user.id);
          await dbRepo.logSecurityEvent({
            eventType: 'LOGOUT_ALL_SESSIONS',
            usernameLower: resolved.user.username_lower,
            ipAddress,
          });
        } else {
          await dbRepo.deleteSession(resolved.tokenHash);
          await dbRepo.logSecurityEvent({
            eventType: 'LOGOUT',
            usernameLower: resolved.user.username_lower,
            ipAddress,
          });
        }
      }

      sendJson(
        req,
        res,
        200,
        { ok: true, authenticated: false },
        { 'Set-Cookie': buildSessionCookie(req, '', 0) }
      );
      return;
    }

    sendJson(req, res, 404, { error: 'Ruta de autenticación no encontrada.' });
  } catch (err) {
    if (err?.code === 'DB_NOT_CONFIGURED') {
      sendJson(req, res, 503, {
        error: err.message,
        code: 'DB_NOT_CONFIGURED',
        dbMode: 'unconfigured',
      });
      return;
    }
    if (err?.statusCode === 413) {
      sendJson(req, res, 413, { error: 'La petición supera el tamaño máximo permitido (16 KB).' });
      return;
    }
    if (err?.statusCode === 400) {
      sendJson(req, res, 400, { error: 'Formato JSON inválido.' });
      return;
    }
    console.error('Auth handler internal error:', err);
    sendJson(req, res, 500, { error: 'Error interno en el servidor de autenticación.' });
  }
}
