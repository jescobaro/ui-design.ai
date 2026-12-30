---
name: "Aurora Desert"
slug: "aurora-desert"
schema: "freedesignmd/v2"
description: "Aurora Glass made rugged for business banking: a desert-sand canvas, olive-green structure and sand-paper glass, with signal yellow outlined in ink for the one action or alert that must be seen first. Built for field teams, fleets and crews."
family: "Aurora Finance"
edition: "Desert"
based_on: "Aurora Glass by freedesignmd (MIT), adapted"
based_on_url: "https://freedesignmd.com/system/aurora-glass"
aesthetic: "glass"
industry: "finance"
tags: ["business banking", "expense cards", "dashboard", "glass", "60-30-10", "earthy"]
default_mode: "light"
created: "2026-12-11"
order: 2
demo: "Mesaline, business banking for field crews"
i18n:
  es:
    description: "Aurora Glass endurecido para la banca de empresas: lienzo arena del desierto, estructura verde oliva y vidrio de papel de lija, con amarillo señal perfilado en tinta para la única acción o alerta que debe verse primero. Pensado para equipos de campo, flotas y cuadrillas."
    demo: "Mesaline, banca de empresas para equipos de campo"
palette:
  - { role: dominant, share: 60, name: "Desert Sand", hex: "#D8C3A0" }
  - { role: secondary, share: 30, name: "Olive Green", hex: "#5B5E3C" }
  - { role: accent, share: 10, name: "Signal Yellow", hex: "#FFD21F" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Figtree"
  mono: "DM Mono"
  figure: "Plus Jakarta Sans"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#D8C3A0"
    foreground: "#221F12"
    card: "#F7F0E3"
    cardForeground: "#221F12"
    muted: "#E8DCC5"
    mutedForeground: "#534C32"
    primary: "#FFD21F"
    primaryForeground: "#1F1C0B"
    secondary: "#E6D9BF"
    secondaryForeground: "#221F12"
    accent: "#E2DFC3"
    accentForeground: "#3B3D20"
    border: "rgba(34,31,18,0.14)"
    input: "rgba(34,31,18,0.34)"
    ring: "#5B5E3C"
    destructive: "#8F2B15"
    destructiveForeground: "#FFFFFF"
    success: "#3A5A24"
    successForeground: "#FFFFFF"
    warning: "#FFD21F"
    warningForeground: "#1F1C0B"
  dark:
    background: "#16150D"
    foreground: "#EFE4CE"
    card: "#1F1E14"
    cardForeground: "#EFE4CE"
    muted: "#29281A"
    mutedForeground: "#BFB291"
    primary: "#FFD21F"
    primaryForeground: "#1F1C0B"
    secondary: "#2C2B1C"
    secondaryForeground: "#EFE4CE"
    accent: "#333520"
    accentForeground: "#E6E2B8"
    border: "rgba(239,228,206,0.1)"
    input: "rgba(239,228,206,0.22)"
    ring: "#D8C3A0"
    destructive: "#FF8F70"
    destructiveForeground: "#1C0700"
    success: "#A9CB7C"
    successForeground: "#111A08"
    warning: "#FFD21F"
    warningForeground: "#1F1C0B"
chart:
  light: ["#5B5E3C", "#A27E4F", "#2F3020", "#8E9160", "#FFD21F"]
  dark: ["#B3B67C", "#A88A5C", "#D8C3A0", "#7C8050", "#FFD21F"]
type:
  display: { font: display, size: 60, size_mobile: 34, leading: 1.08, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 40, size_mobile: 27, leading: 1.14, weight: 700, tracking: "-0.025em" }
  h2: { font: display, size: 26, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.65, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.55, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.3, weight: 600, tracking: "0.08em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 40, size_mobile: 30, leading: 1.1, weight: 700, tracking: "-0.02em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "10px", md: "14px", lg: "22px", xl: "32px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(60,48,20,0.1)"
    md: "0 12px 32px -12px rgba(70,56,24,0.3), 0 1px 2px rgba(60,48,20,0.1)"
    lg: "0 40px 90px -24px rgba(70,56,24,0.42), 0 0 0 1px rgba(255,250,240,0.6)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.35)"
    md: "0 12px 32px -12px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04)"
    lg: "0 40px 90px -24px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.07)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 320, slow: 700 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 16, stagger_ms: 90 }
layout: { max_width: 1120, columns: 12, gutter: 24, section_y: 112, section_y_mobile: 64, measure: "60ch" }
extras:
  glass: { light: "rgba(250,245,235,0.55)", dark: "rgba(216,195,160,0.07)" }
  glass-edge: { light: "rgba(255,251,243,0.75)", dark: "rgba(216,195,160,0.14)" }
  bleed-1: { light: "rgba(91,94,60,0.3)", dark: "rgba(91,94,60,0.34)" }
  bleed-2: { light: "rgba(248,234,206,0.75)", dark: "rgba(216,195,160,0.12)" }
  bleed-3: { light: "rgba(150,120,72,0.3)", dark: "rgba(150,110,60,0.18)" }
  structure: { light: "#5B5E3C", dark: "#5B5E3C" }
  structure-foreground: { light: "#FBF3E3", dark: "#FBF3E3" }
  structure-muted: { light: "#E6DCC4", dark: "#E6DCC4" }
  primary-edge: { light: "#221F12", dark: "#FFD21F" }
  grain: { light: "0.07", dark: "0.05" }
  overlay: { light: "rgba(34,31,18,0.36)", dark: "rgba(8,8,4,0.62)" }
---

# Aurora Desert, DESIGN.md

> Aurora Glass made rugged for business banking: a desert-sand canvas, olive-green structure and sand-paper glass, with signal yellow outlined in ink for the one action or alert that must be seen first. Built for field teams, fleets and crews.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/aurora-desert/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Aurora Desert is Aurora Glass after a week on gravel roads. The canvas is desert sand (`#D8C3A0`) under a fine grain, cards are sand-paper glass, and olive green (`#5B5E3C`) does the heavy lifting: the sidebar, the cash slab, table headers and every chart. Signal yellow (`#FFD21F`) is the only bright color and it behaves like a road sign: a filled plate with a 1.5px ink outline, reserved for the one action that moves money, an approval that is waiting or the week that broke budget. Labels are set in tracked capitals like stencils on equipment; corners stay generous, so it still feels like Aurora, only sturdier.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (business banking) · Default mode: light
- Edition: Desert, “Rugged and off-road” · Based on [Aurora Glass](https://freedesignmd.com/system/aurora-glass) by freedesignmd ([MIT](https://github.com/tammo1007/freedesignmd-library/blob/main/LICENSE)), adapted
- Type: Plus Jakarta Sans (display) · Figtree (body) · DM Mono (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Desert Sand `#D8C3A0` · Olive Green `#5B5E3C` · Signal Yellow `#FFD21F`
- Brand color (`primary`): `#FFD21F` light · `#FFD21F` dark, on primary, text is `#1F1C0B` / `#1F1C0B`
- Corners: 10px / 14px / 22px / 32px · Container 1120px · Base motion 320ms
- Demo: Mesaline, business banking for field crews

**Signature moves**

- Sand canvas under a 7% grain, with three slow bleeds: olive haze, sunlit sand and dust.
- Olive structure: the sidebar and the cash slab are solid `#5B5E3C` with sand text.
- Signal plates: every yellow fill carries a 1.5px `--primary-edge` outline so it reads on sand.
- Stencil labels: 12px Figtree at 600, uppercase, 0.08em tracking, on column heads, stats and eyebrows.
- Field-ready density: 24px card padding, 56px table rows and 48px buttons that work with gloves.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Desert Sand | `#D8C3A0` | `background`, `--glass`, `card` | Canvas, breathing room and the sand-paper panes |
| 30% | Olive Green | `#5B5E3C` | `--structure`, `chart-1`, `ring`, `--bleed-1` | Sidebar, the cash slab, table headers, charts, focus and the olive haze |
| 10% | Signal Yellow | `#FFD21F` | `primary`, `warning`, `chart-5` | The one action, the approval that is waiting, the week that broke budget |

- `primary` is the 10% and doubles as `warning`: in this edition an alert is a signal plate.
- Yellow is a fill, never text or a thin line on sand (1.18:1 on `background`). On olive (`--structure`) it reaches 4.66:1, so the strongest home for a yellow button is an olive surface.
- Links are ink with an olive underline; focus rings are olive in light mode and sand in dark mode.
- Rust (`destructive`) is the only other warm hue and appears only for errors, overdue invoices and frozen cards.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#D8C3A0` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#221F12` | 9.61:1 on background | Body text and headings on background |
| `card` | `--card` | `#F7F0E3` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#221F12` | 14.56:1 on card | Text on card |
| `muted` | `--muted` | `#E8DCC5` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#534C32` | 6.32:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#FFD21F` |  | Signal yellow, the 10%: Review approvals, Issue card, Pay invoice. Always with the ink edge on sand. |
| `primaryForeground` | `--primary-foreground` | `#1F1C0B` | 11.79:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#E6D9BF` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#221F12` | 11.82:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#E2DFC3` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#3B3D20` | 8.31:1 on accent | Text on accent |
| `border` | `--border` | `rgba(34,31,18,0.14)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(34,31,18,0.34)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#5B5E3C` |  | Focus ring |
| `destructive` | `--destructive` | `#8F2B15` |  | Rust for overdue invoices, declines and frozen or cancelled cards |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 8.32:1 on destructive | Text on destructive |
| `success` | `--success` | `#3A5A24` |  | Field green for money in and approved expenses |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 7.87:1 on success | Text on success |
| `warning` | `--warning` | `#FFD21F` |  | Signal yellow as an alert: approvals waiting, limits above 90% |
| `warningForeground` | `--warning-foreground` | `#1F1C0B` | 11.79:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#5B5E3C` `#A27E4F` `#2F3020` `#8E9160` `#FFD21F` | | Data series, in this order; `chart-5` is signal yellow, always outlined in ink, one point only |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#16150D` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#EFE4CE` | 14.52:1 on background | Body text and headings on background |
| `card` | `--card` | `#1F1E14` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#EFE4CE` | 13.28:1 on card | Text on card |
| `muted` | `--muted` | `#29281A` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#BFB291` | 7.07:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#FFD21F` |  | Signal yellow, the 10%: Review approvals, Issue card, Pay invoice. Always with the ink edge on sand. |
| `primaryForeground` | `--primary-foreground` | `#1F1C0B` | 11.79:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#2C2B1C` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#EFE4CE` | 11.34:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#333520` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#E6E2B8` | 9.54:1 on accent | Text on accent |
| `border` | `--border` | `rgba(239,228,206,0.1)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(239,228,206,0.22)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#D8C3A0` |  | Focus ring |
| `destructive` | `--destructive` | `#FF8F70` |  | Rust for overdue invoices, declines and frozen or cancelled cards |
| `destructiveForeground` | `--destructive-foreground` | `#1C0700` | 8.72:1 on destructive | Text on destructive |
| `success` | `--success` | `#A9CB7C` |  | Field green for money in and approved expenses |
| `successForeground` | `--success-foreground` | `#111A08` | 9.80:1 on success | Text on success |
| `warning` | `--warning` | `#FFD21F` |  | Signal yellow as an alert: approvals waiting, limits above 90% |
| `warningForeground` | `--warning-foreground` | `#1F1C0B` | 11.79:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#B3B67C` `#A88A5C` `#D8C3A0` `#7C8050` `#FFD21F` | | Data series, in this order; `chart-5` is signal yellow, always outlined in ink, one point only |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--glass` | `rgba(250,245,235,0.55)` | `rgba(216,195,160,0.07)` | Sand-paper card fill over the bleed; pair with blur(24px). |
| `--glass-edge` | `rgba(255,251,243,0.75)` | `rgba(216,195,160,0.14)` | 1px border on glass cards. |
| `--bleed-1` | `rgba(91,94,60,0.3)` | `rgba(91,94,60,0.34)` | Olive haze, top-left of the canvas. |
| `--bleed-2` | `rgba(248,234,206,0.75)` | `rgba(216,195,160,0.12)` | Sunlit sand, center-right. |
| `--bleed-3` | `rgba(150,120,72,0.3)` | `rgba(150,110,60,0.18)` | Dust, bottom-left. |
| `--structure` | `#5B5E3C` | `#5B5E3C` | The 30% as a solid surface: sidebar, cash slab, active nav, avatars. |
| `--structure-foreground` | `#FBF3E3` | `#FBF3E3` | Text and icons on structure. |
| `--structure-muted` | `#E6DCC4` | `#E6DCC4` | Secondary text on structure. |
| `--primary-edge` | `#221F12` | `#FFD21F` | 1.5px outline on signal-yellow fills so they read on sand. |
| `--grain` | `0.07` | `0.05` | Opacity of the canvas grain overlay. |
| `--overlay` | `rgba(34,31,18,0.36)` | `rgba(8,8,4,0.62)` | Dialog backdrop under blur(14px). |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Plus Jakarta Sans | 34px → 60px | 1.08 | 700 | -0.03em | – | `.type-display` |
| `h1` | Plus Jakarta Sans | 27px → 40px | 1.14 | 700 | -0.025em | – | `.type-h1` |
| `h2` | Plus Jakarta Sans | 21px → 26px | 1.25 | 600 | -0.015em | – | `.type-h2` |
| `h3` | Plus Jakarta Sans | 18px | 1.4 | 600 | -0.005em | – | `.type-h3` |
| `body` | Figtree | 16px | 1.65 | 400 | 0em | – | `.type-body` |
| `small` | Figtree | 14px | 1.55 | 400 | 0em | – | `.type-small` |
| `label` | Figtree | 12px | 1.3 | 600 | 0.08em | uppercase | `.type-label` |
| `mono` | DM Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | Plus Jakarta Sans | 30px → 40px | 1.1 | 700 | -0.02em | – | `.type-figure` |

- `h1`–`h3` elements map to the roles of the same name; `display` is for one hero headline per page.
- `label` is the stencil: always uppercase with 0.08em tracking; never use it for sentences.
- `figure` sets cash and totals (`.amount`, `.stat-value`) with tabular figures.
- Only the weights in this table are loaded; never use other weights.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-28` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 112 |

- Container: max 1120px, 24px side gutters (`.container`); dashboards open to the full main column beside the sidebar.
- Grid: 12 columns, 24px gap. Dashboard rows split 7 + 5 or 8 + 4; never more than three cards in a row.
- App shell: a 248px sidebar, a 72px top bar and the content grid. Below 1080px the sidebar collapses to icons; below 720px it becomes a bottom tab bar.
- Glass cards never touch the viewport edge: keep 16px of canvas visible on mobile and 24px on desktop.
- Bleed blobs are fixed to the viewport so they slowly parallax against scrolling cards.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 10px | badges, checkboxes, small chips |
| `--radius-md` | 14px | icon tiles, table header ends, tooltips (= shadcn `--radius`) |
| `--radius-lg` | 22px | cards, inputs, alerts, menus |
| `--radius-xl` | 32px | dialogs, hero slabs, large surfaces |
| `--radius-full` | 9999px | buttons, avatars, pills, switches, tabs |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 2px rgba(60,48,20,0.1)` |
| `--shadow-md` | light | `0 12px 32px -12px rgba(70,56,24,0.3), 0 1px 2px rgba(60,48,20,0.1)` |
| `--shadow-lg` | light | `0 40px 90px -24px rgba(70,56,24,0.42), 0 0 0 1px rgba(255,250,240,0.6)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.35)` |
| `--shadow-md` | dark | `0 12px 32px -12px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04)` |
| `--shadow-lg` | dark | `0 40px 90px -24px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.07)` |

`sm` = resting chips and selected tabs · `md` = cards · `lg` = dialogs, popovers and hovered cards. Nothing else casts a shadow.

## 6. Motion

**Steady engine.** Bleeds drift on a 40-second loop, cards rise 16px with a long ease-out and limit bars fill over the slow duration. Nothing bounces or shakes; heavy things move smoothly.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback, toggles |
| `--duration-fast` | 200ms | hover, focus, color changes |
| `--duration-base` | 320ms | menus, tabs, popovers, cards lifting |
| `--duration-slow` | 700ms | dialogs, progress fills and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Scroll reveal (`.reveal` → `.reveal.is-in`): rise 16px and fade over `--duration-slow`; siblings stagger by 90ms (`--reveal-index`).
- Use no durations other than the four above (the 40s bleed loop is the only ambient exception).
- `prefers-reduced-motion: reduce` → no transforms, reveals show immediately (included in tokens.css).

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Canvas & color bleed

```html
<div class="bleed" aria-hidden="true"><span></span><span></span><span></span></div>  <!-- first child of <body> -->
```

```css
.bleed {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background: var(--background);
}
.bleed span {
  position: absolute;
  width: 480px;
  height: 480px;
  border-radius: var(--radius-full);
  filter: blur(96px);
  animation: bleed-drift 40s var(--ease-standard) infinite alternate;
}
.bleed span:nth-child(1) {
  top: -120px;
  left: -100px;
  background: var(--bleed-1);
}
.bleed span:nth-child(2) {
  top: 30%;
  right: -140px;
  background: var(--bleed-2);
  animation-delay: -14s;
}
.bleed span:nth-child(3) {
  bottom: -160px;
  left: 22%;
  background: var(--bleed-3);
  animation-delay: -26s;
}
.bleed::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: var(--grain);
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
@keyframes bleed-drift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(48px, 36px, 0) scale(1.12);
  }
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-send" /></svg>  <!-- Lucide paths · icon-sm -->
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

### Card

```html
<article class="card"><header class="card-header"><h3 class="card-title">Spending</h3>…</header>…</article>  <!-- card-interactive when the whole card is a link -->
```

```css
.card {
  position: relative;
  background: var(--glass);
  color: var(--card-foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 24px;
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  transition: border-color var(--duration-base) var(--ease-out), box-shadow var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-out);
}
.card-interactive {
  cursor: pointer;
}
.card-interactive:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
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
  font-family: var(--font-display);
  font-size: var(--type-h3-size);
  line-height: var(--type-h3-leading);
  font-weight: var(--type-h3-weight);
  letter-spacing: var(--type-h3-tracking);
}
```

### Structure surface

```html
<section class="card card-structure">…</section>  <!-- or surface-structure on a sidebar, header or hero -->
```

```css
.surface-structure,
.card-structure {
  --foreground: var(--structure-foreground);
  --card-foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-muted);
  --border: color-mix(in oklab, var(--structure-foreground) 16%, transparent);
  --muted: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  --accent: color-mix(in oklab, var(--structure-foreground) 12%, var(--structure));
  --accent-foreground: var(--structure-foreground);
  --glass: color-mix(in oklab, black 18%, transparent);
  --glass-edge: color-mix(in oklab, var(--structure-foreground) 16%, transparent);
  --input: color-mix(in oklab, var(--structure-foreground) 40%, transparent);
  --card: color-mix(in oklab, black 22%, var(--structure));
  --secondary: color-mix(in oklab, var(--structure-foreground) 12%, var(--structure));
  --secondary-foreground: var(--structure-foreground);
  background: var(--structure);
  color: var(--structure-foreground);
}
.card-structure {
  border-color: color-mix(in oklab, var(--structure) 70%, var(--structure-foreground));
  background: linear-gradient(150deg, color-mix(in oklab, var(--structure) 92%, white), var(--structure) 60%);
}
```

### Button

```html
<button class="btn btn-primary">Send money</button>  <!-- btn-secondary · btn-outline · btn-ghost · btn-sm · btn-icon · btn-block -->
```

```css
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 26px;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.005em;
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  background: transparent;
  color: var(--foreground);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard);
}
.btn .icon {
  width: 18px;
  height: 18px;
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  border: 1.5px solid var(--primary-edge);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 3px 0 var(--primary-edge);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 92%, black);
  transform: translateY(-1px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), 0 4px 0 var(--primary-edge);
}
.btn-primary:active:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 85%, black);
  transform: translateY(2px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 1px 0 var(--primary-edge);
}
.btn-secondary {
  background: var(--glass);
  color: var(--foreground);
  border-color: var(--glass-edge);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn-secondary:active:not(:disabled) {
  background: var(--secondary);
}
.btn-outline {
  color: var(--foreground);
  border-color: color-mix(in oklab, var(--foreground) 26%, transparent);
}
.btn-outline:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
  border-color: transparent;
}
.btn-ghost {
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn-sm {
  height: 36px;
  padding: 0 16px;
  font-size: 14px;
}
.btn-icon {
  width: 44px;
  height: 44px;
  padding: 0;
}
.btn-icon.btn-sm {
  width: 36px;
  height: 36px;
}
.btn-block {
  width: 100%;
}
.btn:focus-visible {
  outline: 3px solid var(--ring);
  outline-offset: 3px;
}
.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}
```

### Field & input

```html
<label class="field"><span class="field-label">IBAN</span><input class="input" placeholder="NO93 8601 1117 947" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error · input-amount -->
```

```css
.field {
  display: grid;
  gap: 8px;
}
.field-label {
  font-family: var(--font-sans);
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--foreground);
}
.field-hint {
  font-size: 13px;
  line-height: 1.45;
  color: var(--muted-foreground);
}
.field-error {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--destructive);
}
.input {
  display: block;
  width: 100%;
  height: 52px;
  padding: 0 20px;
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--foreground);
  background: color-mix(in oklab, var(--card) 72%, transparent);
  border: 1px solid var(--input);
  border-radius: var(--radius-lg);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.input:hover:not(:disabled):not(:focus) {
  border-color: color-mix(in oklab, var(--foreground) 45%, transparent);
}
.input:focus,
.input:focus-visible {
  border-color: var(--ring);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--ring) 22%, transparent);
}
.input[aria-invalid="true"] {
  border-color: var(--destructive);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--destructive) 20%, transparent);
}
.input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: var(--muted);
}
.input-amount {
  height: 72px;
  font-family: var(--font-figure);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.input-group {
  position: relative;
}
.input-group > .input {
  padding-left: 46px;
}
.input-prefix {
  position: absolute;
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
  color: var(--muted-foreground);
  font-family: var(--font-figure);
  font-weight: 600;
  pointer-events: none;
}
```

### Select

```html
<div class="select"><select class="input"><option>Everyday ·· 4821</option></select></div>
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
  width: 8px;
  height: 8px;
  border-right: 1.75px solid var(--muted-foreground);
  border-bottom: 1.75px solid var(--muted-foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
```

### Badge

```html
<span class="badge badge-soft" data-tone="success">Approved</span>  <!-- badge-solid · badge-outline; tones: structure (default) · accent · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--structure);
  --tone-foreground: var(--structure-foreground);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 11px;
  border-radius: var(--radius-full);
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.07em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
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
  border: 1px solid var(--tone);
}
.badge-solid[data-tone="accent"],
.badge-solid[data-tone="warning"] {
  border: 1.5px solid var(--primary-edge);
}
.badge-soft {
  background: color-mix(in oklab, var(--tone) 22%, var(--card));
  color: var(--foreground);
  border: 1px solid color-mix(in oklab, var(--tone) 40%, transparent);
}
.badge-outline {
  background: transparent;
  color: var(--foreground);
  border: 1px solid var(--border);
}
```

### Navigation

```html
<nav class="nav nav-vertical surface-structure"><a class="nav-link" aria-current="page">Overview</a><a class="nav-link">Crew cards</a></nav>  <!-- lives on the olive structure surface · nav-bar for a glass top bar -->
```

```css
.nav {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-bar {
  height: 68px;
  padding: 0 24px;
  background: var(--glass);
  border-bottom: 1px solid var(--glass-edge);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
}
.nav-vertical {
  flex-direction: column;
  align-items: stretch;
}
.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 14px;
  border-radius: var(--radius-full);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0em;
  color: var(--muted-foreground);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.nav-link:hover {
  color: var(--foreground);
  background: var(--accent);
}
.nav-link[aria-current="page"] {
  color: var(--structure-foreground);
  background: color-mix(in oklab, var(--structure-foreground) 16%, transparent);
}
.nav-link[aria-current="page"]::after {
  content: "";
  width: 7px;
  height: 7px;
  margin-left: auto;
  border-radius: var(--radius-full);
  background: var(--primary);
}
.nav-link .badge {
  margin-left: auto;
}
```

### Tabs

```html
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">Month</button>…</div>
```

```css
.tabs {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  background: color-mix(in oklab, var(--foreground) 7%, transparent);
  border-radius: var(--radius-full);
}
.tab {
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
  letter-spacing: 0em;
  transition: color var(--duration-base) var(--ease-standard), background-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard);
}
.tab:hover:not([aria-selected="true"]) {
  color: var(--foreground);
}
.tab[aria-selected="true"] {
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
}
.tab:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Chip

