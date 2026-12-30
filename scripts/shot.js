// Screenshots of a demo or of the gallery home, for reviewing a design and for the README images.
// Usage: npm run shot -- <slug> [--hash kit] [--theme light|dark] [--lang en|es] [--width 1440] [--height 900] [--out file.png]
//        npm run shot -- --gallery [--lang en|es] [--theme light|dark] [--width 1440] [--height 900] [--scale 0.8334] [--out docs/images/gallery-en.jpg]
// Without --out, files go to <os temp>/design-shots/. A .jpg or .jpeg --out writes JPEG.
import { mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildRegistry, ROOT } from './lib/registry.js';
import { runBrowser, startServer } from './lib/browser.js';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : fallback;
};
const gallery = args.includes('--gallery');
const slug = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));

if (!gallery && !slug) {
  console.error('Usage: npm run shot -- <slug> [--hash kit] [--theme light|dark] [--lang en|es] [--width 1440] [--height 900] [--out file.png]\n       npm run shot -- --gallery [--lang en|es] [--theme light|dark] [--scale 0.8334] [--out file.jpg]');
  process.exit(1);
}

const lang = option('lang', 'en');
const width = Number(option('width', '1440'));
const height = Number(option('height', '900'));
const scale = Number(option('scale', '1'));
const hash = option('hash', '').replace(/^#?/, '');

// Sets the gallery's saved language and theme, then opens the requested gallery route.
const GALLERY_PAGE = `<!doctype html><script>
const q = new URLSearchParams(location.search);
localStorage.setItem('design-library-lang', q.get('lang'));
localStorage.setItem('design-library-theme', q.get('theme'));
location.replace('/' + (q.get('route') || ''));
</script>`;

// Frames the demo at the exact size: headless windows have a minimum width, an iframe does not.
const FRAME_PAGE = `<!doctype html><body style="margin:0;overflow:hidden"><iframe id="f" style="border:0;display:block"></iframe><script>
const q = new URLSearchParams(location.search);
const f = document.getElementById('f');
f.style.width = q.get('w') + 'px';
f.style.height = q.get('h') + 'px';
f.src = q.get('src');
</script></body>`;

let route;
let theme;
let name;
if (gallery) {
  theme = option('theme', 'light');
  route = `/__gallery.html?lang=${lang}&theme=${theme}&route=${encodeURIComponent(hash ? `#${hash}` : '')}`;
  name = `gallery${hash ? `-${hash.replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '')}` : ''}-${lang}-${theme}`;
} else {
  const design = (await buildRegistry(ROOT)).designs.find((d) => d.slug === slug);
  if (!design?.files.demo) {
    console.error(`No design "${slug}" with a demo.html in designs/.`);
    process.exit(1);
  }
  theme = option('theme', design.meta.default_mode === 'dark' ? 'dark' : 'light');
  const src = `/${design.files.demo}?theme=${theme}&lang=${lang}${hash ? `#${hash}` : ''}`;
  route = `/__frame.html?w=${width}&h=${height}&src=${encodeURIComponent(src)}`;
  name = `${slug}-${hash || 'app'}-${theme}-${lang}-${width}`;
}

const out = path.resolve(option('out', path.join(os.tmpdir(), 'design-shots', `${name}.png`)));
await mkdir(path.dirname(out), { recursive: true });
const server = await startServer({ '/__gallery.html': GALLERY_PAGE, '/__frame.html': FRAME_PAGE });
try {
  await runBrowser(`${server.url}${route}`, { width, height, scale, screenshot: out, budget: 9000 });
} finally {
  await server.close();
}
console.log(out);
