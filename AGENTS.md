# Design Library — agent guide

## Purpose and scope

- Maintain a local, reusable gallery of design systems.
- Treat each `designs/<slug>/` folder as a self-contained design.
- Read [README.md](README.md) for usage, front matter keys, and the full layout.
- Keep design-specific guidance in `designs/<slug>/DESIGN.md`; do not create a root `DESIGN.md`.

## Stack and commands

- Use vanilla HTML, CSS, and browser ES modules; there is no build step or npm dependency.
- Use Node.js 18 or newer only for the repository scripts.
- Run `npm start` to serve the gallery on port 4321 by default (`PORT` overrides it).
- The dev server rebuilds `/registry.json`, `/llms.txt`, and `/context/<slug>.md` on each request, so a browser refresh picks up new or edited designs.
- Run `npm run new -- <slug> "Name"` to scaffold from `templates/design/`.
- Run `npm run sync -- <slug>` after editing front matter or `components.css`: it regenerates `tokens.css` and `DESIGN.md` sections 7 and 10.
- Run `npm run check` before finishing any design work; problems produce exit code 1.
- Run `npm run qa -- <slug>` for overflow, Spanish gaps, runtime errors and the demo contract; `npm run shot` for screenshots; `npm run contrast` for pairs `check` cannot see. `qa` and `shot` need Chrome, Edge or Chromium (`BROWSER_PATH` overrides the lookup).
- Run `npm run build` when a static-host registry is needed.
- Run `npm run design -- help` for the agent CLI (`list`, `install`, `update`, `uninstall`, `context`, `pack`).
- Never hand-edit or commit the generated, git-ignored `registry.json`, `llms.txt`, `context/`, or `*.zip`.

## Skills

- Load the `add-design` skill to create a design or a family edition, and the `design-qa` skill before finishing any design change. They live in `.agents/skills/`; agents without skill support can read each `SKILL.md` and its `references/` directly.

## Licensing

- The repository is MIT (`LICENSE`). Credits and licenses for adapted material (freedesignmd, designmd.app), Lucide/Feather icons, marked and fonts live in `THIRD_PARTY_NOTICES.md`; bundles and installs ship both files.
- When adapting a design system or copying code or icons, check that its license allows it, credit it in `based_on` and add it to `THIRD_PARTY_NOTICES.md`. Do not name a design after a company's trademark.

## Directory map

- `index.html`: gallery shell.
- `app/app.js`, `app/app.css`: gallery views and neutral presentation.
- `app/lib/color.js`: color and WCAG helpers shared with Node scripts.
- `app/lib/bundle.js`: pure renderers for the context pack, skill, AGENTS.md block, Copilot and Cursor adapters, bundle files, and `llms.txt`; shared by the gallery and Node.
- `app/lib/zip.js`: stored (uncompressed) ZIP writer shared by the gallery and Node.
- `scripts/serve.js`: local server with dynamic registry, `llms.txt`, and context endpoints.
- `scripts/check.js`: design validation.
- `scripts/new.js`, `templates/design/`: design scaffolding.
- `scripts/sync.js`, `scripts/lib/tokens.js`, `scripts/lib/design-md.js`: `tokens.css` from front matter, and `DESIGN.md` sections 7 and 10 from the CSS.
- `scripts/qa.js`, `scripts/shot.js`, `scripts/lib/browser.js`: headless-browser QA and screenshots with a throwaway local server.
- `scripts/contrast.js`: WCAG contrast for any text color over stacked layers or design tokens.
- `.agents/skills/`: the `add-design` and `design-qa` skills.
- `scripts/build.js`, `scripts/lib/registry.js`: static output and discovery.
- `scripts/design.js`, `scripts/lib/agent.js`: agent CLI and the Node side of the bundle.
- `scripts/lib/apply-bundle.js`: install, update, and uninstall with `design/design.lock.json`.
- `scripts/lib/frontmatter.js`: supported YAML front matter parser.
- `designs/<slug>/`: one design document, token sheet, component sheet, and demo.
- `docs/`: guides in English and Spanish (`coding-agents`, `adding-a-design`, `reference`, each with an `.es.md` twin); the gallery's Guide page renders them at `#/guide/<name>`. Never name a file in this repo `agents.md` or `claude.md` in any case: Windows treats it as an agent instruction file.
- `docs/images/`: README screenshots of the gallery home in English and Spanish (resized JPEGs). Retake them when the gallery home changes visibly.

## Agent bundle rules

