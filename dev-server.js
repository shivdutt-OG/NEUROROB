import { spawn, spawnSync } from 'child_process';
import readline from 'readline';
import fs from 'fs';
import path from 'path';

console.log('\x1b[36m%s\x1b[0m', '🚀 Starting NeuroRob Frontend & Backend Dev Servers...');

// 1. Auto-install root dependencies if missing
if (!fs.existsSync('node_modules')) {
  console.log('\x1b[33m%s\x1b[0m', '📦 Missing root node_modules. Installing root dependencies...');
  spawnSync('npm install', { stdio: 'inherit', shell: true });
}

// 2. Auto-install backend dependencies if missing
if (!fs.existsSync(path.join('./backend', 'node_modules'))) {
  console.log('\x1b[33m%s\x1b[0m', '📦 Missing backend node_modules. Installing backend dependencies...');
  spawnSync('npm install', { cwd: './backend', stdio: 'inherit', shell: true });
}

const runningProcesses = [];

function logWithPrefix(stream, prefix, color) {
  if (!stream) return;
  const rl = readline.createInterface({ input: stream });
  rl.on('line', (line) => {
    console.log(`${color}${prefix}\x1b[0m ${line}`);
  });
}

const cleanup = () => {
  console.log('\x1b[33m%s\x1b[0m', '\nStopping servers...');
  runningProcesses.forEach(proc => {
    try {
      proc.kill();
    } catch (e) {
      // Ignore errors during termination
    }
  });
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

// Start backend
const backend = spawn('npm run dev', {
  cwd: './backend',
  shell: true
});
runningProcesses.push(backend);
logWithPrefix(backend.stdout, '[Backend]', '\x1b[35m'); // Magenta
logWithPrefix(backend.stderr, '[Backend-Err]', '\x1b[31m'); // Red

backend.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
  cleanup();
});

// Start frontend
const frontend = spawn('npx vite --open', {
  shell: true
});
runningProcesses.push(frontend);
logWithPrefix(frontend.stdout, '[Frontend]', '\x1b[32m'); // Green
logWithPrefix(frontend.stderr, '[Frontend-Err]', '\x1b[31m'); // Red

frontend.on('close', (code) => {
  console.log(`Frontend process exited with code ${code}`);
  cleanup();
});