```html
<button class="chip" aria-pressed="true">Groceries</button>
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--input);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}
.chip[aria-pressed="true"] {
  background: var(--structure);
  border-color: var(--structure);
  color: var(--structure-foreground);
}
.chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Online payments</label>
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-weight: 500;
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
  width: 44px;
  height: 26px;
  border-radius: var(--radius-full);
  background: var(--input);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-instant) var(--ease-standard);
}
.switch input:checked + .switch-track {
  background: var(--foreground);
}
.switch input:checked + .switch-track::after {
  transform: translateX(18px);
}
.switch input:focus-visible + .switch-track {
  outline: 3px solid var(--ring);
  outline-offset: 2px;
}
```

### Table

```html
<div class="table-wrap"><table class="table"><thead><tr><th>…</th><th class="num">Amount</th></tr></thead><tbody>…</tbody></table></div>
```

```css
.table-wrap {
  overflow-x: auto;
}
.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.table th {
  height: 40px;
  padding: 0 16px;
  text-align: left;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: var(--structure);
  color: var(--structure-foreground);
  white-space: nowrap;
}
.table th:first-child {
  border-radius: var(--radius-md) 0 0 var(--radius-md);
}
.table th:last-child {
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}
.table td {
  height: 56px;
  padding: 0 16px;
  border-bottom: 1px solid var(--border);
  color: var(--foreground);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.table tbody tr:last-child td {
  border-bottom: 0;
}
.table tbody tr:hover td {
  background: var(--accent);
  color: var(--accent-foreground);
}
.table .num {
  text-align: right;
}
```