- Keep `scripts/lib/apply-bundle.js` free of imports outside `node:`; it ships verbatim as `install.mjs` in every bundle.
- Keep `app/lib/bundle.js` and `app/lib/zip.js` free of I/O so the browser and Node produce identical bundles.
- The agent ids live in two places: `AGENTS` in `apply-bundle.js` and `AGENT_LABELS` in `bundle.js`. Change both together.
- The context pack reads `DESIGN.md` by its numbered `## ` sections and `components.css` by its banner comments; keep both formats when editing designs.
- After changing the installer, test install, update, an edited file, `--agents`, `--replace`, and uninstall against a scratch project outside the repo, and confirm an existing `AGENTS.md` survives unchanged outside the managed block.

## Design folder contract

- Use a kebab-case folder name and matching front matter `slug`.
- Folders beginning with `_` or `.` are ignored by registry discovery.
- Keep `DESIGN.md`, `tokens.css`, `components.css`, and `demo.html` together.
- Add `preview.webp`, `preview.png`, or `preview.jpg` only when a static
  thumbnail should replace the live demo preview.

### `DESIGN.md`

- Treat front matter as the machine-readable source of truth.
- Follow the `freedesignmd/v2` keys documented in README.md.
- Include the gallery extensions `family`, `edition`, `based_on`,
  `based_on_url`, `tags`, `palette`, `demo`, `i18n.es.description`, `i18n.es.demo`, `created`, and `order` as applicable.
- Preserve the ten numbered sections, including section 7 for components
  and section 10 for the token sheet.
- Define light and dark modes (the template does) and keep every text/background role pair at WCAG AA (at least 4.5:1) in each mode; `npm run check` verifies the modes present in front matter.
- Document any 60-30-10 palette: 60% canvas and breathing room,
  30% cards, structure, and depth, and 10% primary action, alerts,
  or the single detail that must be seen first.
- Use `primary` for that 10% action color; shadcn `accent` is a hover tint,
  not the palette's 10% accent.

### `tokens.css`

- Define light values on `:root` and dark values on `.dark`.
- Generate it with `npm run sync`; edit only its font stack lines by hand (sync keeps them).
  `npm run check` compares colors, chart colors, and extras with front matter.
- Use semantic variables in design components and demos.

### `components.css`

- Give every component one banner comment with a title and HTML usage line.
- Express component styling through the design's tokens.
- Mirror the component CSS verbatim in `DESIGN.md` section 7: run `npm run sync -- <slug>` after every change; `npm run check` fails when they differ.

### `demo.html`

- Load `tokens.css` before `components.css`.
- Honor `?theme=light|dark` and apply dark mode with `class="dark"` on `<html>`.
- Show the UI kit when `location.hash === '#kit'`; otherwise show the app.
- Keep this contract compatible with the gallery's iframe hash and
  `documentElement` theme controls.
- Show realistic product content, never lorem ipsum. Brands, people, merchants, banks, websites (`.example`) and emails (`example.com`) are fictional; never draw third-party logos or name real products as features.
- Make both views usable at 390px without horizontal overflow.
- Do not add external JavaScript libraries.
- Keep the inline language script (`/* Demo language.`) just before the main script. Write markup and JS in English; Spanish lives only in its `ES` dictionary (exact trimmed English text → Spanish) and `ES_PATTERNS` (anchored regexes for text built with variables). Do not change the engine logic per demo.
- Keep a `data-lang-toggle` button next to every theme toggle. Put `translate="no"` on brand, people, and code elements that must not change.
- Do not make JS depend on visible text: read data attributes or option `value` attributes, and uppercase with CSS `text-transform` instead of `toUpperCase()` so dictionary keys still match.
- Translate only text: numbers and currencies keep their en-US format.
- After changing demo text or its script, run `npm run qa -- <slug>` (it checks every screen in both languages) and check toasts, dialogs and other interaction-only text by hand with `?lang=es`.

## Gallery and family conventions

- Keep the gallery visually neutral so individual designs stand out.
- The gallery, demos, and guide are bilingual (English and Spanish); everything else (code, comments, DESIGN.md, tokens, components, agent bundle files, commit messages) stays in English.
- Add every new gallery string to both `en` and `es` in `app/lib/i18n.js` and read it with `t()`; never hard-code UI text in `app/app.js` or `index.html`.
- Keep `README.md` and `README.es.md`, and each `docs/*.md` page and its `.es.md` twin, in sync. Keep the README short (overview, features, quick start, designs, links); put details in `docs/`.
- The gallery and the demos share the `design-library-lang` localStorage key, and the gallery passes `lang` to every demo iframe.
- Parse design front matter with `scripts/lib/frontmatter.js`.
- Its YAML subset covers block maps and sequences, flow maps and arrays,
  quoted scalars, and block scalars; extend it rather than adding a dependency.
