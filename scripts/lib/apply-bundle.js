// Installs a Design Library bundle into a project for coding agents, and updates or removes it.
// Node 18+, no dependencies and no imports from the library, so it also ships as install.mjs
// inside every downloaded bundle:  node install.mjs install --to ../my-app
import { createHash } from 'node:crypto';
import { lstat, mkdir, readFile, rmdir, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const AGENTS = ['opencode', 'claude', 'copilot', 'cursor', 'codex'];
export const LOCK_PATH = 'design/design.lock.json';
export const BUNDLE_FILES = [
  'DESIGN.md',
  'tokens.css',
  'components.css',
  'agent/manifest.json',
  'agent/skill/SKILL.md',
  'agent/AGENTS.block.md',
  'agent/CLAUDE.block.md',
  'agent/copilot.instructions.md',
  'agent/cursor.mdc',
];

const START = '<!-- design-library:start -->';
const END = '<!-- design-library:end -->';
const BLOCK_RE = /<!-- design-library:start -->[\s\S]*?<!-- design-library:end -->/;

const HELP = `Usage: node install.mjs <install|update|uninstall> --to <project> [options]

  --to <dir>         Project folder to change (required)
  --agents <list>    Comma-separated: ${AGENTS.join(', ')} (default: all, or the agents already installed)
  --dry-run          Print the changes without writing anything
  --force            Overwrite files you edited, or unmanaged files with the same path
  --replace          Switch a project that already has another design`;

const sha = (text) => createHash('sha256').update(text, 'utf8').digest('hex');
const readMaybe = (file) => readFile(file, 'utf8').catch(() => null);
const isSymlink = (file) => lstat(file).then((info) => info.isSymbolicLink(), () => false);
const eolOf = (text) => (text && text.includes('\r\n') ? '\r\n' : '\n');

export async function readLock(target) {
  const text = await readMaybe(path.join(target, LOCK_PATH));
  return text ? JSON.parse(text) : null;
}

export async function readBundleDir(dir) {
  const bundle = new Map();
  for (const rel of BUNDLE_FILES) {
    const text = await readMaybe(path.join(dir, rel));
    if (text != null) bundle.set(rel, text);
  }
  return bundle;
}

export function parseAgents(value) {
  if (value == null || value === true) return null;
  const list = String(value).toLowerCase().split(',').map((a) => a.trim()).filter(Boolean);
  if (list.includes('all')) return [...AGENTS];
  const unknown = list.filter((a) => !AGENTS.includes(a));
  if (unknown.length) throw new Error(`Unknown agent: ${unknown.join(', ')}. Choose from ${AGENTS.join(', ')}.`);
  return AGENTS.filter((a) => list.includes(a));
}

export function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith('--')) {
      args._.push(arg);
      continue;
    }
    const [key, inline] = arg.slice(2).split(/=(.*)/s);
    if (inline !== undefined) args[key] = inline;
    else if (argv[i + 1] && !argv[i + 1].startsWith('--') && ['to', 'agents', 'out'].includes(key)) args[key] = argv[(i += 1)];
    else args[key] = true;
  }
  return args;
}

// Which files and managed blocks a bundle produces for the chosen agents.
export function planBundle(bundle, agents) {
  const need = (key) => {
    const value = bundle.get(key);
    if (value == null) throw new Error(`The bundle is missing ${key}.`);
    return value;
  };
  const manifest = JSON.parse(need('agent/manifest.json'));
  const skill = need('agent/skill/SKILL.md');
  const files = [
    ['design/DESIGN.md', need('DESIGN.md')],
    ['design/tokens.css', need('tokens.css')],
    ['design/components.css', need('components.css')],
  ];
  // License and credits travel with the design files when the bundle has them.
  for (const name of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) if (bundle.get(name) != null) files.push([`design/${name}`, bundle.get(name)]);
  const blocks = [['AGENTS.md', need('agent/AGENTS.block.md')]];
  const claude = agents.includes('claude');
  // OpenCode, Copilot and Cursor also read .claude/skills, so .agents/skills is only
  // needed for Codex or when Claude Code is not selected. This avoids duplicate skills.
  if (agents.includes('codex') || !claude) files.push([`.agents/skills/${manifest.skill}/SKILL.md`, skill]);
  if (claude) {
    files.push([`.claude/skills/${manifest.skill}/SKILL.md`, skill]);
    blocks.push(['CLAUDE.md', need('agent/CLAUDE.block.md')]);
  }
  if (agents.includes('copilot')) files.push(['.github/instructions/design.instructions.md', need('agent/copilot.instructions.md')]);
  if (agents.includes('cursor')) files.push(['.cursor/rules/design.mdc', need('agent/cursor.mdc')]);
  return { manifest, files, blocks };
}

