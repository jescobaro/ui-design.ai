// Browser QA for one design's demo.html: horizontal overflow per screen, missing Spanish text, runtime errors
// and the gallery contract (?theme, ?lang, #kit, theme and language toggles, tokens.css before components.css).
// Usage: npm run qa -- <slug> [--widths 390,1024] [--langs en,es] [--themes light,dark] [--height 900] [--screens "#kit,#budget"]
// Screens default to the empty hash, every in-page "#..." link the demo contains, and #kit.
import { buildRegistry, ROOT } from './lib/registry.js';
import { runBrowser, startServer } from './lib/browser.js';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const list = (value) => String(value).split(',').map((s) => s.trim()).filter(Boolean);
const slug = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));

if (!slug) {
  console.error('Usage: npm run qa -- <slug> [--widths 390,1024] [--langs en,es] [--themes light,dark] [--height 900] [--screens "#kit,#budget"]');
  process.exit(1);
}
const design = (await buildRegistry(ROOT)).designs.find((d) => d.slug === slug);
if (!design?.files.demo) {
  console.error(`No design "${slug}" with a demo.html in designs/.`);
  process.exit(1);
}

const widths = list(option('widths', '390,1024')).map(Number);
const langs = list(option('langs', 'en,es'));
const themes = list(option('themes', 'light,dark'));
const height = Number(option('height', '900'));
const screens = option('screens', '') ? list(option('screens', '')) : null;

// Runs inside the browser. Loads the demo in a same-origin iframe, visits every screen and reports back.
const QA_PAGE = `<!doctype html><html><body style="margin:0"><iframe id="f" style="border:0;display:block"></iframe><pre id="qa"></pre><script>
(async () => {
  const q = new URLSearchParams(location.search);
  const cfg = JSON.parse(q.get('cfg'));
  const f = document.getElementById('f');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = { problems: [], screens: [], missing: [], errors: [] };
  try {
    f.style.width = cfg.width + 'px';
    f.style.height = cfg.height + 'px';
    await new Promise((resolve) => { f.onload = resolve; f.src = cfg.src; });
    await sleep(900);
    const w = f.contentWindow, d = f.contentDocument;
    w.addEventListener('error', (e) => out.errors.push(String(e.message)));
    w.addEventListener('unhandledrejection', (e) => out.errors.push(String(e.reason)));
    const root = d.documentElement;
    if (root.classList.contains('dark') !== (cfg.theme === 'dark')) out.problems.push('?theme=' + cfg.theme + ' did not set the .dark class on <html> correctly');
    if (!w.demoI18n) out.problems.push('window.demoI18n is missing: keep the template language script');
    else if (w.demoI18n.lang !== cfg.lang || root.lang !== cfg.lang) out.problems.push('?lang=' + cfg.lang + ' was not applied (demoI18n.lang=' + w.demoI18n.lang + ', html lang=' + root.lang + ')');
    const themeToggles = d.querySelectorAll('[data-theme-toggle]').length;
    const langToggles = d.querySelectorAll('[data-lang-toggle]').length;
    if (!themeToggles) out.problems.push('no [data-theme-toggle] button');
    if (langToggles < themeToggles) out.problems.push(themeToggles + ' theme toggle(s) but ' + langToggles + ' [data-lang-toggle] button(s): put one next to every theme toggle');
    const sheets = [...d.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute('href'));
    const ti = sheets.findIndex((h) => /(^|\\/)tokens\\.css/.test(h)), ci = sheets.findIndex((h) => /(^|\\/)components\\.css/.test(h));
    if (ti < 0 || ci < 0 || ti > ci) out.problems.push('load tokens.css, then components.css');
    const hashes = cfg.screens || ['', ...new Set([...d.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && h !== '#kit')), '#kit'];
    const describe = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).join('.') : '') + ' "' + (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 40) + '"';
    for (const hash of hashes) {
      w.location.hash = hash;
      await sleep(cfg.wait);
      const cw = root.clientWidth;
      const overflow = Math.max(root.scrollWidth, d.body.scrollWidth) - cw;
      const screen = { hash: hash || '(none)', overflow, offenders: [] };
      if (overflow > 0) {
        const wide = [...d.body.querySelectorAll('*')].filter((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width || r.right <= cw + 1) return false;
          const cs = w.getComputedStyle(el);
          return cs.visibility !== 'hidden' && cs.display !== 'none';
        });
        screen.offenders = wide.filter((el) => !wide.some((o) => o !== el && el.contains(o))).slice(0, 5).map(describe);
      }
      out.screens.push(screen);
    }
    out.missing = [...(w.demoI18n?.missing ?? [])];
  } catch (error) {
    out.problems.push('QA page failed: ' + error);
  }
  document.getElementById('qa').textContent = 'QA:' + encodeURIComponent(JSON.stringify(out)) + ':QA';
})();
</script></body></html>`;

const server = await startServer({ '/__qa.html': QA_PAGE });
let failed = 0;
try {
  for (const lang of langs) {
    for (const theme of themes) {
      for (const width of widths) {
        const cfg = { src: `/${design.files.demo}?theme=${theme}&lang=${lang}`, theme, lang, width, height, screens, wait: 450 };
        const label = `${lang} · ${theme} · ${width}px`;
        const dom = await runBrowser(`${server.url}/__qa.html?cfg=${encodeURIComponent(JSON.stringify(cfg))}`, { width: width + 40, height, dump: true, budget: 30000 });
        const raw = dom.match(/QA:([^:<]*):QA/)?.[1];
        if (!raw) {
          failed++;
          console.log(`✗ ${label}: no result (the demo may have hung; try a larger budget or check the console)`);
          continue;
        }
        const r = JSON.parse(decodeURIComponent(raw));
        const issues = [...r.problems];
        for (const s of r.screens) if (s.overflow > 0) issues.push(`overflow ${s.overflow}px on ${s.hash}${s.offenders.length ? `: ${s.offenders.join(' | ')}` : ''}`);
        if (lang === 'es' && r.missing.length) issues.push(`untranslated (${r.missing.length}): ${r.missing.map((m) => JSON.stringify(m)).join(', ')}`);
        for (const e of r.errors) issues.push(`runtime error: ${e}`);
        if (issues.length) failed++;
        console.log(`${issues.length ? '✗' : '✓'} ${label} · ${r.screens.length} screen(s): ${r.screens.map((s) => s.hash).join(' ')}`);
        for (const issue of issues) console.log(`    - ${issue}`);
      }
    }
  }
} finally {
  await server.close();
}

console.log(failed ? `\n${failed} run(s) with problems.` : '\nNo problems found. Still check dialogs, toasts and other text that only appears after interaction.');
process.exit(failed ? 1 : 0);
