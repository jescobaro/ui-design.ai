// Regenerates the derived files of a design from its sources of truth:
//   tokens.css          from the DESIGN.md front matter (font stacks are kept from the current tokens.css)
//   DESIGN.md section 7 from components.css
//   DESIGN.md section 10 code block from tokens.css
// Usage: npm run sync -- <slug>... | --all  [--no-tokens] [--check]
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { syncDesignMd } from './lib/design-md.js';
import { buildRegistry, ROOT } from './lib/registry.js';
import { renderTokens } from './lib/tokens.js';

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const slugs = args.filter((a) => !a.startsWith('--'));
const check = flags.has('--check');
const withTokens = !flags.has('--no-tokens');

if (!slugs.length && !flags.has('--all')) {
  console.error('Usage: npm run sync -- <slug>... | --all  [--no-tokens] [--check]');
  process.exit(1);
}

const registry = await buildRegistry(ROOT);
const designs = flags.has('--all') ? registry.designs : slugs.map((slug) => registry.designs.find((d) => d.slug === slug) ?? slug);
let stale = 0;

for (const design of designs) {
  if (typeof design === 'string') {
    console.error(`✗ ${design}: no such design (folder names start the slug; "_" and "." folders are ignored)`);
    stale++;
    continue;
  }
  const dir = path.join(ROOT, design.path);
  const read = (file) => readFile(path.join(dir, file), 'utf8').catch(() => null);
  const [md, currentTokens, componentsCss] = await Promise.all([read('DESIGN.md'), read('tokens.css'), read('components.css')]);
  const updates = [];

  let tokensCss = currentTokens;
  if (withTokens) {
    tokensCss = renderTokens(design.meta, currentTokens ?? '');
    if (tokensCss !== (currentTokens ?? '').replace(/\r\n/g, '\n')) updates.push(['tokens.css', tokensCss]);
  }

  try {
    const { markdown } = syncDesignMd(md, { componentsCss, tokensCss });
    if (markdown !== md) updates.push(['DESIGN.md', markdown]);
  } catch (error) {
    console.error(`✗ ${design.slug}: ${error.message}`);
    stale++;
    continue;
  }

  if (!updates.length) {
    console.log(`✓ ${design.slug}: in sync`);
    continue;
  }
  if (check) {
    stale++;
    console.log(`✗ ${design.slug}: ${updates.map(([file]) => file).join(' and ')} out of sync (run npm run sync -- ${design.slug})`);
    continue;
  }
  for (const [file, text] of updates) await writeFile(path.join(dir, file), text);
  console.log(`↻ ${design.slug}: wrote ${updates.map(([file]) => file).join(' and ')}`);
}

process.exit(stale ? 1 : 0);