export function upsertBlock(text, body) {
  const eol = eolOf(text);
  const block = [START, body.trim(), END].join('\n').replace(/\r?\n/g, eol);
  if (BLOCK_RE.test(text)) return text.replace(BLOCK_RE, block);
  if (!text.trim()) return block + eol;
  return text.replace(/\s+$/, '') + eol + eol + block + eol;
}

export function removeBlock(text) {
  const match = text.match(BLOCK_RE);
  if (!match) return text;
  const eol = eolOf(text);
  const before = text.slice(0, match.index).replace(/\s+$/, '');
  const after = text.slice(match.index + match[0].length).replace(/^\s+/, '');
  if (!before && !after) return '';
  return [before, after].filter(Boolean).join(eol + eol) + eol;
}

async function removeEmptyDirs(target, files) {
  const dirs = new Set();
  for (const rel of files) {
    let dir = path.dirname(path.join(target, rel));
    while (dir.startsWith(target) && dir !== target) {
      dirs.add(dir);
      dir = path.dirname(dir);
    }
  }
  for (const dir of [...dirs].sort((a, b) => b.length - a.length)) await rmdir(dir).catch(() => {});
}

async function uninstall(target, lock, { force, dryRun, log }) {
  const removed = [];
  for (const [rel, hash] of Object.entries(lock.files ?? {})) {
    const current = await readMaybe(path.join(target, rel));
    if (current == null) continue;
    if (sha(current) !== hash && !force) {
      log(`! keep   ${rel} (edited after install; --force removes it)`);
      continue;
    }
    log(`- remove ${rel}`);
    removed.push(rel);
    if (!dryRun) await unlink(path.join(target, rel));
  }
  for (const [rel, info] of Object.entries(lock.blocks ?? {})) {
    const file = path.join(target, rel);
    const current = await readMaybe(file);
    if (current == null || !BLOCK_RE.test(current)) continue;
    const next = removeBlock(current);
    if (!next.trim() && info.created) {
      log(`- remove ${rel}`);
      removed.push(rel);
      if (!dryRun) await unlink(file);
    } else {
      log(`~ unblock ${rel}`);
      if (!dryRun) await writeFile(file, next);
    }
  }
  log(`- remove ${LOCK_PATH}`);
  removed.push(LOCK_PATH);
  if (!dryRun) {
    await unlink(path.join(target, LOCK_PATH)).catch(() => {});
    await removeEmptyDirs(target, removed);
  }
}

