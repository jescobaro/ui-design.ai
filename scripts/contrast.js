// WCAG contrast of text over one or more stacked backgrounds, for pairs npm run check cannot see
// (extras, text on glass over a photo or bleed, badges on tinted fills).
// Usage: npm run contrast -- <text> <background> [<layer under it>...] [--design <slug> --mode light|dark]
// Colors are hex or rgb(a). With --design, a value can also be a token name from that design's tokens.css (brand-text, glass, card…).
// Translucent layers are composited from the bottom up; the bottom layer is composited over white.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { composite, contrast, parseColor, rating } from '../app/lib/color.js';
import { DESIGNS_DIR, ROOT } from './lib/registry.js';

const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const values = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
if (values.length < 2) {
  console.error('Usage: npm run contrast -- <text> <background> [<layer under it>...] [--design <slug> --mode light|dark]');
  process.exit(1);
}

let tokens = {};
const slug = option('design');
if (slug) {
  const css = await readFile(path.join(ROOT, DESIGNS_DIR, slug, 'tokens.css'), 'utf8');
  const read = (selector) => {
    const body = css.match(new RegExp(`(?:^|\\n)\\s*${selector.replace('.', '\\.')}\\s*\\{([\\s\\S]*?)\\n\\}`))?.[1] ?? '';
    return Object.fromEntries([...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
  };
  tokens = option('mode') === 'dark' ? { ...read(':root'), ...read('.dark') } : read(':root');
}

const resolve = (value) => {
  const raw = value.replace(/^--/, '');
  const color = parseColor(value) ? value : tokens[raw];
  if (!color || !parseColor(color)) {
    console.error(`Cannot read "${value}"${slug ? ` (not a color or a color token of ${slug})` : ' (pass --design <slug> to use token names)'}`);
    process.exit(1);
  }
  return color;
};

const [text, ...layers] = values.map(resolve);
let background = { r: 255, g: 255, b: 255, a: 1 };
for (const layer of [...layers].reverse()) background = composite(layer, background);
const ratio = contrast(text, background);
const hex = (c) => `#${[c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
console.log(`${ratio.toFixed(2)}:1  ${rating(ratio)}  (${values[0]} on ${values.slice(1).join(' over ')} = ${hex(background)})`);
process.exit(ratio >= 4.5 ? 0 : 1);
