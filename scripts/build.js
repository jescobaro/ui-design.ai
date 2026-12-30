// Writes registry.json, llms.txt and context/<slug>.md so the library also works on any static host.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { contextFor, llmsFor } from './lib/agent.js';
import { buildRegistry, ROOT } from './lib/registry.js';

const registry = await buildRegistry(ROOT);
await writeFile(path.join(ROOT, 'registry.json'), `${JSON.stringify(registry, null, 2)}\n`);
await writeFile(path.join(ROOT, 'llms.txt'), llmsFor(registry));
await mkdir(path.join(ROOT, 'context'), { recursive: true });
for (const design of registry.designs) {
  await writeFile(path.join(ROOT, 'context', `${design.slug}.md`), await contextFor(ROOT, design, '../'));
}

console.log(`registry.json, llms.txt and ${registry.designs.length} context file(s) written.`);
for (const { folder, message } of registry.errors) console.warn(`  ! ${folder}: ${message}`);
