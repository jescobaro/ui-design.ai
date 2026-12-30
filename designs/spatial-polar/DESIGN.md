---
name: "Spatial Polar"
slug: "spatial-polar"
schema: "freedesignmd/v2"
description: "Spatial UI rebuilt on the Aurora Polar definition: glacier-tinted glass windows and ornaments floating over a snowy fjord, Plus Jakarta Sans balances, generous 24/48/72px corners, gaze light and depth, and a single racing-red action per window. Built for household budgets, shared bills and family savings."
family: "Spatial UI"
edition: "Polar"
based_on: "Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted, with Aurora Polar"
based_on_url: "https://designmd.app/library/spatial-ui-visionos"
aesthetic: "glass"
industry: "finance"
tags: ["household", "family", "budget", "bills", "spatial", "visionos", "60-30-10", "light"]
default_mode: "light"
created: "2026-12-11"
order: 2
demo: "Hemmly, shared household finances"
i18n:
  es:
    description: "Spatial UI reconstruido sobre la definición de Aurora Polar: ventanas y ornamentos de vidrio teñido de glaciar flotando sobre un fiordo nevado, saldos en Plus Jakarta Sans, esquinas generosas de 24/48/72 px, luz de mirada y profundidad, y una sola acción rojo racing por ventana. Pensado para presupuestos del hogar, facturas compartidas y ahorros familiares."
    demo: "Hemmly, finanzas compartidas del hogar"
