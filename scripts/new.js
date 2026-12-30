// Scaffolds a new design from templates/design.
// Usage: npm run new -- <slug> ["Display Name"]
import { cp, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { syncDesignMd } from './lib/design-md.js';
import { readFrontmatter } from './lib/frontmatter.js';
import { DESIGNS_DIR, ROOT } from './lib/registry.js';
import { renderTokens } from './lib/tokens.js';

const [slug, ...nameParts] = process.argv.slice(2);

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: npm run new -- <slug> ["Display Name"]\nThe slug must be kebab-case, for example: npm run new -- nordic-ledger "Nordic Ledger"');
  process.exit(1);
}

const name = nameParts.join(' ').trim() || slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const target = path.join(ROOT, DESIGNS_DIR, slug);

if (await stat(target).catch(() => null)) {
  console.error(`designs/${slug} already exists.`);
  process.exit(1);
}

await cp(path.join(ROOT, 'templates', 'design'), target, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
for (const file of await readdir(target)) {
  const full = path.join(target, file);
  const text = await readFile(full, 'utf8');
  await writeFile(full, text.replaceAll('{{name}}', name).replaceAll('{{slug}}', slug).replaceAll('{{date}}', today));
}

// Same as npm run sync: full tokens.css from the front matter, then sections 7 and 10 of DESIGN.md.
const at = (name) => path.join(target, name);
const designMd = await readFile(at('DESIGN.md'), 'utf8');
const tokensCss = renderTokens(readFrontmatter(designMd).data, await readFile(at('tokens.css'), 'utf8'));
await writeFile(at('tokens.css'), tokensCss);
const { markdown } = syncDesignMd(designMd, { componentsCss: await readFile(at('components.css'), 'utf8'), tokensCss });
await writeFile(at('DESIGN.md'), markdown);

console.log(`Created designs/${slug}. Fill in the DESIGN.md front matter and prose, components.css and demo.html, then run: npm run sync -- ${slug}, npm run check and npm run qa -- ${slug}`);
