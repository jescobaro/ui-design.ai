// Renders tokens.css from DESIGN.md front matter, in the format every design in the library uses.
// Font stacks are not in the front matter: they are kept from the existing tokens.css when present.

const FLUID_MIN = 390;
const FLUID_MAX = 1440;
const FONT_VARS = { display: '--font-display', body: '--font-sans', mono: '--font-mono', figure: '--font-figure' };
const DEFAULT_STACK = {
  display: 'ui-sans-serif, system-ui, sans-serif',
  body: 'ui-sans-serif, system-ui, sans-serif',
  figure: 'ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

const kebab = (key) => (key.includes('-') ? key : key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`));
const trim = (n, digits) => String(Number(n.toFixed(digits)));

function fluid(min, max) {
  if (max == null || min == null || Number(min) === Number(max)) return `${max ?? min}px`;
  const slope = (max - min) / (FLUID_MAX - FLUID_MIN);
  const intercept = min - slope * FLUID_MIN;
  return `clamp(${min}px, ${trim(intercept, 2)}px + ${trim(slope * 100, 3)}vw, ${max}px)`;
}

function existingFontStacks(css = '') {
  const stacks = {};
  for (const [role, name] of Object.entries(FONT_VARS)) {
    const match = String(css).match(new RegExp(`${name}\\s*:\\s*([^;]+);`));
    if (match) stacks[role] = match[1].trim();
  }
  return stacks;
}

function fontStack(meta, role, kept) {
  if (kept[role]) return kept[role];
  const family = meta.fonts?.[role];
  const fallback = DEFAULT_STACK[role];
  if (!family || /^system/i.test(family)) return fallback;
  return `"${family}", ${fallback}`;
}

const typeFont = (font) => FONT_VARS[font] ?? '--font-sans';

export function renderTokens(meta, existingCss = '') {
  const kept = existingFontStacks(existingCss);
  const type = meta.type ?? {};
  const roles = Object.keys(type);
  const extras = meta.extras ?? {};
  const hasFigure = Boolean(meta.fonts?.figure || type.figure || kept.figure);
  const hasStructure = Boolean(extras.structure);
  const L = [];
  const p = (line = '') => L.push(line);

  p(`/* ${meta.name}, tokens.css`);
  p(` * Local design library: designs/${meta.slug}`);
  if (meta.based_on) {
    const credit = meta.based_on_url ? `${meta.based_on} (${meta.based_on_url})` : meta.based_on;
    p(meta.edition ? ` * ${meta.edition} edition of ${meta.family}, based on ${credit}.` : ` * Based on ${credit}.`);
  }
  p(' * shadcn/ui-compatible variables. Light on :root, dark on .dark.');
  p(' * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).');
  p(` * Default mode: ${meta.default_mode ?? 'light'}.`);
  p(' */');
  if (meta.fonts?.google_fonts_url) p(`@import url("${meta.fonts.google_fonts_url}");`);
  p();

  const block = (selector, mode, withScale) => {
    p(`${selector} {`);
    if (withScale) {
      p(`  --font-display: ${fontStack(meta, 'display', kept)};`);
      p(`  --font-sans: ${fontStack(meta, 'body', kept)};`);
      p(`  --font-mono: ${fontStack(meta, 'mono', kept)};`);
      if (hasFigure) p(`  --font-figure: ${fontStack(meta, 'figure', kept)};`);
      for (const role of roles) {
        const t = type[role];
        p(`  --type-${role}-size: ${fluid(t.size_mobile ?? t.size, t.size)};`);
        p(`  --type-${role}-leading: ${t.leading};`);
        p(`  --type-${role}-weight: ${t.weight};`);
        p(`  --type-${role}-tracking: ${t.tracking ?? '0em'};`);
      }
      for (const px of meta.spacing ?? []) p(`  --space-${px / 4}: ${px}px;`);
      const radius = meta.radius ?? {};
      if (radius.md) p(`  --radius: ${radius.md};`);
      for (const [key, value] of Object.entries(radius)) p(`  --radius-${key}: ${value};`);
      const motion = meta.motion ?? {};
      for (const [key, value] of Object.entries(motion.duration_ms ?? {})) p(`  --duration-${key}: ${value}ms;`);
      for (const [key, value] of Object.entries(motion.easing ?? {})) p(`  --ease-${key}: ${value};`);
      if (motion.reveal) {
        p(`  --reveal-distance: ${motion.reveal.distance_px}px;`);
        p(`  --reveal-stagger: ${motion.reveal.stagger_ms}ms;`);
      }
      const layout = meta.layout ?? {};
      if (layout.max_width != null) p(`  --container-max: ${layout.max_width}px;`);
      if (layout.gutter != null) p(`  --gutter: ${layout.gutter}px;`);
      if (layout.section_y != null) p(`  --section-y: ${layout.section_y}px;`);
      if (layout.section_y_mobile != null) p(`  --section-y-mobile: ${layout.section_y_mobile}px;`);
      if (layout.measure != null) p(`  --measure: ${layout.measure};`);
    }
    for (const [key, value] of Object.entries(meta.colors?.[mode] ?? {})) p(`  --${kebab(key)}: ${value};`);
    (meta.chart?.[mode] ?? []).forEach((value, i) => p(`  --chart-${i + 1}: ${value};`));
    for (const [key, value] of Object.entries(meta.shadow?.[mode] ?? {})) p(`  --shadow-${key}: ${value};`);
    for (const [key, value] of Object.entries(extras)) if (value?.[mode] != null) p(`  --${key}: ${value[mode]};`);
    p('}');
  };

  block(':root', 'light', true);
  if (meta.colors?.dark) {
    p();
    block('.dark', 'dark', false);
  }

  p();
  p('/* Tailwind v4: utilities like bg-primary, bg-structure, text-muted-foreground, font-heading, font-numeric, text-display, rounded-ui-lg, shadow-ui-md */');
  p('@theme inline {');
  for (const key of Object.keys(meta.colors?.light ?? {})) p(`  --color-${kebab(key)}: var(--${kebab(key)});`);
  if (hasStructure) for (const key of ['structure', 'structure-foreground', 'structure-muted']) if (extras[key]) p(`  --color-${key}: var(--${key});`);
  (meta.chart?.light ?? []).forEach((_, i) => p(`  --color-chart-${i + 1}: var(--chart-${i + 1});`));
  p('  --font-heading: var(--font-display);');
  p('  --font-body: var(--font-sans);');
  p('  --font-code: var(--font-mono);');
  if (hasFigure) p('  --font-numeric: var(--font-figure);');
  for (const key of Object.keys(meta.radius ?? {})) if (key !== 'full') p(`  --radius-ui-${key}: var(--radius-${key});`);
  for (const role of roles) {
    p(`  --text-${role}: var(--type-${role}-size);`);
    p(`  --text-${role}--line-height: var(--type-${role}-leading);`);
    p(`  --text-${role}--letter-spacing: var(--type-${role}-tracking);`);
    p(`  --text-${role}--font-weight: var(--type-${role}-weight);`);
  }
  for (const key of Object.keys(meta.shadow?.light ?? {})) p(`  --shadow-ui-${key}: var(--shadow-${key});`);
  p('}');

  const typeRule = (selector, role, indent = '  ') => {
    const t = type[role];
    if (!t) return;
    p(`${indent}${selector} {`);
    p(`${indent}  font-family: var(${typeFont(t.font)});`);
    p(`${indent}  font-size: var(--type-${role}-size);`);
    p(`${indent}  line-height: var(--type-${role}-leading);`);
    p(`${indent}  font-weight: var(--type-${role}-weight);`);
    p(`${indent}  letter-spacing: var(--type-${role}-tracking);`);
    if (t.transform) p(`${indent}  text-transform: ${t.transform};`);
    if (role === 'figure') p(`${indent}  font-variant-numeric: tabular-nums;`);
    p(`${indent}}`);
  };

  p();
  p('@layer base {');
  p('  *, *::before, *::after {');
  p('    box-sizing: border-box;');
  p('  }');
  p('  body {');
  p('    background: var(--background);');
  p('    color: var(--foreground);');
  p('    font-family: var(--font-sans);');
  if (type.body) {
    p('    font-size: var(--type-body-size);');
    p('    line-height: var(--type-body-leading);');
    p('    font-weight: var(--type-body-weight);');
    p('    letter-spacing: var(--type-body-tracking);');
  }
  p('    -webkit-font-smoothing: antialiased;');
  p('  }');
  for (const role of roles) typeRule(`.type-${role}`, role);
  for (const tag of ['h1', 'h2', 'h3']) {
    const t = type[tag];
    if (!t) continue;
    p(`  ${tag} {`);
    p(`    font-family: var(${typeFont(t.font)});`);
    p(`    font-size: var(--type-${tag}-size);`);
    p(`    line-height: var(--type-${tag}-leading);`);
    p(`    font-weight: var(--type-${tag}-weight);`);
    p(`    letter-spacing: var(--type-${tag}-tracking);`);
    p('  }');
  }
  p('  code, kbd, samp, pre {');
  p('    font-family: var(--font-mono);');
  p('  }');
  p('  ::selection {');
  p(hasStructure ? '    background: var(--structure);' : '    background: var(--primary);');
  p(hasStructure ? '    color: var(--structure-foreground);' : '    color: var(--primary-foreground);');
  p('  }');
  p('  .container {');
  p('    width: 100%;');
  p('    max-width: var(--container-max);');
  p('    margin-inline: auto;');
  p('    padding-inline: var(--gutter);');
  p('  }');
  p('  .section {');
  p('    padding-block: var(--section-y);');
  p('  }');
  p('  .prose {');
  p('    max-width: var(--measure);');
  p('  }');
  p('  .reveal {');
  p('    opacity: 0;');
  p('    transform: translateY(var(--reveal-distance));');
  p('    transition: opacity var(--duration-slow) var(--ease-out), transform var(--duration-slow) var(--ease-out);');
  p('    transition-delay: calc(var(--reveal-index, 0) * var(--reveal-stagger));');
  p('  }');
  p('  .reveal.is-in {');
  p('    opacity: 1;');
  p('    transform: none;');
  p('  }');
  p('  @media (max-width: 720px) {');
  p('    .section { padding-block: var(--section-y-mobile); }');
  p('  }');
  p('  @media (prefers-reduced-motion: reduce) {');
  p('    .reveal { opacity: 1; transform: none; transition: none; }');
  p('    *, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; animation-iteration-count: 1 !important; }');
  p('  }');
  p('}');
  return `${L.join('\n')}\n`;
}
