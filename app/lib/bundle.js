// Agent bundle for one design: the context pack, the skill, the AGENTS.md block, the
// Copilot and Cursor adapters, and the downloadable file set. Pure functions with no
// I/O, shared by the gallery (browser) and the Node scripts.

export const INSTALL_DIR = 'design';
export const skillId = (slug) => `design-${slug}`;
// Same ids as AGENTS in scripts/lib/apply-bundle.js, which stays free of imports.
export const AGENT_LABELS = { opencode: 'OpenCode', claude: 'Claude Code', copilot: 'GitHub Copilot', cursor: 'Cursor', codex: 'Codex' };

const UI_EXTENSIONS = ['html', 'css', 'scss', 'sass', 'less', 'js', 'jsx', 'ts', 'tsx', 'vue', 'svelte', 'astro'];
const CONTEXT_SECTIONS = [1, 2, 3, 4, 5, 6];
const CLOSING_SECTIONS = [8, 9];

export function splitFrontmatter(source) {
  const match = String(source).match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  return match ? { yaml: match[1], body: source.slice(match[0].length) } : { yaml: '', body: String(source) };
}

/* ---------- reading the design ---------- */

// Splits a DESIGN.md body into its "## " sections, ignoring headings inside code fences.
export function sectionsOf(markdown) {
  const sections = [];
  let current = null;
  let fenced = false;
  for (const line of String(markdown).split(/\r?\n/)) {
    if (/^```/.test(line)) fenced = !fenced;
    if (!fenced && /^## /.test(line)) {
      const heading = line.slice(3).trim();
      current = { heading, number: Number(heading.match(/^(\d+)\./)?.[1]) || null, lines: [line] };
      sections.push(current);
    } else if (current) current.lines.push(line);
  }
  return sections.map(({ heading, number, lines }) => ({ heading, number, text: lines.join('\n').trim() }));
}

// Reads the banner comments of components.css: title, usage line and optional note.
export function componentIndex(css) {
  const items = [];
  for (const match of String(css).matchAll(/\/\*\s*=+\s*\r?\n([\s\S]*?)\r?\n\s*=+\s*\*\//g)) {
    const [title, ...rest] = match[1].split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const usageLine = rest.join(' ');
    const note = usageLine.match(/<!--\s*([\s\S]*?)\s*-->\s*$/);
    items.push({ title, usage: usageLine.replace(/<!--[\s\S]*?-->\s*$/, '').trim(), note: note?.[1] ?? '' });
  }
  return items;
}

// Lists the custom properties declared on :root in tokens.css, grouped for quick scanning.
export function tokenGroups(css) {
  const root = String(css).match(/:root\s*\{([\s\S]*?)\}/)?.[1] ?? '';
  const names = [...root.matchAll(/--([\w-]+)\s*:/g)].map((m) => m[1]);
  const groups = [
    ['Fonts', (n) => n.startsWith('font-')],
    ['Type scale', (n) => n.startsWith('type-')],
    ['Spacing', (n) => n.startsWith('space-')],
    ['Radius', (n) => n.startsWith('radius')],
    ['Shadow', (n) => n.startsWith('shadow-')],
    ['Motion', (n) => /^(duration|ease|reveal)-/.test(n)],
    ['Layout', (n) => /^(container|gutter|section|measure)/.test(n)],
    ['Color roles and extras', () => true],
  ];
  const used = new Set();
  return groups
    .map(([label, test]) => {
      const list = names.filter((n) => !used.has(n) && test(n));
      list.forEach((n) => used.add(n));
      if (label === 'Type scale' && list.length) {
        const roles = [...new Set(list.map((n) => n.split('-')[1]))];
        return [label, [`--type-<role>-size|leading|weight|tracking for ${roles.join(', ')}`]];
      }
      return [label, list.map((n) => `--${n}`)];
    })
    .filter(([, list]) => list.length);
}

/* ---------- shared phrases ---------- */

const nameOf = (meta, slug) => meta?.name ?? slug;
const modeOf = (meta) => (meta?.default_mode === 'dark' ? 'dark' : 'light');
const paletteLine = (meta) =>
  (Array.isArray(meta?.palette) ? meta.palette : [])
    .map((p) => `${p.share ? `${p.share}% ` : ''}${p.name} \`${p.hex}\``)
    .join(' · ');
const modeLine = (meta) =>
  modeOf(meta) === 'dark'
    ? 'Default mode is dark: keep `class="dark"` on `<html>`; light mode is `:root` without that class.'
    : 'Default mode is light; dark mode is `class="dark"` on `<html>`.';
const cell = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const code = (value) => (String(value).includes('`') ? `\`\` ${value} \`\`` : `\`${value}\``);

/* ---------- context pack ---------- */

// links: { design, tokens, components, demo } as URLs or paths the reader can open.
export function renderContext({ slug, meta, designMd, componentsCss = '', tokensCss = '', links = {} }) {
  const name = nameOf(meta, slug);
  const sections = sectionsOf(splitFrontmatter(designMd).body);
  const pick = (numbers) => numbers.map((n) => sections.find((s) => s.number === n)?.text).filter(Boolean);
  const components = componentIndex(componentsCss);
  const tokens = tokenGroups(tokensCss);
  const sources = [
    links.design && `[DESIGN.md](${links.design})`,
    links.tokens && `[tokens.css](${links.tokens})`,
    links.components && `[components.css](${links.components})`,
    links.demo && `[live demo](${links.demo})`,
  ].filter(Boolean);

  return [
    `# ${name}: design context`,
    '',
    meta?.description ? `> ${meta.description}` : '',
    '',
    `This file is read-only context for an agent that restyles or refactors an existing app toward the ${name} design. It is self-contained: nothing has to be installed. ${modeLine(meta)}`,
    sources.length ? `\nFull source: ${sources.join(' · ')}.` : '',
    '',
    '## Refactor brief',
    '',
    "1. **Inventory first.** List the app's current colors, fonts, radii, shadows, spacing and durations, and where each is defined (CSS variables, Tailwind config, theme object, inline styles).",
    '2. **Map to roles, not to hex values.** Assign every existing color to a role from section 2 (`background`, `foreground`, `card`, `muted`, `primary`, …). Keep one role per purpose and merge near-duplicates.',
    "3. **Translate the tokens into the app's own stack.** Plain CSS: use `tokens.css` as is. Tailwind v4: `tokens.css` already has an `@theme inline` block. Tailwind v3, CSS-in-JS or native: recreate the same role names with the light and dark values from section 2.",
    "4. **Restyle components from the recipes.** Match each existing component to the closest entry in section 7; keep the app's markup, state and behavior.",
    `5. **Keep the 60-30-10 split.** ${paletteLine(meta) || 'See section 2.'} \`primary\` is the 10%: one main action per view.`,
    '6. **Migrate in small steps,** one screen or component family at a time. Do not change copy, data or logic.',
    '7. **Verify both modes:** every text pair at WCAG AA (4.5:1), dark mode through `class="dark"` (or map the app\'s existing toggle to it), no horizontal overflow at 390px, a visible focus ring, and `prefers-reduced-motion`.',
    '',
    'End with a table of old value → new role, and list anything that had no matching role.',
    '',
    ...pick(CONTEXT_SECTIONS).flatMap((text) => [text, '']),
    '## 7. Components (index)',
    '',
    `Each recipe below is one component in \`components.css\`${links.components ? ` ([open](${links.components}))` : ''}; it reads only the tokens above. Use the markup as the anatomy to reproduce in the app's own components.`,
    '',
    '| Component | Markup | Notes |',
    '|---|---|---|',
    ...components.map((c) => `| ${cell(c.title)} | ${cell(code(c.usage))} | ${cell(c.note)} |`),
    '',
    ...pick(CLOSING_SECTIONS).flatMap((text) => [text, '']),
    '## Token names',
    '',
    `Declared in \`tokens.css\` on \`:root\` (light) and \`.dark\`. Keep these names when translating so both modes map one to one.`,
    '',
    ...tokens.map(([label, list]) => `- **${label}:** ${list.map((n) => `\`${n}\``).join(', ')}`),
    '',
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

/* ---------- installed agent files ---------- */

export function renderSkill({ slug, meta }) {
  const name = nameOf(meta, slug);
  const summary = String(meta?.description ?? '').split(/(?<=\.)\s/)[0].replace(/\.$/, '');
  return [
    '---',
    `name: ${skillId(slug)}`,
    `description: ${JSON.stringify(`${name} design system${summary ? ` (${summary})` : ''}. Use for any UI work in this project: building or changing screens, components, styles, colors, typography, spacing, motion or dark mode.`)}`,
    '---',
    '',
    `# ${name} design system`,
    '',
    `This project's UI follows \`${INSTALL_DIR}/DESIGN.md\`, installed by Design Library.`,
    '',
    `- \`${INSTALL_DIR}/DESIGN.md\`: the rules. Sections 1-6 cover personality, color roles, type, spacing, shape and motion; 7 has every component recipe; 9 is Do / Don't; 10 is the token sheet.`,
    `- \`${INSTALL_DIR}/tokens.css\`: every variable, light on \`:root\` and dark on \`.dark\`.`,
    `- \`${INSTALL_DIR}/components.css\`: the component recipes from section 7, rule for rule.`,
    '',
    '## Before any UI change',
    '',
    `1. Read sections 1, 2 and 9 of \`${INSTALL_DIR}/DESIGN.md\`, then the section 7 entry for each component you touch.`,
    `2. Check that \`${INSTALL_DIR}/tokens.css\` and then \`${INSTALL_DIR}/components.css\` load globally. If they do not, wire them in the app's entry point (or translate the tokens into its styling stack) before restyling.`,
    '',
    '## Rules',
    '',
    '- Use semantic tokens only (`var(--primary)`, `bg-primary`, `.btn-primary`, `var(--radius-lg)`). Never hard-code a color, font, radius, shadow, spacing step or duration; if a value is not in DESIGN.md, it does not belong in the UI.',
    `- 60-30-10: ${paletteLine(meta) || 'see section 2'}. \`primary\` is the 10%: one main action per view.`,
    `- ${modeLine(meta)} Both modes must work.`,
    '- Keep every text and background pair at WCAG AA (4.5:1) in both modes.',
    '- Reuse the classes in components.css. For a new component, build it from tokens only and document it in the same banner format.',
    '',
    '## Before you finish',
    '',
    '- Check light and dark mode, 390px with no horizontal overflow, a visible focus ring, and `prefers-reduced-motion`.',
    '',
  ].join('\n');
}

export function renderAgentsBlock({ slug, meta }) {
  return [
    `## Design system: ${nameOf(meta, slug)}`,
    '',
    `- Before any UI work, read \`${INSTALL_DIR}/DESIGN.md\` and use only its tokens and component recipes; the \`${skillId(slug)}\` skill has the full checklist.`,
    `- Load \`${INSTALL_DIR}/tokens.css\`, then \`${INSTALL_DIR}/components.css\`, globally. ${modeLine(meta)}`,
    '- Never hard-code colors, fonts, radii, shadows, spacing or durations. Keep text at WCAG AA (4.5:1) in both modes.',
    `- Managed by Design Library (\`${INSTALL_DIR}/design.lock.json\`); add your own notes outside these markers.`,
  ].join('\n');
}

export const renderClaudeBlock = () => '@AGENTS.md';

export function renderCopilotInstructions({ slug, meta }) {
  return [
    '---',
    `applyTo: "**/*.{${UI_EXTENSIONS.join(',')}}"`,
    '---',
    '',
    renderAgentsBlock({ slug, meta }).replace(/\n- Managed by[^\n]*$/, ''),
    '',
  ].join('\n');
}

export function renderCursorRule({ slug, meta }) {
  return [
    '---',
    `description: ${nameOf(meta, slug)} design system rules for UI work`,
    `globs: ${UI_EXTENSIONS.map((ext) => `**/*.${ext}`).join(', ')}`,
    'alwaysApply: false',
    '---',
    '',
    renderAgentsBlock({ slug, meta }).replace(/\n- Managed by[^\n]*$/, ''),
    '',
  ].join('\n');
}

export function renderManifest({ slug, meta }) {
  return `${JSON.stringify({ tool: 'design-library', slug, name: nameOf(meta, slug), skill: skillId(slug), default_mode: modeOf(meta) }, null, 2)}\n`;
}

/* ---------- bundle ---------- */

export const PROMPT_TEMPLATE = (name) =>
  `Refactor <screen or app> toward the ${name} design. Follow the refactor brief in the attached context: map the current styles to its color roles, translate the tokens into this app's styling stack, restyle components from the recipes, and keep behavior unchanged. Finish with the old value → role mapping.`;

export function renderReadme({ slug, meta, hasInstaller = true, hasLegal = false }) {
  const name = nameOf(meta, slug);
  const skill = skillId(slug);
  return [
    `# ${name} · design bundle`,
    '',
    meta?.description ?? '',
    '',
    `Exported from the Design Library. Default mode: ${modeOf(meta)}.${meta?.demo ? ` Demo: ${meta.demo}.` : ''}`,
    '',
    '| File | Purpose |',
    '|---|---|',
    '| `DESIGN.md` | The design system: personality, color roles, type, spacing, shape, motion, component recipes, Do / Don\'t and the token sheet |',
    '| `tokens.css` | Every variable, light on `:root` and dark on `.dark` |',
    '| `components.css` | The component recipes; load after `tokens.css` |',
    '| `demo.html` | Live demo. Open it in a browser; add `#kit` for the UI kit and `?theme=dark` or `?theme=light` |',
    '| `context.md` | Read-only context pack for agents that refactor an existing app |',
    '| `design.json` | The front matter as JSON |',
    '| `agent/` | Skill and instruction snippets used by `install.mjs` |',
    ...(hasInstaller ? ['| `install.mjs` | Installer for coding agents (Node 18+, no dependencies) |'] : []),
    ...(hasLegal ? ['| `LICENSE`, `THIRD_PARTY_NOTICES.md` | The MIT License and the credits and licenses of adapted material |'] : []),
    '',
    hasInstaller ? '## 1. Install into a project' : '',
    hasInstaller
      ? [
          '',
          '```sh',
          'node install.mjs install --to ../my-app',
          'node install.mjs install --to ../my-app --agents opencode,claude',
          'node install.mjs update --to ../my-app      # from a newer bundle',
          'node install.mjs uninstall --to ../my-app',
          '```',
          '',
          'Add `--dry-run` to preview. Files you edited after installing are kept unless you pass `--force`. Use `--replace` to switch a project to another design.',
          '',
          '| Path in your project | For |',
          '|---|---|',
          `| \`${INSTALL_DIR}/DESIGN.md\`, \`${INSTALL_DIR}/tokens.css\`, \`${INSTALL_DIR}/components.css\` | Every agent |`,
          ...(hasLegal ? [`| \`${INSTALL_DIR}/LICENSE\`, \`${INSTALL_DIR}/THIRD_PARTY_NOTICES.md\` | License and credits; keep them with the design files |`] : []),
          `| \`${INSTALL_DIR}/design.lock.json\` | Tracks what was installed, for update and uninstall |`,
          '| `AGENTS.md` (managed block) | OpenCode, Codex, GitHub Copilot, Cursor |',
          `| \`.agents/skills/${skill}/SKILL.md\` | OpenCode, Codex, GitHub Copilot, Cursor |`,
          `| \`.claude/skills/${skill}/SKILL.md\` and \`CLAUDE.md\` (\`@AGENTS.md\`) | Claude Code (OpenCode, Copilot and Cursor read this skill too) |`,
          '| `.github/instructions/design.instructions.md` | GitHub Copilot, scoped to UI files |',
          '| `.cursor/rules/design.mdc` | Cursor, scoped to UI files |',
          '',
          'The installer never edits app code. Load `design/tokens.css` and then `design/components.css` in your entry point, or ask your agent to.',
          '',
        ].join('\n')
      : '',
    `## ${hasInstaller ? '2' : '1'}. Use as context only`,
    '',
    'Attach or paste `context.md` into the agent that will do the work. Starter prompt:',
    '',
    `> ${PROMPT_TEMPLATE(name)}`,
    '',
    `## ${hasInstaller ? '3' : '2'}. Open the demo`,
    '',
    'Open `demo.html`. Fonts load from Google Fonts; offline, the fallback stack is used.',
    '',
    ...(hasLegal
      ? [
          `## ${hasInstaller ? '4' : '3'}. License and credits`,
          '',
          'Released under the MIT License (`LICENSE`). Adapted material, icons and fonts keep their own licenses and credits, listed in `THIRD_PARTY_NOTICES.md`; keep both files with any copy of the design. Demo brands, people and data are fictional.',
          '',
        ]
      : []),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

// Returns [path, content] pairs relative to the bundle root. texts holds the design files;
// installer is the source of scripts/lib/apply-bundle.js; preview is { name, data } or null;
// legal is { license, notices } with the texts of LICENSE and THIRD_PARTY_NOTICES.md.
export function renderBundle({ slug, meta, texts, installer = '', preview = null, legal = null }) {
  const hasLegal = Boolean(legal?.license && legal?.notices);
  const files = [
    ['README.md', renderReadme({ slug, meta, hasInstaller: Boolean(installer), hasLegal })],
    ['DESIGN.md', texts.design],
    ['tokens.css', texts.tokens],
    ['components.css', texts.components],
    ['demo.html', texts.demo],
    ['design.json', `${JSON.stringify(meta, null, 2)}\n`],
    [
      'context.md',
      renderContext({
        slug,
        meta,
        designMd: texts.design,
        componentsCss: texts.components,
        tokensCss: texts.tokens,
        links: { design: './DESIGN.md', tokens: './tokens.css', components: './components.css', demo: texts.demo ? './demo.html' : '' },
      }),
    ],
    ['agent/manifest.json', renderManifest({ slug, meta })],
    ['agent/skill/SKILL.md', renderSkill({ slug, meta })],
    ['agent/AGENTS.block.md', `${renderAgentsBlock({ slug, meta })}\n`],
    ['agent/CLAUDE.block.md', `${renderClaudeBlock()}\n`],
    ['agent/copilot.instructions.md', renderCopilotInstructions({ slug, meta })],
    ['agent/cursor.mdc', renderCursorRule({ slug, meta })],
    ['install.mjs', installer],
    ...(hasLegal ? [['LICENSE', legal.license], ['THIRD_PARTY_NOTICES.md', legal.notices]] : []),
  ];
  if (preview) files.push([preview.name, preview.data]);
  return files.filter(([, content]) => content != null && content !== '');
}

/* ---------- library index ---------- */

// base is prepended to every link: '' for relative links, or an absolute URL ending in '/'.
// contextPath and designPath place the files; the defaults match the library layout.
export const LIBRARY_ZIP_PATHS = { contextPath: (slug) => `${slug}/context.md`, designPath: (slug) => `${slug}/DESIGN.md` };

export function renderLlmsTxt(designs, { base = '', contextPath = (slug) => `context/${slug}.md`, designPath = (slug) => `designs/${slug}/DESIGN.md` } = {}) {
  return [
    '# Design Library',
    '',
    '> Local library of design systems for any kind of app. Each design has a DESIGN.md, tokens.css, components.css and a live demo. Read a context file to restyle an existing app toward a design; install a design to make it the rules of a project.',
    '',
    '## Context packs (read-only, one per design)',
    '',
    ...designs.map(({ slug, meta }) => {
      const palette = paletteLine(meta).replace(/`/g, '');
      return `- [${nameOf(meta, slug)}](${base}${contextPath(slug)}): ${meta?.description ?? ''}${palette ? ` Palette: ${palette}.` : ''} Default mode: ${modeOf(meta)}.`;
    }),
    '',
    '## Full design files',
    '',
    ...designs.map(({ slug, meta }) => `- [${nameOf(meta, slug)} DESIGN.md](${base}${designPath(slug)}): complete rules, component CSS and token sheet`),
    '',
  ].join('\n');
}

// Every design as <slug>/… plus llms.txt at the root. items: [{ slug, meta, files }] where
// files are the [path, content] pairs from renderBundle.
export function libraryZipEntries(items) {
  return [
    ['llms.txt', renderLlmsTxt(items, LIBRARY_ZIP_PATHS)],
    ...items.flatMap(({ slug, files }) => files.map(([rel, content]) => [`${slug}/${rel}`, content])),
  ];
}
