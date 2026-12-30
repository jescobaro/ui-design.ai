import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFrontmatter } from './frontmatter.js';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const DESIGNS_DIR = 'designs';

export const DESIGN_FILES = {
  design: 'DESIGN.md',
  demo: 'demo.html',
  tokens: 'tokens.css',
  components: 'components.css',
};

const PREVIEW_FILES = ['preview.webp', 'preview.png', 'preview.jpg'];

// Scans designs/<slug>/ folders. Folders starting with "_" or "." are ignored.
export async function buildRegistry(root = ROOT) {
  const designsPath = path.join(root, DESIGNS_DIR);
  const entries = await readdir(designsPath, { withFileTypes: true }).catch(() => []);
  const designs = [];
  const errors = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || /^[._]/.test(entry.name)) continue;
    const folder = path.join(designsPath, entry.name);
    const rel = `${DESIGNS_DIR}/${entry.name}`;
    try {
      const names = new Set(await readdir(folder));
      if (!names.has(DESIGN_FILES.design)) {
        errors.push({ folder: rel, message: `Missing ${DESIGN_FILES.design}` });
        continue;
      }
      const designFile = path.join(folder, DESIGN_FILES.design);
      const { data } = readFrontmatter(await readFile(designFile, 'utf8'));
      const files = {};
      for (const [key, name] of Object.entries(DESIGN_FILES)) {
        if (names.has(name)) files[key] = `${rel}/${name}`;
      }
      const preview = PREVIEW_FILES.find((name) => names.has(name));
      designs.push({
        slug: entry.name,
        path: rel,
        files,
        preview: preview ? `${rel}/${preview}` : null,
        updated: (await stat(designFile)).mtime.toISOString(),
        meta: data,
      });
    } catch (error) {
      errors.push({ folder: rel, message: error.message });
    }
  }

  designs.sort(
    (a, b) =>
      String(b.meta.created ?? '').localeCompare(String(a.meta.created ?? '')) ||
      String(a.meta.family ?? '').localeCompare(String(b.meta.family ?? '')) ||
      (a.meta.order ?? 999) - (b.meta.order ?? 999) ||
      String(a.meta.name ?? a.slug).localeCompare(String(b.meta.name ?? b.slug)),
  );

  return { generatedAt: new Date().toISOString(), designs, errors };
}