### List row

```html
<ul class="list"><li class="list-row"><span class="icon-tile">…</span><span><b class="list-row-title">Rent</b><span class="list-row-meta">Dec 28</span></span><span class="amount">€1,450.00</span></li></ul>
```

```css
.list {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 10px 12px;
  margin: 0 -12px;
  border-radius: var(--radius-md);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.list-row:hover {
  background: var(--accent);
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
  line-height: 1.4;
  color: var(--muted-foreground);
}
.icon-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: var(--secondary);
  color: var(--secondary-foreground);
}
.icon-tile .icon {
  width: 20px;
  height: 20px;
}
```

### Amount

```html
<span class="amount">€48,250<span class="amount-minor">.72</span></span>  <!-- amount-in · amount-out · amount-pending -->
```

```css
.amount {
  font-family: var(--font-figure);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.amount-minor {
  font-size: 0.58em;
  font-weight: 600;
  letter-spacing: 0;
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
<div class="stat"><span class="stat-label">Spent in December</span><span class="stat-value">€3,284.10</span><span class="stat-delta" data-trend="down">12% less than November</span></div>
```

```css
.stat {
  display: grid;
  gap: 4px;
}
.stat-label {
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.stat-value {
  font-family: var(--font-figure);
  font-size: var(--type-h2-size);
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.stat-delta[data-trend="up"] {
  color: var(--success);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="70" style="--value: 70%"><span class="progress-fill"></span></div>  <!-- data-tone: accent · warning · success -->
```

