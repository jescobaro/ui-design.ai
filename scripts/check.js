// Validates every design: required files, front matter, WCAG AA text pairs, tokens.css sync and DESIGN.md sections 7 and 10.
// Usage: npm run check
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CONTRAST_PAIRS, contrast, parseColor, toCssVar } from '../app/lib/color.js';
import { syncDesignMd } from './lib/design-md.js';
import { buildRegistry, ROOT } from './lib/registry.js';

const REQUIRED_FIELDS = ['name', 'description', 'default_mode', 'colors'];

function cssBlocks(css) {
  const read = (selector) => {
    const match = css.match(new RegExp(`(?:^|\\n)\\s*${selector.replace('.', '\\.')}\\s*\\{([\\s\\S]*?)\\n\\}`));
    const vars = {};
    for (const [, name, value] of (match?.[1] ?? '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[name] = value.trim();
    return vars;
  };
  return { light: read(':root'), dark: read('.dark') };
}

const same = (a, b) => String(a).replace(/\s+/g, '').toLowerCase() === String(b).replace(/\s+/g, '').toLowerCase();

const registry = await buildRegistry(ROOT);
let failures = registry.errors.length;
let warnings = 0;

for (const { folder, message } of registry.errors) console.log(`✗ ${folder}: ${message}`);

for (const design of registry.designs) {
  const problems = [];
  const notes = [];
  const { meta, files } = design;

  for (const field of REQUIRED_FIELDS) if (meta[field] == null) problems.push(`front matter is missing "${field}"`);
  if (meta.slug && meta.slug !== design.slug) problems.push(`front matter slug "${meta.slug}" does not match folder "${design.slug}"`);
  if (!files.demo) problems.push('missing demo.html');
  if (!files.tokens) problems.push('missing tokens.css');
  if (!files.components) notes.push('no components.css (recommended)');

  const modes = Object.keys(meta.colors ?? {});
  for (const mode of modes) {
    const colors = meta.colors[mode] ?? {};
    for (const [fg, bg] of CONTRAST_PAIRS) {
      if (!colors[fg] || !colors[bg]) {
        problems.push(`${mode}: missing ${!colors[fg] ? fg : bg}`);
        continue;
      }
      const ratio = contrast(colors[fg], colors[bg]);
      if (ratio == null) problems.push(`${mode}: cannot read ${fg} / ${bg}`);
      else if (ratio < 4.5) problems.push(`${mode}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1 (needs 4.5:1)`);
    }
    for (const [key, value] of Object.entries(colors)) {
      if (!parseColor(value)) problems.push(`${mode}: "${key}" is not a hex or rgb() color`);
    }
  }

  if (files.tokens && modes.length) {
    const blocks = cssBlocks(await readFile(path.join(ROOT, files.tokens), 'utf8'));
    for (const mode of modes) {
      const vars = blocks[mode] ?? {};
      const expected = { ...meta.colors[mode] };
      (meta.chart?.[mode] ?? []).forEach((value, i) => (expected[`chart${i + 1}`] = value));
      for (const [key, value] of Object.entries(meta.extras ?? {})) if (value?.[mode]) expected[key] = value[mode];
      for (const [key, value] of Object.entries(expected)) {
        const name = key.startsWith('chart') ? `--chart-${key.slice(5)}` : key.includes('-') ? `--${key}` : toCssVar(key);
        if (vars[name] === undefined) problems.push(`tokens.css (${mode}) is missing ${name}`);
        else if (!same(vars[name], value)) problems.push(`tokens.css (${mode}) ${name} is ${vars[name]} but DESIGN.md says ${value}`);
      }
    }
  }

  if (files.design && files.tokens) {
    const [md, tokensCss, componentsCss] = await Promise.all(
      [files.design, files.tokens, files.components].map((file) => (file ? readFile(path.join(ROOT, file), 'utf8') : null)),
    );
    try {
      const { markdown } = syncDesignMd(md, { componentsCss, tokensCss });
      if (markdown !== md) problems.push(`DESIGN.md sections 7 and 10 must mirror components.css and tokens.css (run npm run sync -- ${design.slug})`);
    } catch (error) {
      problems.push(`DESIGN.md: ${error.message}`);
    }
  }

  failures += problems.length ? 1 : 0;
  warnings += notes.length;
  console.log(`${problems.length ? '✗' : '✓'} ${design.slug}${meta.name ? ` (${meta.name})` : ''}`);
  for (const problem of problems) console.log(`    - ${problem}`);
  for (const note of notes) console.log(`    · ${note}`);
}

console.log(`\n${registry.designs.length} design(s) checked, ${failures} with problems, ${warnings} note(s).`);
process.exit(failures ? 1 : 0);
