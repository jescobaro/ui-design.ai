# Reference

**English** · [Español](reference.es.md) · [Back to README](../README.md)

## Design families

| Family | Designs | Character |
|---|---|---|
| Aurora Finance | Aurora Polar, Aurora Desert, Aurora Storm | [Aurora Glass](https://freedesignmd.com/system/aurora-glass): frosted glass over blurred color bleeds, Plus Jakarta Sans, pill buttons |
| Fluid Glass | Fluid Glass, Fluid Storm, Ivory Fluid | Morphing iridescent blobs, chromatic edges, 12px corners, 400-600ms springs |
| Spatial UI | Spatial UI, Spatial Polar, Spatial Relief | visionOS-style windows and ornaments, 24/48/72px corners, gaze-style hover and depth |
| Midnight Gallery | Midnight Gallery | Flat editorial night gallery, serif headlines, luminous color tiles |
| Ember Ledger | Ember Ledger | White-concrete spend instrument: tight Inter, flat 12px cards, hairlines, one ember action |
| Soft Relief | Soft Relief | Neumorphism: one clay material, paired light and shade, controls that press in, one cobalt action |
| Halo Soft | Halo Soft, Halo Spatial, Halo Relief, Halo Dusk | Soft glass neumorphism: frosted white pillows with a bright rim on periwinkle mist, glossy 3D blue art, a glowing gradient action |
| Contour | Contour | Calm household ledger on a topographic map: thin contour lines on fog gray, translucent white cards, pill segmented controls, one Harbor Navy |

Fluid Storm and Spatial Polar borrow the colors and type of Aurora Storm and Aurora Polar, and keep their own family's components. Spatial Relief keeps the Spatial UI layout and vocabulary but swaps glass for the Soft Relief material and removes tilt, gaze scaling and springs. Halo Spatial and Halo Relief keep the Halo Soft components inside the Spatial UI and Spatial Relief structures (environment, windows, ornaments) and colors; Halo Relief stays still like Spatial Relief. Halo Dusk keeps the Halo Soft layout in neutral graphite with one cyan accent.

## Palettes

Every design follows a 60-30-10 split: 60% canvas and breathing room, 30% cards, structure and depth, and 10% for the main action, alerts and the one detail that must be seen first.

| Design | 60% | 30% | 10% |
|---|---|---|---|
| Aurora Polar | Polar White `#F1F3F4` | Glacier Blue `#9CC6E0` | Racing Red `#E4002B` |
| Aurora Desert | Desert Sand `#D8C3A0` | Olive Green `#5B5E3C` | Signal Yellow `#FFD21F` |
| Aurora Storm | Storm Gray `#5A6068` | Matte Black `#1C1D20` | Safety Orange `#FF5F00` |
| Fluid Glass | Neutral White `#FFFFFF` | Charcoal `#1A1A1A` | Electric Blue `#0066FF` |
| Fluid Storm | Storm Gray `#5A6068` | Matte Black `#1C1D20` | Safety Orange `#FF5F00` |
| Ivory Fluid | Antique Ivory `#EEE3CC` | Piano Black `#151515` | Surf Turquoise `#00C2B5` |
| Spatial UI | Environment `#0B1220` | Frosted Glass `#FFFFFF` | Vibrant Active `#64D2FF` |
| Spatial Polar | Polar White `#F1F3F4` | Glacier Blue `#9CC6E0` | Racing Red `#E4002B` |
| Midnight Gallery | Obsidian `#0F1011` | Graphite `#2E2E2E` | Iris Gleam `#847DFF` |
| Spatial Relief | Dusk Clay `#2C3039` | Relief `#16181D` | Vibrant Active `#64D2FF` |
| Ember Ledger | Paper `#FFFFFF` | Carbon `#15191E` | Ember `#FF5900` |
| Soft Relief | Clay `#E6E9EF` | Relief `#A3B1C6` | Cobalt `#3B5BDB` |
| Halo Soft | Periwinkle Mist `#E9EFFC` | Navy Ink `#0B1233` | Halo Blue `#1F55E8` |
| Halo Spatial | Environment `#0B1220` | Frosted Glass `#FFFFFF` | Vibrant Active `#64D2FF` |
| Halo Relief | Dusk Clay `#2C3039` | Relief `#16181D` | Vibrant Active `#64D2FF` |
| Halo Dusk | Graphite Dusk `#202227` | Pearl `#2A2D34` | Vibrant Active `#64D2FF` |
| Contour | Contour Fog `#EEF1F4` | Cloud `#FFFFFF` | Harbor Navy `#1B3A6B` |

## Commands

`qa` and `shot` need Chrome, Edge or Chromium; set `BROWSER_PATH` if it is not found. They start their own server.

| Command | What it does |
|---|---|
| `npm start` | Serves the library on port 4321 (`PORT` overrides it). The registry, `/llms.txt` and `/context/<slug>.md` are rebuilt on every request. |
| `npm run check` | Validates every design: required files and fields, WCAG AA (4.5:1) for each text pair in both modes, `tokens.css` against the front matter, and `DESIGN.md` sections 7 and 10 against the CSS. Exits with code 1 on problems. |
| `npm run new -- <slug> ["Name"]` | Creates `designs/<slug>/` from `templates/design/` and runs `sync` on it. |
| `npm run sync -- <slug>… \| --all [--no-tokens] [--check]` | Regenerates `tokens.css` from the front matter (keeping its font stacks) and `DESIGN.md` sections 7 and 10 from `components.css` and `tokens.css`. `--check` only reports drift. |
| `npm run qa -- <slug> [--widths 390,1024] [--langs en,es] [--themes light,dark] [--screens "#kit"]` | Opens the demo in a headless browser and reports horizontal overflow per screen, untranslated Spanish text, runtime errors and gallery-contract problems. |
| `npm run shot -- <slug> [--hash kit] [--theme dark] [--lang es] [--width 390] [--height 900] [--out file]` | Saves a demo screenshot (PNG in the temp folder by default). `--gallery` shoots the gallery instead; `--scale 0.8334 --out docs/images/gallery-en.jpg` makes the README images. |
| `npm run contrast -- <text> <background> [<layer>…] [--design <slug> --mode dark]` | WCAG contrast over stacked, possibly translucent layers; values are colors or a design's token names. |
| `npm run build` | Writes `registry.json`, `llms.txt` and `context/<slug>.md` for static hosting. They are git-ignored. |
| `npm run design -- <command>` | `list`, `install`, `update`, `uninstall`, `context` and `pack`. Run `npm run design -- help` for the options. |

## Languages

- The gallery, every demo and the docs are in English and Spanish.
- The **EN | ES** switch in the gallery changes the gallery and the demos it shows; the first visit follows the browser language.
- Each demo has its own ES/EN button, accepts `?lang=en|es`, and shares the saved choice with the gallery.
- Only text changes: numbers and currencies keep their en-US format.
- `DESIGN.md`, tokens, components and the agent files stay in English.

## Project layout

```text
index.html               Gallery shell
app/                     Gallery code (vanilla ES modules, no build step)
  app.js, app.css        Gallery, detail page and guide
  lib/color.js           Contrast math, shared with the scripts
  lib/i18n.js            Gallery messages in English and Spanish
  lib/bundle.js          Context pack, skill, agent snippets and bundle files
  lib/zip.js             Minimal ZIP writer
  vendor/marked.min.js   Markdown renderer (MIT)
scripts/                 Node scripts: serve, check, new, sync, qa, shot, contrast, build, design
  lib/apply-bundle.js    The installer, shipped as install.mjs in every bundle
  lib/tokens.js          tokens.css renderer used by new and sync
  lib/browser.js         Headless Chrome/Edge runner and throwaway server for qa and shot
.agents/skills/          Agent skills: add-design and design-qa
templates/design/        Starter files for npm run new
designs/<slug>/          One folder per design
docs/                    These guides and the README screenshots
LICENSE                  MIT License
THIRD_PARTY_NOTICES.md   Credits and licenses of adapted material, icons and fonts
```

## DESIGN.md front matter

The schema follows `freedesignmd/v2`, from [freedesignmd](https://freedesignmd.com): `name`, `slug`, `description`, `aesthetic`, `industry`, `default_mode`, `fonts`, `colors.light|dark`, `chart`, `type`, `spacing`, `radius`, `shadow`, `motion`, `layout` and `extras`. The gallery adds these keys:

| Key | Purpose |
|---|---|
| `family`, `edition` | Group variants of the same base, such as Aurora Finance · Polar |
| `based_on`, `based_on_url` | Credit the system a design derives from |
| `tags` | Extra search terms |
| `palette` | The 60-30-10 split: a list of `{ role, share, name, hex }` |
| `demo` | One line describing the demo product |
| `i18n.es.description`, `i18n.es.demo` | The Spanish text the gallery shows for `description` and `demo` |
| `created`, `order` | Sorting: newest first, then `family`, then `order` |