```css
.progress {
  position: relative;
  height: 8px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 10%, transparent);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: var(--chart-1);
  transition: width var(--duration-slow) var(--ease-out);
}
.progress[data-tone="accent"] .progress-fill {
  background: var(--primary);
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
<svg class="ring" viewBox="0 0 120 120" style="--value: 68"><circle class="ring-track" cx="60" cy="60" r="52" /><circle class="ring-fill" cx="60" cy="60" r="52" pathLength="100" /></svg>
```

```css
.ring {
  width: 120px;
  height: 120px;
  transform: rotate(-90deg);
}
.ring circle {
  fill: none;
  stroke-width: 10;
}
.ring-track {
  stroke: color-mix(in oklab, var(--foreground) 10%, transparent);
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
<svg class="chart" viewBox="0 0 640 220"><line class="chart-grid" …/><rect class="chart-bar" …/><rect class="chart-highlight" …/></svg>  <!-- chart-bar-muted · chart-line · chart-area · chart-ref · chart-axis -->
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
  font-size: 11px;
  font-weight: 500;
}
.chart-bar {
  fill: var(--chart-1);
}
.chart-bar-muted {
  fill: var(--chart-2);
}
.chart-highlight {
  fill: var(--chart-5);
  stroke: var(--primary-edge);
  stroke-width: 1.5;
}
.chart-line {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.chart-area {
  fill: var(--chart-1);
  opacity: 0.14;
}
.chart-ref {
  stroke: var(--muted-foreground);
  stroke-width: 1;
  stroke-dasharray: 4 5;
}
```

