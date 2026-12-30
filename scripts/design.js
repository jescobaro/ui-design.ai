// Design Library CLI: install a design into a project for coding agents, print a context
// pack, or pack downloadable bundles.  Run `npm run design -- help`.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { libraryZipEntries } from '../app/lib/bundle.js';
import { createZip } from '../app/lib/zip.js';
import { bundleFor, contextFor } from './lib/agent.js';
import { AGENTS, applyBundle, parseAgents, parseArgs, readLock } from './lib/apply-bundle.js';
import { buildRegistry, ROOT } from './lib/registry.js';

const HELP = `Design Library CLI

  npm run design -- list
  npm run design -- install <slug> --to <project> [--agents ${AGENTS.join(',')}] [--dry-run] [--force] [--replace]
  npm run design -- update --to <project> [--agents …] [--dry-run] [--force]
  npm run design -- uninstall --to <project> [--dry-run] [--force]
  npm run design -- context <slug> [--out <file>]
  npm run design -- pack <slug|all> [--out <folder>]

install   Copies DESIGN.md, tokens.css and components.css to <project>/design/, adds a skill,
          a managed block in AGENTS.md and the chosen agents' adapters, and writes design/design.lock.json.
update    Re-applies the installed design from this library; files you edited are kept unless --force.
uninstall Removes everything the lock lists, except files you edited (unless --force).
context   Prints the read-only context pack for refactoring an existing app (or writes it with --out).
pack      Writes <slug>.zip, or design-library.zip with every design, including install.mjs.

Relative paths resolve from the folder where you ran npm.`;

const cwd = process.env.INIT_CWD || process.cwd();
const resolveFromCwd = (value) => path.resolve(cwd, value);

function projectFolder(args) {
  const target = args.to && args.to !== true ? resolveFromCwd(args.to) : path.resolve(cwd) !== path.resolve(ROOT) ? path.resolve(cwd) : null;
  if (!target) throw new Error('Pass the project folder with --to <dir>.');
  const inside = path.relative(ROOT, target);
  if (!inside || (!inside.startsWith('..') && !path.isAbsolute(inside))) throw new Error('The target is the Design Library itself; pass a project folder with --to.');
  return target;
}

async function findDesign(registry, slug) {
  const design = registry.designs.find((d) => d.slug === slug);
  if (!design) throw new Error(`Unknown design "${slug ?? ''}". Run "npm run design -- list".`);
  return design;
}

async function run() {
  const args = parseArgs(process.argv.slice(2));
  const [command, slug] = args._;
  const registry = await buildRegistry(ROOT);

  switch (command) {
    case 'list': {
      for (const d of registry.designs) console.log(`${d.slug.padEnd(20)} ${d.meta.name ?? ''}${d.meta.demo ? ` · ${d.meta.demo}` : ''}`);
      return;
    }
    case 'install':
    case 'update': {
      const target = projectFolder(args);
      const lock = await readLock(target);
      const wanted = command === 'update' ? lock?.slug : slug;
      if (!wanted) throw new Error(command === 'update' ? `Nothing to update in ${target}.` : 'Name the design to install, for example: install ivory-fluid --to ../my-app');
      const design = await findDesign(registry, wanted);
      const bundle = new Map(await bundleFor(ROOT, design, { withInstaller: false }));
      await applyBundle({
        action: command,
        bundle,
        target,
        agents: parseAgents(args.agents),
        force: Boolean(args.force),
        replace: Boolean(args.replace),
        dryRun: Boolean(args['dry-run']),
      });
      return;
    }
    case 'uninstall': {
      await applyBundle({ action: 'uninstall', target: projectFolder(args), force: Boolean(args.force), dryRun: Boolean(args['dry-run']) });
      return;
    }
    case 'context': {
      const design = await findDesign(registry, slug);
      const text = await contextFor(ROOT, design, ROOT.endsWith(path.sep) ? ROOT : ROOT + path.sep);
      if (args.out && args.out !== true) {
        const file = resolveFromCwd(args.out);
        await writeFile(file, text);
        console.log(`Context for ${design.meta.name} written to ${file}`);
      } else process.stdout.write(text);
      return;
    }
    case 'pack': {
      const out = resolveFromCwd(args.out && args.out !== true ? args.out : '.');
      await mkdir(out, { recursive: true });
      const designs = slug === 'all' ? registry.designs : [await findDesign(registry, slug)];
      const items = [];
      for (const design of designs) items.push({ slug: design.slug, meta: design.meta, files: await bundleFor(ROOT, design) });
      const entries = designs.length > 1 ? libraryZipEntries(items) : items[0].files.map(([rel, content]) => [`${items[0].slug}/${rel}`, content]);
      const file = path.join(out, designs.length > 1 ? 'design-library.zip' : `${designs[0].slug}.zip`);
      await writeFile(file, createZip(entries));
      console.log(`Wrote ${file} (${designs.length} design${designs.length === 1 ? '' : 's'}, ${entries.length} files)`);
      return;
    }
    default:
      console.log(HELP);
  }
}

run().catch((error) => {
  console.error(`✗ ${error.message}`);
  process.exit(1);
});
