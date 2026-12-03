import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(crypto.scrypt);

const SCRYPT_PARAMS = {
  N: 16384,
  r: 8,
  p: 1,
  maxmem: 32 * 1024 * 1024,
};
const SCRYPT_KEYLEN = 64;

// Precomputed dummy scrypt hash used when a user is not found to prevent timing-based user enumeration
const DUMMY_PASSWORD_HASH =
  'scrypt$16384$8$1$00112233445566778899aabbccddeeff$' +
  '0000000000000000000000000000000000000000000000000000000000000000' +
  '0000000000000000000000000000000000000000000000000000000000000000';

// Curated dictionary of weak / breached / keyboard-walk passwords
const COMMON_PASSWORD_DICTIONARY = new Set([
  '123456', '12345678', '123456789', '1234567890', '0987654321', '987654321',
  'password', 'password1', 'password123', 'passw0rd', 'p@ssword', 'p@ssw0rd',
  'admin', 'admin123', 'admin1234', 'administrator', 'root', 'toor',
  'qwerty', 'qwerty123', 'qwertyuiop', 'asdfgh', 'asdfghjkl', 'zxcvbnm',
  '1q2w3e4r', '1q2w3e4r5t', 'qazwsx', '1qaz2wsx', '!qaz2wsx',
  'letmein', 'welcome', 'welcome1', 'iloveyou', 'monkey', 'dragon', 'baseball',
  'football', 'master', 'sunshine', 'princess', 'solo', 'charlie', 'donald',
  'superman', 'batman', 'shadow', 'michael', 'jordan', 'secret', 'changeme',
  'contrasena', 'contraseña', 'usuario', 'usuario123', 'clave123', 'prueba123',
  'espana', 'madrid', 'barcelona', 'sevilla', 'valencia',
  'asir', 'asir2025', 'asir2026', 'asir2027', 'kernelstudy', 'kernel123',
  'test1234', 'testing123', 'demo1234', 'access123', 'default', 'guest',
  'abc123', 'abcd1234', 'a1b2c3d4', '000000', '111111', '654321',
]);

const USERNAME_REGEX = /^[a-zA-Z0-9_.-]{3,30}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const CONTROL_CHARS_REGEX = /[\x00-\x1F\x7F]/;

/**
 * Hash a password with a per-user random salt using scrypt (memory-hard KDF).
 */
export async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scryptAsync(password, salt, SCRYPT_KEYLEN, SCRYPT_PARAMS);
  return `scrypt$${SCRYPT_PARAMS.N}$${SCRYPT_PARAMS.r}$${SCRYPT_PARAMS.p}$${salt}$${Buffer.from(derived).toString('hex')}`;
}

/**
 * Verify a password in constant time. Always executes scrypt even for missing accounts.
 */
export async function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || password.length === 0 || password.length > 128) {
    return false;
  }

  const targetHash = typeof storedHash === 'string' && storedHash.startsWith('scrypt$')
    ? storedHash
    : DUMMY_PASSWORD_HASH;

  const parts = targetHash.split('$');
  if (parts.length !== 6) {
    return false;
  }

  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  const salt = parts[4];
  const expectedHex = parts[5];

  if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p) || !salt || !expectedHex) {
    return false;
  }

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const derived = await scryptAsync(password, salt, expectedBuf.length, {
    N,
    r,
    p,
    maxmem: 32 * 1024 * 1024,
  });

  const derivedBuf = Buffer.from(derived);
  if (derivedBuf.length !== expectedBuf.length) {
    return false;
  }

  const matched = crypto.timingSafeEqual(derivedBuf, expectedBuf);
  return typeof storedHash === 'string' && storedHash.startsWith('scrypt$') && matched;
}

export function generateRandomToken(byteLength = 32) {
  return crypto.randomBytes(byteLength).toString('hex');
}

export function sha256Hex(input) {
  return crypto.createHash('sha256').update(String(input)).digest('hex');
}

export function safeEqualString(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Strict username validator (blocks XSS payloads, SQLi chars, whitespace, HTML).
 */
export function validateUsername(username) {
  if (typeof username !== 'string') {
    return { valid: false, error: 'El nombre de usuario debe ser texto válido.' };
  }
  const trimmed = username.trim();
  if (!USERNAME_REGEX.test(trimmed)) {
    return {
      valid: false,
      error: 'El usuario debe tener entre 3 y 30 caracteres (solo letras, números, ".", "_" o "-").',
    };
  }
  if (trimmed.startsWith('.') || trimmed.endsWith('.') || trimmed.includes('..')) {
    return {
      valid: false,
      error: 'El nombre de usuario no puede empezar/terminar en punto ni tener ".." seguidos.',
    };
  }
  return { valid: true, value: trimmed, lower: trimmed.toLowerCase() };
}

export function validateEmail(email) {
  if (typeof email !== 'string') {
    return { valid: false, error: 'El correo electrónico debe ser texto válido.' };
  }
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 120 || CONTROL_CHARS_REGEX.test(trimmed)) {
    return { valid: false, error: 'El correo electrónico no tiene una longitud válida.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Introduce un correo electrónico válido.' };
  }
  return { valid: true, value: trimmed, lower: trimmed.toLowerCase() };
}