### Alert

```html
<div class="alert" data-tone="accent" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>3 expenses need approval</b><span>…</span></div><button class="btn btn-sm btn-primary">Review</button></div>
```

```css
.alert {
  --tone: var(--structure);
  --tone-foreground: var(--structure-foreground);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  background: color-mix(in oklab, var(--tone) 10%, var(--card));
  border: 1px solid color-mix(in oklab, var(--tone) 28%, transparent);
  color: var(--foreground);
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
  width: 38px;
  height: 38px;
  border-radius: var(--radius-full);
  background: var(--tone);
  color: var(--tone-foreground);
}
.alert[data-tone="accent"] .alert-icon,
.alert[data-tone="warning"] .alert-icon {
  border: 1.5px solid var(--primary-edge);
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
<span class="avatar">SL</span>  <!-- avatar-sm · avatar-lg -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--structure);
  color: var(--structure-foreground);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
}
.avatar-sm {
  width: 32px;
  height: 32px;
  font-size: 12px;
}
.avatar-lg {
  width: 56px;
  height: 56px;
  font-size: 18px;
}
```

### Dialog

```html
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>  <!-- add is-open after removing hidden -->
```

```css
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--overlay);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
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
  max-height: calc(100vh - 48px);
  overflow: auto;
  background: color-mix(in oklab, var(--card) 90%, transparent);
  color: var(--card-foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  padding: 36px;
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  transform: translateY(var(--reveal-distance));
  transition: transform var(--duration-slow) var(--ease-out);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Transfer scheduled</div>  <!-- add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  border-radius: var(--radius-full);
  background: var(--foreground);
  color: var(--background);
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 16px);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out);
}
.toast.is-in {
  opacity: 1;
  transform: translate(-50%, 0);
}
```