- Keep the Aurora Finance editions (`aurora-polar`, `aurora-desert`,
  `aurora-storm`) aligned in structure and component naming.
- When changing a shared Aurora recipe, decide explicitly whether to
  update all three editions.
- Maintain Aurora `DESIGN.md` and `tokens.css` by hand; update front matter,
  section 2 color tables, and tokens together.
- Treat `fluid-glass` and `spatial-ui` as the bases of their own families with
  their own component vocabulary (`.segmented`, `.rim`, `.window`, `.ornament`,
  `.gaze`); do not align them with the Aurora family. They use the system font
  stack and only download JetBrains Mono.
- `fluid-storm` and `ivory-fluid` (family Fluid Glass) and `spatial-polar`
  (family Spatial UI) reuse their base's components with another palette.
  `fluid-storm` and `spatial-polar` borrow the colors and type of
  `aurora-storm` and `aurora-polar`, but keep their base's component vocabulary.
  When changing a base recipe, decide explicitly whether its family members follow.
- Treat `midnight-gallery` as a standalone, flat system: no shadows, glass only
  on the nav, one white primary button, and hero text kept off the pale sky.
- Treat `ember-ledger` as a standalone, flat system: one 12px radius (6px for tags), hairlines instead of
  shadows, and Ember (`#FF5900`) only for the primary action, the active tab line and one data point.
  Text on Ember is Abyss, never white; Ember text appears only on Carbon or Abyss, never on Paper.
- Treat `soft-relief` as the base of its own neumorphic family: canvas, cards and wells share one clay color,
  depth comes only from the paired `--relief-light` (top left) and `--relief-dark` (bottom right) shadows,
  pressed and selected states swap to inset shadows plus a color change, and Cobalt is the only accent.
  Never put relief shadows on colored surfaces.
- `spatial-relief` (family Spatial UI) keeps the Spatial UI layout and vocabulary (`.environment`, `.window`,
  `.ornament`, `.segmented`, platters) but uses the Soft Relief material: solid `--clay` windows, pressed platters,
  no blur. It is still by rule: no tilt, gaze scaling, springs or transform transitions; reveals only fade.
- Treat `halo-soft` as the base of its own soft-glass family, separate from Soft Relief: frosted pillows with a
  1.5px `--rim` border and soft drop shadows on periwinkle mist; inset shade only inside tracks and wells, never
  paired relief shadows. The vertical `--halo-1` → `--halo-2` gradient with `--glow` is for the primary action and
  filled states (checkbox, pressed chip, switch, progress, icon squares); blue text uses `--brand-text`, never
  `--primary`. Headings are Plus Jakarta Sans 800, small labels are spaced capitals, and the rimmed corner
  bubbles stay decorative behind the content.
- `halo-spatial`, `halo-relief` and `halo-dusk` (family Halo Soft) reuse the Halo Soft components. `halo-spatial` and
  `halo-relief` replace the bubbles and nav pill with `.environment`, `.window` and `.ornament` (vertical on desktop,
  a bottom pill on mobile) and take the colors of `spatial-ui` and `spatial-relief`. `halo-spatial` keeps gaze light
  and window tilt; `halo-relief` is still: solid `--clay`, no blur, no transforms, presses change shadow only.
  `halo-dusk` keeps the Halo Soft layout in graphite and pearl: icon squares, avatars, arrow badges and 3D art stay
  neutral, and Vibrant Active marks only the 10%. When changing a Halo Soft recipe, decide whether the editions follow.
- Treat `contour` as a standalone, light-first system: a topographic contour map (an SVG mask in `components.css`)
  sits behind every screen and, faintly, inside navy cards; cards and the sidebar are translucent white with almost no
  shadow; Harbor Navy is the only accent (one filled pill per view, the active segment, the current step, one featured
  card). Outline pills are secondary actions and dashed pills add items. Amounts show colones or dollars with the symbol
  attached and keep en-US number format.
- For glass designs, check text contrast against the glass composited over the
  darkest and lightest part of the bleed or environment, not only against
  `background`; `npm run check` cannot see that.

## Definition of done

- Run `npm run sync -- <slug> --check`, `npm run check` and `npm run qa -- <slug>`, and resolve all reported problems.
- View the design in light and dark modes (`npm run shot` or the gallery).
- Check desktop, tablet, and mobile in both App and UI kit views.
- Confirm there is no horizontal overflow at 390px.
- Add specialized coding agents later only if the owner requests them.