function normalizeForDictionary(value) {
  return value
    .toLowerCase()
    .replace(/[@4]/g, 'a')
    .replace(/3/g, 'e')
    .replace(/[1!]/g, 'i')
    .replace(/0/g, 'o')
    .replace(/[$5]/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Anti-dictionary & complexity check for registration passwords.
 */
export function validatePasswordStrength(password, username = '', email = '') {
  if (typeof password !== 'string') {
    return { valid: false, error: 'La contraseña debe ser texto válido.' };
  }
  if (CONTROL_CHARS_REGEX.test(password)) {
    return { valid: false, error: 'La contraseña contiene caracteres no permitidos.' };
  }
  if (password.length < 10) {
    return { valid: false, error: 'La contraseña debe tener al menos 10 caracteres.' };
  }
  if (password.length > 128) {
    return { valid: false, error: 'La contraseña no puede superar los 128 caracteres.' };
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9\s]/.test(password)) {
    return {
      valid: false,
      error: 'Debe incluir al menos 1 mayúscula, 1 minúscula, 1 número y 1 símbolo especial (ej: !@#$%).',
    };
  }
  if (/(.)\1{3,}/.test(password)) {
    return { valid: false, error: 'No uses 4 o más caracteres idénticos seguidos.' };
  }

  const lower = password.toLowerCase();
  const strippedAlphaNum = lower.replace(/[^a-z0-9]/g, '');
  const deLeet = normalizeForDictionary(password);

  if (
    COMMON_PASSWORD_DICTIONARY.has(lower) ||
    COMMON_PASSWORD_DICTIONARY.has(strippedAlphaNum) ||
    COMMON_PASSWORD_DICTIONARY.has(deLeet)
  ) {
    return {
      valid: false,
      error: 'Esa contraseña figura en diccionarios de contraseñas comunes. Elige una más segura.',
    };
  }

  for (const dictWord of COMMON_PASSWORD_DICTIONARY) {
    if (dictWord.length >= 6 && (lower.includes(dictWord) || deLeet.includes(dictWord))) {
      return {
        valid: false,
        error: 'Evita usar palabras o secuencias típicas de diccionario dentro de tu contraseña.',
      };
    }
  }

  const cleanUser = String(username || '').trim().toLowerCase();
  if (cleanUser.length >= 3 && lower.includes(cleanUser)) {
    return { valid: false, error: 'La contraseña no puede contener tu nombre de usuario.' };
  }

  const emailLocal = String(email || '').trim().toLowerCase().split('@')[0] || '';
  if (emailLocal.length >= 3 && lower.includes(emailLocal)) {
    return { valid: false, error: 'La contraseña no puede contener parte de tu correo electrónico.' };
  }

  return { valid: true };
}

/**
 * Recursively strips prototype pollution keys from parsed JSON objects.
 */
export function sanitizePlainObject(value, depth = 0) {
  if (depth > 4) return null;
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.slice(0, 50).map((item) => sanitizePlainObject(item, depth + 1));

  const clean = Object.create(null);
  for (const [k, v] of Object.entries(value)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    clean[k] = sanitizePlainObject(v, depth + 1);
  }
  return clean;
}

export function parseCookies(cookieHeader) {
  const cookies = Object.create(null);
  if (typeof cookieHeader !== 'string' || !cookieHeader) return cookies;

  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx <= 0) continue;
    const key = pair.slice(0, idx).trim();
    const rawVal = pair.slice(idx + 1).trim();
    if (!key || key === '__proto__' || key === 'constructor') continue;
    try {
      cookies[key] = decodeURIComponent(rawVal);
    } catch {
      cookies[key] = rawVal;
    }
  }
  return cookies;
}

export function serializeCookie(name, value, options = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${options.path || '/'}`);
  if (options.maxAge !== undefined) parts.push(`Max-Age=${Math.floor(options.maxAge)}`);
  if (options.httpOnly) parts.push('HttpOnly');
  if (options.secure) parts.push('Secure');
  if (options.sameSite) parts.push(`SameSite=${options.sameSite}`);
  return parts.join('; ');
}

export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return (req.socket?.remoteAddress || '127.0.0.1').slice(0, 64);
}

export function getSecurityHeaders(isHttps = false) {
  const headers = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
    'Pragma': 'no-cache',
    'Content-Security-Policy':
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://generativelanguage.googleapis.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  };

  if (isHttps) {
    headers['Strict-Transport-Security'] = 'max-age=31536000; includeSubDomains';
  }

  return headers;
}