### Signal dot

```html
<button class="btn btn-icon btn-ghost">…<span class="signal-dot"></span></button>  <!-- the 10%: one per view -->
```

```css
.signal-dot {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 10px;
  height: 10px;
  border-radius: var(--radius-full);
  background: var(--primary);
  box-shadow: 0 0 0 1.5px var(--primary-edge), 0 0 0 3px var(--background);
}
```

### Text link

```html
<a class="link" href="…">View all</a>
```

```css
.link {
  color: var(--foreground);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--ring);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  transition: text-decoration-color var(--duration-fast) var(--ease-standard);
}
.link:hover {
  text-decoration-color: currentColor;
}
```

## 8. Data, imagery & iconography

**Money.** Business amounts show the currency code on totals (`USD 284,610.40`) and the symbol in lists (`$412.60`). Money in gets a plus sign and field green (`success`); money out is ink with a true minus; pending items carry a `Pending` badge.

**Charts.** Olive (`chart-1`) for money in, dune (`chart-2`) for money out, deep olive and sage for further series. Signal yellow (`chart-5`) marks one bar only and always gets a 1.5px ink stroke. Gridlines use `--border`.

**Imagery.** Overcast daylight on working landscapes: gravel, dunes, machinery and canvas. Warm grade, slightly desaturated, light grain. Never neon, never stock handshakes.