palette:
  - { role: dominant, share: 60, name: "Polar White", hex: "#F1F3F4" }
  - { role: secondary, share: 30, name: "Glacier Blue", hex: "#9CC6E0" }
  - { role: accent, share: 10, name: "Racing Red", hex: "#E4002B" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Figtree"
  mono: "DM Mono"
  figure: "Plus Jakarta Sans"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#F1F3F4"
    foreground: "#13212D"
    card: "#FFFFFF"
    cardForeground: "#13212D"
    muted: "#E4ECF1"
    mutedForeground: "#4B5E6D"
    primary: "#E4002B"
    primaryForeground: "#FFFFFF"
    secondary: "#DDEAF2"
    secondaryForeground: "#13212D"
    accent: "#E3EFF6"
    accentForeground: "#0F3C5A"
    border: "rgba(19,33,45,0.1)"
    input: "rgba(19,33,45,0.3)"
    ring: "#2C6F99"
    destructive: "#B0001F"
    destructiveForeground: "#FFFFFF"
    success: "#17775A"
    successForeground: "#FFFFFF"
    warning: "#F3C969"
    warningForeground: "#2A1D00"
  dark:
    background: "#0A131B"
    foreground: "#E9F1F7"
    card: "#111E29"
    cardForeground: "#E9F1F7"
    muted: "#172633"
    mutedForeground: "#C4D6E3"
    primary: "#E4002B"
    primaryForeground: "#FFFFFF"
    secondary: "#1A2C3A"
    secondaryForeground: "#E4EEF5"
    accent: "#183243"
    accentForeground: "#CBE5F5"
    border: "rgba(233,241,247,0.12)"
    input: "rgba(233,241,247,0.24)"
    ring: "#9CC6E0"
    destructive: "#FF7A8C"
    destructiveForeground: "#1A0509"
    success: "#5ED1A5"
    successForeground: "#03170F"
    warning: "#F3C969"
    warningForeground: "#2A1D00"
chart:
  light: ["#2C6F99", "#9CC6E0", "#13212D", "#5E93B7", "#E4002B"]
  dark: ["#9CC6E0", "#5B9CC8", "#E9F1F7", "#3B7CA6", "#E4002B"]
type:
  display: { font: display, size: 60, size_mobile: 38, leading: 1.06, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 36, size_mobile: 28, leading: 1.12, weight: 700, tracking: "-0.025em" }
  h2: { font: display, size: 24, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.6, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.3, weight: 600, tracking: "0.06em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 52, size_mobile: 36, leading: 1.04, weight: 700, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "12px", md: "24px", lg: "48px", xl: "72px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(19,45,70,0.06)"
    md: "0 2px 12px rgba(36,92,135,0.08), 0 1px 1px rgba(19,45,70,0.04)"
    lg: "0 40px 100px -30px rgba(36,92,135,0.4), 0 2px 12px rgba(36,92,135,0.08)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.35)"
    md: "0 2px 12px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04)"
    lg: "0 50px 120px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(156,198,224,0.08)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 540, slow: 800 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)", spring: "cubic-bezier(0.34, 1.25, 0.64, 1)" }
  reveal: { distance_px: 16, stagger_ms: 120 }
layout: { max_width: 1280, columns: 12, gutter: 24, section_y: 128, section_y_mobile: 64, measure: "72ch" }
extras:
  glass: { light: "rgba(240,247,251,0.62)", dark: "rgba(60,100,130,0.3)" }
  glass-edge: { light: "rgba(255,255,255,0.9)", dark: "rgba(156,198,224,0.2)" }
  platter: { light: "rgba(255,255,255,0.6)", dark: "rgba(156,198,224,0.08)" }
  gaze-light: { light: "rgba(255,255,255,0.85)", dark: "rgba(156,198,224,0.16)" }
  active: { light: "#2C6F99", dark: "#9CC6E0" }
  env-sky: { light: "#BFD8EA", dark: "#0A131B" }
  env-horizon: { light: "#F1F3F4", dark: "#173B54" }
  env-ground: { light: "#9FBFD6", dark: "#050B11" }
  structure: { light: "#9CC6E0", dark: "#24577A" }
  structure-foreground: { light: "#0D2131", dark: "#F1F7FB" }
  structure-muted: { light: "#2F4B60", dark: "#C4DCEC" }
  overlay: { light: "rgba(13,33,49,0.22)", dark: "rgba(2,6,10,0.5)" }
---

# Spatial Polar, DESIGN.md

> Spatial UI rebuilt on the Aurora Polar definition: glacier-tinted glass windows and ornaments floating over a snowy fjord, Plus Jakarta Sans balances, generous 24/48/72px corners, gaze light and depth, and a single racing-red action per window. Built for household budgets, shared bills and family savings.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/spatial-polar/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Spatial Polar puts Aurora Polar into a room. The environment is a snowy fjord by day (polar white haze, glacier mountains) and a glacier-lit polar night in dark mode; the product floats in it as glacier-tinted glass windows with 48px corners, ornaments for navigation and toolbars, and platters one step brighter inside. Glacier blue (`#9CC6E0`) marks everything active, from the selected ornament to the segmented pill. Racing red (`#E4002B`) appears once per window: the prominent button, or the bill that is due tomorrow. Balances use Plus Jakarta Sans; depth and gaze light make it feel like a calm home dashboard you could walk around.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (household and family finances) · Default mode: light
- Edition: Polar, “Windows over a fjord” · Based on [Spatial UI (VisionOS)](https://designmd.app/library/spatial-ui-visionos) by designmd.app ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted, with Aurora Polar
- Type: Plus Jakarta Sans (display) · Figtree (body) · DM Mono (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Polar White `#F1F3F4` · Glacier Blue `#9CC6E0` · Racing Red `#E4002B`
- Brand color (`primary`): `#E4002B` light · `#E4002B` dark, on primary, text is `#FFFFFF` / `#FFFFFF`
- Corners: 12px / 24px / 48px / 72px · Container 1280px · Base motion 540ms
- Demo: Hemmly, shared household finances

**Signature moves**

- A fjord environment with snow haze: `--env-sky` → `--env-horizon` → `--env-ground` mountains; never red.
- Glacier glass windows: 62% tinted glass, blur(40px), 48px corners, a grabber below.
- Ornaments carry navigation; the active item is a glacier disc, not red.
- One racing-red prominent button per window; everything else is glass, outline or ghost.
- Gaze light and up to 3° tilt toward the pointer; side windows recede with a 6° turn.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Polar White | `#F1F3F4` | `background`, `--env-*`, `--glass` | The snowy environment and the frosted windows |
| 30% | Glacier Blue | `#9CC6E0` | `--structure`, `--active`, `chart-1…4` | Active ornament items, the segmented pill, platters, charts |
| 10% | Racing Red | `#E4002B` | `primary`, `chart-5` | The one prominent button per window, the bill that is due |

- `primary` is racing red; selection and focus use glacier (`--structure`, `--active`, `ring`).
- Red never sets text; on the light environment it reaches only 4.35:1.
- Check text on glass against the glass composited over the brightest snow and the darkest mountain, not only `background`.
- Dark mode lightens muted text to `#C4D6E3` so it holds 4.5:1 on platters over the night glow.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#F1F3F4` |  | The environment base: the 60%. Always layered with the `--env-*` fjord, never flat |
| `foreground` | `--foreground` | `#13212D` | 14.70:1 on background | Body text and headings on background |
| `card` | `--card` | `#FFFFFF` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#13212D` | 16.37:1 on card | Text on card |
| `muted` | `--muted` | `#E4ECF1` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#4B5E6D` | 5.63:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#E4002B` |  | Racing red, the 10%: the one prominent button per window (Pay bills, Add expense). |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.85:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#DDEAF2` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#13212D` | 13.35:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#E3EFF6` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#0F3C5A` | 9.89:1 on accent | Text on accent |
| `border` | `--border` | `rgba(19,33,45,0.1)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(19,33,45,0.3)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#2C6F99` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#B0001F` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 7.33:1 on destructive | Text on destructive |
| `success` | `--success` | `#17775A` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.49:1 on success | Text on success |
| `warning` | `--warning` | `#F3C969` |  | Soft amber for nudges: a budget nearly spent, a bill without autopay |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#2C6F99` `#9CC6E0` `#13212D` `#5E93B7` `#E4002B` | | Data series, in this order; `chart-5` is racing red and marks one point only |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#0A131B` |  | The environment base: the 60%. Always layered with the `--env-*` fjord, never flat |
| `foreground` | `--foreground` | `#E9F1F7` | 16.39:1 on background | Body text and headings on background |
| `card` | `--card` | `#111E29` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#E9F1F7` | 14.81:1 on card | Text on card |
| `muted` | `--muted` | `#172633` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#C4D6E3` | 10.34:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#E4002B` |  | Racing red, the 10%: the one prominent button per window (Pay bills, Add expense). |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.85:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#1A2C3A` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#E4EEF5` | 12.18:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#183243` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#CBE5F5` | 10.19:1 on accent | Text on accent |
| `border` | `--border` | `rgba(233,241,247,0.12)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(233,241,247,0.24)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#9CC6E0` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#FF7A8C` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#1A0509` | 7.87:1 on destructive | Text on destructive |
| `success` | `--success` | `#5ED1A5` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#03170F` | 9.83:1 on success | Text on success |
| `warning` | `--warning` | `#F3C969` |  | Soft amber for nudges: a budget nearly spent, a bill without autopay |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#9CC6E0` `#5B9CC8` `#E9F1F7` `#3B7CA6` `#E4002B` | | Data series, in this order; `chart-5` is racing red and marks one point only |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--glass` | `rgba(240,247,251,0.62)` | `rgba(60,100,130,0.3)` | Glacier-tinted window material; pair with blur(40px) saturate(180%). |
| `--glass-edge` | `rgba(255,255,255,0.9)` | `rgba(156,198,224,0.2)` | 1px window edge with a brighter top highlight. |
| `--platter` | `rgba(255,255,255,0.6)` | `rgba(156,198,224,0.08)` | Cards inside a window (one level brighter than the glass). |
| `--gaze-light` | `rgba(255,255,255,0.85)` | `rgba(156,198,224,0.16)` | Radial highlight that follows the pointer on gaze targets. |
| `--active` | `#2C6F99` | `#9CC6E0` | Selected state: chart dot, active ring, link underline. |
| `--env-sky` | `#BFD8EA` | `#0A131B` | Environment, top of the sky. |
| `--env-horizon` | `#F1F3F4` | `#173B54` | Environment, horizon haze (polar white by day, glacier night glow). |
| `--env-ground` | `#9FBFD6` | `#050B11` | Environment, fjord mountains and snowfield shadow. |
| `--structure` | `#9CC6E0` | `#24577A` | The 30% as a solid surface: active ornament item, segmented pill, pressed chips. |
| `--structure-foreground` | `#0D2131` | `#F1F7FB` | Text and icons on structure. |
| `--structure-muted` | `#2F4B60` | `#C4DCEC` | Secondary text on structure. |
| `--overlay` | `rgba(13,33,49,0.22)` | `rgba(2,6,10,0.5)` | Dims the environment behind a modal window. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Plus Jakarta Sans | 38px → 60px | 1.06 | 700 | -0.03em | – | `.type-display` |
| `h1` | Plus Jakarta Sans | 28px → 36px | 1.12 | 700 | -0.025em | – | `.type-h1` |
| `h2` | Plus Jakarta Sans | 21px → 24px | 1.25 | 600 | -0.015em | – | `.type-h2` |
| `h3` | Plus Jakarta Sans | 18px | 1.4 | 600 | -0.005em | – | `.type-h3` |
| `body` | Figtree | 16px | 1.6 | 400 | 0em | – | `.type-body` |
| `small` | Figtree | 14px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | Figtree | 12px | 1.3 | 600 | 0.06em | uppercase | `.type-label` |
| `mono` | DM Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | Plus Jakarta Sans | 36px → 52px | 1.04 | 700 | -0.03em | – | `.type-figure` |

- `h1`–`h3` map to their roles; `display` is for one hero balance per view.
- `figure` sets balances in Plus Jakarta Sans 700 with tabular figures.
- `label` is uppercase Figtree 600 with 0.06em tracking.
- Body text stops at 72ch.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-28` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 112 |

- The environment is fixed and full-bleed; content always sits in a window or ornament.
- Main window up to 1080px; side windows 320-360px with 32px of air.
- Ornaments float 16px outside the edge they belong to; toolbars overlap the bottom edge of their window.
- Below 1080px side windows stack without tilt; below 768px the tab ornament becomes a bottom pill.
- z-index contract: environment 0, windows 1-10, ornaments 100, overlay 200, modal window 300, toast 500.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 12px | chips, badges, small tiles |
| `--radius-md` | 24px | buttons, inputs, platters (spec `rounded.sm`) |
| `--radius-lg` | 48px | windows (spec `rounded.md`) |
| `--radius-xl` | 72px | volumes and hero surfaces (spec `rounded.lg`) |
| `--radius-full` | 9999px | ornaments, avatars, segmented pills, grabbers |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 2px rgba(19,45,70,0.06)` |
| `--shadow-md` | light | `0 2px 12px rgba(36,92,135,0.08), 0 1px 1px rgba(19,45,70,0.04)` |
| `--shadow-lg` | light | `0 40px 100px -30px rgba(36,92,135,0.4), 0 2px 12px rgba(36,92,135,0.08)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.35)` |
| `--shadow-md` | dark | `0 2px 12px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04)` |
| `--shadow-lg` | dark | `0 50px 120px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(156,198,224,0.08)` |

`sm` = chips and pills · `md` = platters · `lg` = windows. Depth also comes from blur, scale and tilt.

## 6. Motion

**Calm and physical.** Windows enter by fading and rising 16px over 540ms with 120ms stagger. Gaze hovers scale to 1.03 over 200ms. Tilt follows the pointer and never exceeds 3°.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback, toggles |
| `--duration-fast` | 200ms | gaze hover (scale 1.03), focus |
| `--duration-base` | 540ms | windows entering, tabs, segmented pills |
| `--duration-slow` | 800ms | window placement, dialogs and the environment shift |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |
| `--ease-spring` | `cubic-bezier(0.34, 1.25, 0.64, 1)` | morphs, presses and window moves |

- Reveal (`.reveal` → `.reveal.is-in`): rise 16px and fade over `--duration-base`; siblings stagger by 120ms.
- Only transform and opacity animate.
- `prefers-reduced-motion: reduce` → no tilt, no scale; reveals show immediately.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Environment

```html
<div class="environment" aria-hidden="true"><span></span><span></span></div>  <!-- first child of <body>: the room, never a flat background -->
```

```css
.environment {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(60% 40% at 70% 58%, color-mix(in oklab, var(--env-horizon) 70%, transparent), transparent 70%),
    linear-gradient(180deg, var(--env-sky) 0%, var(--env-horizon) 62%, var(--env-ground) 100%);
}
.environment::before {
  content: "";
  position: absolute;
  top: 12%;
  right: 18%;
  width: 120px;
  height: 120px;
  border-radius: var(--radius-full);
  background: radial-gradient(circle, color-mix(in oklab, var(--env-horizon) 40%, white), transparent 70%);
  filter: blur(6px);
  opacity: 0.8;
}
.environment span {
  position: absolute;
  left: -5%;
  right: -5%;
  bottom: 0;
  background: var(--env-ground);
  filter: blur(1.5px);
}
.environment span:nth-child(1) {
  height: 46%;
  opacity: 0.55;
  clip-path: polygon(0 62%, 9% 38%, 18% 52%, 30% 22%, 41% 46%, 52% 30%, 63% 50%, 74% 18%, 86% 44%, 100% 28%, 100% 100%, 0 100%);
}
.environment span:nth-child(2) {
  height: 30%;
  clip-path: polygon(0 52%, 12% 30%, 24% 58%, 37% 36%, 50% 62%, 64% 34%, 78% 56%, 90% 38%, 100% 50%, 100% 100%, 0 100%);
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chart" /></svg>  <!-- Lucide paths · icon-sm -->
```

```css
.icon {
  width: 22px;
  height: 22px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.icon-sm {
  width: 18px;
  height: 18px;
}
```

### Window

```html
<div class="scene"><section class="window"><header class="window-bar">…</header>…</section><span class="window-grabber"></span></div>  <!-- window-side for a receded secondary window -->
```

```css
.scene {
  perspective: 1600px;
}
.window {
  position: relative;
  background: var(--glass);
  color: var(--foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-lg);
  box-shadow: inset 0 1px 0 var(--glass-edge), var(--shadow-lg);
  padding: 32px;
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  transition: transform var(--duration-slow) var(--ease-out);
}
.window-side {
  transform: scale(0.96) rotateY(-6deg);
  transform-origin: left center;
}
.window-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}
.window-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h1-size);
  line-height: var(--type-h1-leading);
  font-weight: var(--type-h1-weight);
  letter-spacing: var(--type-h1-tracking);
}
.window-grabber {
  display: block;
  width: 120px;
  height: 6px;
  margin: 14px auto 0;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 45%, transparent);
}
```

### Ornament

```html
<nav class="ornament ornament-vertical"><a class="ornament-item" aria-current="page" aria-label="Net worth">…</a>…</nav>  <!-- floats outside its window -->
```

```css
.ornament {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--glass);
  box-shadow: inset 0 1px 0 var(--glass-edge), var(--shadow-lg);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
}
.ornament-vertical {
  flex-direction: column;
}
.ornament-item {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-spring);
}
.ornament-item:hover {
  background: var(--gaze-light);
  transform: scale(1.06);
}
.ornament-item[aria-current="page"],
.ornament-item[aria-pressed="true"] {
  background: var(--structure);
  color: var(--structure-foreground);
}
.ornament-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Platter

```html
<article class="card gaze"><header class="card-header"><h3 class="card-title">Investments</h3></header>…</article>  <!-- a card inside a window -->
```

```css
.card {
  position: relative;
  background: var(--platter);
  color: var(--foreground);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: var(--shadow-md);
  transition: transform var(--duration-fast) var(--ease-spring), background-color var(--duration-fast) var(--ease-standard);
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.card-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h3-size);
  line-height: var(--type-h3-leading);
  font-weight: var(--type-h3-weight);
  letter-spacing: var(--type-h3-tracking);
}
```

### Gaze hover

```html
<article class="card gaze">…</article>  <!-- set --mx/--my from pointermove; lights up and grows 3% -->
```

```css
.gaze {
  isolation: isolate;
  overflow: hidden;
}
.gaze::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), var(--gaze-light), transparent 70%);
  opacity: 0;
  transition: opacity var(--duration-fast) var(--ease-standard);
}
.gaze:hover {
  transform: scale(1.03);
}
.gaze:hover::after {
  opacity: 1;
}
```

### Structure surface

```html
<aside class="surface-structure">…</aside>  <!-- solid fallback for windows and ornaments when blur is unavailable -->
```

```css
.surface-structure {
  --foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-muted);
  background: var(--structure);
  color: var(--structure-foreground);
}
```

### Button

```html
<button class="btn btn-primary">Add account</button>  <!-- btn-secondary (outline) · btn-glass · btn-ghost · btn-sm · btn-icon · btn-block -->
```

```css
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 22px;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  border-radius: var(--radius-md);
  border: 1.5px solid transparent;
  background: transparent;
  color: var(--foreground);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-spring);
}
.btn .icon {
  width: 18px;
  height: 18px;
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 92%, black);
  box-shadow: var(--shadow-lg);
  transform: translateY(-1px);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(1px);
}
.btn-secondary {
  border-color: var(--input);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--gaze-light);
}
.btn-glass {
  background: var(--platter);
}
.btn-glass:hover:not(:disabled) {
  background: var(--gaze-light);
  transform: scale(1.03);
}
.btn-ghost {
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--gaze-light);
  color: var(--foreground);
}
.btn-sm {
  height: 38px;
  padding: 0 16px;
  font-size: 14px;
}
.btn-icon {
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: var(--radius-full);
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

### Field & input

```html
<label class="field"><span class="field-label">Monthly contribution</span><input class="input" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error -->
```

```css
.field {
  display: grid;
  gap: 8px;
}
.field-label {
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.field-hint {
  font-size: 13px;
  color: var(--muted-foreground);
}
.field-error {
  font-size: 13px;
  font-weight: 500;
  color: var(--destructive);
}
.input {
  display: block;
  width: 100%;
  height: 48px;
  padding: 0 20px;
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--foreground);
  background: var(--platter);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.input:hover:not(:disabled) {
  background: var(--gaze-light);
}
.input:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.input[aria-invalid="true"] {
  border-color: var(--destructive);
}
.input:disabled {
  opacity: 0.5;
}
```

### Select

```html
<div class="select"><select class="input"><option>Moderate</option></select></div>
```

```css
.select {
  position: relative;
}
.select .input {
  padding-right: 48px;
  appearance: none;
  cursor: pointer;
}
.select::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 22px;
  width: 7px;
  height: 7px;
  border-right: 1.75px solid var(--muted-foreground);
  border-bottom: 1.75px solid var(--muted-foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
```

### Segmented control

```html
<div class="segmented" role="tablist" style="--count: 4; --index: 2"><button class="segment" role="tab" aria-selected="true">1Y</button>…</div>
```

```css
.segmented {
  position: relative;
  display: inline-grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: 4px;
  border-radius: var(--radius-full);
  background: var(--platter);
}
.segmented::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / var(--count, 2));
  border-radius: var(--radius-full);
  background: var(--structure);
  transform: translateX(calc(var(--index, 0) * 100%));
  transition: transform var(--duration-base) var(--ease-spring);
}
.segment {
  position: relative;
  z-index: 1;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  transition: color var(--duration-fast) var(--ease-standard);
}
.segment[aria-selected="true"] {
  color: var(--structure-foreground);
  font-weight: 600;
}
.segment:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Badge

```html
<span class="badge badge-soft" data-tone="success">On track</span>  <!-- badge-solid · badge-outline; tones: neutral (default) · active · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--foreground);
  --tone-foreground: var(--background);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}
