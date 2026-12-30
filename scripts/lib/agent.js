// Node side of the agent bundle: reads a design from disk and renders its context pack,
// bundle files and the library-wide llms.txt with app/lib/bundle.js.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { renderBundle, renderContext, renderLlmsTxt } from '../../app/lib/bundle.js';
import { ROOT } from './registry.js';

export const INSTALLER_FILE = path.join(ROOT, 'scripts', 'lib', 'apply-bundle.js');
export const LEGAL_FILES = { license: path.join(ROOT, 'LICENSE'), notices: path.join(ROOT, 'THIRD_PARTY_NOTICES.md') };

export async function readDesignTexts(root, design) {
  const texts = {};
  for (const [key, rel] of Object.entries(design.files)) texts[key] = await readFile(path.join(root, rel), 'utf8');
  return texts;
}

// base is prepended to library paths: '' or '../' for relative links, or an absolute URL or folder ending in a separator.
export const designLinks = (design, base = '') => ({
  design: design.files.design ? base + design.files.design : '',
  tokens: design.files.tokens ? base + design.files.tokens : '',
  components: design.files.components ? base + design.files.components : '',
  demo: design.files.demo ? base + design.files.demo : '',
});

export async function contextFor(root, design, base = '') {
  const texts = await readDesignTexts(root, design);
  return renderContext({
    slug: design.slug,
    meta: design.meta,
    designMd: texts.design,
    componentsCss: texts.components ?? '',
    tokensCss: texts.tokens ?? '',
    links: designLinks(design, base),
  });
}

export async function bundleFor(root, design, { withInstaller = true } = {}) {
  const texts = await readDesignTexts(root, design);
  const installer = withInstaller ? await readFile(INSTALLER_FILE, 'utf8') : '';
  const preview = design.preview
    ? { name: path.basename(design.preview), data: new Uint8Array(await readFile(path.join(root, design.preview))) }
    : null;
  const legal = { license: await readFile(LEGAL_FILES.license, 'utf8'), notices: await readFile(LEGAL_FILES.notices, 'utf8') };
  return renderBundle({ slug: design.slug, meta: design.meta, texts, installer, preview, legal });
}

export const llmsFor = (registry, base = '') => renderLlmsTxt(registry.designs, { base });