**Icons.** Rounded 1.75px stroke icons at 22px (Lucide): truck, fuel, wrench, map-pin. Nav icons sit on the olive sidebar in sand; a yellow `.signal-dot` marks the item that needs action.

## 9. Do / Don't

**Do**

- Put yellow on olive, or give it the ink edge when it sits on sand
- Use one yellow plate per screen: the main action or the waiting approval
- Use stencil labels for column heads, stats and section eyebrows
- Show spending limits as 8px bars; a bar above 90% turns yellow
- Write like a site lead: short and verb-first ("Approve $412.60 for diesel")

**Don't**

- Don't set text or hairlines in yellow on sand
- Don't add a fourth hue for decoration; rust is for errors only
- Don't use pure black; ink is `#221F12`
- Don't remove the grain or the bleed; flat sand looks unfinished
- Don't stack glass on glass more than once; the second layer loses the bleed

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Aurora Desert, tokens.css
 * Local design library: designs/aurora-desert
 * Desert edition of Aurora Finance, based on Aurora Glass by freedesignmd (MIT), adapted (https://freedesignmd.com/system/aurora-glass).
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
  --type-display-size: clamp(34px, 24.34px + 2.476vw, 60px);
  --type-display-leading: 1.08;
  --type-display-weight: 700;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(27px, 22.17px + 1.238vw, 40px);
  --type-h1-leading: 1.14;
  --type-h1-weight: 700;
  --type-h1-tracking: -0.025em;
  --type-h2-size: clamp(21px, 19.14px + 0.476vw, 26px);
  --type-h2-leading: 1.25;
  --type-h2-weight: 600;
  --type-h2-tracking: -0.015em;
  --type-h3-size: 18px;
  --type-h3-leading: 1.4;
  --type-h3-weight: 600;
  --type-h3-tracking: -0.005em;
  --type-body-size: 16px;
  --type-body-leading: 1.65;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 14px;
  --type-small-leading: 1.55;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 12px;
  --type-label-leading: 1.3;
  --type-label-weight: 600;
  --type-label-tracking: 0.08em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.55;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(30px, 26.29px + 0.952vw, 40px);
  --type-figure-leading: 1.1;
  --type-figure-weight: 700;
  --type-figure-tracking: -0.02em;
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
  --radius: 14px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-xl: 32px;
  --radius-full: 9999px;
  --duration-instant: 120ms;
  --duration-fast: 200ms;
  --duration-base: 320ms;
  --duration-slow: 700ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 16px;
  --reveal-stagger: 90ms;
  --container-max: 1120px;
  --gutter: 24px;
  --section-y: 112px;
  --section-y-mobile: 64px;
  --measure: 60ch;
  --background: #D8C3A0;
  --foreground: #221F12;
  --card: #F7F0E3;
  --card-foreground: #221F12;
  --muted: #E8DCC5;
  --muted-foreground: #534C32;
  --primary: #FFD21F;
  --primary-foreground: #1F1C0B;
  --secondary: #E6D9BF;
  --secondary-foreground: #221F12;
  --accent: #E2DFC3;
  --accent-foreground: #3B3D20;
  --border: rgba(34,31,18,0.14);
  --input: rgba(34,31,18,0.34);
  --ring: #5B5E3C;
  --destructive: #8F2B15;
  --destructive-foreground: #FFFFFF;
  --success: #3A5A24;
  --success-foreground: #FFFFFF;
  --warning: #FFD21F;
  --warning-foreground: #1F1C0B;
  --chart-1: #5B5E3C;
  --chart-2: #A27E4F;
  --chart-3: #2F3020;
  --chart-4: #8E9160;
  --chart-5: #FFD21F;
  --shadow-sm: 0 1px 2px rgba(60,48,20,0.1);
  --shadow-md: 0 12px 32px -12px rgba(70,56,24,0.3), 0 1px 2px rgba(60,48,20,0.1);
  --shadow-lg: 0 40px 90px -24px rgba(70,56,24,0.42), 0 0 0 1px rgba(255,250,240,0.6);
  --glass: rgba(250,245,235,0.55);
  --glass-edge: rgba(255,251,243,0.75);
  --bleed-1: rgba(91,94,60,0.3);
  --bleed-2: rgba(248,234,206,0.75);
  --bleed-3: rgba(150,120,72,0.3);
  --structure: #5B5E3C;
  --structure-foreground: #FBF3E3;
  --structure-muted: #E6DCC4;
  --primary-edge: #221F12;
  --grain: 0.07;
  --overlay: rgba(34,31,18,0.36);
}

