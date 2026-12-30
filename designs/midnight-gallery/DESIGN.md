---
name: "Midnight Gallery"
slug: "midnight-gallery"
schema: "freedesignmd/v2"
description: "A midnight gallery of quiet wealth: a near-black room, whisper-weight serif headlines at gallery scale, mono labels for data and a few luminous color tiles for spending, investing and forecasting. Flat surfaces, no shadows, and one white-on-black action. Built for AI financial advisors and net-worth apps."
family: "Midnight Gallery"
edition: ""
based_on: "Editorial wealth-advisor landing pages"
based_on_url: "https://dribbble.com/tags/fintech"
aesthetic: "editorial"
industry: "finance"
tags: ["ai advisor", "net worth", "forecasting", "editorial", "serif", "dark", "flat"]
default_mode: "dark"
created: "2026-12-11"
order: 1
demo: "Atelier, an AI money advisor"
i18n:
  es:
    description: "Una galería de medianoche para la riqueza tranquila: una sala casi negra, titulares serif de peso ligerísimo a escala de galería, etiquetas mono para los datos y unos pocos mosaicos de color luminosos para gastos, inversiones y proyecciones. Superficies planas, sin sombras y una sola acción blanca sobre negro. Pensado para asesores financieros con IA y apps de patrimonio neto."
    demo: "Atelier, un asesor financiero con IA"
palette:
  - { role: dominant, share: 60, name: "Obsidian", hex: "#0F1011" }
  - { role: secondary, share: 30, name: "Graphite", hex: "#2E2E2E" }
  - { role: accent, share: 10, name: "Iris Gleam", hex: "#847DFF" }
fonts:
  display: "Newsreader"
  body: "Inter"
  mono: "Roboto Mono"
  figure: "Newsreader"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;1,6..72,300&family=Inter:wght@300;400;500&family=Roboto+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#F5F5F7"
    foreground: "#0F1011"
    card: "#FFFFFF"
    cardForeground: "#0F1011"
    muted: "#E9E9EC"
    mutedForeground: "#55565A"
    primary: "#0F1011"
    primaryForeground: "#FFFFFF"
    secondary: "#E9E9EC"
    secondaryForeground: "#0F1011"
    accent: "#DEDEE2"
    accentForeground: "#0F1011"
    border: "rgba(15,16,17,0.1)"
    input: "rgba(15,16,17,0.24)"
    ring: "#0F1011"
    destructive: "#B42318"
    destructiveForeground: "#FFFFFF"
    success: "#0E7A55"
    successForeground: "#FFFFFF"
    warning: "#F2C46B"
    warningForeground: "#2A1D00"
  dark:
    background: "#0F1011"
    foreground: "#F5F5F7"
    card: "#2E2E2E"
    cardForeground: "#F5F5F7"
    muted: "#1A1B1C"
    mutedForeground: "#9F9FA0"
    primary: "#FFFFFF"
    primaryForeground: "#000000"
    secondary: "#2E2E2E"
    secondaryForeground: "#F5F5F7"
    accent: "#3F4041"
    accentForeground: "#FFFFFF"
    border: "rgba(255,255,255,0.1)"
    input: "rgba(255,255,255,0.18)"
    ring: "#FFFFFF"
    destructive: "#FF8A8A"
    destructiveForeground: "#1A0505"
    success: "#4FD1A1"
    successForeground: "#04170D"
    warning: "#F2C46B"
    warningForeground: "#2A1D00"
chart:
  light: ["#007FA0", "#5B55D6", "#B3539F", "#4A7DC0", "#0F1011"]
  dark: ["#00B3DD", "#847DFF", "#DD90D8", "#90B8F0", "#F5F5F7"]
