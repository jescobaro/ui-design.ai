import { AGENT_LABELS, libraryZipEntries, renderBundle, renderContext } from './lib/bundle.js';
import { CONTRAST_PAIRS, contrast, parseColor, rating, readableOn, toCssVar } from './lib/color.js';
import { facetLabel, getLang, LANG_KEY, metaText, setLang, t, translateStatic } from './lib/i18n.js';
import { createZip } from './lib/zip.js';

const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
const countEl = document.getElementById('count');

const DEVICES = {
  desktop: { width: 1440, height: 900, label: 'detail.desktop' },
  tablet: { width: 820, height: 1180, label: 'detail.tablet' },
  mobile: { width: 390, height: 844, label: 'detail.mobile' },
};
const MAX_STAGE_HEIGHT = 820;
const THUMB_WIDTH = 1440;

const state = {
  registry: null,
  query: '',
  filter: 'all',
  detail: { slug: null, mode: 'light', device: 'desktop', view: 'app', file: 'doc' },
  install: {
    project: localStorage.getItem('design-library-project') ?? '',
    agents: Object.keys(AGENT_LABELS),
  },
};

const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  reload: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
};

const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const titleCase = (value) => String(value ?? '').replace(/[-_]/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());

/* ---------- helpers ---------- */

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
}

async function copyText(text, message = t('toast.copied')) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = Object.assign(document.createElement('textarea'), { value: text });
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast(message);
}

const textCache = new Map();
function getText(url) {
  if (!textCache.has(url)) {
    textCache.set(
      url,
      fetch(url, { cache: 'no-store' }).then((res) => {
        if (!res.ok) throw new Error(`${res.status} ${url}`);
        return res.text();
      }),
    );
  }
  return textCache.get(url);
}

/* ---------- agent bundle ---------- */

const INSTALLER_URL = 'scripts/lib/apply-bundle.js';
const libraryUrl = (rel = '') => new URL(rel, new URL('.', location.href)).href;

async function designTexts(design) {
  const entries = await Promise.all(Object.entries(design.files).map(async ([key, url]) => [key, await getText(url)]));
  return Object.fromEntries(entries);
}

async function contextText(design) {
  const texts = await designTexts(design);
  const links = Object.fromEntries(['design', 'tokens', 'components', 'demo'].map((key) => [key, design.files[key] ? libraryUrl(design.files[key]) : '']));
  return renderContext({ slug: design.slug, meta: design.meta, designMd: texts.design, componentsCss: texts.components ?? '', tokensCss: texts.tokens ?? '', links });
}

async function bundleEntries(design) {
  const [texts, installer, license, notices, preview] = await Promise.all([
    designTexts(design),
    getText(INSTALLER_URL).catch(() => ''),
    getText('LICENSE').catch(() => ''),
    getText('THIRD_PARTY_NOTICES.md').catch(() => ''),
    design.preview
      ? fetch(design.preview).then(async (res) => ({ name: design.preview.split('/').pop(), data: new Uint8Array(await res.arrayBuffer()) }))
      : null,
  ]);
  return renderBundle({ slug: design.slug, meta: design.meta, texts, installer, preview, legal: { license, notices } });
}

function saveFile(name, data, type) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadDesignZip(design) {
  toast(t('toast.zipPreparing'));
  const files = await bundleEntries(design);
  saveFile(`${design.slug}.zip`, createZip(files.map(([rel, content]) => [`${design.slug}/${rel}`, content])), 'application/zip');
  toast(t('toast.downloaded', { name: `${design.slug}.zip` }));
}

async function downloadLibraryZip() {
  toast(t('toast.libraryPreparing'));
  const items = await Promise.all(state.registry.designs.map(async (d) => ({ slug: d.slug, meta: d.meta, files: await bundleEntries(d) })));
  saveFile('design-library.zip', createZip(libraryZipEntries(items)), 'application/zip');
  toast(t('toast.downloaded', { name: 'design-library.zip' }));
}

