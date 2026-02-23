/**
 * doctor.mjs - NFXinit gate doctor
 * Checks all required tools are installed and prints install hints.
 * Usage: node scripts/gates/doctor.mjs
 */
import { toolExists } from './run.mjs';
import { loadConfig } from './detect.mjs';
import { existsSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const config = loadConfig();
const stack = config.stack || 'unknown';

// Resolve repo root: git rev-parse, fallback to ../../
let repoRoot;
try {
  const r = spawnSync('git', ['rev-parse', '--show-toplevel'], {
    encoding: 'utf8', stdio: ['pipe','pipe','pipe'],
  });
  repoRoot = r.status === 0 ? r.stdout.trim() : null;
} catch (_) { repoRoot = null; }
if (!repoRoot) {
  const __dir = typeof __dirname !== 'undefined'
    ? __dirname
    : fileURLToPath(new URL('.', import.meta.url));
  repoRoot = resolve(__dir, '..', '..');
}

const RESET  = '\x1b[0m';
const RED    = '\x1b[31m';
const GREEN  = '\x1b[32m';
const YELLOW = '\x1b[33m';
const CYAN   = '\x1b[36m';
const BOLD   = '\x1b[1m';

const TOOLS = [
  { name: 'node',      required: true,
    hint: 'Install Node.js: https://nodejs.org/' },
  { name: 'git',       required: true,
    hint: 'Install Git: https://git-scm.com/downloads' },
  { name: 'gitleaks',  required: true,
    hint: 'macOS: brew install gitleaks | Windows: winget install gitleaks' },
  { name: 'gpg',       required: false,
    hint: 'macOS: brew install gnupg | Windows: https://www.gpg4win.org/' },
  { name: 'npm',       required: stack !== 'django' && stack !== 'python',
    hint: 'Install Node.js: https://nodejs.org/' },
  { name: 'trivy',     required: false,
    hint: 'macOS: brew install trivy | Windows: winget install AquaSecurity.Trivy' },
  { name: 'pip-audit', required: false, hint: 'pip install pip-audit' },
];

process.stdout.write('\n');
process.stdout.write(`${BOLD}${CYAN}[Doctor] NFXinit Gate Doctor - Stack: ${stack}${RESET}\n`);
process.stdout.write('\n');

let hasErrors = false;

for (const tool of TOOLS) {
  const installed = toolExists(tool.name);
  if (installed) {
    if (tool.name === 'gitleaks') {
      const ver = spawnSync('gitleaks', ['version'], { encoding: 'utf8', stdio: ['pipe','pipe','pipe'] });
      const v = ver.stdout ? ver.stdout.trim() : '?';
      process.stdout.write(`  ${GREEN}[OK]${RESET} ${tool.name} ${YELLOW}(${v})${RESET}\n`);
    } else {
      process.stdout.write(`  ${GREEN}[OK]${RESET} ${tool.name}\n`);
    }
  } else if (tool.required) {
    process.stdout.write(`  ${RED}[FAIL]${RESET} ${tool.name} (REQUIRED - not found)\n`);
    process.stdout.write(`     Fix: ${tool.hint}\n`);
    hasErrors = true;
  } else {
    process.stdout.write(`  ${YELLOW}[WARN]${RESET} ${tool.name} (optional - not found)\n`);
    process.stdout.write(`     Hint: ${tool.hint}\n`);
  }
}

// Gitleaks config file check
const cfgPath = join(repoRoot, '.gitleaks.toml');
process.stdout.write('\n');
if (existsSync(cfgPath)) {
  process.stdout.write(`  ${GREEN}[OK]${RESET} .gitleaks.toml: ${CYAN}${cfgPath}${RESET}\n`);
} else {
  process.stdout.write(`  ${YELLOW}[WARN]${RESET} No .gitleaks.toml at repo root.\n`);
  process.stdout.write(`     Create one to allowlist REPLACE_ME and other scaffold placeholders.\n`);
}

process.stdout.write('\n');
if (hasErrors) {
  process.stdout.write(`${RED}${BOLD}Doctor: required tools missing. Install them before committing.${RESET}\n`);
  process.exit(1);
} else {
  process.stdout.write(`${GREEN}${BOLD}[OK] All required tools are installed!${RESET}\n`);
}
process.stdout.write('\n');
