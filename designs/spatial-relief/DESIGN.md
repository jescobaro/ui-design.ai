---
name: "Spatial Relief"
slug: "spatial-relief"
schema: "freedesignmd/v2"
description: "Spatial UI structure in a neumorphic material, with the motion taken out: a clay environment with mountains in relief, windows that rise out of it with soft light and shade, navigation ornaments floating outside the window, pressed platters and controls that sink when used. Nothing tilts, grows or bounces; only light, shade and color change."
family: "Spatial UI"
edition: "Relief"
based_on: "Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted, with Soft Relief"
based_on_url: "https://designmd.app/library/spatial-ui-visionos"
aesthetic: "neumorphism"
industry: "finance"
tags: ["wealth", "planning", "spatial", "neumorphism", "soft ui", "still", "dark"]
default_mode: "dark"
created: "2026-12-21"
order: 3
demo: "Summit, a still wealth planner in clay windows"
i18n:
  es:
    description: "La estructura de Spatial UI con material neumórfico y sin movimiento: un entorno de arcilla con montañas en relieve, ventanas que sobresalen con luz y sombra suaves, ornamentos de navegación flotando fuera de la ventana, platters hundidos y controles que se presionan. Nada se inclina, crece ni rebota; solo cambian la luz, la sombra y el color."
    demo: "Summit, un planificador patrimonial quieto en ventanas de arcilla"
palette:
  - { role: dominant, share: 60, name: "Dusk Clay", hex: "#2C3039" }
  - { role: secondary, share: 30, name: "Relief", hex: "#16181D" }
  - { role: accent, share: 10, name: "Vibrant Active", hex: "#64D2FF" }
fonts:
  display: "System UI (SF Pro / Segoe UI)"
  body: "System UI (SF Pro / Segoe UI)"
  mono: "JetBrains Mono"
  figure: "System UI (SF Pro / Segoe UI)"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#E3E7EE"
    foreground: "#1F2430"
    card: "#E8ECF2"
    cardForeground: "#1F2430"
    muted: "#DEE3EA"
    mutedForeground: "#505969"
    primary: "#1F2430"
    primaryForeground: "#FFFFFF"
    secondary: "#E1E6ED"
    secondaryForeground: "#1F2430"
    accent: "#DBE1E9"
    accentForeground: "#1F2430"
    border: "rgba(31,36,48,0.08)"
    input: "rgba(31,36,48,0.3)"
    ring: "#0062C4"
    destructive: "#C9302C"
    destructiveForeground: "#FFFFFF"
    success: "#1E7B34"
    successForeground: "#FFFFFF"
    warning: "#FFCC00"
    warningForeground: "#2A2200"
  dark:
    background: "#262A33"
    foreground: "#EEF1F6"
    card: "#2C3039"
    cardForeground: "#EEF1F6"
    muted: "#262A32"
    mutedForeground: "#AEB5C2"
    primary: "#F5F7FA"
    primaryForeground: "#1C1E24"
    secondary: "#313641"
    secondaryForeground: "#EEF1F6"
    accent: "#363B47"
    accentForeground: "#EEF1F6"
    border: "rgba(255,255,255,0.08)"
    input: "rgba(255,255,255,0.22)"
    ring: "#64D2FF"
    destructive: "#FF6961"
    destructiveForeground: "#2A0503"
    success: "#32D74B"
    successForeground: "#04170A"
    warning: "#FFD60A"
    warningForeground: "#2A2200"
chart:
  light: ["#0062C4", "#248A3D", "#C93400", "#8944AB", "#1F2430"]
  dark: ["#64D2FF", "#30D158", "#FF9F0A", "#BF5AF2", "#EEF1F6"]