const shellArg = (value) => (/[\s"'&|<>^]/.test(value) ? `"${value.replace(/"/g, '\\"')}"` : value);

function installCommands(design) {
  const { project, agents } = state.install;
  const all = Object.keys(AGENT_LABELS);
  const to = shellArg(project.trim().replace(/[\\/]+$/, '') || '<path-to-your-app>');
  const flag = agents.length && agents.length < all.length ? ` --agents ${agents.join(',')}` : '';
  const root = state.registry.root?.replace(/[\\/]+$/, '');
  const run = root ? `npm --prefix ${shellArg(root)} run design --` : 'node install.mjs';
  return {
    install: `${run} install ${root ? `${design.slug} ` : ''}--to ${to}${flag}`,
    fromLibrary: Boolean(root),
  };
}

function splitFrontmatter(source) {
  const match = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  return match ? { yaml: match[1], body: source.slice(match[0].length) } : { yaml: '', body: source };
}

const modesOf = (meta) => {
  const modes = Object.keys(meta.colors ?? {}).filter((m) => m === 'light' || m === 'dark');
  return modes.length ? modes : ['light'];
};

const defaultMode = (meta) => {
  const modes = modesOf(meta);
  return modes.includes(meta.default_mode) ? meta.default_mode : modes[0];
};

function paletteOf(design) {
  const { meta } = design;
  if (Array.isArray(meta.palette) && meta.palette.length) {
    return meta.palette
      .filter((p) => p && parseColor(p.hex))
      .map((p) => ({ share: Number(p.share) || 0, name: p.name ?? titleCase(p.role), hex: p.hex, role: p.role ?? '' }));
  }
  const colors = meta.colors?.[defaultMode(meta)] ?? {};
  return [
    { share: 60, name: 'Background', hex: colors.background, role: 'dominant' },
    { share: 30, name: 'Secondary', hex: colors.secondary ?? colors.card, role: 'secondary' },
    { share: 10, name: 'Primary', hex: colors.primary, role: 'accent' },
  ].filter((p) => parseColor(p.hex));
}

function absolutePath(design, file = '') {
  const root = state.registry.root;
  if (!root) return null;
  const sep = root.includes('\\') ? '\\' : '/';
  const base = root.endsWith(sep) ? root : root + sep;
  return base + [design.path, file].filter(Boolean).join('/').split('/').join(sep);
}

function tagsOf(meta) {
  const modes = modesOf(meta);
  const modeName = (mode) => t(`mode.${mode}`);
  return [
    meta.industry && facetLabel(meta.industry, titleCase(meta.industry)),
    meta.aesthetic && facetLabel(meta.aesthetic, titleCase(meta.aesthetic)),
    modes.length > 1 ? t('tags.bothModes', { mode: modeName(defaultMode(meta)).toLowerCase() }) : t('tags.oneMode', { mode: modeName(modes[0]) }),
  ].filter(Boolean);
}

const haystack = (design) =>
  [
    design.slug,
    design.meta.name,
    design.meta.description,
    design.meta.i18n?.es?.description,
    design.meta.family,
    design.meta.edition,
    design.meta.industry,
    design.meta.aesthetic,
    ...(Array.isArray(design.meta.tags) ? design.meta.tags : []),
    ...paletteOf(design).flatMap((p) => [p.name, p.hex]),
  ]
    .join(' ')
    .toLowerCase();

const facetValues = (design) => [design.meta.family, design.meta.industry, design.meta.aesthetic].filter(Boolean).map((v) => String(v).toLowerCase());

function setNav(name) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.dataset.nav === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

const paletteBar = (palette) =>
  palette.length
    ? `<div class="palette-bar" aria-hidden="true">${palette.map((p) => `<span style="flex:${p.share || 1};background:${esc(p.hex)}"></span>`).join('')}</div>`
    : '';

const paletteLegend = (palette) =>
  palette.length
    ? `<ul class="palette-legend">${palette
        .map((p) => `<li><span class="dot" style="background:${esc(p.hex)}"></span><b>${p.share ? `${p.share}%` : ''}</b> ${esc(p.name)}</li>`)
        .join('')}</ul>`
    : '';

/* ---------- gallery ---------- */

const thumbObserver = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    const frame = target.querySelector('iframe');
    if (frame) frame.style.transform = `scale(${target.clientWidth / THUMB_WIDTH})`;
  }
});

function freezeFrame(frame) {
  try {
    const doc = frame.contentDocument;
    if (!doc?.head) return;
    const style = doc.createElement('style');
    style.textContent =
      '*,*::before,*::after{animation:none!important;transition:none!important}.reveal{opacity:1!important;transform:none!important}';
    doc.head.append(style);
  } catch {
    /* cross-origin frames cannot be frozen */
  }
}

function cardHtml(design) {
  const { meta, files } = design;
  const palette = paletteOf(design);
  const mode = defaultMode(meta);
  const background = meta.colors?.[mode]?.background ?? '';
  let thumb = `<div class="thumb-missing">${t('gallery.noDemo')}</div>`;
  if (design.preview) thumb = `<img src="${esc(design.preview)}" alt="" loading="lazy" />`;
  else if (files.demo) {
    thumb = `<iframe src="${esc(files.demo)}?theme=${mode}&lang=${getLang()}" title="" tabindex="-1" aria-hidden="true" loading="lazy" scrolling="no" style="width:${THUMB_WIDTH}px;height:${Math.round(THUMB_WIDTH * 0.625)}px"></iframe>`;
  }
  const description = metaText(meta, 'description');
  return `
    <a class="design-card" href="#/d/${esc(design.slug)}">
      <div class="thumb" style="--thumb-bg:${esc(background)}">${thumb}</div>
      <div class="design-card-body">
        <div class="design-card-title">
          <h2>${esc(meta.name ?? design.slug)}</h2>
          ${meta.family ? `<span class="design-card-family">${esc(meta.family)}</span>` : ''}
        </div>
        ${description ? `<p>${esc(description)}</p>` : ''}
        ${paletteBar(palette)}
        ${paletteLegend(palette)}
        <div class="meta-line">${tagsOf(meta).map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
      </div>
    </a>`;
}

function renderGrid() {
  const grid = app.querySelector('#grid');
  if (!grid) return;
  const { designs } = state.registry;
  const terms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = designs.filter(
    (d) => (state.filter === 'all' || facetValues(d).includes(state.filter)) && terms.every((term) => haystack(d).includes(term)),
  );
  app.querySelector('#result-count').textContent = t('gallery.count', { shown: list.length, total: designs.length });
  thumbObserver.disconnect();

  if (!designs.length) {
    grid.innerHTML = `<div class="empty">${t('gallery.empty')}</div>`;
    return;
  }
  if (!list.length) {
    grid.innerHTML = `<div class="empty">${t('gallery.noMatch', { query: esc(state.query || state.filter) })}</div>`;
    return;
  }
  grid.innerHTML = list.map(cardHtml).join('');
  grid.querySelectorAll('.thumb').forEach((thumb) => {
    const frame = thumb.querySelector('iframe');
    if (!frame) return;
    frame.addEventListener('load', () => freezeFrame(frame));
    thumbObserver.observe(thumb);
  });
}

function renderGallery() {
  setNav('gallery');
  document.title = t('app.name');
  const { designs, errors } = state.registry;
  const facets = new Map();
  for (const design of designs) for (const value of [design.meta.family, design.meta.industry, design.meta.aesthetic]) {
    if (value) facets.set(String(value).toLowerCase(), facetLabel(value, titleCase(value)));
  }
  const chips = [['all', t('gallery.all')], ...[...facets.entries()].sort((a, b) => a[1].localeCompare(b[1]))];

  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">${esc(t('gallery.eyebrow', { count: designs.length }))}</p>
      <h1>${t('gallery.title')}</h1>
      <p class="lede">${t('gallery.lede')}</p>
      <div class="actions hero-actions">
        <button class="btn" type="button" data-action="download-library">${icon('download')} ${t('gallery.downloadLibrary')}</button>
        <a class="btn" href="llms.txt" target="_blank" rel="noopener">${icon('link')} llms.txt</a>
      </div>
    </section>
    <div class="toolbar">
      <label class="search">${icon('search')}
        <input id="search" type="search" placeholder="${t('gallery.search')}" value="${esc(state.query)}" autocomplete="off" aria-label="${t('gallery.searchLabel')}" />
        <kbd>/</kbd>
      </label>
      <div class="chips" role="group" aria-label="${t('gallery.filterLabel')}">
        ${chips.map(([value, label]) => `<button class="chip" type="button" data-filter="${esc(value)}" aria-pressed="${state.filter === value}">${esc(label)}</button>`).join('')}
      </div>
      <span class="result-count" id="result-count"></span>
    </div>
    <div class="grid" id="grid"></div>
    ${
      errors.length
        ? `<div class="notice"><strong>${t('gallery.unreadable')}</strong>${errors.map((e) => `<div><code>${esc(e.folder)}</code> ${esc(e.message)}</div>`).join('')}</div>`
        : ''
    }`;

  const search = app.querySelector('#search');
  app.onclick = (event) => {
    if (!event.target.closest('[data-action="download-library"]')) return;
    downloadLibraryZip().catch((error) => toast(t('toast.failed', { message: error.message })));
  };
  search.addEventListener('input', () => {
    state.query = search.value;
    renderGrid();
  });
  app.querySelector('.chips').addEventListener('click', (event) => {
    const chip = event.target.closest('[data-filter]');
    if (!chip) return;
    state.filter = chip.dataset.filter;
    app.querySelectorAll('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    renderGrid();
  });
  renderGrid();
}

/* ---------- detail ---------- */

function loadFonts(meta) {
  const url = meta.fonts?.google_fonts_url;
  if (!url || document.querySelector(`link[data-font="${CSS.escape(url)}"]`)) return;
  const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: url });
  link.dataset.font = url;
  document.head.append(link);
}

function bandSeg(p) {
  const ink = readableOn(p.hex);
  return `
    <button class="band-seg" type="button" data-copy="${esc(p.hex)}" title="${esc(t('detail.copyValue', { value: p.hex }))}" style="flex:${p.share || 1};background:${esc(p.hex)};color:${ink}">
      <span class="band-share">${p.share ? `${p.share}%` : ''}</span>
      <span><span class="band-name">${esc(p.name)}</span><br /><span class="band-meta">${esc(p.hex)}${p.role ? ` · ${esc(p.role)}` : ''}</span></span>
    </button>`;
}

function colorHtml(meta, mode) {
  const colors = meta.colors?.[mode] ?? {};
  const pairs = CONTRAST_PAIRS.filter(([fg, bg]) => colors[fg] && colors[bg]);
  const used = new Set(pairs.flat());

  const roles = pairs
    .map(([fg, bg]) => {
      const ratio = contrast(colors[fg], colors[bg]);
      const level = rating(ratio);
      return `
        <article class="role">
          <button class="role-swatch" type="button" data-copy="${esc(colors[bg])}" title="${esc(t('detail.copyValue', { value: colors[bg] }))}" style="background:${esc(colors[bg])};color:${esc(colors[fg])}">
            <span class="role-sample">Aa</span>
          </button>
          <div class="role-body">
            <div class="role-name">${esc(bg)} ${ratio ? `<span class="ratio" data-level="${level}">${ratio.toFixed(2)}:1 · ${level}</span>` : ''}</div>
            <div class="role-values">${esc(toCssVar(bg))} ${esc(colors[bg])}<br />${esc(toCssVar(fg))} ${esc(colors[fg])}</div>
          </div>
        </article>`;
    })
    .join('');

  const swatch = ({ name, value }) =>
    parseColor(value)
      ? `<button class="swatch" type="button" data-copy="${esc(value)}" title="${esc(t('detail.copyValue', { value }))}"><span class="swatch-chip"><i style="background:${esc(value)}"></i></span><span class="swatch-text"><b>${esc(name)}</b><span>${esc(value)}</span></span></button>`
      : '';

  const others = Object.entries(colors)
    .filter(([key]) => !used.has(key))
    .map(([key, value]) => swatch({ name: toCssVar(key), value }))
    .join('');
  const chart = (meta.chart?.[mode] ?? []).map((value, i) => swatch({ name: `--chart-${i + 1}`, value })).join('');
  const extras = Object.entries(meta.extras ?? {})
    .filter(([, value]) => value && typeof value === 'object' && value[mode])
    .map(([key, value]) => swatch({ name: `--${key}`, value: value[mode] }))
    .join('');

  return `
    <div class="roles">${roles || `<div class="empty">${t('detail.noRoles')}</div>`}</div>
    ${others ? `<p class="subhead">${t('detail.linesFocus')}</p><div class="swatches">${others}</div>` : ''}
    ${chart ? `<p class="subhead">${t('detail.chartSeries')}</p><div class="swatches">${chart}</div>` : ''}
    ${extras ? `<p class="subhead">${t('detail.extras')}</p><div class="swatches">${extras}</div>` : ''}`;
}

function typeHtml(meta) {
  const fonts = meta.fonts ?? {};
  const roles = Object.entries(meta.type ?? {});
  if (!roles.length) return `<div class="empty">${t('detail.noType')}</div>`;
  const pangram = t('detail.pangram');
  return `<div class="type-list">${roles
    .map(([name, spec]) => {
      const family = fonts[spec.font] ?? spec.font ?? 'inherit';
      const size = Number(spec.size) || 16;
      const numeric = ['mono', 'figure'].includes(name) || spec.font === 'mono' || spec.font === 'figure';
      const sample = numeric ? '€48,250.72 · +1,240.50 · −72.10' : pangram;
      const style = [
        `font-family:'${family}', ui-sans-serif, system-ui, sans-serif`,
        `font-size:${Math.min(size, 64)}px`,
        `line-height:${spec.leading ?? 1.4}`,
        `font-weight:${spec.weight ?? 400}`,
        `letter-spacing:${spec.tracking ?? 'normal'}`,
        spec.transform ? `text-transform:${spec.transform}` : '',
        numeric ? 'font-variant-numeric:tabular-nums' : '',
      ]
        .filter(Boolean)
        .join(';');
      const sizes = spec.size_mobile && spec.size_mobile !== size ? `${spec.size_mobile}→${size}px` : `${size}px`;
      return `
        <div class="type-row">
          <div class="type-meta"><b>${esc(name)}</b><span>${esc(family)}</span><span>${sizes} / ${spec.leading ?? '–'} · ${spec.weight ?? 400}</span></div>
          <div class="type-sample" style="${esc(style)}">${esc(sample)}</div>
        </div>`;
    })
    .join('')}</div>`;
}

function shapeHtml(meta, mode) {
  const colors = meta.colors?.[mode] ?? {};
  const radius = Object.entries(meta.radius ?? {});
  const shadows = Object.entries(meta.shadow?.[mode] ?? {});
  const spacing = Array.isArray(meta.spacing) ? meta.spacing : [];
  const durations = Object.entries(meta.motion?.duration_ms ?? {});
  const easings = Object.entries(meta.motion?.easing ?? {});
  const canvas = `--demo-bg:${esc(colors.muted ?? colors.background ?? '')};--demo-fill:${esc(colors.card ?? '')}`;
  return `
    ${
      radius.length
        ? `<p class="subhead">${t('detail.radius')}</p><div class="shape-grid">${radius
            .map(
              ([key, value]) =>
                `<div class="shape-card"><div class="shape-demo" style="${canvas}"><i style="border-radius:${esc(value)}"></i></div><div class="shape-label"><b>--radius-${esc(key)}</b><span>${esc(value)}</span></div></div>`,
            )
            .join('')}</div>`
        : ''
    }
    ${
      shadows.length
        ? `<p class="subhead">${esc(t('detail.elevation', { mode: t(`mode.${mode}`) }))}</p><div class="shape-grid">${shadows
            .map(
              ([key, value]) =>
                `<div class="shape-card"><div class="shape-demo" style="--demo-bg:${esc(colors.background ?? '')};--demo-fill:${esc(colors.card ?? '')}"><i style="border-radius:14px;border:0;box-shadow:${esc(value)}"></i></div><div class="shape-label"><b>--shadow-${esc(key)}</b></div></div>`,
            )
            .join('')}</div>`
        : ''
    }
    ${
      spacing.length
        ? `<p class="subhead">${t('detail.spacing')}</p><div class="space-scale">${spacing
            .map((value) => `<div class="space-row"><span>${esc(value)}px</span><i style="width:${Number(value) || 0}px"></i></div>`)
            .join('')}</div>`
        : ''
    }
    ${
      durations.length || easings.length
        ? `<p class="subhead">${t('detail.motion')}</p><div class="kv">${[...durations.map(([k, v]) => [`--duration-${k}`, `${v}ms`]), ...easings.map(([k, v]) => [`--ease-${k}`, v])]
            .map(([k, v]) => `<div><span>${esc(k)}</span>${esc(v)}</div>`)
            .join('')}</div>`
        : ''
    }`;
}

function agentsHtml(design) {
  const name = design.meta.name ?? design.slug;
  const chips = Object.entries(AGENT_LABELS)
    .map(([id, label]) => `<button class="chip" type="button" data-agent="${id}" aria-pressed="${state.install.agents.includes(id)}">${esc(label)}</button>`)
    .join('');
  return `
    <div class="agent-grid">
      <article class="agent-card">
        <div class="agent-card-head">
          <span class="agent-icon">${icon('terminal')}</span>
          <div><h3>${t('agents.installTitle')}</h3><p>${t('agents.installText', { name: esc(name) })}</p></div>
        </div>
        <label class="agent-field"><span>${t('agents.project')}</span><input id="install-project" type="text" spellcheck="false" autocomplete="off" placeholder="${esc(t('agents.projectPlaceholder'))}" value="${esc(state.install.project)}" /></label>
        <div class="agent-field"><span>${t('agents.agents')}</span><div class="chips" role="group" aria-label="${t('agents.agents')}" id="install-agents">${chips}</div></div>
        <pre class="code agent-code" id="install-cmd"></pre>
        <div class="agent-actions">
          <button class="btn btn-primary btn-sm" type="button" data-action="copy-install">${icon('copy')} ${t('agents.copyCommand')}</button>
          <button class="btn btn-sm" type="button" data-action="download-zip">${icon('download')} ${t('detail.downloadZip')}</button>
        </div>
        <p class="agent-note" id="install-note"></p>
      </article>
      <article class="agent-card">
        <div class="agent-card-head">
          <span class="agent-icon">${icon('link')}</span>
          <div><h3>${t('agents.contextTitle')}</h3><p>${t('agents.contextText')}</p></div>
        </div>
        <div class="agent-actions">
          <button class="btn btn-primary btn-sm" type="button" data-action="copy-context">${icon('copy')} ${t('agents.copyContext')}</button>
          <button class="btn btn-sm" type="button" data-action="copy-context-url">${icon('link')} ${t('agents.copyUrl')}</button>
          <button class="btn btn-sm" type="button" data-action="download-context">${icon('download')} context.md</button>
        </div>
        <div class="agent-field"><span>${t('agents.prompt')}</span></div>
        <pre class="code agent-code" id="context-prompt">${esc(t('agents.promptText', { name }))}</pre>
        <div class="agent-actions"><button class="btn btn-sm" type="button" data-action="copy-prompt">${icon('copy')} ${t('agents.copyPrompt')}</button></div>
        <p class="agent-note">${t('agents.contextNote')}</p>
      </article>
    </div>`;
}

function updateInstall(design) {
  const cmd = installCommands(design);
  const none = !state.install.agents.length;
  app.querySelector('#install-cmd').textContent = none ? t('agents.noAgent') : cmd.install;
  app.querySelector('[data-action="copy-install"]').disabled = none;
  app.querySelector('#install-note').innerHTML = cmd.fromLibrary ? t('agents.noteLibrary') : t('agents.noteBundle');
}

function decorateColors(root) {
  root.querySelectorAll('code').forEach((code) => {
    if (code.closest('pre')) return;
    const text = code.textContent.trim();
    if (/^(#[0-9a-f]{3,8}|rgba?\([^)]*\))$/i.test(text) && parseColor(text)) {
      const dot = document.createElement('span');
      dot.className = 'hex-dot';
      dot.style.background = text;
      code.prepend(dot);
    }
  });
}

async function renderFile(design) {
  const body = app.querySelector('#files-body');
  const download = app.querySelector('[data-role="download"]');
  if (!body) return;
  const { file } = state.detail;
  const { files } = design;
  const sourceFor = { doc: files.design, source: files.design, tokens: files.tokens, components: files.components };
  const url = sourceFor[file];
  if (download.href.startsWith('blob:')) URL.revokeObjectURL(download.href);
  download.hidden = !url && file !== 'context';
  if (url) {
    download.href = url;
    download.setAttribute('download', url.split('/').pop());
  }
  app.querySelectorAll('[data-file]').forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.file === file)));

  if (file === 'context') {
    body.innerHTML = `<pre class="code">${t('detail.loading')}</pre>`;
    const text = await contextText(design);
    if (state.detail.file !== file) return;
    download.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
    download.setAttribute('download', `${design.slug}.context.md`);
    body.innerHTML = `<pre class="code">${esc(text)}</pre>`;
    return;
  }
  if (!url) {
    body.innerHTML = `<div class="empty">${t('detail.noFile')}</div>`;
    return;
  }
  body.innerHTML = `<pre class="code">${t('detail.loading')}</pre>`;
  try {
    const text = await getText(url);
    if (state.detail.file !== file) return;
    if (file === 'doc' && window.marked) {
      const { yaml, body: markdown } = splitFrontmatter(text);
      body.innerHTML = `<article class="markdown">${
        yaml ? `<details><summary>${t('detail.frontMatter')}</summary><pre><code>${esc(yaml)}</code></pre></details>` : ''
      }${window.marked.parse(markdown, { gfm: true })}</article>`;
      decorateColors(body);
    } else {
      body.innerHTML = `<pre class="code">${esc(text)}</pre>`;
    }
  } catch (error) {
    body.innerHTML = `<div class="empty">${t('detail.loadFailed', { url: esc(url), message: esc(error.message) })}</div>`;
  }
}

async function currentFileText(design) {
  const { file } = state.detail;
  if (file === 'context') return contextText(design);
  const url = { doc: design.files.design, source: design.files.design, tokens: design.files.tokens, components: design.files.components }[file];
  return url ? getText(url) : '';
}

function setupPreview(design) {
  const section = app.querySelector('#preview');
  const stage = section?.querySelector('.stage');
  const iframe = stage?.querySelector('iframe');
  if (!iframe) return;
  const box = stage.querySelector('.frame');

  const layout = () => {
    const { device } = state.detail;
    const size = DEVICES[device];
    const pad = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
    const scale = Math.min(1, (stage.clientWidth - pad * 2) / size.width, MAX_STAGE_HEIGHT / size.height);
    box.style.width = `${Math.round(size.width * scale)}px`;
    box.style.height = `${Math.round(size.height * scale)}px`;
    iframe.style.width = `${size.width}px`;
    iframe.style.height = `${size.height}px`;
    iframe.style.transform = `scale(${scale})`;
    stage.dataset.device = device;
  };

  const syncFrame = () => {
    try {
      const win = iframe.contentWindow;
      win.document.documentElement.classList.toggle('dark', state.detail.mode === 'dark');
      const wantsKit = state.detail.view === 'kit';
      if (wantsKit !== (win.location.hash === '#kit')) win.location.hash = wantsKit ? 'kit' : 'overview';
    } catch {
      /* frame not ready */
    }
  };

  iframe.addEventListener('load', () => {
    syncFrame();
    try {
      const win = iframe.contentWindow;
      new win.MutationObserver(() => {
        const mode = win.document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        if (mode !== state.detail.mode && modesOf(design.meta).includes(mode)) setDetail(design, { mode }, false);
      }).observe(win.document.documentElement, { attributes: true, attributeFilter: ['class'] });
      win.addEventListener('hashchange', () => {
        const view = win.location.hash === '#kit' ? 'kit' : 'app';
        if (view !== state.detail.view) setDetail(design, { view }, false);
      });
    } catch {
      /* cross-origin */
    }
  });

  section.querySelector('.preview-bar').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.action === 'reload') {
      iframe.contentWindow?.location.reload();
      return;
    }
    const group = button.parentElement.dataset.group;
    if (group && !button.disabled) setDetail(design, { [group]: button.dataset.value });
  });

  section.syncFrame = syncFrame;
  section.layout = layout;
  new ResizeObserver(layout).observe(stage);
  layout();
}

function setDetail(design, patch, syncFrame = true) {
  Object.assign(state.detail, patch);
  const section = app.querySelector('#preview');
  section?.querySelectorAll('.seg[data-group] button').forEach((button) => {
    button.setAttribute('aria-pressed', String(state.detail[button.parentElement.dataset.group] === button.dataset.value));
  });
  if ('device' in patch) section?.layout?.();
  if (syncFrame) section?.syncFrame?.();
  if ('mode' in patch) {
    const label = app.querySelector('#mode-label');
    if (label) label.textContent = t(`mode.${state.detail.mode}`).toLowerCase();
    app.querySelector('#color-body').innerHTML = colorHtml(design.meta, state.detail.mode);
    app.querySelector('#shape-body').innerHTML = shapeHtml(design.meta, state.detail.mode);
  }
}

function renderDetail(slug) {
  const { designs } = state.registry;
  const index = designs.findIndex((d) => d.slug === slug);
  if (index < 0) {
    app.innerHTML = `<div class="empty" style="margin-top:48px">${t('detail.notFound', { slug: esc(slug) })}</div>`;
    return;
  }
  const design = designs[index];
  const { meta, files } = design;
  if (state.detail.slug !== slug) state.detail = { slug, mode: defaultMode(meta), device: 'desktop', view: 'app', file: 'doc' };
  setNav('gallery');
  document.title = `${meta.name ?? slug} · ${t('app.name')}`;
  loadFonts(meta);

  const palette = paletteOf(design);
  const modes = modesOf(meta);
  const prev = designs[(index - 1 + designs.length) % designs.length];
  const next = designs[(index + 1) % designs.length];
  const description = metaText(meta, 'description');
  const fontNames = Object.entries(meta.fonts ?? {}).filter(([k]) => k !== 'google_fonts_url').map(([, v]) => v).filter((v, i, a) => a.indexOf(v) === i);
  const seg = (group, options) =>
    `<div class="seg" data-group="${group}">${options
      .map(([value, label, enabled = true]) => `<button type="button" data-value="${value}" aria-pressed="${state.detail[group] === value}" ${enabled ? '' : 'disabled'}>${label}</button>`)
      .join('')}</div>`;

  app.innerHTML = `
    <nav class="crumbs" aria-label="${t('detail.breadcrumb')}"><a href="#/">${t('nav.designs')}</a><span>/</span>${meta.family ? `<span>${esc(meta.family)}</span><span>/</span>` : ''}<span>${esc(meta.name ?? slug)}</span></nav>
    <header class="detail-head">
      <div>
        <p class="eyebrow">${esc([meta.edition && t('detail.edition', { edition: meta.edition }), meta.based_on && t('detail.basedOn', { name: meta.based_on })].filter(Boolean).join(' · ') || t('detail.system'))}</p>
        <h1>${esc(meta.name ?? slug)}</h1>
        ${description ? `<p class="lede">${esc(description)}</p>` : ''}
        <div class="meta-line">${[...tagsOf(meta), ...fontNames]
          .filter((v, i, all) => all.indexOf(v) === i)
          .map((tag) => `<span class="tag">${esc(tag)}</span>`)
          .join('')}</div>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="button" data-action="copy-design">${icon('copy')} ${t('detail.copyDesign')}</button>
        <button class="btn" type="button" data-action="download-zip">${icon('download')} ${t('detail.downloadZip')}</button>
        ${files.demo ? `<a class="btn" href="${esc(files.demo)}?lang=${getLang()}" target="_blank" rel="noopener">${icon('external')} ${t('detail.openDemo')}</a>` : ''}
        ${state.registry.root ? `<button class="btn" type="button" data-action="copy-path">${icon('folder')} ${t('detail.copyPath')}</button>` : ''}
      </div>
    </header>

    ${palette.length ? `<div class="palette-band">${palette.map(bandSeg).join('')}</div>` : ''}

    <section class="section" id="preview">
      <div class="section-head">
        <div><p class="eyebrow">${t('detail.liveDemo')}</p><h2>${esc(metaText(meta, 'demo') ?? t('detail.demoFallback'))}</h2></div>
      </div>
      ${
        files.demo
          ? `<div class="preview-bar">
              ${seg('view', [['app', t('detail.app')], ['kit', t('detail.kit')]])}
              ${seg('device', Object.entries(DEVICES).map(([key, d]) => [key, t(d.label)]))}
              <span class="spacer"></span>
              ${seg('mode', [['light', t('mode.light'), modes.includes('light')], ['dark', t('mode.dark'), modes.includes('dark')]])}
              <button class="icon-btn" type="button" data-action="reload" aria-label="${t('detail.reload')}">${icon('reload')}</button>
            </div>
            <div class="stage" data-device="desktop">
              <div class="frame" style="--frame-bg:${esc(meta.colors?.[state.detail.mode]?.background ?? '#fff')}">
                <iframe src="${esc(files.demo)}?theme=${state.detail.mode}&lang=${getLang()}${state.detail.view === 'kit' ? '#kit' : ''}" title="${esc(t('detail.demoTitle', { name: meta.name ?? slug }))}"></iframe>
              </div>
            </div>`
          : `<div class="stage"><div class="frame-empty">${t('detail.noDemo')}</div></div>`
      }
    </section>

    <section class="section" id="color">
      <div class="section-head">
        <div><p class="eyebrow">${t('detail.colorEyebrow')}</p><h2>${t('detail.colorTitle', { mode: esc(t(`mode.${state.detail.mode}`).toLowerCase()) })}</h2><p>${t('detail.colorLede')}</p></div>
      </div>
      <div id="color-body">${colorHtml(meta, state.detail.mode)}</div>
    </section>

    <section class="section" id="type">
      <div class="section-head"><div><p class="eyebrow">${t('detail.typeEyebrow')}</p><h2>${esc(fontNames.join(' · ') || t('detail.typeScale'))}</h2></div></div>
      ${typeHtml(meta)}
    </section>

    <section class="section" id="shape">
      <div class="section-head"><div><p class="eyebrow">${t('detail.shapeEyebrow')}</p><h2>${t('detail.shapeTitle')}</h2></div></div>
      <div id="shape-body">${shapeHtml(meta, state.detail.mode)}</div>
    </section>

    <section class="section" id="agents">
      <div class="section-head"><div><p class="eyebrow">${t('agents.eyebrow')}</p><h2>${t('agents.title')}</h2><p>${t('agents.lede')}</p></div></div>
      ${agentsHtml(design)}
    </section>

    <section class="section" id="files">
      <div class="section-head"><div><p class="eyebrow">${t('detail.filesEyebrow')}</p><h2>${t('detail.filesTitle')}</h2></div></div>
      <div class="files">
        <div class="files-bar">
          <div class="file-tabs" role="tablist" aria-label="${t('detail.filesLabel')}">
            <button type="button" role="tab" data-file="doc">DESIGN.md</button>
            <button type="button" role="tab" data-file="source">${t('detail.designSource')}</button>
            ${files.tokens ? '<button type="button" role="tab" data-file="tokens">tokens.css</button>' : ''}
            ${files.components ? '<button type="button" role="tab" data-file="components">components.css</button>' : ''}
            <button type="button" role="tab" data-file="context">context.md</button>
          </div>
          <div class="files-actions">
            <button class="btn btn-sm" type="button" data-action="copy-file">${icon('copy')} ${t('detail.copy')}</button>
            <a class="btn btn-sm" data-role="download" href="#">${icon('download')} ${t('detail.download')}</a>
          </div>
        </div>
        <div class="files-body" id="files-body"></div>
      </div>
    </section>

    ${
      designs.length > 1
        ? `<nav class="pager" aria-label="${t('detail.more')}">
            <a href="#/d/${esc(prev.slug)}"><span>${t('detail.previous')}</span><b>${esc(prev.meta.name ?? prev.slug)}</b></a>
            <a href="#/d/${esc(next.slug)}"><span>${t('detail.next')}</span><b>${esc(next.meta.name ?? next.slug)}</b></a>
          </nav>`
        : ''
    }`;

  app.querySelector('.file-tabs').addEventListener('click', (event) => {
    const tab = event.target.closest('[data-file]');
    if (!tab) return;
    state.detail.file = tab.dataset.file;
    renderFile(design);
  });

  app.onclick = async (event) => {
    const copyTarget = event.target.closest('[data-copy]');
    if (copyTarget) return copyText(copyTarget.dataset.copy, t('toast.copiedValue', { value: copyTarget.dataset.copy }));
    const agent = event.target.closest('[data-agent]');
    if (agent) {
      const { agents } = state.install;
      state.install.agents = agents.includes(agent.dataset.agent)
        ? agents.filter((a) => a !== agent.dataset.agent)
        : Object.keys(AGENT_LABELS).filter((a) => a === agent.dataset.agent || agents.includes(a));
      agent.setAttribute('aria-pressed', String(state.install.agents.includes(agent.dataset.agent)));
      return updateInstall(design);
    }
    const action = event.target.closest('[data-action]')?.dataset.action;
    try {
      if (action === 'copy-design') copyText(await getText(files.design), t('toast.designCopied'));
      if (action === 'copy-path') copyText(absolutePath(design), t('toast.pathCopied'));
      if (action === 'copy-file') copyText(await currentFileText(design));
      if (action === 'download-zip') await downloadDesignZip(design);
      if (action === 'copy-install') copyText(installCommands(design).install, t('toast.installCopied'));
      if (action === 'copy-context') copyText(await contextText(design), t('toast.contextCopied'));
      if (action === 'copy-context-url') copyText(libraryUrl(`context/${design.slug}.md`), t('toast.contextUrlCopied'));
      if (action === 'download-context') saveFile(`${design.slug}.context.md`, await contextText(design), 'text/markdown');
      if (action === 'copy-prompt') copyText(t('agents.promptText', { name: meta.name ?? slug }), t('toast.promptCopied'));
    } catch (error) {
      toast(t('toast.failed', { message: error.message }));
    }
  };

  app.querySelector('#install-project').addEventListener('input', (event) => {
    state.install.project = event.target.value;
    localStorage.setItem('design-library-project', event.target.value);
    updateInstall(design);
  });
  updateInstall(design);

  setupPreview(design);
  renderFile(design);
}

/* ---------- guide ---------- */

// The guide renders README.md and the pages in docs/, in the current language.
const GUIDE_DOCS = ['coding-agents', 'adding-a-design', 'reference'];
let guideAnchor = '';

const headingId = (text) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s/g, '-');

// Maps a link in a guide page to a gallery route: a design, another guide page, or an anchor.
function guideLink(href) {
  if (/^[a-z]+:/i.test(href)) return null;
  if (href.startsWith('#')) return { anchor: href.slice(1) };
  const [path, anchor = ''] = href.split('#');
  const clean = path.replace(/^(\.\.?\/)+/, '');
  const design = clean.match(/^designs\/([\w-]+)\/DESIGN\.md$/);
  if (design) return { route: `#/d/${design[1]}` };
  const page = clean.replace(/^docs\//, '').match(/^(README|[\w-]+)(\.es)?\.md$/);
  if (!page) return null;
  const doc = page[1] === 'README' ? 'readme' : page[1];
  if (doc !== 'readme' && !GUIDE_DOCS.includes(doc)) return null;
  return { route: doc === 'readme' ? '#/guide' : `#/guide/${doc}`, lang: page[2] ? 'es' : 'en', anchor };
}

async function renderGuide(doc = 'readme') {
  setNav('guide');
  document.title = `${t('guide.title')} · ${t('app.name')}`;
  app.innerHTML = `<div class="guide"><article class="markdown" id="guide">${t('detail.loading')}</article></div>`;
  const suffix = getLang() === 'es' ? '.es' : '';
  const file = doc === 'readme' ? `README${suffix}.md` : `docs/${doc}${suffix}.md`;
  const fallback = doc === 'readme' ? 'README.md' : `docs/${doc}.md`;
  try {
    const text = await getText(file).catch(() => getText(fallback));
    const guide = app.querySelector('#guide');
    guide.innerHTML = window.marked ? window.marked.parse(text, { gfm: true }) : `<pre>${esc(text)}</pre>`;
    guide.querySelectorAll('h1, h2, h3').forEach((heading) => (heading.id ||= headingId(heading.textContent)));
    // Images in docs/ pages are written relative to that folder.
    if (doc !== 'readme') guide.querySelectorAll('img[src]').forEach((img) => img.setAttribute('src', new URL(img.getAttribute('src'), libraryUrl('docs/')).href));
    guide.querySelectorAll('a[href]').forEach((link) => {
      const target = guideLink(link.getAttribute('href'));
      if (!target) return;
      link.setAttribute('href', target.route ?? `#/guide${doc === 'readme' ? '' : `/${doc}`}`);
      link.addEventListener('click', (event) => {
        event.preventDefault();
        guideAnchor = target.anchor ?? '';
        if (!target.route) return document.getElementById(guideAnchor)?.scrollIntoView({ behavior: 'smooth' });
        if (target.lang && target.lang !== getLang()) {
          if (location.hash !== target.route) history.replaceState(null, '', target.route);
          applyLanguage(target.lang);
        } else if (location.hash !== target.route) location.hash = target.route;
        else route();
      });
    });
    if (guideAnchor) {
      document.getElementById(guideAnchor)?.scrollIntoView();
      guideAnchor = '';
    }
  } catch (error) {
    app.querySelector('#guide').textContent = error.message;
  }
}

/* ---------- boot ---------- */

let lastRoute = '';
function route() {
  app.onclick = null;
  const hash = location.hash || '#/';
  const detail = hash.match(/^#\/d\/([\w-]+)/);
  const guide = hash.match(/^#\/guide(?:\/([\w-]+))?/);
  if (detail) renderDetail(detail[1]);
  else if (guide) renderGuide(GUIDE_DOCS.includes(guide[1]) ? guide[1] : 'readme');
  else renderGallery();
  const page = hash.split('?')[0];
  if (page !== lastRoute) window.scrollTo({ top: 0 });
  lastRoute = page;
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('design-library-theme', dark ? 'dark' : 'light');
});

// Language: re-render the current page, demos included, without losing the detail state.
const langSwitch = document.getElementById('lang-switch');
function syncLanguageUi() {
  translateStatic();
  langSwitch.querySelectorAll('[data-lang]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === getLang())));
}
function applyLanguage(next, persist = true) {
  if (next === getLang()) return;
  setLang(next, persist);
  syncLanguageUi();
  if (state.registry) route();
}
langSwitch.addEventListener('click', (event) => {
  const button = event.target.closest('[data-lang]');
  if (button) applyLanguage(button.dataset.lang);
});
// A demo's own ES/EN button saves the same key; follow it here.
window.addEventListener('storage', (event) => {
  if (event.key === LANG_KEY && event.newValue) applyLanguage(event.newValue, false);
});
syncLanguageUi();

document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.target.closest('input, textarea, select, [contenteditable]')) return;
  const search = document.getElementById('search');
  if (search) {
    event.preventDefault();
    search.focus();
  }
});

async function boot() {
  try {
    const res = await fetch('registry.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`registry.json returned ${res.status}`);
    state.registry = await res.json();
  } catch (error) {
    app.innerHTML = `<div class="empty" style="margin-top:56px">${t('boot.failed', { message: esc(error.message) })}</div>`;
    return;
  }
  countEl.textContent = String(state.registry.designs.length);
  await new Promise((resolve) => (window.marked ? resolve() : window.addEventListener('load', resolve, { once: true })));
  window.addEventListener('hashchange', route);
  route();
}

boot();
