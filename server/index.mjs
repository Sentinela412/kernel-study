import http from 'node:http';
import { handleAuthRequest } from './authHandler.mjs';
import { getDbMode } from './db.mjs';
import { getClientIp, getSecurityHeaders } from './security.mjs';

const PORT = Number(process.env.AUTH_PORT || 3001);
const HOST = '127.0.0.1';

// In-memory fast burst limiter to stop HTTP flood / application DoS before hitting DB or scrypt
const burstBuckets = new Map();
const BURST_WINDOW_MS = 10_000;
const BURST_MAX_REQ = 30;

function checkBurstLimit(ip) {
  const now = Date.now();
  const entry = burstBuckets.get(ip);
  if (!entry || now - entry.start >= BURST_WINDOW_MS) {
    burstBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  entry.count += 1;
  return entry.count <= BURST_MAX_REQ;
}

// Periodically prune expired burst entries to avoid memory exhaustion under IP spoofing floods
setInterval(() => {
  const cutoff = Date.now() - BURST_WINDOW_MS;
  for (const [ip, entry] of burstBuckets.entries()) {
    if (entry.start < cutoff) {
      burstBuckets.delete(ip);
    }
  }
}, 60_000).unref();

const server = http.createServer(async (req, res) => {
  const ip = getClientIp(req);
  if (!checkBurstLimit(ip)) {
    res.writeHead(429, {
      ...getSecurityHeaders(false),
      'Content-Type': 'application/json; charset=utf-8',
      'Retry-After': '10',
    });
    res.end(JSON.stringify({ error: 'Ráfaga de peticiones bloqueada (protección anti-DoS).' }));
    return;
  }

  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (reqUrl.pathname.startsWith('/api/auth/')) {
    const action = reqUrl.pathname.slice('/api/auth/'.length);
    await handleAuthRequest(req, res, action);
    return;
  }

  res.writeHead(404, {
    ...getSecurityHeaders(false),
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify({ error: 'Endpoint no encontrado.' }));
});

// Anti-Slowloris / connection exhaustion timeouts
server.requestTimeout = 10_000;
server.headersTimeout = 5_000;
server.keepAliveTimeout = 5_000;
server.maxHeadersCount = 40;

server.listen(PORT, HOST, () => {
  console.log(`[Kernel Study Auth] Servidor seguro activo en http://${HOST}:${PORT} (DB: ${getDbMode()})`);
});