type:
  display: { font: display, size: 64, size_mobile: 40, leading: 1.04, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 36, size_mobile: 28, leading: 1.12, weight: 700, tracking: "-0.02em" }
  h2: { font: display, size: 24, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.01em" }
  h3: { font: display, size: 19, size_mobile: 18, leading: 1.35, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.6, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.3, weight: 600, tracking: "0.06em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 52, size_mobile: 36, leading: 1.04, weight: 600, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "12px", md: "24px", lg: "48px", xl: "72px", full: "9999px" }
shadow:
  light:
    sm: "-3px -3px 7px rgba(255,255,255,0.9), 3px 3px 8px rgba(150,163,186,0.6)"
    md: "-8px -8px 18px rgba(255,255,255,0.85), 8px 8px 20px rgba(150,163,186,0.6)"
    lg: "-18px -18px 40px rgba(255,255,255,0.8), 22px 22px 48px rgba(130,144,168,0.55)"
  dark:
    sm: "-3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.5)"
    md: "-8px -8px 18px rgba(255,255,255,0.045), 8px 8px 20px rgba(0,0,0,0.5)"
    lg: "-18px -18px 40px rgba(255,255,255,0.04), 24px 24px 56px rgba(0,0,0,0.6)"
motion:
  duration_ms: { instant: 100, fast: 180, base: 240, slow: 320 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 0, stagger_ms: 80 }
layout: { max_width: 1280, columns: 12, gutter: 24, section_y: 112, section_y_mobile: 56, measure: "72ch" }
extras:
  clay: { light: "#E8ECF2", dark: "#2C3039" }
  relief-light: { light: "#FFFFFF", dark: "#3A3F4B" }
  relief-dark: { light: "#96A3BA", dark: "#121419" }
  hover-light: { light: "rgba(255,255,255,0.55)", dark: "rgba(255,255,255,0.06)" }
  active: { light: "#0062C4", dark: "#64D2FF" }
  env-sky: { light: "#D3DAE5", dark: "#20242C" }
  env-horizon: { light: "#EEE8E0", dark: "#343A46" }
  env-ground: { light: "#C7CFDB", dark: "#1B1E24" }
  structure: { light: "#1F2430", dark: "#F5F7FA" }
  structure-foreground: { light: "#FFFFFF", dark: "#1C1E24" }
  structure-muted: { light: "#C3CAD6", dark: "#4A5160" }
  overlay: { light: "rgba(31,36,48,0.24)", dark: "rgba(8,10,14,0.55)" }
---

# Spatial Relief, DESIGN.md

> Spatial UI structure in a neumorphic material, with the motion taken out: a clay environment with mountains in relief, windows that rise out of it with soft light and shade, navigation ornaments floating outside the window, pressed platters and controls that sink when used. Nothing tilts, grows or bounces; only light, shade and color change.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/spatial-relief/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **dark**: keep `class="dark"` on `<html>`; light mode is `:root` without it (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Spatial Relief keeps the room and the layout of Spatial UI and changes what it is made of. The environment is a dusk clay scene whose mountains are embossed rather than painted, and the windows are solid clay (`--clay`) lifted out of it by a soft highlight on the top-left edge and a deep shade on the bottom-right. Ornaments float outside the window as raised pills; the selected item presses in and lights its icon. Platters inside windows are pressed wells, not brighter glass. Everything holds still: no tilt, no gaze scale, no spring. State is shown by light, shade and color alone.

**At a glance**

- Aesthetic: Neumorphism (soft UI) · Industry: Finance (wealth and planning) · Default mode: dark
- Edition: Relief, “Spatial windows, pressed in clay” · Based on [Spatial UI (VisionOS)](https://designmd.app/library/spatial-ui-visionos) by designmd.app ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted, with Soft Relief
- Type: System UI (SF Pro / Segoe UI) (display) · System UI (SF Pro / Segoe UI) (body) · JetBrains Mono (mono) · System UI (SF Pro / Segoe UI) (figures)
- 60-30-10: Dusk Clay `#2C3039` · Relief `#16181D` · Vibrant Active `#64D2FF`
- Brand color (`primary`): `#1F2430` light · `#F5F7FA` dark, on primary, text is `#FFFFFF` / `#1C1E24`
- Corners: 12px / 24px / 48px / 72px · Container 1280px · Base motion 240ms
- Demo: Summit, a still wealth planner in clay windows

**Signature moves**

- Spatial structure: environment, 48px windows with a grabber pill, ornaments outside the window edge, platters inside.
- Neumorphic material: windows and ornaments raised with a highlight and shade pair; platters, inputs and grooves pressed in.
- Still by rule: no transform-based motion. Hover is a static tint, press swaps raised for inset, reveals only fade.
- Embossed environment: mountain silhouettes drawn with relief shadows in the same clay as the sky.
- One white prominent button per window; vibrant color only where something is active.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Dusk Clay | `#2C3039` | `background`, `card`, `--clay`, `--env-*` | The environment and every window, ornament and platter cut from it |
| 30% | Relief | `#16181D` | `--relief-dark`, `--relief-light`, `--shadow-*`, `primary` | Light and shade that lift windows and sink platters, plus the white prominent button |
| 10% | Vibrant Active | `#64D2FF` | `ring`, `chart-1`, `--active` | Selected states, focus and the main data line |

- `primary` is white (dark) or ink (light), as in Spatial UI. Vibrant color (`--active`, `chart-1`) marks only what is selected or live.
- Windows are solid clay, so text contrast is measured on `--clay` directly: no glass composite to check.
- Relief never carries meaning alone: selected ornaments also light their icon, selected segments also invert.
- Default mode is dark (dusk clay). Light mode is daylight clay with ink text and white highlights.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#E3E7EE` |  | The environment base: the 60%. Always layered with the `--env-*` scene, never flat |
| `foreground` | `--foreground` | `#1F2430` | 12.51:1 on background | Headings and body text (Ink) |
| `card` | `--card` | `#E8ECF2` |  | Window and platter surface (`--clay`): one step lighter than the environment |
| `cardForeground` | `--card-foreground` | `#1F2430` | 13.09:1 on card | Text on card |
| `muted` | `--muted` | `#DEE3EA` |  | Pressed platters and wells: inputs, tracks, the segmented groove |
| `mutedForeground` | `--muted-foreground` | `#505969` | 5.47:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#1F2430` |  | The prominent button: white on dusk clay (ink in light mode). One per window, lifted flat, never in relief. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 15.52:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#E1E6ED` |  | Quiet fills: icon tiles and secondary buttons when relief is off |
| `secondaryForeground` | `--secondary-foreground` | `#1F2430` | 12.37:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#DBE1E9` |  | Hover tint on rows, menu items and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#1F2430` | 11.79:1 on accent | Text on accent |
| `border` | `--border` | `rgba(31,36,48,0.08)` |  | Hairlines between list rows and inside tables (relief replaces borders elsewhere) |
| `input` | `--input` | `rgba(31,36,48,0.3)` |  | Outline for inputs in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#0062C4` |  | Focus ring (2px, offset 3px): relief alone never shows focus |
| `destructive` | `--destructive` | `#C9302C` |  | Declines, overdue payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.33:1 on destructive | Text on destructive |
| `success` | `--success` | `#1E7B34` |  | Money in, goals reached, card unlocked |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.33:1 on success | Text on success |
| `warning` | `--warning` | `#FFCC00` |  | Yellow for reviews due and drift from the plan |
| `warningForeground` | `--warning-foreground` | `#2A2200` | 10.46:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#0062C4` `#248A3D` `#C93400` `#8944AB` `#1F2430` | | Data series, in this order; `chart-1` is the vibrant active color and leads every chart |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#262A33` |  | The environment base: the 60%. Always layered with the `--env-*` scene, never flat |
| `foreground` | `--foreground` | `#EEF1F6` | 12.69:1 on background | Headings and body text (Ink) |
| `card` | `--card` | `#2C3039` |  | Window and platter surface (`--clay`): one step lighter than the environment |
| `cardForeground` | `--card-foreground` | `#EEF1F6` | 11.67:1 on card | Text on card |
| `muted` | `--muted` | `#262A32` |  | Pressed platters and wells: inputs, tracks, the segmented groove |
| `mutedForeground` | `--muted-foreground` | `#AEB5C2` | 6.98:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#F5F7FA` |  | The prominent button: white on dusk clay (ink in light mode). One per window, lifted flat, never in relief. |
| `primaryForeground` | `--primary-foreground` | `#1C1E24` | 15.52:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#313641` |  | Quiet fills: icon tiles and secondary buttons when relief is off |
| `secondaryForeground` | `--secondary-foreground` | `#EEF1F6` | 10.69:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#363B47` |  | Hover tint on rows, menu items and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#EEF1F6` | 9.90:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.08)` |  | Hairlines between list rows and inside tables (relief replaces borders elsewhere) |
| `input` | `--input` | `rgba(255,255,255,0.22)` |  | Outline for inputs in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#64D2FF` |  | Focus ring (2px, offset 3px): relief alone never shows focus |
| `destructive` | `--destructive` | `#FF6961` |  | Declines, overdue payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#2A0503` | 6.64:1 on destructive | Text on destructive |
| `success` | `--success` | `#32D74B` |  | Money in, goals reached, card unlocked |
| `successForeground` | `--success-foreground` | `#04170A` | 9.68:1 on success | Text on success |
| `warning` | `--warning` | `#FFD60A` |  | Yellow for reviews due and drift from the plan |
| `warningForeground` | `--warning-foreground` | `#2A2200` | 11.21:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#64D2FF` `#30D158` `#FF9F0A` `#BF5AF2` `#EEF1F6` | | Data series, in this order; `chart-1` is the vibrant active color and leads every chart |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--clay` | `#E8ECF2` | `#2C3039` | Window and ornament material: solid, no blur. One step lighter than the environment. |
| `--relief-light` | `#FFFFFF` | `#3A3F4B` | Highlight on the top-left edges, outer and inset. |
| `--relief-dark` | `#96A3BA` | `#121419` | Shade on the bottom-right edges, outer and inset. |
| `--hover-light` | `rgba(255,255,255,0.55)` | `rgba(255,255,255,0.06)` | Static hover tint on ornaments, chips and rows; it never moves or scales. |
| `--active` | `#0062C4` | `#64D2FF` | Vibrant selected state: active ornament icon, selected chart point. |
| `--env-sky` | `#D3DAE5` | `#20242C` | Environment, top of the sky. |
| `--env-horizon` | `#EEE8E0` | `#343A46` | Environment, horizon glow. |
| `--env-ground` | `#C7CFDB` | `#1B1E24` | Environment, the mountains in relief. |
| `--structure` | `#1F2430` | `#F5F7FA` | Inverted surface for the toast and the selected segment. |
| `--structure-foreground` | `#FFFFFF` | `#1C1E24` | Text and icons on structure. |
| `--structure-muted` | `#C3CAD6` | `#4A5160` | Secondary text on structure. |
| `--overlay` | `rgba(31,36,48,0.24)` | `rgba(8,10,14,0.55)` | Dims the environment behind a modal window. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | System UI (SF Pro / Segoe UI) | 40px → 64px | 1.04 | 700 | -0.03em | – | `.type-display` |
| `h1` | System UI (SF Pro / Segoe UI) | 28px → 36px | 1.12 | 700 | -0.02em | – | `.type-h1` |
| `h2` | System UI (SF Pro / Segoe UI) | 21px → 24px | 1.25 | 600 | -0.01em | – | `.type-h2` |
| `h3` | System UI (SF Pro / Segoe UI) | 18px → 19px | 1.35 | 600 | -0.005em | – | `.type-h3` |
| `body` | System UI (SF Pro / Segoe UI) | 16px | 1.6 | 400 | 0em | – | `.type-body` |
| `small` | System UI (SF Pro / Segoe UI) | 14px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | System UI (SF Pro / Segoe UI) | 12px | 1.3 | 600 | 0.06em | uppercase | `.type-label` |
| `mono` | JetBrains Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | System UI (SF Pro / Segoe UI) | 36px → 52px | 1.04 | 600 | -0.03em | – | `.type-figure` |

- All text uses the platform UI font (SF Pro on Apple devices, Segoe UI on Windows); only JetBrains Mono is downloaded.
- `h1`–`h3` elements map to the roles of the same name; `display` is for one hero headline or balance per view.
- `figure` sets balances and totals (`.amount`, `.stat-value`) with tabular figures.
- `label` is the caps label: uppercase, 0.06em tracking, weight 600 so it holds up on clay. Body text stops at 72ch.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-28` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 112 |

- The environment is fixed and full-bleed; content never touches it directly, it always sits in a window.
- Main window: up to 1080px wide, 32px padding, 48px corners. Side windows: 320-360px with 40px of air, so the shades never touch.
- Ornaments float 16px outside the window edge they belong to.
- Below 1080px side windows stack under the main one; below 768px the tab ornament becomes a bottom pill and windows go full-width with 16px of environment around them.
- z-index contract: environment 0, windows 1-10, ornaments 100, overlay 200, modal window 300, toast 500.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 12px | chips, badges, small tiles inside platters |
| `--radius-md` | 24px | buttons, inputs, platters (cards) |
| `--radius-lg` | 48px | windows |
| `--radius-xl` | 72px | the largest hero surfaces |
| `--radius-full` | 9999px | ornaments, avatars, segmented pills, the window grabber |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `-3px -3px 7px rgba(255,255,255,0.9), 3px 3px 8px rgba(150,163,186,0.6)` |
| `--shadow-md` | light | `-8px -8px 18px rgba(255,255,255,0.85), 8px 8px 20px rgba(150,163,186,0.6)` |
| `--shadow-lg` | light | `-18px -18px 40px rgba(255,255,255,0.8), 22px 22px 48px rgba(130,144,168,0.55)` |
| `--shadow-sm` | dark | `-3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.5)` |
| `--shadow-md` | dark | `-8px -8px 18px rgba(255,255,255,0.045), 8px 8px 20px rgba(0,0,0,0.5)` |
| `--shadow-lg` | dark | `-18px -18px 40px rgba(255,255,255,0.04), 24px 24px 56px rgba(0,0,0,0.6)` |

`sm` = ornament items, chips and keys · `md` = ornaments and buttons · `lg` = windows. Pressed surfaces use the same pair inset: `inset 4px 4px 10px var(--relief-dark), inset -4px -4px 10px var(--relief-light)`. Depth never comes from scale, tilt or blur.

## 6. Motion

**Still, then lit.** Nothing moves in space. Presses swap raised for inset shadows in 100ms, hover tints and focus rings appear in 180ms, segmented and switch states change in 240ms, and dialogs, toasts and reveals only fade over 320ms.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | the press: raised to pressed |
| `--duration-fast` | 180ms | hover light, focus and color changes |
| `--duration-base` | 240ms | segmented selection and switch knobs (color and position only) |
| `--duration-slow` | 320ms | fades: dialogs, toasts and the reveal |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`) is opacity only: `--reveal-distance` is 0.
- No `transform` transitions, no perspective, no pointer tracking, no springs.
- `prefers-reduced-motion: reduce` → fades become instant.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Environment

```html
<div class="environment" aria-hidden="true"><span></span><span></span></div>  <!-- first child of <body>: a clay room with embossed ridges, never a flat background -->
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
  width: 104px;
  height: 104px;
  border-radius: var(--radius-full);
  background: var(--env-horizon);
  box-shadow: var(--shadow-md);
}
.environment span {
  position: absolute;
  left: -5%;
  right: -5%;
  bottom: 0;
  filter: drop-shadow(-3px -4px 5px var(--relief-light)) drop-shadow(6px 8px 12px var(--relief-dark));
}
.environment span::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--env-ground);
}
.environment span:nth-child(1) {
  height: 46%;
}
.environment span:nth-child(1)::before {
  clip-path: polygon(0 62%, 9% 38%, 18% 52%, 30% 22%, 41% 46%, 52% 30%, 63% 50%, 74% 18%, 86% 44%, 100% 28%, 100% 100%, 0 100%);
}
.environment span:nth-child(2) {
  height: 30%;
}
.environment span:nth-child(2)::before {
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
<div class="scene"><section class="window"><header class="window-bar">…</header>…</section><span class="window-grabber"></span></div>  <!-- window-side for a secondary window: smaller padding, lower relief -->
```

```css
.scene {
  position: relative;
}
.window {
  position: relative;
  background: var(--clay);
  color: var(--foreground);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 32px;
}
.window-side {
  padding: 26px;
  box-shadow: var(--shadow-md);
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
  height: 8px;
  margin: 18px auto 0;
  border-radius: var(--radius-full);
  background: var(--clay);
  box-shadow: var(--shadow-sm);
}
```

### Ornament

```html
<nav class="ornament ornament-vertical"><a class="ornament-item" aria-current="page" aria-label="Net worth">…</a>…</nav>  <!-- a raised pill outside its window; the current item presses in -->
```

```css
.ornament {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: var(--radius-full);
  background: var(--clay);
  box-shadow: var(--shadow-md);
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
  color: var(--muted-foreground);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-instant) var(--ease-standard);
}
.ornament-item:hover {
  background: var(--hover-light);
  color: var(--foreground);
}
.ornament-item[aria-current="page"],
.ornament-item[aria-pressed="true"] {
  background: var(--muted);
  color: var(--active);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
}
.ornament-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Platter

```html
<article class="card"><header class="card-header"><h3 class="card-title">Investments</h3></header>…</article>  <!-- a pressed well inside a window -->
```

```css
.card {
  position: relative;
  min-width: 0;
  background: var(--muted);
  color: var(--foreground);
  border-radius: var(--radius-md);
  padding: 20px;
  box-shadow: inset 4px 4px 10px var(--relief-dark), inset -4px -4px 10px var(--relief-light);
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

### Structure surface

```html
<span class="surface-structure">…</span>  <!-- inverted ink/white surface for the toast and selected segments -->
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
<button class="btn btn-primary">Add contribution</button>  <!-- btn-secondary (raised clay) · btn-ghost · btn-sm · btn-icon · btn-block -->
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
  border: 0;
  background: transparent;
  color: var(--foreground);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-instant) var(--ease-standard);
}
.btn .icon {
  width: 18px;
  height: 18px;
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: 4px 4px 12px var(--relief-dark);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 90%, var(--primary-foreground));
}
.btn-primary:active:not(:disabled) {
  box-shadow: inset 2px 2px 6px color-mix(in oklab, var(--primary-foreground) 35%, transparent);
}
.btn-secondary {
  background: var(--clay);
  box-shadow: var(--shadow-sm);
}
.btn-secondary:hover:not(:disabled) {
  color: var(--active);
}
.btn-secondary:active:not(:disabled),
.btn-secondary[aria-pressed="true"] {
  color: var(--active);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
}
.btn-ghost {
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--hover-light);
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
  outline-offset: 3px;
}
.btn:disabled {
  opacity: 0.4;
  box-shadow: none;
  cursor: not-allowed;
}
```

### Field & input

```html
<label class="field"><span class="field-label">Monthly contribution</span><input class="input" /><span class="field-hint">…</span></label>  <!-- a pressed well; aria-invalid="true" + field-error -->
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
  font-weight: 600;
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
  background: var(--muted);
  border: 0;
  border-radius: var(--radius-md);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
  outline: none;
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.input:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.input[aria-invalid="true"] {
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light), inset 0 0 0 2px var(--destructive);
}
.input:disabled {
  opacity: 0.5;
}
@media (forced-colors: active) {
  .input {
    border: 1px solid var(--input);
  }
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
<div class="segmented" role="tablist"><button class="segment" role="tab" aria-selected="true">1Y</button>…</div>  <!-- a pressed groove; the selected segment inverts in place, no sliding thumb -->
```

```css
.segmented {
  display: inline-grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: 4px;
  padding: 5px;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
}
.segment {
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  transition: background-color var(--duration-base) var(--ease-standard), color var(--duration-base) var(--ease-standard);
}
.segment:hover {
  color: var(--foreground);
}
.segment[aria-selected="true"] {
  background: var(--structure);
  color: var(--structure-foreground);
  box-shadow: 2px 2px 6px var(--relief-dark);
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
  --tone-foreground: var(--background);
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
  background: color-mix(in oklab, var(--tone) 16%, var(--muted));
  color: var(--foreground);
  box-shadow: inset 2px 2px 4px var(--relief-dark), inset -2px -2px 4px var(--relief-light);
}
.badge-outline {
  border: 1px solid var(--input);
  color: var(--foreground);
}
```

### Chip

```html
<button class="chip" aria-pressed="true">Index funds</button>  <!-- raised; pressed in when selected -->
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--clay);
  color: var(--muted-foreground);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  transition: box-shadow var(--duration-instant) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  color: var(--foreground);
}
.chip[aria-pressed="true"] {
  background: var(--muted);
  color: var(--active);
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
.chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Auto-invest</label>  <!-- pressed track, raised knob; the knob changes side without sliding -->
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
  width: 54px;
  height: 32px;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 3px 3px 6px var(--relief-dark), inset -3px -3px 6px var(--relief-light);
  transition: background-color var(--duration-base) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 4px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  background: var(--clay);
  box-shadow: 2px 2px 5px var(--relief-dark), -1px -1px 3px var(--relief-light);
}
.switch input:checked + .switch-track {
  background: var(--success);
}
.switch input:checked + .switch-track::after {
  left: auto;
  right: 4px;
  background: var(--success-foreground);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### List row

```html
<ul class="list"><li class="list-row"><span class="icon-tile">…</span><span><b class="list-row-title">Brokerage</b><span class="list-row-meta">Updated 2 min ago</span></span><span class="amount">$842,300</span></li></ul>  <!-- the list is one pressed well; rows split by hairlines -->
```

```css
.list {
  display: grid;
  margin: 0;
  padding: 8px 12px;
  list-style: none;
  border-radius: var(--radius-md);
  background: var(--muted);
  box-shadow: inset 4px 4px 10px var(--relief-dark), inset -4px -4px 10px var(--relief-light);
}
.list-row {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 12px 6px;
  border-radius: var(--radius-sm);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.list-row + .list-row {
  border-top: 1px solid var(--border);
}
.list-row:hover {
  background: var(--hover-light);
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
  overflow: hidden;
  font-size: 13px;
  color: var(--muted-foreground);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.icon-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--clay);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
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
<div class="progress" role="progressbar" aria-valuenow="62" style="--value: 62%"><span class="progress-fill"></span></div>  <!-- a pressed track; data-tone: warning · success -->
```

```css
.progress {
  height: 14px;
  padding: 3px;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: var(--chart-1);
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
  stroke: color-mix(in oklab, var(--foreground) 10%, transparent);
}
.ring-fill {
  stroke: var(--chart-1);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--value, 0));
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 900 260"><path class="chart-area" …/><path class="chart-line" …/><circle class="chart-dot" …/></svg>  <!-- place inside a platter; chart-grid · chart-axis · chart-bar -->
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
  opacity: 0.14;
}
.chart-bar {
  fill: var(--chart-1);
}
.chart-dot {
  fill: var(--clay);
  stroke: var(--active);
  stroke-width: 3;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Rebalance suggested</b><span>…</span></div></div>  <!-- a pressed panel; the tone lives in the icon -->
```

```css
.alert {
  --tone: var(--active);
  --tone-foreground: var(--background);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: var(--muted);
  box-shadow: inset 3px 3px 8px var(--relief-dark), inset -3px -3px 8px var(--relief-light);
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
<span class="avatar">AR</span>  <!-- raised clay ring around a pressed face; avatar-sm · avatar-lg -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border: 4px solid var(--clay);
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--foreground);
  font-size: 15px;
  font-weight: 600;
  box-shadow: var(--shadow-sm), inset 2px 2px 4px var(--relief-dark);
}
.avatar-sm {
  width: 32px;
  height: 32px;
  border-width: 3px;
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
<span class="skeleton" style="width: 50%; height: 14px"></span>  <!-- a pressed placeholder that fades; never circular spinners -->
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 2px 2px 4px var(--relief-dark), inset -2px -2px 4px var(--relief-light);
  animation: skeleton-fade 1.6s var(--ease-standard) infinite alternate;
}
@keyframes skeleton-fade {
  to {
    opacity: 0.5;
  }
}
```

### Dialog

```html
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>  <!-- a modal window; the environment dims behind it and it only fades in -->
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
  transition: opacity var(--duration-slow) var(--ease-out);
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
  background: var(--clay);
  color: var(--foreground);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 36px;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Contribution scheduled</div>  <!-- an inverted pill; add is-in to fade it in -->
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
  max-width: calc(100vw - 32px);
  padding: 14px 22px;
  border-radius: var(--radius-full);
  background: var(--structure);
  color: var(--structure-foreground);
  font-weight: 500;
  box-shadow: var(--shadow-md);
  opacity: 0;
  pointer-events: none;
  transform: translateX(-50%);
  transition: opacity var(--duration-slow) var(--ease-out);
}
.toast.is-in {
  opacity: 1;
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
.link:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
  border-radius: 4px;
}
```

## 8. Data, imagery & iconography

**Money.** Net worth and totals in the figure role with tabular numerals. Changes always carry a sign and period ("+$48,210 this year"). Money in uses `success`; money out stays in `foreground` with a true minus.

**Charts.** Charts sit in a pressed platter. One main line in `chart-1` with a soft area fill; the selected point is a vibrant dot with a raised clay label. Gridlines are `--border`.

**Imagery.** The embossed environment is the only imagery. Never place photos inside windows.

**Icons.** Lucide at 22px, 1.75px stroke, inside 44px round ornament items. The selected item presses in and its icon turns `--active`. No emoji.

## 9. Do / Don't

**Do**

- Keep every piece of content inside a window or ornament
- Leave at least 32px of environment around windows so their shades stay soft
- Show pressed and selected states with inset relief plus a color change
- Use one prominent (white) button per window
- Give every control a visible focus ring; relief alone is not focus

**Don't**

- Don't tilt, scale, spring or track the pointer; this edition is still
- Don't use blur or translucent glass; windows are solid clay
- Don't put relief shadows on the white prominent button or status colors
- Don't nest raised platters in raised windows; platters are pressed
- Don't use emoji, pure black, or saturation above 80%

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Spatial Relief, tokens.css
 * Local design library: designs/spatial-relief
 * Relief edition of Spatial UI, based on Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted, with Soft Relief (https://designmd.app/library/spatial-ui-visionos).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: dark.
 */
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap");

:root {
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --font-figure: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;
  --type-display-size: clamp(40px, 31.09px + 2.286vw, 64px);
  --type-display-leading: 1.04;
  --type-display-weight: 700;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(28px, 25.03px + 0.762vw, 36px);
  --type-h1-leading: 1.12;
  --type-h1-weight: 700;
  --type-h1-tracking: -0.02em;
  --type-h2-size: clamp(21px, 19.89px + 0.286vw, 24px);
  --type-h2-leading: 1.25;
  --type-h2-weight: 600;
  --type-h2-tracking: -0.01em;
  --type-h3-size: clamp(18px, 17.63px + 0.095vw, 19px);
  --type-h3-leading: 1.35;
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
  --type-figure-weight: 600;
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
  --duration-instant: 100ms;
  --duration-fast: 180ms;
  --duration-base: 240ms;
  --duration-slow: 320ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 0px;
  --reveal-stagger: 80ms;
  --container-max: 1280px;
  --gutter: 24px;
  --section-y: 112px;
  --section-y-mobile: 56px;
  --measure: 72ch;
  --background: #E3E7EE;
  --foreground: #1F2430;
  --card: #E8ECF2;
  --card-foreground: #1F2430;
  --muted: #DEE3EA;
  --muted-foreground: #505969;
  --primary: #1F2430;
  --primary-foreground: #FFFFFF;
  --secondary: #E1E6ED;
  --secondary-foreground: #1F2430;
  --accent: #DBE1E9;
  --accent-foreground: #1F2430;
  --border: rgba(31,36,48,0.08);
  --input: rgba(31,36,48,0.3);
  --ring: #0062C4;
  --destructive: #C9302C;
  --destructive-foreground: #FFFFFF;
  --success: #1E7B34;
  --success-foreground: #FFFFFF;
  --warning: #FFCC00;
  --warning-foreground: #2A2200;
  --chart-1: #0062C4;
  --chart-2: #248A3D;
  --chart-3: #C93400;
  --chart-4: #8944AB;
  --chart-5: #1F2430;
  --shadow-sm: -3px -3px 7px rgba(255,255,255,0.9), 3px 3px 8px rgba(150,163,186,0.6);
  --shadow-md: -8px -8px 18px rgba(255,255,255,0.85), 8px 8px 20px rgba(150,163,186,0.6);
  --shadow-lg: -18px -18px 40px rgba(255,255,255,0.8), 22px 22px 48px rgba(130,144,168,0.55);
  --clay: #E8ECF2;
  --relief-light: #FFFFFF;
  --relief-dark: #96A3BA;
  --hover-light: rgba(255,255,255,0.55);
  --active: #0062C4;
  --env-sky: #D3DAE5;
  --env-horizon: #EEE8E0;
  --env-ground: #C7CFDB;
  --structure: #1F2430;
  --structure-foreground: #FFFFFF;
  --structure-muted: #C3CAD6;
  --overlay: rgba(31,36,48,0.24);
}

.dark {
  --background: #262A33;
  --foreground: #EEF1F6;
  --card: #2C3039;
  --card-foreground: #EEF1F6;
  --muted: #262A32;
  --muted-foreground: #AEB5C2;
  --primary: #F5F7FA;
  --primary-foreground: #1C1E24;
  --secondary: #313641;
  --secondary-foreground: #EEF1F6;
  --accent: #363B47;
  --accent-foreground: #EEF1F6;
  --border: rgba(255,255,255,0.08);
  --input: rgba(255,255,255,0.22);
  --ring: #64D2FF;
  --destructive: #FF6961;
  --destructive-foreground: #2A0503;
  --success: #32D74B;
  --success-foreground: #04170A;
  --warning: #FFD60A;
  --warning-foreground: #2A2200;
  --chart-1: #64D2FF;
  --chart-2: #30D158;
  --chart-3: #FF9F0A;
  --chart-4: #BF5AF2;
  --chart-5: #EEF1F6;
  --shadow-sm: -3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.5);
  --shadow-md: -8px -8px 18px rgba(255,255,255,0.045), 8px 8px 20px rgba(0,0,0,0.5);
  --shadow-lg: -18px -18px 40px rgba(255,255,255,0.04), 24px 24px 56px rgba(0,0,0,0.6);
  --clay: #2C3039;
  --relief-light: #3A3F4B;
  --relief-dark: #121419;
  --hover-light: rgba(255,255,255,0.06);
  --active: #64D2FF;
  --env-sky: #20242C;
  --env-horizon: #343A46;
  --env-ground: #1B1E24;
  --structure: #F5F7FA;
  --structure-foreground: #1C1E24;
  --structure-muted: #4A5160;
  --overlay: rgba(8,10,14,0.55);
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