// action: install | update | uninstall. bundle: Map of bundle-relative path → text.
export async function applyBundle({ action = 'install', bundle, target, agents = null, force = false, replace = false, dryRun = false, log = console.log }) {
  target = path.resolve(target);
  const info = await stat(target).catch(() => null);
  if (!info?.isDirectory()) throw new Error(`Project folder not found: ${target}`);
  let lock = await readLock(target);
  const prefix = dryRun ? '(dry run) ' : '';

  if (action === 'uninstall') {
    if (!lock) throw new Error(`No design is installed in ${target} (${LOCK_PATH} not found).`);
    log(`${prefix}Removing ${lock.name} from ${target}`);
    await uninstall(target, lock, { force, dryRun, log });
    return { removed: lock.slug };
  }
  if (!bundle) throw new Error('No bundle to install.');
  const manifest = JSON.parse(bundle.get('agent/manifest.json') ?? '{}');
  if (action === 'update' && !lock) throw new Error(`Nothing to update: ${LOCK_PATH} not found in ${target}. Use install.`);
  const replacing = Boolean(lock && lock.slug !== manifest.slug);
  if (replacing && !replace) throw new Error(`${lock.name} is already installed in ${target}. Pass --replace to switch to ${manifest.name}, or uninstall it first.`);
  // Every check runs before anything is written. When replacing, untouched files of the
  // old design may be overwritten; edited ones count as conflicts.
  const previous = replacing ? null : lock;
  const oldFiles = replacing ? lock.files ?? {} : {};

  const chosen = agents ?? previous?.agents ?? [...AGENTS];
  const plan = planBundle(bundle, chosen);
  const now = new Date().toISOString();
  const nextLock = {
    tool: 'design-library',
    version: 1,
    slug: manifest.slug,
    name: manifest.name,
    skill: manifest.skill,
    agents: chosen,
    installedAt: previous?.installedAt ?? now,
    updatedAt: now,
    files: {},
    blocks: {},
  };
  const writes = [];
  const keeps = [];
  const conflicts = [];

  for (const [rel, content] of plan.files) {
    const current = await readMaybe(path.join(target, rel));
    const recorded = previous?.files?.[rel];
    nextLock.files[rel] = sha(content);
    if (current === content) continue;
    if (current == null) writes.push(['+ create', rel, content]);
    else if ((recorded && sha(current) === recorded) || force) writes.push(['~ update', rel, content]);
    else if (recorded) {
      keeps.push(rel);
      nextLock.files[rel] = recorded;
    } else if (oldFiles[rel] && sha(current) === oldFiles[rel]) writes.push(['~ update', rel, content]);
    else conflicts.push(rel);
  }
  if (conflicts.length) {
    throw new Error(`Nothing was changed. These files already exist and are not managed by this install:\n  ${conflicts.join('\n  ')}\nMove them, or pass --force to overwrite them.`);
  }

  for (const [rel, body] of plan.blocks) {
    const file = path.join(target, rel);
    const current = await readMaybe(file);
    if (rel === 'CLAUDE.md' && current != null) {
      if (await isSymlink(file)) {
        log('= skip   CLAUDE.md (a symlink; it already reads AGENTS.md)');
        continue;
      }
      if (/^@AGENTS\.md\s*$/m.test(current.replace(BLOCK_RE, ''))) {
        log('= skip   CLAUDE.md (already imports @AGENTS.md)');
        continue;
      }
    }
    nextLock.blocks[rel] = { created: current == null || Boolean(lock?.blocks?.[rel]?.created) };
    const next = upsertBlock(current ?? '', body);
    if (next !== current) writes.push([current == null ? '+ create' : '~ block ', rel, next]);
  }

  // Files and blocks from the previous install that this plan no longer produces.
  const stale = Object.entries(previous?.files ?? {}).filter(([rel]) => !(rel in nextLock.files));
  const staleBlocks = Object.entries(previous?.blocks ?? {}).filter(([rel]) => !(rel in nextLock.blocks));
  const removed = [];
  const staleKeeps = [];
  for (const [rel, hash] of stale) {
    const current = await readMaybe(path.join(target, rel));
    if (current == null) continue;
    if (sha(current) !== hash && !force) staleKeeps.push(rel);
    else removed.push(rel);
  }

  const comparable = (value) => JSON.stringify({ ...value, installedAt: null, updatedAt: null });
  if (previous && !writes.length && !removed.length && !staleBlocks.length && comparable(previous) === comparable(nextLock)) {
    for (const rel of keeps) log(`! keep   ${rel} (edited after install; --force overwrites it)`);
    log(`${manifest.name} is already up to date in ${target}.`);
    return { plan, lock: previous };
  }

  log(`${prefix}${replacing ? `Replacing ${lock.name} with` : previous ? 'Updating' : 'Installing'} ${manifest.name} in ${target} for ${chosen.join(', ')}`);
  if (replacing) await uninstall(target, lock, { force, dryRun: true, log });
  for (const rel of keeps) log(`! keep   ${rel} (edited after install; --force overwrites it)`);
  for (const rel of staleKeeps) log(`! keep   ${rel} (no longer installed, but edited)`);
  for (const [label, rel] of writes) log(`${label} ${rel}`);
  for (const rel of removed) log(`- remove ${rel}`);
  for (const [rel] of staleBlocks) log(`~ unblock ${rel}`);
  log(`${previous ? '~ update' : '+ create'} ${LOCK_PATH}`);

  if (dryRun) return { plan, lock: nextLock };

  if (replacing) await uninstall(target, lock, { force, dryRun: false, log: () => {} });
  for (const [, rel, content] of writes) {
    const file = path.join(target, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
  }
  for (const rel of removed) await unlink(path.join(target, rel)).catch(() => {});
  for (const [rel, info] of staleBlocks) {
    const file = path.join(target, rel);
    const current = await readMaybe(file);
    if (current == null) continue;
    const next = removeBlock(current);
    if (!next.trim() && info.created) await unlink(file);
    else await writeFile(file, next);
  }
  await removeEmptyDirs(target, removed);
  await mkdir(path.join(target, path.dirname(LOCK_PATH)), { recursive: true });
  await writeFile(path.join(target, LOCK_PATH), `${JSON.stringify(nextLock, null, 2)}\n`);
  log(`Done. Load design/tokens.css, then design/components.css, in your app's entry point if they are not loaded yet.`);
  return { plan, lock: nextLock };
}

export async function main(argv = process.argv.slice(2), bundleDir = path.dirname(fileURLToPath(import.meta.url))) {
  const args = parseArgs(argv);
  const action = args._[0] ?? 'install';
  if (args.help || !['install', 'update', 'uninstall'].includes(action)) {
    console.log(HELP);
    return;
  }
  if (!args.to || args.to === true) throw new Error('Pass the project folder with --to <dir>.');
  const bundle = action === 'uninstall' ? null : await readBundleDir(bundleDir);
  await applyBundle({
    action,
    bundle,
    target: args.to,
    agents: parseAgents(args.agents),
    force: Boolean(args.force),
    replace: Boolean(args.replace),
    dryRun: Boolean(args['dry-run']),
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`✗ ${error.message}`);
    process.exit(1);
  });
}