type:
  display: { font: display, size: 96, size_mobile: 48, leading: 0.9, weight: 300, tracking: "-0.015em" }
  h1: { font: display, size: 80, size_mobile: 42, leading: 1, weight: 300, tracking: "-0.015em" }
  h2: { font: display, size: 38, size_mobile: 30, leading: 0.95, weight: 300, tracking: "-0.01em" }
  h3: { font: body, size: 18, size_mobile: 18, leading: 1.5, weight: 300, tracking: "0em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.5, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.67, weight: 400, tracking: "0em" }
  label: { font: mono, size: 11, size_mobile: 11, leading: 2, weight: 400, tracking: "0.18em", transform: uppercase }
  mono: { font: mono, size: 12, size_mobile: 12, leading: 2, weight: 500, tracking: "0.02em", transform: uppercase }
  figure: { font: figure, size: 72, size_mobile: 44, leading: 0.95, weight: 300, tracking: "-0.02em" }
spacing: [4, 8, 12, 16, 20, 24, 32, 40, 48, 60, 80, 100, 120]
radius: { sm: "8px", md: "16px", lg: "30px", xl: "30px", full: "9999px" }
shadow:
  light:
    sm: "0 0 0 0 transparent"
    md: "0 0 0 0 transparent"
    lg: "rgba(0,0,0,0.2) 0px 18px 20px 0px"
  dark:
    sm: "0 0 0 0 transparent"
    md: "0 0 0 0 transparent"
    lg: "rgba(0,0,0,0.2) 0px 18px 20px 0px"
motion:
  duration_ms: { instant: 120, fast: 200, base: 320, slow: 900 }
  easing: { standard: ease, out: "cubic-bezier(0.455, 0.03, 0.515, 0.955)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 12, stagger_ms: 120 }
layout: { max_width: 1200, columns: 12, gutter: 24, section_y: 80, section_y_mobile: 48, measure: "60ch" }
extras:
  abyss: { light: "#ECECEF", dark: "#090A0B" }
  steel: { light: "#DEDEE2", dark: "#3F4041" }
  silver: { light: "#2E2E2E", dark: "#CACACA" }
  silver-foreground: { light: "#F5F5F7", dark: "#000000" }
  glass: { light: "rgba(255,255,255,0.6)", dark: "rgba(255,255,255,0.1)" }
  glass-edge: { light: "rgba(15,16,17,0.12)", dark: "rgba(255,255,255,0.15)" }
  tile-iris: { light: "#847DFF", dark: "#847DFF" }
  tile-cyan: { light: "#00B3DD", dark: "#00B3DD" }
  tile-pale: { light: "#D1C9FF", dark: "#D1C9FF" }
  tile-deep: { light: "#4B49AA", dark: "#4B49AA" }
  tile-orchid: { light: "#DD90D8", dark: "#DD90D8" }
  tile-periwinkle: { light: "#90B8F0", dark: "#90B8F0" }
  tile-ink: { light: "#0F1011", dark: "#0F1011" }
  sky-1: { light: "#131D27", dark: "#131D27" }
  sky-2: { light: "#1A4788", dark: "#1A4788" }
  sky-3: { light: "#408AC1", dark: "#408AC1" }
  structure: { light: "#0F1011", dark: "#2E2E2E" }
  structure-foreground: { light: "#F5F5F7", dark: "#F5F5F7" }
  structure-muted: { light: "#9F9FA0", dark: "#9F9FA0" }
  overlay: { light: "rgba(15,16,17,0.3)", dark: "rgba(0,0,0,0.6)" }
---

# Midnight Gallery, DESIGN.md

> A midnight gallery of quiet wealth: a near-black room, whisper-weight serif headlines at gallery scale, mono labels for data and a few luminous color tiles for spending, investing and forecasting. Flat surfaces, no shadows, and one white-on-black action. Built for AI financial advisors and net-worth apps.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/midnight-gallery/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **dark**: keep `class="dark"` on `<html>`; light mode is `:root` without it (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Midnight Gallery presents money as a nocturnal exhibition. The room is obsidian (`#0F1011`); headlines are Newsreader at weight 300, enormous and tightly leaded, often with one italic word; UI speaks in a neutral sans and data in uppercase Roboto Mono. Surfaces are flat and separated by color steps (obsidian → graphite → silver), never by shadow. Color is rare and deliberate: six luminous category tiles (iris, cyan, pale iris, deep iris, orchid, periwinkle) hang like lit panels, and Cyan Signal draws the data. The only bright control is a white button with black text and an arrow.

**At a glance**

- Aesthetic: Editorial · Industry: Finance (AI money advisor) · Default mode: dark
- “Quiet wealth after hours” · Based on [Editorial wealth-advisor landing pages](https://dribbble.com/tags/fintech)
- Type: Newsreader (display) · Inter (body) · Roboto Mono (mono) · Newsreader (figures)
- 60-30-10: Obsidian `#0F1011` · Graphite `#2E2E2E` · Iris Gleam `#847DFF`
- Brand color (`primary`): `#0F1011` light · `#FFFFFF` dark, on primary, text is `#FFFFFF` / `#000000`
- Corners: 8px / 16px / 30px / 30px · Container 1200px · Base motion 320ms
- Demo: Atelier, an AI money advisor

**Signature moves**

- Whisper-weight serif display (Newsreader 300, a Lyon Display stand-in) at 80-96px with 0.9 leading and one italic word.
- Three voices: serif for emotion, sans for UI, uppercase mono for labels and data.
- Luminous category tiles (30px corners, 32px padding): color is the only grouping device.
- Flat by design: elevation is a color step; the nav is the only glass.
- One action: white fill, black text, 8px corners and a trailing arrow.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Obsidian | `#0F1011` | `background`, `--abyss` | The room: canvas and banded sections |
| 30% | Graphite | `#2E2E2E` | `card`, `--structure`, `--steel`, `--silver` | Elevated modules by color step, not by shadow |
| 10% | Iris Gleam | `#847DFF` | `--tile-*`, `chart-*` | Full-bleed category tiles and data signals only |

- Chromatic colors live only in category tiles and data; never as inline text, borders or small icons.
- Text on tiles is obsidian (`--tile-ink`, 5:1 or better) except on Deep Iris, which keeps white. The source used white everywhere; that fails AA on the lighter tiles.
- Body copy is Ash (`muted-foreground`), headings are Cloud; never set paragraphs in full white.
- Light mode ("gallery by day") inverts the room: Cloud canvas, obsidian ink and an obsidian primary button. Tiles keep their color.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#F5F5F7` |  | Obsidian canvas: the 60% |
| `foreground` | `--foreground` | `#0F1011` | 17.49:1 on background | Headings and primary text (Cloud); body descriptions use `muted-foreground` (Ash) |
| `card` | `--card` | `#FFFFFF` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#0F1011` | 19.05:1 on card | Text on card |
| `muted` | `--muted` | `#E9E9EC` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#55565A` | 6.05:1 on muted | Body descriptions and secondary links (Ash): never full white |
| `primary` | `--primary` | `#0F1011` |  | White fill, black text: the only primary action, always with a trailing arrow (21:1). |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 19.05:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#E9E9EC` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#0F1011` | 15.72:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#DEDEE2` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#0F1011` | 14.20:1 on accent | Text on accent |
| `border` | `--border` | `rgba(15,16,17,0.1)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(15,16,17,0.24)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#0F1011` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#B42318` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 6.57:1 on destructive | Text on destructive |
| `success` | `--success` | `#0E7A55` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.34:1 on success | Text on success |
| `warning` | `--warning` | `#F2C46B` |  | Soft amber for nudges |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.11:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#007FA0` `#5B55D6` `#B3539F` `#4A7DC0` `#0F1011` | | Data series, in this order; Cyan Signal (`chart-1`) is the data color and never a fill |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#0F1011` |  | Obsidian canvas: the 60% |
| `foreground` | `--foreground` | `#F5F5F7` | 17.49:1 on background | Headings and primary text (Cloud); body descriptions use `muted-foreground` (Ash) |
| `card` | `--card` | `#2E2E2E` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#F5F5F7` | 12.47:1 on card | Text on card |
| `muted` | `--muted` | `#1A1B1C` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#9F9FA0` | 6.52:1 on muted | Body descriptions and secondary links (Ash): never full white |
| `primary` | `--primary` | `#FFFFFF` |  | White fill, black text: the only primary action, always with a trailing arrow (21:1). |
| `primaryForeground` | `--primary-foreground` | `#000000` | 21.00:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#2E2E2E` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#F5F5F7` | 12.47:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#3F4041` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#FFFFFF` | 10.39:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.1)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(255,255,255,0.18)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#FFFFFF` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#FF8A8A` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#1A0505` | 8.67:1 on destructive | Text on destructive |
| `success` | `--success` | `#4FD1A1` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#04170D` | 9.68:1 on success | Text on success |
| `warning` | `--warning` | `#F2C46B` |  | Soft amber for nudges |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.11:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#00B3DD` `#847DFF` `#DD90D8` `#90B8F0` `#F5F5F7` | | Data series, in this order; Cyan Signal (`chart-1`) is the data color and never a fill |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--abyss` | `#ECECEF` | `#090A0B` | Banded sections, a step below the canvas. |
| `--steel` | `#DEDEE2` | `#3F4041` | Hover and pressed surface on raised panels. |
| `--silver` | `#2E2E2E` | `#CACACA` | Inverted stat card (dark text on silver in dark mode). |
| `--silver-foreground` | `#F5F5F7` | `#000000` | Text on the inverted card. |
| `--glass` | `rgba(255,255,255,0.6)` | `rgba(255,255,255,0.1)` | The nav bar only: frosted glass over the canvas with blur(24px). |
| `--glass-edge` | `rgba(15,16,17,0.12)` | `rgba(255,255,255,0.15)` | 1px edge on glass and pill chips. |
| `--tile-iris` | `#847DFF` | `#847DFF` | Category tile: investing. |
| `--tile-cyan` | `#00B3DD` | `#00B3DD` | Category tile: forecasting (Cyan Signal as a tile only here). |
| `--tile-pale` | `#D1C9FF` | `#D1C9FF` | Category tile: soft modules, background washes. |
| `--tile-deep` | `#4B49AA` | `#4B49AA` | Category tile: shaded modules; the only tile with white text. |
| `--tile-orchid` | `#DD90D8` | `#DD90D8` | Category tile: spending and lifestyle. |
| `--tile-periwinkle` | `#90B8F0` | `#90B8F0` | Category tile: advisory and couples. |
| `--tile-ink` | `#0F1011` | `#0F1011` | Text on light tiles (5:1 or better). |
| `--sky-1` | `#131D27` | `#131D27` | Atmosphere gradient, upper sky. |
| `--sky-2` | `#1A4788` | `#1A4788` | Atmosphere gradient, mid sky. |
| `--sky-3` | `#408AC1` | `#408AC1` | Atmosphere gradient, horizon. |
| `--structure` | `#0F1011` | `#2E2E2E` | Graphite modules (dark) and ink panels (light). |
| `--structure-foreground` | `#F5F5F7` | `#F5F5F7` | Text on structure. |
| `--structure-muted` | `#9F9FA0` | `#9F9FA0` | Secondary text on structure (Ash). |
| `--overlay` | `rgba(15,16,17,0.3)` | `rgba(0,0,0,0.6)` | Dialog backdrop. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;1,6..72,300&family=Inter:wght@300;400;500&family=Roboto+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Newsreader | 48px → 96px | 0.9 | 300 | -0.015em | – | `.type-display` |
| `h1` | Newsreader | 42px → 80px | 1 | 300 | -0.015em | – | `.type-h1` |
| `h2` | Newsreader | 30px → 38px | 0.95 | 300 | -0.01em | – | `.type-h2` |
| `h3` | Inter | 18px | 1.5 | 300 | 0em | – | `.type-h3` |
| `body` | Inter | 16px | 1.5 | 400 | 0em | – | `.type-body` |
| `small` | Inter | 14px | 1.67 | 400 | 0em | – | `.type-small` |
| `label` | Roboto Mono | 11px | 2 | 400 | 0.18em | uppercase | `.type-label` |
| `mono` | Roboto Mono | 12px | 2 | 500 | 0.02em | uppercase | `.type-mono` |
| `figure` | Newsreader | 44px → 72px | 0.95 | 300 | -0.02em | – | `.type-figure` |

- Newsreader stands in for Lyon Display; Inter for Suisse Int'l. Swap the font stacks if you license the originals.
- Never bold the display: weight 300 is the defining tension. Mix one italic word into hero headlines (`<em>`).
- `label` is Roboto Mono 11px uppercase with 0.18em tracking; `mono` (12px, 500) is for data readouts and button labels in mono.
- `figure` sets hero balances in the serif at weight 300; tables use mono.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-5` | `--space-6` | `--space-8` | `--space-10` | `--space-12` | `--space-15` | `--space-20` | `--space-25` | `--space-30` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 60 | 80 | 100 | 120 |

- Content max 1200px; sections break to full bleed and alternate canvas and abyss bands.
- Section rhythm 80px; card padding 32px; element gap 12px.
- Headlines are center-aligned in heroes; category tiles sit in a 3-column grid with 12-15px gaps.
- Sticky glass nav at the top; below 768px tiles stack and the nav collapses to a menu row.
- The hero carries the atmosphere: the sky gradient (`--sky-1…3`) behind the headline, nowhere else. The pale horizon (`--sky-3`) is anchored to the bottom 220px, so keep hero text at least 140px above the bottom edge; white on `--sky-3` is only 3.4:1.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 8px | buttons, inputs, nav items |
| `--radius-md` | 16px | cards, stat blocks, product modules |
| `--radius-lg` | 30px | feature category tiles and inverted cards |
| `--radius-xl` | 30px | dialogs |
| `--radius-full` | 9999px | pill chips, eyebrow badges, the prompt submit |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 0 0 0 transparent` |
| `--shadow-md` | light | `0 0 0 0 transparent` |
| `--shadow-lg` | light | `rgba(0,0,0,0.2) 0px 18px 20px 0px` |
| `--shadow-sm` | dark | `0 0 0 0 transparent` |
| `--shadow-md` | dark | `0 0 0 0 transparent` |
| `--shadow-lg` | dark | `rgba(0,0,0,0.2) 0px 18px 20px 0px` |

There is one shadow (`--shadow-lg`) for a single floating button; cards and tiles are flat. Depth comes from color steps and the glass nav.

## 6. Motion

**Restrained and confident.** Hover and focus change background and opacity over 200ms with plain ease. Sections fade in over 900ms; the hero headline uses a long 2.5s atmospheric reveal. No springs, no overshoot, no parallax.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback |
| `--duration-fast` | 200ms | hover and focus: background-color and opacity, plain ease |
| `--duration-base` | 320ms | tabs and menus |
| `--duration-slow` | 900ms | section reveals (the hero uses the 2.5s atmospheric reveal) |
| `--ease-standard` | `ease` | state changes |
| `--ease-out` | `cubic-bezier(0.455, 0.03, 0.515, 0.955)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`): fade and rise 12px over `--duration-slow`.
- The hero `.atmosphere` reveal (2.5s) and the `border-turn` trace on highlighted frames are the only long animations.
- `prefers-reduced-motion: reduce` → no reveals or traces.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Atmosphere

```html
<section class="atmosphere"><h1 class="display atmosphere-reveal">Plan for the <em>long run</em></h1></section>  <!-- the hero only; keep text 140px+ above the bottom edge, where the sky turns pale -->
```

```css
.atmosphere {
  --foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-foreground);
  --primary: var(--structure-foreground);
  --primary-foreground: var(--structure);
  --ring: var(--structure-foreground);
  --abyss: var(--sky-1);
  --accent: color-mix(in oklab, var(--structure-foreground) 18%, transparent);
  --glass: color-mix(in oklab, var(--structure-foreground) 10%, transparent);
  --glass-edge: color-mix(in oklab, var(--structure-foreground) 22%, transparent);
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(60% 200px at 30% 100%, color-mix(in oklab, var(--structure-foreground) 16%, transparent), transparent 70%),
    radial-gradient(45% 180px at 78% 100%, color-mix(in oklab, var(--structure-foreground) 12%, transparent), transparent 70%),
    linear-gradient(to top, var(--sky-3) 0, var(--sky-2) 220px, var(--sky-1) 85%);
  color: var(--foreground);
}
.atmosphere-reveal {
  animation: atmosphere-in 2.5s cubic-bezier(0.455, 0.03, 0.515, 0.955) both;
}
@keyframes atmosphere-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
```

### Display headline

```html
<h1 class="display">Simplify <em>your money</em></h1>  <!-- serif 300, one italic word; display-sm for 80px -->
```

```css
.display,
.display-sm {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 300;
  color: inherit;
}
.display {
  font-size: var(--type-display-size);
  line-height: var(--type-display-leading);
  letter-spacing: var(--type-display-tracking);
}
.display-sm {
  font-size: var(--type-h1-size);
  line-height: var(--type-h1-leading);
  letter-spacing: var(--type-h1-tracking);
}
.display em,
.display-sm em,
.heading em {
  font-style: italic;
}
.heading {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h2-size);
  line-height: var(--type-h2-leading);
  font-weight: 300;
  letter-spacing: var(--type-h2-tracking);
}
.subhead {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 1.5;
  font-weight: 300;
  color: var(--muted-foreground);
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow" /></svg>  <!-- monoline, 1.5px -->
```

```css
.icon {
  width: 20px;
  height: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.icon-sm {
  width: 16px;
  height: 16px;
}
```

### Card

```html
<article class="card"><header class="card-header"><h3 class="card-title">Net worth</h3>…</header>…</article>  <!-- graphite, flat, 16px -->
```

```css
.card {
  position: relative;
  background: var(--card);
  color: var(--card-foreground);
  border-radius: var(--radius-md);
  padding: 32px;
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.card-interactive:hover {
  background: var(--accent);
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}
.card-title {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 1.5;
  font-weight: 300;
}
```

### Category tile

```html
<article class="tile" data-tone="iris"><h3 class="tile-title">Investing</h3><p>…</p></article>  <!-- iris · cyan · pale · deep · orchid · periwinkle -->
```

```css
.tile {
  --tile: var(--tile-iris);
  --tile-text: var(--tile-ink);
  position: relative;
  display: grid;
  align-content: space-between;
  gap: 24px;
  min-height: 240px;
  padding: 32px;
  border-radius: var(--radius-lg);
  background: var(--tile);
  color: var(--tile-text);
  transition: filter var(--duration-fast) var(--ease-standard);
}
.tile:hover {
  filter: brightness(1.05);
}
.tile[data-tone="cyan"] {
  --tile: var(--tile-cyan);
}
.tile[data-tone="pale"] {
  --tile: var(--tile-pale);
}
.tile[data-tone="deep"] {
  --tile: var(--tile-deep);
  --tile-text: #FFFFFF;
}
.tile[data-tone="orchid"] {
  --tile: var(--tile-orchid);
}
.tile[data-tone="periwinkle"] {
  --tile: var(--tile-periwinkle);
}
.tile-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h2-size);
  line-height: var(--type-h2-leading);
  font-weight: 300;
}
.tile p {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
}
```

### Inverted card

```html
<article class="card-inverted"><p class="heading">$1.2M by 2041</p>…</article>  <!-- silver; one or two per page -->
```

```css
.card-inverted {
  padding: 32px;
  border-radius: var(--radius-lg);
  background: var(--silver);
  color: var(--silver-foreground);
}
```

### Structure surface

```html
<section class="surface-structure">…</section>  <!-- graphite band (dark) or ink panel (light) -->
```

```css
.surface-structure {
  --foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-muted);
  --card: color-mix(in oklab, var(--structure-foreground) 8%, var(--structure));
  --accent: color-mix(in oklab, var(--structure-foreground) 14%, var(--structure));
  --input: color-mix(in oklab, var(--structure-foreground) 24%, transparent);
  background: var(--structure);
  color: var(--structure-foreground);
}
```

### Button

```html
<button class="btn btn-primary">Get started <svg class="icon icon-sm"><use href="#i-arrow" /></svg></button>  <!-- btn-outline · btn-glass · btn-ghost · btn-pill · btn-sm · btn-icon -->
```

```css
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 46px;
  padding: 0 18px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 400;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), opacity var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard);
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
}
.btn-primary:hover:not(:disabled) {
  opacity: 0.88;
}
.btn-outline {
  border-color: var(--foreground);
}
.btn-outline:hover:not(:disabled),
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
}
.btn-glass {
  border-color: var(--glass-edge);
  background: var(--glass);
}
.btn-glass:hover:not(:disabled) {
  background: var(--accent);
}
.btn-ghost {
  color: var(--muted-foreground);
}
.btn-pill {
  border-radius: var(--radius-full);
}
.btn-sm {
  height: 36px;
  padding: 0 14px;
  font-size: 14px;
}
.btn-icon {
  width: 44px;
  height: 44px;
  padding: 0;
}
.btn-block {
  width: 100%;
}
.btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

### Eyebrow pill

```html
<span class="eyebrow-pill">Advisor included · $1 for your first year</span>
```

```css
.eyebrow-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 20px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--glass);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
```

### Prompt input

```html
<form class="prompt"><input placeholder="Where am I overspending this month?" /><button class="prompt-submit" aria-label="Ask">…</button></form>  <!-- the AI advisor field -->
```

```css
.prompt {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 56px;
  padding: 8px 8px 8px 22px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-sm);
  background: var(--abyss);
  transition: border-color var(--duration-fast) var(--ease-standard);
}
.prompt:focus-within {
  border-color: var(--ring);
}
.prompt input {
  flex: 1;
  min-width: 0;
  height: 40px;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 16px;
}
.prompt input::placeholder {
  color: var(--muted-foreground);
}
.prompt-submit {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--glass);
  color: var(--foreground);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.prompt-submit:hover {
  background: var(--accent);
}
```

### Field & input

```html
<label class="field"><span class="field-label">Amount</span><input class="input" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error -->
```

```css
.field {
  display: grid;
  gap: 8px;
}
.field-label {
  font-family: var(--font-mono);
  font-size: var(--type-label-size);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.field-hint {
  font-size: 14px;
  color: var(--muted-foreground);
}
.field-error {
  font-size: 14px;
  color: var(--destructive);
}
.input {
  display: block;
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--input);
  border-radius: var(--radius-sm);
  background: var(--abyss);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 16px;
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard);
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.input:focus-visible {
  border-color: var(--ring);
}
.input[aria-invalid="true"] {
  border-color: var(--destructive);
}
.input:disabled {
  opacity: 0.45;
}
```

### Select

```html
<div class="select"><select class="input"><option>Conservative</option></select></div>
```

```css
.select {
  position: relative;
}
.select .input {
  padding-right: 44px;
  appearance: none;
  cursor: pointer;
}
.select::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 18px;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid var(--muted-foreground);
  border-bottom: 1.5px solid var(--muted-foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
```

### Tabs

```html
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">1Y</button>…</div>  <!-- mono, flat -->
```

```css
.tabs {
  display: inline-flex;
  gap: 2px;
}
.tab {
  height: 32px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.tab:hover {
  color: var(--foreground);
}
.tab[aria-selected="true"] {
  border-color: var(--glass-edge);
  background: var(--glass);
  color: var(--foreground);
}
.tab:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Badge

```html
<span class="badge" data-tone="success">On track</span>  <!-- mono caps with a tone dot; tones: neutral · success · warning · destructive · data -->
```

```css
.badge {
  --tone: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 26px;
  padding: 0 12px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
}
.badge::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--tone);
}
.badge[data-tone="success"] {
  --tone: var(--success);
}
.badge[data-tone="warning"] {
  --tone: var(--warning);
}
.badge[data-tone="destructive"] {
  --tone: var(--destructive);
}
.badge[data-tone="data"] {
  --tone: var(--chart-1);
}
```

### Navigation

```html
<nav class="nav-bar"><a class="nav-link" aria-current="page">Overview</a>…</nav>  <!-- the only glass in the system -->
```

```css
.nav-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  background: color-mix(in oklab, var(--background) 70%, transparent);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
}
.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.nav-link:hover {
  color: var(--foreground);
}
.nav-link[aria-current="page"] {
  border-color: var(--glass-edge);
  background: var(--glass);
  color: var(--foreground);
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Weekly digest</label>
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}
.switch input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}
.switch-track {
  position: relative;
  flex: none;
  width: 40px;
  height: 22px;
  border: 1px solid var(--input);
  border-radius: var(--radius-full);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 14px;
  height: 14px;
  border-radius: var(--radius-full);
  background: var(--muted-foreground);
  transition: transform var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.switch input:checked + .switch-track {
  background: var(--primary);
}
.switch input:checked + .switch-track::after {
  background: var(--primary-foreground);
  transform: translateX(18px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Table

```html
<div class="table-wrap"><table class="table"><thead><tr><th>Account</th><th class="num">Balance</th></tr></thead>…</table></div>  <!-- mono data -->
```

```css
.table-wrap {
  overflow-x: auto;
}
.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}
.table th {
  height: 40px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: var(--type-label-size);
  font-weight: 400;
  letter-spacing: var(--type-label-tracking);
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}
.table td {
  height: 60px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
}
.table tbody tr:hover td {
  background: color-mix(in oklab, var(--foreground) 4%, transparent);
}
.table .num {
  text-align: right;
}
```

### List row

```html
<ul class="list"><li class="list-row"><span class="icon-tile">…</span><span><b class="list-row-title">Rent</b><span class="list-row-meta">Dec 28</span></span><span class="amount">$3,200.00</span></li></ul>
```

```css
.list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}
.list-row:last-child {
  border-bottom: 0;
}
.list-row-title {
  display: block;
  font-weight: 400;
}
.list-row-meta {
  display: block;
  color: var(--muted-foreground);
  font-size: 14px;
}
.icon-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  color: var(--foreground);
}
```

### Amount

```html
<span class="amount">$12,480.22</span> · <span class="figure">$1,284,507</span>  <!-- amount = mono data · figure = serif hero · amount-in · amount-out · amount-down -->
```

```css
.amount {
  font-family: var(--font-mono);
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.figure {
  font-family: var(--font-figure);
  font-size: var(--type-figure-size);
  line-height: var(--type-figure-leading);
  font-weight: 300;
  letter-spacing: var(--type-figure-tracking);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.amount-in {
  color: var(--success);
}
.amount-out {
  color: var(--foreground);
}
.amount-down {
  color: var(--destructive);
}
```

### Stat

```html
<div class="stat"><span class="stat-label">Net worth</span><span class="stat-value">$1.28M</span><span class="stat-delta">+4.2% this quarter</span></div>
```

```css
.stat {
  display: grid;
  gap: 6px;
}
.stat-label {
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: var(--type-label-size);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
}
.stat-value {
  font-family: var(--font-display);
  font-size: var(--type-h2-size);
  line-height: 1;
  font-weight: 300;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: 12px;
}
.stat-delta[data-trend="up"] {
  color: var(--success);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="62" style="--value: 62%"><span class="progress-fill"></span></div>  <!-- a hairline, not a bar -->
```

```css
.progress {
  height: 4px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 12%, transparent);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  background: var(--foreground);
  transition: width var(--duration-slow) var(--ease-out);
}
.progress[data-tone="data"] .progress-fill {
  background: var(--chart-1);
}
```

### Border trace

```html
<svg class="trace" viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" pathLength="100" /></svg>  <!-- a 1px stroke that turns around a highlighted frame -->
```

```css
.trace {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.trace circle,
.trace rect {
  fill: none;
  stroke: var(--foreground);
  stroke-width: 1;
  stroke-dasharray: 18 82;
  animation: border-turn 6s linear infinite;
}
@keyframes border-turn {
  to {
    stroke-dashoffset: -100;
  }
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 900 240"><path class="chart-line" …/><path class="chart-forecast" …/></svg>  <!-- chart-grid · chart-axis · chart-area · chart-dot -->
```

```css
.chart {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.chart-grid {
  stroke: var(--border);
  stroke-width: 1;
}
.chart-axis {
  fill: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
}
.chart-line {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 1.5;
  stroke-linejoin: round;
}
.chart-forecast {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 1.5;
  stroke-dasharray: 4 6;
  opacity: 0.8;
}
.chart-area {
  fill: var(--chart-1);
  opacity: 0.08;
}
.chart-dot {
  fill: var(--background);
  stroke: var(--chart-1);
  stroke-width: 1.5;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><span class="badge" data-tone="warning">Heads up</span><p>…</p></div>  <!-- flat; the tone lives in the badge dot -->
```

```css
.alert {
  display: grid;
  gap: 10px;
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--muted);
}
.alert p {
  margin: 0;
  color: var(--muted-foreground);
}
.alert b {
  color: var(--foreground);
  font-weight: 400;
}
```

### Avatar

```html
<span class="avatar">JL</span>  <!-- avatar-lg -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: 12px;
}
.avatar-lg {
  width: 56px;
  height: 56px;
  font-size: 14px;
}
```

### Dialog

```html
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>  <!-- flat graphite, 30px -->
```

```css
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--overlay);
  opacity: 0;
  transition: opacity var(--duration-base) var(--ease-standard);
}
.dialog-overlay[hidden] {
  display: none;
}
.dialog-overlay.is-open {
  opacity: 1;
}
.dialog {
  width: min(520px, 100%);
  max-height: calc(100dvh - 48px);
  overflow: auto;
  padding: 40px;
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--card-foreground);
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Plan saved</div>  <!-- add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  z-index: 500;
  padding: 12px 18px;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transform: translateX(-50%);
  transition: opacity var(--duration-base) var(--ease-standard);
}
.toast.is-in {
  opacity: 1;
}
```

### Text link

```html
<a class="link" href="…">Read the methodology</a>
```

```css
.link {
  color: var(--foreground);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  transition: opacity var(--duration-fast) var(--ease-standard);
}
.link:hover {
  opacity: 0.7;
}
```

## 8. Data, imagery & iconography

**Money.** Hero balances in the serif at weight 300; every other number in uppercase Roboto Mono with tabular figures. Changes carry a sign; gains use `success`, losses `destructive`, on the figure only.

**Charts.** Thin lines in Cyan Signal (`chart-1`) on the dark canvas; forecasts dash. No area fills brighter than 10%, no gradients on charts.

**Imagery.** One atmospheric sky in the hero; product mockups on graphite. No illustrations or lifestyle photos.

**Icons.** Monoline 1.5px SVG in white or Ash. No emoji.

## 9. Do / Don't

**Do**

- Set display headlines in the serif at weight 300 with tight leading
- Use 8px radius for buttons and inputs, 16-30px for cards and tiles, full pills only for chips
- Reserve chromatic color for category tiles and data
- Keep white-on-black as the only primary action, with an arrow
- Differentiate surfaces by color step, not shadow

**Don't**

- Don't bold the display or break the three-voice system
- Don't add drop shadows to cards or decorative gradients to UI
- Don't use chromatic colors on text under 18px or as borders
- Don't set body text in pure white; use Ash
- Don't use Cyan Signal for large fills outside the forecasting tile

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Midnight Gallery, tokens.css
 * Local design library: designs/midnight-gallery
 * Based on Editorial wealth-advisor landing pages (https://dribbble.com/tags/fintech).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: dark.
 */
@import url("https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;1,6..72,300&family=Inter:wght@300;400;500&family=Roboto+Mono:wght@400;500&display=swap");

:root {
  --font-display: "Newsreader", "Lyon Display", Georgia, "Times New Roman", serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-figure: "Newsreader", "Lyon Display", Georgia, serif;
  --type-display-size: clamp(48px, 30.17px + 4.571vw, 96px);
  --type-display-leading: 0.9;
  --type-display-weight: 300;
  --type-display-tracking: -0.015em;
  --type-h1-size: clamp(42px, 27.89px + 3.619vw, 80px);
  --type-h1-leading: 1;
  --type-h1-weight: 300;
  --type-h1-tracking: -0.015em;
  --type-h2-size: clamp(30px, 27.03px + 0.762vw, 38px);
  --type-h2-leading: 0.95;
  --type-h2-weight: 300;
  --type-h2-tracking: -0.01em;
  --type-h3-size: 18px;
  --type-h3-leading: 1.5;
  --type-h3-weight: 300;
  --type-h3-tracking: 0em;
  --type-body-size: 16px;
  --type-body-leading: 1.5;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 14px;
  --type-small-leading: 1.67;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 11px;
  --type-label-leading: 2;
  --type-label-weight: 400;
  --type-label-tracking: 0.18em;
  --type-mono-size: 12px;
  --type-mono-leading: 2;
  --type-mono-weight: 500;
  --type-mono-tracking: 0.02em;
  --type-figure-size: clamp(44px, 33.6px + 2.667vw, 72px);
  --type-figure-leading: 0.95;
  --type-figure-weight: 300;
  --type-figure-tracking: -0.02em;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-15: 60px;
  --space-20: 80px;
  --space-25: 100px;
  --space-30: 120px;
  --radius: 16px;
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 30px;
  --radius-xl: 30px;
  --radius-full: 9999px;
  --duration-instant: 120ms;
  --duration-fast: 200ms;
  --duration-base: 320ms;
  --duration-slow: 900ms;
  --ease-standard: ease;
  --ease-out: cubic-bezier(0.455, 0.03, 0.515, 0.955);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 12px;
  --reveal-stagger: 120ms;
  --container-max: 1200px;
  --gutter: 24px;
  --section-y: 80px;
  --section-y-mobile: 48px;
  --measure: 60ch;
  --background: #F5F5F7;
  --foreground: #0F1011;
  --card: #FFFFFF;
  --card-foreground: #0F1011;
  --muted: #E9E9EC;
  --muted-foreground: #55565A;
  --primary: #0F1011;
  --primary-foreground: #FFFFFF;
  --secondary: #E9E9EC;
  --secondary-foreground: #0F1011;
  --accent: #DEDEE2;
  --accent-foreground: #0F1011;
  --border: rgba(15,16,17,0.1);
  --input: rgba(15,16,17,0.24);
  --ring: #0F1011;
  --destructive: #B42318;
  --destructive-foreground: #FFFFFF;
  --success: #0E7A55;
  --success-foreground: #FFFFFF;
  --warning: #F2C46B;
  --warning-foreground: #2A1D00;
  --chart-1: #007FA0;
  --chart-2: #5B55D6;
  --chart-3: #B3539F;
  --chart-4: #4A7DC0;
  --chart-5: #0F1011;
  --shadow-sm: 0 0 0 0 transparent;
  --shadow-md: 0 0 0 0 transparent;
  --shadow-lg: rgba(0,0,0,0.2) 0px 18px 20px 0px;
  --abyss: #ECECEF;
  --steel: #DEDEE2;
  --silver: #2E2E2E;
  --silver-foreground: #F5F5F7;
  --glass: rgba(255,255,255,0.6);
  --glass-edge: rgba(15,16,17,0.12);
  --tile-iris: #847DFF;
  --tile-cyan: #00B3DD;
  --tile-pale: #D1C9FF;
  --tile-deep: #4B49AA;
  --tile-orchid: #DD90D8;
  --tile-periwinkle: #90B8F0;
  --tile-ink: #0F1011;
  --sky-1: #131D27;
  --sky-2: #1A4788;
  --sky-3: #408AC1;
  --structure: #0F1011;
  --structure-foreground: #F5F5F7;
  --structure-muted: #9F9FA0;
  --overlay: rgba(15,16,17,0.3);
}

.dark {
  --background: #0F1011;
  --foreground: #F5F5F7;
  --card: #2E2E2E;
  --card-foreground: #F5F5F7;
  --muted: #1A1B1C;
  --muted-foreground: #9F9FA0;
  --primary: #FFFFFF;
  --primary-foreground: #000000;
  --secondary: #2E2E2E;
  --secondary-foreground: #F5F5F7;
  --accent: #3F4041;
  --accent-foreground: #FFFFFF;
  --border: rgba(255,255,255,0.1);
  --input: rgba(255,255,255,0.18);
  --ring: #FFFFFF;
  --destructive: #FF8A8A;
  --destructive-foreground: #1A0505;
  --success: #4FD1A1;
  --success-foreground: #04170D;
  --warning: #F2C46B;
  --warning-foreground: #2A1D00;
  --chart-1: #00B3DD;
  --chart-2: #847DFF;
  --chart-3: #DD90D8;
  --chart-4: #90B8F0;
  --chart-5: #F5F5F7;
  --shadow-sm: 0 0 0 0 transparent;
  --shadow-md: 0 0 0 0 transparent;
  --shadow-lg: rgba(0,0,0,0.2) 0px 18px 20px 0px;
  --abyss: #090A0B;
  --steel: #3F4041;
  --silver: #CACACA;
  --silver-foreground: #000000;
  --glass: rgba(255,255,255,0.1);
  --glass-edge: rgba(255,255,255,0.15);
  --tile-iris: #847DFF;
  --tile-cyan: #00B3DD;
  --tile-pale: #D1C9FF;
  --tile-deep: #4B49AA;
  --tile-orchid: #DD90D8;
  --tile-periwinkle: #90B8F0;
  --tile-ink: #0F1011;
  --sky-1: #131D27;
  --sky-2: #1A4788;
  --sky-3: #408AC1;
  --structure: #2E2E2E;
  --structure-foreground: #F5F5F7;
  --structure-muted: #9F9FA0;
  --overlay: rgba(0,0,0,0.6);
}

/* Tailwind v4: utilities like bg-primary, bg-structure, text-muted-foreground, font-heading, font-numeric, text-display, rounded-ui-lg, shadow-ui-md */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-structure: var(--structure);
  --color-structure-foreground: var(--structure-foreground);
  --color-structure-muted: var(--structure-muted);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --font-heading: var(--font-display);
  --font-body: var(--font-sans);
  --font-code: var(--font-mono);
  --font-numeric: var(--font-figure);
  --radius-ui-sm: var(--radius-sm);
  --radius-ui-md: var(--radius-md);
  --radius-ui-lg: var(--radius-lg);
  --radius-ui-xl: var(--radius-xl);
  --text-display: var(--type-display-size);
  --text-display--line-height: var(--type-display-leading);
  --text-display--letter-spacing: var(--type-display-tracking);
  --text-display--font-weight: var(--type-display-weight);
  --text-h1: var(--type-h1-size);
  --text-h1--line-height: var(--type-h1-leading);
  --text-h1--letter-spacing: var(--type-h1-tracking);
  --text-h1--font-weight: var(--type-h1-weight);
  --text-h2: var(--type-h2-size);
  --text-h2--line-height: var(--type-h2-leading);
  --text-h2--letter-spacing: var(--type-h2-tracking);
  --text-h2--font-weight: var(--type-h2-weight);
  --text-h3: var(--type-h3-size);
  --text-h3--line-height: var(--type-h3-leading);
  --text-h3--letter-spacing: var(--type-h3-tracking);
  --text-h3--font-weight: var(--type-h3-weight);
  --text-body: var(--type-body-size);
  --text-body--line-height: var(--type-body-leading);
  --text-body--letter-spacing: var(--type-body-tracking);
  --text-body--font-weight: var(--type-body-weight);
  --text-small: var(--type-small-size);
  --text-small--line-height: var(--type-small-leading);
  --text-small--letter-spacing: var(--type-small-tracking);
  --text-small--font-weight: var(--type-small-weight);
  --text-label: var(--type-label-size);
  --text-label--line-height: var(--type-label-leading);
  --text-label--letter-spacing: var(--type-label-tracking);
  --text-label--font-weight: var(--type-label-weight);
  --text-mono: var(--type-mono-size);
  --text-mono--line-height: var(--type-mono-leading);
  --text-mono--letter-spacing: var(--type-mono-tracking);
  --text-mono--font-weight: var(--type-mono-weight);
  --text-figure: var(--type-figure-size);
  --text-figure--line-height: var(--type-figure-leading);
  --text-figure--letter-spacing: var(--type-figure-tracking);
  --text-figure--font-weight: var(--type-figure-weight);
  --shadow-ui-sm: var(--shadow-sm);
  --shadow-ui-md: var(--shadow-md);
  --shadow-ui-lg: var(--shadow-lg);
}

@layer base {
  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
    font-size: var(--type-body-size);
    line-height: var(--type-body-leading);
    font-weight: var(--type-body-weight);
    letter-spacing: var(--type-body-tracking);
    -webkit-font-smoothing: antialiased;
  }
  .type-display {
    font-family: var(--font-display);
    font-size: var(--type-display-size);
    line-height: var(--type-display-leading);
    font-weight: var(--type-display-weight);
    letter-spacing: var(--type-display-tracking);
  }
  .type-h1 {
    font-family: var(--font-display);
    font-size: var(--type-h1-size);
    line-height: var(--type-h1-leading);
    font-weight: var(--type-h1-weight);
    letter-spacing: var(--type-h1-tracking);
  }
  .type-h2 {
    font-family: var(--font-display);
    font-size: var(--type-h2-size);
    line-height: var(--type-h2-leading);
    font-weight: var(--type-h2-weight);
    letter-spacing: var(--type-h2-tracking);
  }
  .type-h3 {
    font-family: var(--font-sans);
    font-size: var(--type-h3-size);
    line-height: var(--type-h3-leading);
    font-weight: var(--type-h3-weight);
    letter-spacing: var(--type-h3-tracking);
  }
  .type-body {
    font-family: var(--font-sans);
    font-size: var(--type-body-size);
    line-height: var(--type-body-leading);
    font-weight: var(--type-body-weight);
    letter-spacing: var(--type-body-tracking);
  }
  .type-small {
    font-family: var(--font-sans);
    font-size: var(--type-small-size);
    line-height: var(--type-small-leading);
    font-weight: var(--type-small-weight);
    letter-spacing: var(--type-small-tracking);
  }
  .type-label {
    font-family: var(--font-mono);
    font-size: var(--type-label-size);
    line-height: var(--type-label-leading);
    font-weight: var(--type-label-weight);
    letter-spacing: var(--type-label-tracking);
    text-transform: uppercase;
  }
  .type-mono {
    font-family: var(--font-mono);
    font-size: var(--type-mono-size);
    line-height: var(--type-mono-leading);
    font-weight: var(--type-mono-weight);
    letter-spacing: var(--type-mono-tracking);
    text-transform: uppercase;
  }
  .type-figure {
    font-family: var(--font-figure);
    font-size: var(--type-figure-size);
    line-height: var(--type-figure-leading);
    font-weight: var(--type-figure-weight);
    letter-spacing: var(--type-figure-tracking);
    font-variant-numeric: tabular-nums;
  }
  h1 {
    font-family: var(--font-display);
    font-size: var(--type-h1-size);
    line-height: var(--type-h1-leading);
    font-weight: var(--type-h1-weight);
    letter-spacing: var(--type-h1-tracking);
  }
  h2 {
    font-family: var(--font-display);
    font-size: var(--type-h2-size);
    line-height: var(--type-h2-leading);
    font-weight: var(--type-h2-weight);
    letter-spacing: var(--type-h2-tracking);
  }
  h3 {
    font-family: var(--font-sans);
    font-size: var(--type-h3-size);
    line-height: var(--type-h3-leading);
    font-weight: var(--type-h3-weight);
    letter-spacing: var(--type-h3-tracking);
  }
  code, kbd, samp, pre {
    font-family: var(--font-mono);
  }
  ::selection {
    background: var(--structure);
    color: var(--structure-foreground);
  }
  .container {
    width: 100%;
    max-width: var(--container-max);
    margin-inline: auto;
    padding-inline: var(--gutter);
  }
  .section {
    padding-block: var(--section-y);
  }
  .prose {
    max-width: var(--measure);
  }
  .reveal {
    opacity: 0;
    transform: translateY(var(--reveal-distance));
    transition: opacity var(--duration-slow) var(--ease-out), transform var(--duration-slow) var(--ease-out);
    transition-delay: calc(var(--reveal-index, 0) * var(--reveal-stagger));
  }
  .reveal.is-in {
    opacity: 1;
    transform: none;
  }
  @media (max-width: 720px) {
    .section { padding-block: var(--section-y-mobile); }
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal { opacity: 1; transform: none; transition: none; }
    *, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; animation-iteration-count: 1 !important; }
  }
}
```

Tailwind v3:

```js
// tailwind.config.js, Tailwind v3 (v4 users: the @theme block in tokens.css does this)
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "background": "var(--background)",
        "foreground": "var(--foreground)",
        "card": { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
        "muted": { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
        "primary": { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
        "secondary": { DEFAULT: "var(--secondary)", foreground: "var(--secondary-foreground)" },
        "accent": { DEFAULT: "var(--accent)", foreground: "var(--accent-foreground)" },
        "border": "var(--border)",
        "input": "var(--input)",
        "ring": "var(--ring)",
        "destructive": { DEFAULT: "var(--destructive)", foreground: "var(--destructive-foreground)" },
        "success": { DEFAULT: "var(--success)", foreground: "var(--success-foreground)" },
        "warning": { DEFAULT: "var(--warning)", foreground: "var(--warning-foreground)" },
        "structure": { DEFAULT: "var(--structure)", foreground: "var(--structure-foreground)", muted: "var(--structure-muted)" },
        chart: { 1: "var(--chart-1)", 2: "var(--chart-2)", 3: "var(--chart-3)", 4: "var(--chart-4)", 5: "var(--chart-5)" },
      },
      fontFamily: { heading: ["var(--font-display)"], body: ["var(--font-sans)"], code: ["var(--font-mono)"], numeric: ["var(--font-figure)"] },
      borderRadius: { "ui-sm": "var(--radius-sm)", "ui-md": "var(--radius-md)", "ui-lg": "var(--radius-lg)", "ui-xl": "var(--radius-xl)" },
      boxShadow: { "ui-sm": "var(--shadow-sm)", "ui-md": "var(--shadow-md)", "ui-lg": "var(--shadow-lg)" },
      transitionDuration: { instant: "var(--duration-instant)", fast: "var(--duration-fast)", base: "var(--duration-base)", slow: "var(--duration-slow)" },
      transitionTimingFunction: { standard: "var(--ease-standard)", out: "var(--ease-out)", in: "var(--ease-in)" },
      maxWidth: { container: "var(--container-max)", measure: "var(--measure)" },
    },
  },
};
```

Dependencies: none. Icons are inline Lucide SVG paths; use `lucide` or `lucide-react` if you prefer a package.
