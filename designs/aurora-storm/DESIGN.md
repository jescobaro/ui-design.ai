---
name: "Aurora Storm"
slug: "aurora-storm"
schema: "freedesignmd/v2"
description: "Aurora Glass turned technical for investing: a storm-gray canvas, matte-black glass panes and a single safety-orange signal for the order, alert or price that must be seen first. Mono figures, tighter corners, firm and precise."
family: "Aurora Finance"
edition: "Storm"
based_on: "Aurora Glass by freedesignmd (MIT), adapted"
based_on_url: "https://freedesignmd.com/system/aurora-glass"
aesthetic: "glass"
industry: "finance"
tags: ["investing", "trading", "portfolio", "glass", "60-30-10", "dark"]
default_mode: "dark"
created: "2026-12-11"
order: 3
demo: "Squallmark, an investing and trading terminal"
i18n:
  es:
    description: "Aurora Glass en clave técnica para invertir: lienzo gris tormenta, paneles de vidrio negro mate y una sola señal naranja de seguridad para la orden, la alerta o el precio que debe verse primero. Cifras monoespaciadas, esquinas más cerradas, firme y preciso."
    demo: "Squallmark, una terminal de inversión y trading"
palette:
  - { role: dominant, share: 60, name: "Storm Gray", hex: "#5A6068" }
  - { role: secondary, share: 30, name: "Matte Black", hex: "#1C1D20" }
  - { role: accent, share: 10, name: "Safety Orange", hex: "#FF5F00" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Figtree"
  mono: "DM Mono"
  figure: "DM Mono"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#E4E6E9"
    foreground: "#1C1D20"
    card: "#F5F6F7"
    cardForeground: "#1C1D20"
    muted: "#D8DBDF"
    mutedForeground: "#4B5159"
    primary: "#FF5F00"
    primaryForeground: "#1C1D20"
    secondary: "#D3D6DA"
    secondaryForeground: "#1C1D20"
    accent: "#DCDFE3"
    accentForeground: "#1C1D20"
    border: "rgba(28,29,32,0.12)"
    input: "rgba(28,29,32,0.32)"
    ring: "#1C1D20"
    destructive: "#C8102E"
    destructiveForeground: "#FFFFFF"
    success: "#146B43"
    successForeground: "#FFFFFF"
    warning: "#FFC53D"
    warningForeground: "#2A1D00"
  dark:
    background: "#5A6068"
    foreground: "#F6F7F8"
    card: "#1C1D20"
    cardForeground: "#F2F3F5"
    muted: "#2A2C31"
    mutedForeground: "#AEB4BC"
    primary: "#FF5F00"
    primaryForeground: "#1C1D20"
    secondary: "#34373D"
    secondaryForeground: "#F2F3F5"
    accent: "#3D4148"
    accentForeground: "#FFFFFF"
    border: "rgba(255,255,255,0.1)"
    input: "rgba(255,255,255,0.22)"
    ring: "#F6F7F8"
    destructive: "#FF5C7A"
    destructiveForeground: "#1C1D20"
    success: "#3DD68C"
    successForeground: "#0A1F14"
    warning: "#FFC53D"
    warningForeground: "#2A1D00"
chart:
  light: ["#1C1D20", "#8F97A1", "#5A6068", "#BEC4CB", "#FF5F00"]
  dark: ["#E3E6EA", "#6B737D", "#9AA2AC", "#C4CAD1", "#FF5F00"]
type:
  display: { font: display, size: 60, size_mobile: 34, leading: 1.08, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 40, size_mobile: 27, leading: 1.14, weight: 700, tracking: "-0.025em" }
  h2: { font: display, size: 26, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.65, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.55, weight: 400, tracking: "0em" }
  label: { font: mono, size: 12, size_mobile: 12, leading: 1.3, weight: 500, tracking: "0.06em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 44, size_mobile: 30, leading: 1.05, weight: 500, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "8px", md: "12px", lg: "18px", xl: "24px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(20,22,26,0.08)"
    md: "0 12px 32px -12px rgba(20,22,26,0.28), 0 1px 2px rgba(20,22,26,0.08)"
    lg: "0 40px 90px -24px rgba(20,22,26,0.4), 0 0 0 1px rgba(255,255,255,0.6)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.35)"
    md: "0 14px 34px -14px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)"
    lg: "0 40px 90px -24px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 320, slow: 700 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 16, stagger_ms: 90 }
layout: { max_width: 1120, columns: 12, gutter: 20, section_y: 112, section_y_mobile: 64, measure: "60ch" }
extras:
  glass: { light: "rgba(255,255,255,0.55)", dark: "rgba(28,29,32,0.66)" }
  glass-edge: { light: "rgba(255,255,255,0.8)", dark: "rgba(255,255,255,0.1)" }
  bleed-1: { light: "rgba(90,96,104,0.28)", dark: "rgba(28,29,32,0.5)" }
  bleed-2: { light: "rgba(255,255,255,0.75)", dark: "rgba(170,178,188,0.3)" }
  bleed-3: { light: "rgba(28,29,32,0.12)", dark: "rgba(18,19,22,0.45)" }
  structure: { light: "#1C1D20", dark: "#1C1D20" }
  structure-foreground: { light: "#F2F3F5", dark: "#F2F3F5" }
  structure-muted: { light: "#A3A9B1", dark: "#A3A9B1" }
  structure-success: { light: "#3DD68C", dark: "#3DD68C" }
  structure-destructive: { light: "#FF5C7A", dark: "#FF5C7A" }
  overlay: { light: "rgba(28,29,32,0.36)", dark: "rgba(10,11,13,0.6)" }
---

# Aurora Storm, DESIGN.md

> Aurora Glass turned technical for investing: a storm-gray canvas, matte-black glass panes and a single safety-orange signal for the order, alert or price that must be seen first. Mono figures, tighter corners, firm and precise.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/aurora-storm/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **dark**: keep `class="dark"` on `<html>`; light mode is `:root` without it (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Aurora Storm is Aurora Glass under a weather front. The canvas is storm gray (`#5A6068`) with slow pools of darker and lighter cloud; panes are matte-black glass (`#1C1D20`) that carry the data; and safety orange (`#FF5F00`) is the single signal: the order button, a triggered price alert and the live marker on a chart. Every figure is set in DM Mono with tabular spacing, labels are uppercase mono, and corners tighten to 18px so tables and tickets feel machined. Nothing glows except the one thing you must act on.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (investing and trading) · Default mode: dark
- Edition: Storm, “Firm, technical and precise” · Based on [Aurora Glass](https://freedesignmd.com/system/aurora-glass) by freedesignmd ([MIT](https://github.com/tammo1007/freedesignmd-library/blob/main/LICENSE)), adapted
- Type: Plus Jakarta Sans (display) · Figtree (body) · DM Mono (mono) · DM Mono (figures)
- 60-30-10: Storm Gray `#5A6068` · Matte Black `#1C1D20` · Safety Orange `#FF5F00`
- Brand color (`primary`): `#FF5F00` light · `#FF5F00` dark, on primary, text is `#1C1D20` / `#1C1D20`
- Corners: 8px / 12px / 18px / 24px · Container 1120px · Base motion 320ms
- Demo: Squallmark, an investing and trading terminal

**Signature moves**

- Storm canvas with cloud pools: `--bleed-1` and `--bleed-3` darken, `--bleed-2` lifts.
- Matte-black panes: 66% black glass, 24px blur and a 1px top highlight that reads like a machined edge.
- Mono figures: every price, quantity and balance in DM Mono 500 with tabular numerals and an explicit sign.
- Big numbers live on the canvas: the portfolio value and its chart sit directly on storm gray to keep the 60%.
- The orange signal: order button, live price marker and triggered alert; never decoration or a chart series.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Storm Gray | `#5A6068` | `background` (dark), `--bleed-2` | Canvas and breathing room; the portfolio value and its chart sit directly on it |
| 30% | Matte Black | `#1C1D20` | `--structure`, `card`, `--glass` (dark) | Sidebar, panes, order ticket, table headers |
| 10% | Safety Orange | `#FF5F00` | `primary`, `chart-5` | The order button, the live price marker, a triggered alert |

- `primary` is the 10%. The shadcn `accent` role is a neutral hover tint.
- On the dark storm canvas only `foreground` passes for text (5.92:1). Muted text, status colors and the orange button belong on panes, where they reach 6:1 or more.
- Direction is shown by sign and arrow first (▲ +1.24%, ▼ −0.38%); `success` and `destructive` color the figure and arrow, never the whole row.
- Matte-black structure stays black in both modes, so `.surface-structure` swaps `success` and `destructive` for `--structure-success` and `--structure-destructive` there.
- Default mode is dark. Light mode turns the canvas pale (`#E4E6E9`) and keeps matte-black structure for the sidebar and order ticket.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#E4E6E9` |  | Page canvas: the 60%. In dark mode only `foreground` text sits on it |
| `foreground` | `--foreground` | `#1C1D20` | 13.48:1 on background | Body text and headings on background |
| `card` | `--card` | `#F5F6F7` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#1C1D20` | 15.58:1 on card | Text on card |
| `muted` | `--muted` | `#D8DBDF` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#4B5159` | 5.77:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#FF5F00` |  | Safety orange, the 10%: Review order, Place order, a triggered alert. One per screen, on a pane. |
| `primaryForeground` | `--primary-foreground` | `#1C1D20` | 5.53:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#D3D6DA` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#1C1D20` | 11.56:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#DCDFE3` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#1C1D20` | 12.61:1 on accent | Text on accent |
| `border` | `--border` | `rgba(28,29,32,0.12)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(28,29,32,0.32)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#1C1D20` |  | Focus ring |
| `destructive` | `--destructive` | `#C8102E` |  | Losses (figure and arrow), rejected orders, closing a position |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.88:1 on destructive | Text on destructive |
| `success` | `--success` | `#146B43` |  | Gains (figure and arrow), filled orders |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 6.53:1 on success | Text on success |
| `warning` | `--warning` | `#FFC53D` |  | Amber for pending orders and margin nudges |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.44:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#1C1D20` `#8F97A1` `#5A6068` `#BEC4CB` `#FF5F00` | | Data series, in this order; `chart-5` is safety orange and marks the live point only |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#5A6068` |  | Page canvas: the 60%. In dark mode only `foreground` text sits on it |
| `foreground` | `--foreground` | `#F6F7F8` | 5.92:1 on background | Body text and headings on background |
| `card` | `--card` | `#1C1D20` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#F2F3F5` | 15.18:1 on card | Text on card |
| `muted` | `--muted` | `#2A2C31` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#AEB4BC` | 6.69:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#FF5F00` |  | Safety orange, the 10%: Review order, Place order, a triggered alert. One per screen, on a pane. |
| `primaryForeground` | `--primary-foreground` | `#1C1D20` | 5.53:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#34373D` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#F2F3F5` | 10.75:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#3D4148` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#FFFFFF` | 10.25:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.1)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(255,255,255,0.22)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#F6F7F8` |  | Focus ring |
| `destructive` | `--destructive` | `#FF5C7A` |  | Losses (figure and arrow), rejected orders, closing a position |
| `destructiveForeground` | `--destructive-foreground` | `#1C1D20` | 5.67:1 on destructive | Text on destructive |
| `success` | `--success` | `#3DD68C` |  | Gains (figure and arrow), filled orders |
| `successForeground` | `--success-foreground` | `#0A1F14` | 9.18:1 on success | Text on success |
| `warning` | `--warning` | `#FFC53D` |  | Amber for pending orders and margin nudges |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.44:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#E3E6EA` `#6B737D` `#9AA2AC` `#C4CAD1` `#FF5F00` | | Data series, in this order; `chart-5` is safety orange and marks the live point only |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--glass` | `rgba(255,255,255,0.55)` | `rgba(28,29,32,0.66)` | Pane fill: frosted white in light mode, matte-black glass in dark mode; pair with blur(24px). |
| `--glass-edge` | `rgba(255,255,255,0.8)` | `rgba(255,255,255,0.1)` | 1px border on panes; the top edge also gets a 1px inner highlight. |
| `--bleed-1` | `rgba(90,96,104,0.28)` | `rgba(28,29,32,0.5)` | Matte pool, top-left of the canvas. |
| `--bleed-2` | `rgba(255,255,255,0.75)` | `rgba(170,178,188,0.3)` | Silver break in the clouds, center-right. |
| `--bleed-3` | `rgba(28,29,32,0.12)` | `rgba(18,19,22,0.45)` | Deep pool, bottom-left. |
| `--structure` | `#1C1D20` | `#1C1D20` | The 30% as a solid surface: sidebar, order ticket, active nav, avatars. |
| `--structure-foreground` | `#F2F3F5` | `#F2F3F5` | Text and icons on structure. |
| `--structure-muted` | `#A3A9B1` | `#A3A9B1` | Secondary text on structure. |
| `--structure-success` | `#3DD68C` | `#3DD68C` | Gains on matte-black structure (the light-mode `success` is too dark there). |
| `--structure-destructive` | `#FF5C7A` | `#FF5C7A` | Losses on matte-black structure. |
| `--overlay` | `rgba(28,29,32,0.36)` | `rgba(10,11,13,0.6)` | Dialog backdrop under blur(14px). |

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
| `label` | DM Mono | 12px | 1.3 | 500 | 0.06em | uppercase | `.type-label` |
| `mono` | DM Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | DM Mono | 30px → 44px | 1.05 | 500 | -0.03em | – | `.type-figure` |

- `h1`–`h3` elements map to the roles of the same name; `display` is for one hero headline per page.
- `figure` is DM Mono 500: prices, quantities, balances and timestamps. Always tabular, always signed when it is a change.
- `label` is uppercase DM Mono with 0.06em tracking: column heads, stat labels, tickers.
- Only the weights in this table are loaded; never use other weights.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-28` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 112 |

- Container: max 1120px, 20px gutters (`.container`); the terminal itself opens to the full main column.
- Grid: 12 columns, 20px gap. The order ticket keeps a fixed 360px column on the right; everything else flows in the remaining width.
- App shell: a 232px matte-black sidebar, a 64px top bar and the content grid. Below 1080px the ticket drops under the chart; below 720px the sidebar becomes a bottom tab bar.
- Keep at least 20px of storm gray between panes: the canvas is the 60%, not a gutter.
- Tables are dense: 48px rows, right-aligned numbers, the symbol column sticky on small screens.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 8px | badges, checkboxes, small chips |
| `--radius-md` | 12px | icon tiles, inputs, table header ends (= shadcn `--radius`) |
| `--radius-lg` | 18px | panes, cards, alerts, menus |
| `--radius-xl` | 24px | dialogs, hero slabs, large surfaces |
| `--radius-full` | 9999px | buttons, avatars, pills, switches, tabs |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 2px rgba(20,22,26,0.08)` |
| `--shadow-md` | light | `0 12px 32px -12px rgba(20,22,26,0.28), 0 1px 2px rgba(20,22,26,0.08)` |
| `--shadow-lg` | light | `0 40px 90px -24px rgba(20,22,26,0.4), 0 0 0 1px rgba(255,255,255,0.6)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.35)` |
| `--shadow-md` | dark | `0 14px 34px -14px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)` |
| `--shadow-lg` | dark | `0 40px 90px -24px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)` |

`sm` = chips and selected tabs · `md` = panes · `lg` = dialogs and popovers. Panes also carry an inset 1px top highlight.

## 6. Motion

**Precise, not playful.** Panes rise 16px with a long ease-out, the cloud pools drift on a 40-second loop and the live marker pulses once per update. Prices update in place: no flashing rows, no counters, no bounce.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback, toggles |
| `--duration-fast` | 200ms | hover, focus, color changes |
| `--duration-base` | 320ms | menus, tabs, popovers, cards lifting |
| `--duration-slow` | 700ms | dialogs, progress fills and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Scroll reveal (`.reveal` → `.reveal.is-in`): rise 16px and fade over `--duration-slow`; siblings stagger by 90ms.
- Use no durations other than the four above (the 40s bleed loop and the live-marker pulse are the only ambient motion).
- `prefers-reduced-motion: reduce` → no transforms, no pulse, reveals show immediately.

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
<article class="card"><header class="card-header"><h3 class="card-title">Positions</h3>…</header>…</article>  <!-- the pane · card-interactive when the whole card is a link -->
```

```css
.card {
  position: relative;
  background: var(--glass);
  color: var(--card-foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-lg);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.07), var(--shadow-md);
  padding: 22px;
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  transition: border-color var(--duration-base) var(--ease-out), box-shadow var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-out);
}
.card-interactive {
  cursor: pointer;
}
.card-interactive:hover {
  transform: translateY(-3px);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.07), var(--shadow-lg);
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
<section class="card card-structure">…</section>  <!-- matte black: sidebar, order ticket · or surface-structure on any region -->
```

```css
.surface-structure,
.card-structure {
  --foreground: var(--structure-foreground);
  --card-foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-muted);
  --border: color-mix(in oklab, var(--structure-foreground) 12%, transparent);
  --muted: color-mix(in oklab, var(--structure-foreground) 8%, var(--structure));
  --accent: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  --accent-foreground: var(--structure-foreground);
  --glass: color-mix(in oklab, var(--structure-foreground) 6%, transparent);
  --glass-edge: color-mix(in oklab, var(--structure-foreground) 12%, transparent);
  --input: color-mix(in oklab, var(--structure-foreground) 24%, transparent);
  --card: color-mix(in oklab, var(--structure-foreground) 7%, var(--structure));
  --secondary: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  --secondary-foreground: var(--structure-foreground);
  --ring: var(--structure-foreground);
  --success: var(--structure-success);
  --destructive: var(--structure-destructive);
  background: var(--structure);
  color: var(--structure-foreground);
}
.card-structure {
  border-color: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  background: linear-gradient(180deg, color-mix(in oklab, var(--structure) 94%, white), var(--structure) 42%);
}
```

### Button

```html
<button class="btn btn-primary">Review order</button>  <!-- btn-secondary · btn-outline · btn-ghost · btn-sm · btn-icon · btn-block -->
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
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.32), 0 12px 28px -12px var(--primary);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 92%, black);
  transform: translateY(-1px);
}
.btn-primary:active:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 84%, black);
  transform: translateY(0);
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
<label class="field"><span class="field-label">Quantity</span><input class="input input-figure" value="50" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error · input-amount · input-figure -->
```

```css
.field {
  display: grid;
  gap: 8px;
}
.field-label {
  font-family: var(--font-mono);
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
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
  height: 48px;
  padding: 0 18px;
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--foreground);
  background: color-mix(in oklab, var(--card) 72%, transparent);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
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
  height: 64px;
  font-family: var(--font-figure);
  font-size: 28px;
  font-weight: 500;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.input-figure {
  font-family: var(--font-figure);
  font-variant-numeric: tabular-nums;
}
.input-group {
  position: relative;
}
.input-group > .input {
  padding-left: 40px;
}
.input-prefix {
  position: absolute;
  top: 50%;
  left: 18px;
  transform: translateY(-50%);
  color: var(--muted-foreground);
  font-family: var(--font-figure);
  font-weight: 500;
  pointer-events: none;
}
```

### Select

```html
<div class="select"><select class="input"><option>Limit</option></select></div>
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
<span class="badge badge-soft" data-tone="success">Filled</span>  <!-- badge-solid · badge-outline; tones: neutral (default) · accent · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--muted-foreground);
  --tone-foreground: var(--card);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.05em;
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
<nav class="nav nav-vertical surface-structure"><a class="nav-link" aria-current="page">Portfolio</a><a class="nav-link">Markets</a></nav>  <!-- lives on the matte-black structure surface · nav-bar for a glass top bar -->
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
  height: 42px;
  padding: 0 14px;
  border-radius: var(--radius-md);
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
  background: color-mix(in oklab, var(--structure-foreground) 11%, var(--structure));
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.06);
}
.nav-link[aria-current="page"]::after {
  content: "";
  width: 6px;
  height: 6px;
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
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">1D</button>…</div>
```

```css
.tabs {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  background: color-mix(in oklab, var(--foreground) 9%, transparent);
  border-radius: var(--radius-full);
}
.tab {
  height: 32px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition: color var(--duration-base) var(--ease-standard), background-color var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard);
}
.tab:hover:not([aria-selected="true"]) {
  background: color-mix(in oklab, var(--foreground) 8%, transparent);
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
  height: 36px;
  padding: 0 14px;
  text-align: left;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: var(--muted);
  color: var(--muted-foreground);
  white-space: nowrap;
}
.table th:first-child {
  border-radius: var(--radius-sm) 0 0 var(--radius-sm);
}
.table th:last-child {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}
.table td {
  height: 48px;
  padding: 0 14px;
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
<span class="amount">$1,284,507<span class="amount-minor">.33</span></span>  <!-- amount-in · amount-out · amount-pending · amount-up · amount-down -->
```

```css
.amount {
  font-family: var(--font-figure);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.amount-minor {
  font-size: 0.62em;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--muted-foreground);
}
.amount-in,
.amount-up {
  color: var(--success);
}
.amount-out {
  color: var(--foreground);
}
.amount-down {
  color: var(--destructive);
}
.amount-pending {
  color: var(--muted-foreground);
}
```

### Stat

```html
<div class="stat"><span class="stat-label">Market value</span><span class="stat-value">$7,093.50</span><span class="stat-delta" data-trend="up">▲ +2.34%</span></div>
```

```css
.stat {
  display: grid;
  gap: 4px;
}
.stat-label {
  font-family: var(--font-mono);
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
  font-weight: 500;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-figure);
  font-size: 13px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.stat-delta[data-trend="up"] {
  color: var(--success);
}
.stat-delta[data-trend="down"] {
  color: var(--destructive);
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
}
.chart-line {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 2;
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
  stroke-dasharray: 3 4;
}
.chart-axis {
  font-family: var(--font-mono);
}
```

### Alert

```html
<div class="alert" data-tone="accent" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>TSLA crossed $412.00</b><span>…</span></div><button class="btn btn-sm btn-secondary">Set new alert</button></div>
```

```css
.alert {
  --tone: var(--muted-foreground);
  --tone-foreground: var(--card);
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
<span class="signal-dot is-pulse"></span>  <!-- the 10%: one per view · add is-pulse once per live update -->
```

```css
.signal-dot {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--primary);
  box-shadow: 0 0 0 2px var(--structure);
}
.signal-dot.is-pulse {
  animation: signal-pulse var(--duration-slow) var(--ease-out);
}
@keyframes signal-pulse {
  from {
    box-shadow: 0 0 0 2px var(--structure), 0 0 0 2px color-mix(in oklab, var(--primary) 60%, transparent);
  }
  to {
    box-shadow: 0 0 0 2px var(--structure), 0 0 0 12px color-mix(in oklab, var(--primary) 0%, transparent);
  }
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
  text-decoration-color: var(--primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  transition: text-decoration-color var(--duration-fast) var(--ease-standard);
}
.link:hover {
  text-decoration-color: currentColor;
}
```

## 8. Data, imagery & iconography

**Money.** Prices and values in DM Mono with tabular figures and a currency symbol (`$1,284,507.33`). Changes always carry a sign and an arrow (▲ +$12,384.20 · +0.97%). Timestamps go to the second with a zone (`14:32:08 CET`). Never round a price the user can trade on.

**Charts.** The main line is `chart-1` (silver in dark, matte black in light) at 2px with a 14% area fill; comparisons use `chart-2`. The live point is a `chart-5` orange marker with a crosshair; nothing else is orange. Gridlines are `--border`, labels are mono.

**Imagery.** No photography inside the product. Marketing uses long-exposure storm skies, wet asphalt and machined metal; cool grade, crushed blacks.

**Icons.** Rounded 1.75px stroke icons at 20px (Lucide). The active nav item sits on a lifted black pill; live data gets a 6px orange `.signal-dot`.

## 9. Do / Don't

**Do**

- Keep 20px of storm gray around every pane
- Use one orange control per screen: the order button or the alert action
- Set every number in DM Mono with tabular figures and a sign
- Confirm orders in a dialog with the full summary before placing them
- Timestamp live data to the second

**Don't**

- Don't put muted text, status colors or the orange button directly on the dark storm canvas
- Don't color whole rows green or red; color the figure and arrow only
- Don't use orange for decoration, chart series or the bleed
- Don't round panes past 18px or dialogs past 24px
- Don't flash or bounce prices; update them in place

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Aurora Storm, tokens.css
 * Local design library: designs/aurora-storm
 * Storm edition of Aurora Finance, based on Aurora Glass by freedesignmd (MIT), adapted (https://freedesignmd.com/system/aurora-glass).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: dark.
 */
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700&family=Figtree:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap");

:root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-sans: "Figtree", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --font-figure: "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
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
  --type-label-weight: 500;
  --type-label-tracking: 0.06em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.55;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(30px, 24.8px + 1.333vw, 44px);
  --type-figure-leading: 1.05;
  --type-figure-weight: 500;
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
  --radius: 12px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 24px;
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
  --gutter: 20px;
  --section-y: 112px;
  --section-y-mobile: 64px;
  --measure: 60ch;
  --background: #E4E6E9;
  --foreground: #1C1D20;
  --card: #F5F6F7;
  --card-foreground: #1C1D20;
  --muted: #D8DBDF;
  --muted-foreground: #4B5159;
  --primary: #FF5F00;
  --primary-foreground: #1C1D20;
  --secondary: #D3D6DA;
  --secondary-foreground: #1C1D20;
  --accent: #DCDFE3;
  --accent-foreground: #1C1D20;
  --border: rgba(28,29,32,0.12);
  --input: rgba(28,29,32,0.32);
  --ring: #1C1D20;
  --destructive: #C8102E;
  --destructive-foreground: #FFFFFF;
  --success: #146B43;
  --success-foreground: #FFFFFF;
  --warning: #FFC53D;
  --warning-foreground: #2A1D00;
  --chart-1: #1C1D20;
  --chart-2: #8F97A1;
  --chart-3: #5A6068;
  --chart-4: #BEC4CB;
  --chart-5: #FF5F00;
  --shadow-sm: 0 1px 2px rgba(20,22,26,0.08);
  --shadow-md: 0 12px 32px -12px rgba(20,22,26,0.28), 0 1px 2px rgba(20,22,26,0.08);
  --shadow-lg: 0 40px 90px -24px rgba(20,22,26,0.4), 0 0 0 1px rgba(255,255,255,0.6);
  --glass: rgba(255,255,255,0.55);
  --glass-edge: rgba(255,255,255,0.8);
  --bleed-1: rgba(90,96,104,0.28);
  --bleed-2: rgba(255,255,255,0.75);
  --bleed-3: rgba(28,29,32,0.12);
  --structure: #1C1D20;
  --structure-foreground: #F2F3F5;
  --structure-muted: #A3A9B1;
  --structure-success: #3DD68C;
  --structure-destructive: #FF5C7A;
  --overlay: rgba(28,29,32,0.36);
}

.dark {
  --background: #5A6068;
  --foreground: #F6F7F8;
  --card: #1C1D20;
  --card-foreground: #F2F3F5;
  --muted: #2A2C31;
  --muted-foreground: #AEB4BC;
  --primary: #FF5F00;
  --primary-foreground: #1C1D20;
  --secondary: #34373D;
  --secondary-foreground: #F2F3F5;
  --accent: #3D4148;
  --accent-foreground: #FFFFFF;
  --border: rgba(255,255,255,0.1);
  --input: rgba(255,255,255,0.22);
  --ring: #F6F7F8;
  --destructive: #FF5C7A;
  --destructive-foreground: #1C1D20;
  --success: #3DD68C;
  --success-foreground: #0A1F14;
  --warning: #FFC53D;
  --warning-foreground: #2A1D00;
  --chart-1: #E3E6EA;
  --chart-2: #6B737D;
  --chart-3: #9AA2AC;
  --chart-4: #C4CAD1;
  --chart-5: #FF5F00;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.35);
  --shadow-md: 0 14px 34px -14px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04);
  --shadow-lg: 0 40px 90px -24px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08);
  --glass: rgba(28,29,32,0.66);
  --glass-edge: rgba(255,255,255,0.1);
  --bleed-1: rgba(28,29,32,0.5);
  --bleed-2: rgba(170,178,188,0.3);
  --bleed-3: rgba(18,19,22,0.45);
  --structure: #1C1D20;
  --structure-foreground: #F2F3F5;
  --structure-muted: #A3A9B1;
  --structure-success: #3DD68C;
  --structure-destructive: #FF5C7A;
  --overlay: rgba(10,11,13,0.6);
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