.dark {
  --background: #16150D;
  --foreground: #EFE4CE;
  --card: #1F1E14;
  --card-foreground: #EFE4CE;
  --muted: #29281A;
  --muted-foreground: #BFB291;
  --primary: #FFD21F;
  --primary-foreground: #1F1C0B;
  --secondary: #2C2B1C;
  --secondary-foreground: #EFE4CE;
  --accent: #333520;
  --accent-foreground: #E6E2B8;
  --border: rgba(239,228,206,0.1);
  --input: rgba(239,228,206,0.22);
  --ring: #D8C3A0;
  --destructive: #FF8F70;
  --destructive-foreground: #1C0700;
  --success: #A9CB7C;
  --success-foreground: #111A08;
  --warning: #FFD21F;
  --warning-foreground: #1F1C0B;
  --chart-1: #B3B67C;
  --chart-2: #A88A5C;
  --chart-3: #D8C3A0;
  --chart-4: #7C8050;
  --chart-5: #FFD21F;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.35);
  --shadow-md: 0 12px 32px -12px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04);
  --shadow-lg: 0 40px 90px -24px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.07);
  --glass: rgba(216,195,160,0.07);
  --glass-edge: rgba(216,195,160,0.14);
  --bleed-1: rgba(91,94,60,0.34);
  --bleed-2: rgba(216,195,160,0.12);
  --bleed-3: rgba(150,110,60,0.18);
  --structure: #5B5E3C;
  --structure-foreground: #FBF3E3;
  --structure-muted: #E6DCC4;
  --primary-edge: #FFD21F;
  --grain: 0.05;
  --overlay: rgba(8,8,4,0.62);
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
