import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const authProc = spawn(process.execPath, [path.join(rootDir, 'server', 'index.mjs')], {
  cwd: rootDir,
  stdio: 'inherit',
  env: process.env,
});

const viteBin = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
const viteProc = spawn(process.execPath, [viteBin, '--open'], {
  cwd: rootDir,
  stdio: 'inherit',
  env: process.env,
});

function shutdown(signal) {
  if (!authProc.killed) authProc.kill(signal);
  if (!viteProc.killed) viteProc.kill(signal);
}

process.on('SIGINT', () => {
  shutdown('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  shutdown('SIGTERM');
  process.exit(0);
});

authProc.on('exit', (code) => {
  if (code && code !== 0) {
    console.error(`[Kernel Study Auth] Proceso detenido con código ${code}`);
  }
});

viteProc.on('exit', (code) => {
  shutdown('SIGTERM');
  process.exit(code ?? 0);
});