.badge[data-tone="active"] {
  --tone: var(--active);
  --tone-foreground: var(--card);
}
.badge[data-tone="accent"] {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
}
.badge[data-tone="success"] {
  --tone: var(--success);
  --tone-foreground: var(--success-foreground);
}
.badge[data-tone="warning"] {
  --tone: var(--warning);
  --tone-foreground: var(--warning-foreground);
}
.badge[data-tone="destructive"] {
  --tone: var(--destructive);
  --tone-foreground: var(--destructive-foreground);
}
.badge-solid {
  background: var(--tone);
  color: var(--tone-foreground);
}
.badge-soft {
  background: color-mix(in oklab, var(--tone) 16%, transparent);
  color: var(--foreground);
}
.badge-outline {
  border: 1px solid var(--border);
  color: var(--foreground);
}
```

### Chip

```html
<button class="chip" aria-pressed="true">Index funds</button>
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--platter);
  color: var(--foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-spring);
}
.chip:hover {
  background: var(--gaze-light);
  transform: scale(1.03);
}
.chip[aria-pressed="true"] {
  background: var(--structure);
  color: var(--structure-foreground);
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Auto-invest</label>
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
  width: 50px;
  height: 30px;
  border-radius: var(--radius-full);
  background: var(--input);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-base) var(--ease-spring);
}
.switch input:checked + .switch-track {
  background: var(--foreground);
}
.switch input:checked + .switch-track::after {
  transform: translateX(20px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### List row

```html
<ul class="list"><li class="list-row gaze"><span class="icon-tile">…</span><span><b class="list-row-title">Brokerage</b><span class="list-row-meta">Updated 2 min ago</span></span><span class="amount">$842,300</span></li></ul>
```

```css
.list {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.list-row {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: var(--platter);
  transition: transform var(--duration-fast) var(--ease-spring);
}
.list-row-title {
  display: block;
  overflow: hidden;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.list-row-meta {
  display: block;
  font-size: 13px;
  color: var(--muted-foreground);
}
.icon-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--platter);
  color: var(--foreground);
}
.icon-tile .icon {
  width: 20px;
  height: 20px;
}
```

### Amount

```html
<span class="amount">$2,418,960<span class="amount-minor">.00</span></span>  <!-- amount-in · amount-out · amount-pending -->
```

```css
.amount {
  font-family: var(--font-figure);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.amount-minor {
  font-size: 0.55em;
  font-weight: 500;
  color: var(--muted-foreground);
}
.amount-in {
  color: var(--success);
}
.amount-out {
  color: var(--foreground);
}
.amount-pending {
  color: var(--muted-foreground);
}
```

### Stat

```html
<div class="stat"><span class="stat-label">Net worth</span><span class="stat-value">$2.42M</span><span class="stat-delta" data-trend="up">+$48,210 this year</span></div>
```

```css
.stat {
  display: grid;
  gap: 4px;
}
.stat-label {
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.stat-value {
  font-family: var(--font-figure);
  font-size: var(--type-h2-size);
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.stat-delta[data-trend="up"] {
  color: var(--success);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="62" style="--value: 62%"><span class="progress-fill"></span></div>  <!-- data-tone: warning · success -->
```

```css
.progress {
  height: 8px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--platter);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: var(--chart-1);
  transition: width var(--duration-slow) var(--ease-out);
}
.progress[data-tone="warning"] .progress-fill {
  background: var(--warning);
}
.progress[data-tone="success"] .progress-fill {
  background: var(--success);
}
```

### Ring

```html
<svg class="ring" viewBox="0 0 120 120" style="--value: 62"><circle class="ring-track" cx="60" cy="60" r="50" /><circle class="ring-fill" cx="60" cy="60" r="50" pathLength="100" /></svg>
```

```css
.ring {
  width: 112px;
  height: 112px;
  transform: rotate(-90deg);
}
.ring circle {
  fill: none;
  stroke-width: 12;
}
.ring-track {
  stroke: var(--platter);
}
.ring-fill {
  stroke: var(--chart-1);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--value, 0));
  transition: stroke-dashoffset var(--duration-slow) var(--ease-out);
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 900 260"><path class="chart-area" …/><path class="chart-line" …/><circle class="chart-dot" …/></svg>  <!-- chart-grid · chart-axis · chart-bar -->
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
  font-family: var(--font-sans);
  font-size: 12px;
}
.chart-line {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.chart-area {
  fill: var(--chart-1);
  opacity: 0.16;
}
.chart-bar {
  fill: var(--chart-1);
}
.chart-dot {
  fill: var(--active);
  stroke: var(--card);
  stroke-width: 3;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Rebalance suggested</b><span>…</span></div></div>
```

```css
.alert {
  --tone: var(--active);
  --tone-foreground: var(--card);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: var(--platter);
}
.alert[data-tone="accent"] {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
}
.alert[data-tone="success"] {
  --tone: var(--success);
  --tone-foreground: var(--success-foreground);
}
.alert[data-tone="warning"] {
  --tone: var(--warning);
  --tone-foreground: var(--warning-foreground);
}
.alert[data-tone="destructive"] {
  --tone: var(--destructive);
  --tone-foreground: var(--destructive-foreground);
}
.alert-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--tone);
  color: var(--tone-foreground);
}
.alert-icon .icon {
  width: 18px;
  height: 18px;
}
.alert-body {
  display: grid;
  flex: 1;
  gap: 2px;
  min-width: 0;
}
.alert-body b {
  font-weight: 600;
}
.alert-body span {
  font-size: 14px;
  color: var(--muted-foreground);
}
```

### Avatar

```html
<span class="avatar">AR</span>  <!-- avatar-sm · avatar-lg -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--platter);
  color: var(--foreground);
  font-size: 15px;
  font-weight: 600;
  box-shadow: inset 0 0 0 1px var(--glass-edge);
}
.avatar-sm {
  width: 32px;
  height: 32px;
  font-size: 12px;
}
.avatar-lg {
  width: 60px;
  height: 60px;
  font-size: 20px;
}
```

### Skeleton

```html
<span class="skeleton" style="width: 50%; height: 14px"></span>  <!-- loading states; never circular spinners -->
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-full);
  background: linear-gradient(100deg, var(--platter) 30%, var(--gaze-light) 50%, var(--platter) 70%) 0 0 / 220% 100%;
  animation: skeleton-shimmer 1.4s var(--ease-standard) infinite;
}
@keyframes skeleton-shimmer {
  to {
    background-position: -220% 0;
  }
}
```

### Dialog

```html
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>  <!-- a modal window; the environment dims behind it -->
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
  transition: opacity var(--duration-base) var(--ease-out);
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
  background: var(--glass);
  color: var(--foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-lg);
  box-shadow: inset 0 1px 0 var(--glass-edge), var(--shadow-lg);
  padding: 36px;
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  transform: translateY(24px) scale(0.94);
  transition: transform var(--duration-slow) var(--ease-out);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Contribution scheduled</div>  <!-- an ornament-like pill; add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  z-index: 500;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 22px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--glass);
  color: var(--foreground);
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 16px) scale(0.96);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-spring);
}
.toast.is-in {
  opacity: 1;
  transform: translate(-50%, 0);
}
```

### Text link

```html
<a class="link" href="…">View plan details</a>
```

```css
.link {
  color: var(--foreground);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--active);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
.link:hover {
  text-decoration-color: currentColor;
}
```

## 8. Data, imagery & iconography

**Money.** Household amounts with currency symbol and two decimals. Money in is `success` with a plus sign; money out is ink with a true minus. Shared costs show who paid (`Paid by Ana`).

**Charts.** Glacier series (`chart-1…4`) for members and categories; `chart-5` red marks only today or an overspend.

**Imagery.** The environment is the only imagery: snow, fjords and soft daylight. Never photos inside windows.

**Icons.** Lucide at 22px in 44px ornament buttons. No emoji.

## 9. Do / Don't

**Do**

- Keep every piece of content inside a window or ornament
- Use one red prominent button per window
- Mark selection with glacier, never red
- Give every target at least 44px and a gaze hover
- Write warm, plain copy for families ("You and Ana spent $312 on groceries")

**Don't**

- Don't put red in the environment, rings or ornaments
- Don't put content directly on the environment
- Don't tilt more than 3° or stack more than two depth layers
- Don't use emoji or animate layout properties

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Spatial Polar, tokens.css
 * Local design library: designs/spatial-polar
 * Polar edition of Spatial UI, based on Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted, with Aurora Polar (https://designmd.app/library/spatial-ui-visionos).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap");

:root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-sans: "Figtree", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --font-figure: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --type-display-size: clamp(38px, 29.83px + 2.095vw, 60px);
  --type-display-leading: 1.06;
  --type-display-weight: 700;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(28px, 25.03px + 0.762vw, 36px);
  --type-h1-leading: 1.12;
  --type-h1-weight: 700;
  --type-h1-tracking: -0.025em;
  --type-h2-size: clamp(21px, 19.89px + 0.286vw, 24px);
  --type-h2-leading: 1.25;
  --type-h2-weight: 600;
  --type-h2-tracking: -0.015em;
  --type-h3-size: 18px;
  --type-h3-leading: 1.4;
  --type-h3-weight: 600;
  --type-h3-tracking: -0.005em;
  --type-body-size: 16px;
  --type-body-leading: 1.6;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 14px;
  --type-small-leading: 1.5;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 12px;
  --type-label-leading: 1.3;
  --type-label-weight: 600;
  --type-label-tracking: 0.06em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.55;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(36px, 30.06px + 1.524vw, 52px);
  --type-figure-leading: 1.04;
  --type-figure-weight: 700;
  --type-figure-tracking: -0.03em;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-14: 56px;
  --space-20: 80px;
  --space-28: 112px;
  --radius: 24px;
  --radius-sm: 12px;
  --radius-md: 24px;
  --radius-lg: 48px;
  --radius-xl: 72px;
  --radius-full: 9999px;
  --duration-instant: 120ms;
  --duration-fast: 200ms;
  --duration-base: 540ms;
  --duration-slow: 800ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --ease-spring: cubic-bezier(0.34, 1.25, 0.64, 1);
  --reveal-distance: 16px;
  --reveal-stagger: 120ms;
  --container-max: 1280px;
  --gutter: 24px;
  --section-y: 128px;
  --section-y-mobile: 64px;
  --measure: 72ch;
  --background: #F1F3F4;
  --foreground: #13212D;
  --card: #FFFFFF;
  --card-foreground: #13212D;
  --muted: #E4ECF1;
  --muted-foreground: #4B5E6D;
  --primary: #E4002B;
  --primary-foreground: #FFFFFF;
  --secondary: #DDEAF2;
  --secondary-foreground: #13212D;
  --accent: #E3EFF6;
  --accent-foreground: #0F3C5A;
  --border: rgba(19,33,45,0.1);
  --input: rgba(19,33,45,0.3);
  --ring: #2C6F99;
  --destructive: #B0001F;
  --destructive-foreground: #FFFFFF;
  --success: #17775A;
  --success-foreground: #FFFFFF;
  --warning: #F3C969;
  --warning-foreground: #2A1D00;
  --chart-1: #2C6F99;
  --chart-2: #9CC6E0;
  --chart-3: #13212D;
  --chart-4: #5E93B7;
  --chart-5: #E4002B;
  --shadow-sm: 0 1px 2px rgba(19,45,70,0.06);
  --shadow-md: 0 2px 12px rgba(36,92,135,0.08), 0 1px 1px rgba(19,45,70,0.04);
  --shadow-lg: 0 40px 100px -30px rgba(36,92,135,0.4), 0 2px 12px rgba(36,92,135,0.08);
  --glass: rgba(240,247,251,0.62);
  --glass-edge: rgba(255,255,255,0.9);
  --platter: rgba(255,255,255,0.6);
  --gaze-light: rgba(255,255,255,0.85);
  --active: #2C6F99;
  --env-sky: #BFD8EA;
  --env-horizon: #F1F3F4;
  --env-ground: #9FBFD6;
  --structure: #9CC6E0;
  --structure-foreground: #0D2131;
  --structure-muted: #2F4B60;
  --overlay: rgba(13,33,49,0.22);
}

.dark {
  --background: #0A131B;
  --foreground: #E9F1F7;
  --card: #111E29;
  --card-foreground: #E9F1F7;
  --muted: #172633;
  --muted-foreground: #C4D6E3;
  --primary: #E4002B;
  --primary-foreground: #FFFFFF;
  --secondary: #1A2C3A;
  --secondary-foreground: #E4EEF5;
  --accent: #183243;
  --accent-foreground: #CBE5F5;
  --border: rgba(233,241,247,0.12);
  --input: rgba(233,241,247,0.24);
  --ring: #9CC6E0;
  --destructive: #FF7A8C;
  --destructive-foreground: #1A0509;
  --success: #5ED1A5;
  --success-foreground: #03170F;
  --warning: #F3C969;
  --warning-foreground: #2A1D00;
  --chart-1: #9CC6E0;
  --chart-2: #5B9CC8;
  --chart-3: #E9F1F7;
  --chart-4: #3B7CA6;
  --chart-5: #E4002B;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.35);
  --shadow-md: 0 2px 12px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04);
  --shadow-lg: 0 50px 120px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(156,198,224,0.08);
  --glass: rgba(60,100,130,0.3);
  --glass-edge: rgba(156,198,224,0.2);
  --platter: rgba(156,198,224,0.08);
  --gaze-light: rgba(156,198,224,0.16);
  --active: #9CC6E0;
  --env-sky: #0A131B;
  --env-horizon: #173B54;
  --env-ground: #050B11;
  --structure: #24577A;
  --structure-foreground: #F1F7FB;
  --structure-muted: #C4DCEC;
  --overlay: rgba(2,6,10,0.5);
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
    font-family: var(--font-display);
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
    font-family: var(--font-sans);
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
    font-family: var(--font-display);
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
