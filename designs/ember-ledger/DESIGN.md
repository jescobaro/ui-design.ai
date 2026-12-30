---
name: "Ember Ledger"
slug: "ember-ledger"
schema: "freedesignmd/v2"
description: "A white-concrete financial instrument: a paper canvas, compressed Inter with negative tracking, flat 12px cards separated by hairlines, carbon dark frames and a single ember-orange spark for the action that matters. Built for corporate cards, spend management and finance teams."
family: "Ember Ledger"
edition: ""
based_on: "Corporate card and spend-management dashboards"
based_on_url: "https://dribbble.com/tags/fintech"
aesthetic: "minimal"
industry: "finance"
tags: ["corporate cards", "spend management", "expenses", "receipts", "minimal", "flat", "light"]
default_mode: "light"
created: "2026-12-12"
order: 1
demo: "Flint, corporate cards and spend management"
i18n:
  es:
    description: "Un instrumento financiero de concreto blanco: lienzo de papel, Inter compacta con tracking negativo, tarjetas planas de 12px separadas por líneas finas, marcos oscuros de carbón y una sola chispa naranja ember para la acción que importa. Pensado para tarjetas corporativas, control de gastos y equipos de finanzas."
    demo: "Flint, tarjetas corporativas y control de gastos"
palette:
  - { role: dominant, share: 60, name: "Paper", hex: "#FFFFFF" }
  - { role: secondary, share: 30, name: "Carbon", hex: "#15191E" }
  - { role: accent, share: 10, name: "Ember", hex: "#FF5900" }
fonts:
  display: "Inter Tight"
  body: "Inter"
  mono: "System mono (SF Mono / Cascadia)"
  figure: "Inter Tight"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500;600&display=swap"
colors:
  light:
    background: "#FFFFFF"
    foreground: "#000000"
    card: "#FFFFFF"
    cardForeground: "#000000"
    muted: "#F3F3F7"
    mutedForeground: "#60646C"
    primary: "#FF5900"
    primaryForeground: "#000710"
    secondary: "#F3F3F7"
    secondaryForeground: "#000000"
    accent: "#EDEDF2"
    accentForeground: "#000000"
    border: "#E3E4EA"
    input: "#B9BBC6"
    ring: "#000710"
    destructive: "#C4122F"
    destructiveForeground: "#FFFFFF"
    success: "#0F7B4B"
    successForeground: "#FFFFFF"
    warning: "#F2B33D"
    warningForeground: "#241600"
  dark:
    background: "#000710"
    foreground: "#FFFFFF"
    card: "#15191E"
    cardForeground: "#FFFFFF"
    muted: "#0C1119"
    mutedForeground: "#A6A9B3"
    primary: "#FF5900"
    primaryForeground: "#000710"
    secondary: "#1E232A"
    secondaryForeground: "#FFFFFF"
    accent: "#252A32"
    accentForeground: "#FFFFFF"
    border: "rgba(255,255,255,0.1)"
    input: "rgba(255,255,255,0.24)"
    ring: "#FFFFFF"
    destructive: "#FF6B7D"
    destructiveForeground: "#1A0308"
    success: "#3DD68C"
    successForeground: "#03170C"
    warning: "#F2B33D"
    warningForeground: "#241600"
chart:
  light: ["#000000", "#60646C", "#8B8D98", "#B9BBC6", "#FF5900"]
  dark: ["#FFFFFF", "#A6A9B3", "#6F737B", "#3A3F47", "#FF5900"]
type:
  display: { font: display, size: 72, size_mobile: 40, leading: 1, weight: 600, tracking: "-0.03em" }
  h1: { font: display, size: 48, size_mobile: 32, leading: 1.1, weight: 600, tracking: "-0.025em" }
  h2: { font: body, size: 24, size_mobile: 21, leading: 1.33, weight: 600, tracking: "-0.01em" }
  h3: { font: body, size: 20, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.01em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.5, weight: 400, tracking: "-0.01em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.43, weight: 400, tracking: "-0.01em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.5, weight: 500, tracking: "-0.01em" }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 40, size_mobile: 32, leading: 1.1, weight: 600, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 24, 32, 48, 72, 80, 160]
radius: { sm: "6px", md: "12px", lg: "12px", xl: "12px", full: "9999px" }
shadow:
  light:
    sm: "0 0 0 0 transparent"
    md: "0 0 0 0 transparent"
    lg: "0 16px 40px -12px rgba(0,7,16,0.22)"
  dark:
    sm: "0 0 0 0 transparent"
    md: "0 0 0 0 transparent"
    lg: "0 16px 40px -12px rgba(0,0,0,0.6)"
motion:
  duration_ms: { instant: 100, fast: 160, base: 240, slow: 360 }
  easing: { standard: "cubic-bezier(0.2, 0, 0, 1)", out: "cubic-bezier(0.16, 1, 0.3, 1)", in: "cubic-bezier(0.4, 0, 1, 1)" }
  reveal: { distance_px: 8, stagger_ms: 60 }
layout: { max_width: 1200, columns: 12, gutter: 24, section_y: 80, section_y_mobile: 48, measure: "64ch" }
extras:
  wash: { light: "#F6F1EC", dark: "#0B1119" }
  carbon: { light: "#15191E", dark: "#15191E" }
  abyss: { light: "#000710", dark: "#000710" }
  mist: { light: "#B9BBC6", dark: "#3A3F47" }
  steel: { light: "#8B8D98", dark: "#6F737B" }
  structure: { light: "#15191E", dark: "#2A3038" }
  structure-foreground: { light: "#FFFFFF", dark: "#FFFFFF" }
  structure-muted: { light: "#A6A9B3", dark: "#A6A9B3" }
  overlay: { light: "rgba(0,7,16,0.4)", dark: "rgba(0,0,0,0.65)" }
  card-mark-1: { light: "#6F737B", dark: "#6F737B" }
  card-mark-2: { light: "#A6A9B3", dark: "#A6A9B3" }
---

# Ember Ledger, DESIGN.md

> A white-concrete financial instrument: a paper canvas, compressed Inter with negative tracking, flat 12px cards separated by hairlines, carbon dark frames and a single ember-orange spark for the action that matters. Built for corporate cards, spend management and finance teams.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/ember-ledger/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Ember Ledger is a precision instrument for finance teams. The canvas is plain Paper (`#FFFFFF`) with Fog (`#F3F3F7`) bands, Inter is set tight with negative tracking at every size, and every card, input and button shares one 12px radius. Structure comes from hairlines and spacing, not shadows. The only chromatic voice is Ember (`#FF5900`): it marks the primary action, the active tab line and one highlighted number, and nothing else. Carbon and Abyss frame the page as a dark announcement bar on top and a footer below, so the white body reads taller.

**At a glance**

- Aesthetic: Minimal & precise · Industry: Finance (corporate cards and spend management) · Default mode: light
- “White concrete, single ember” · Based on [Corporate card and spend-management dashboards](https://dribbble.com/tags/fintech)
- Type: Inter Tight (display) · Inter (body) · System mono (SF Mono / Cascadia) (mono) · Inter Tight (figures)
- 60-30-10: Paper `#FFFFFF` · Carbon `#15191E` · Ember `#FF5900`
- Brand color (`primary`): `#FF5900` light · `#FF5900` dark, on primary, text is `#000710` / `#000710`
- Corners: 6px / 12px / 12px / 12px · Container 1200px · Base motion 240ms
- Demo: Flint, corporate cards and spend management

**Signature moves**

- One ember per region: the primary action, never decoration.
- Compressed Inter: -0.01em at body sizes, down to -0.03em on the display.
- One radius (12px) for buttons, inputs and cards; 6px only for tags.
- Flat cards on Paper separated by 1px hairlines; the only shadow is on floating UI.
- Dark bookends: a Carbon announcement bar on top and an Abyss footer below.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Paper | `#FFFFFF` | `background`, `card`, `--wash` | Canvas, cards and every reading surface |
| 30% | Carbon | `#15191E` | `--structure`, `--carbon`, `--abyss`, `foreground` | Ink, card art, the announcement bar and the footer frame |
| 10% | Ember | `#FF5900` | `primary`, `chart-5` | One primary action per region, the active tab line and one highlighted data point |

- Ember never sets body text or inline links on Paper (3.1:1). Links are Ink with an underline; Ember text is allowed only on Carbon and Abyss (5.7:1 and 6.4:1).
- Text on Ember is Abyss (`#000710`, 6.5:1); white text on Ember fails AA (3.1:1).
- Status colors (success, warning, destructive) mark states only: a dot, a chip, a sign on a number. They are not a second accent.
- Steel (`#8B8D98`) is for icons and placeholders; secondary text is Graphite (`#60646C`, 5.9:1).
- Dark mode turns the frame inside out: Abyss canvas, Carbon cards, the same Ember.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#FFFFFF` |  | Paper canvas: the 60% |
| `foreground` | `--foreground` | `#000000` | 21.00:1 on background | Headings and primary text (Ink) |
| `card` | `--card` | `#FFFFFF` |  | Cards, inputs, popovers: Paper on Paper, separated by hairlines |
| `cardForeground` | `--card-foreground` | `#000000` | 21.00:1 on card | Text on card |
| `muted` | `--muted` | `#F3F3F7` |  | Fog: banded sections, table headers, input wells, skeletons |
| `mutedForeground` | `--muted-foreground` | `#60646C` | 5.36:1 on muted | Body descriptions, captions, helper text (Graphite) |
| `primary` | `--primary` | `#FF5900` |  | Ember, the 10%: Issue card, Approve, Submit. One per region; Abyss text, never white. |
| `primaryForeground` | `--primary-foreground` | `#000710` | 6.44:1 on primary | Text and icons on Ember (Abyss: 6.5:1; white fails at 3.1:1) |
| `secondary` | `--secondary` | `#F3F3F7` |  | Quiet fills: icon tiles, secondary buttons |
| `secondaryForeground` | `--secondary-foreground` | `#000000` | 18.97:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#EDEDF2` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); never Ember |
| `accentForeground` | `--accent-foreground` | `#000000` | 18.00:1 on accent | Text on accent |
| `border` | `--border` | `#E3E4EA` |  | Hairlines between rows and around cards |
| `input` | `--input` | `#B9BBC6` |  | Input, chip and outline-button borders (Mist) |
| `ring` | `--ring` | `#000710` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#C4122F` |  | Declines, overdue items, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 6.04:1 on destructive | Text on destructive |
| `success` | `--success` | `#0F7B4B` |  | Receipts matched, approved, synced |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.31:1 on success | Text on success |
| `warning` | `--warning` | `#F2B33D` |  | Missing receipts, limits close to full |
| `warningForeground` | `--warning-foreground` | `#241600` | 9.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#000000` `#60646C` `#8B8D98` `#B9BBC6` `#FF5900` | | Monochrome series in this order; `chart-5` (Ember) marks the one bar or point that answers the question |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#000710` |  | Paper canvas: the 60% |
| `foreground` | `--foreground` | `#FFFFFF` | 20.23:1 on background | Headings and primary text (Ink) |
| `card` | `--card` | `#15191E` |  | Cards, inputs, popovers: Paper on Paper, separated by hairlines |
| `cardForeground` | `--card-foreground` | `#FFFFFF` | 17.65:1 on card | Text on card |
| `muted` | `--muted` | `#0C1119` |  | Fog: banded sections, table headers, input wells, skeletons |
| `mutedForeground` | `--muted-foreground` | `#A6A9B3` | 8.06:1 on muted | Body descriptions, captions, helper text (Graphite) |
| `primary` | `--primary` | `#FF5900` |  | Ember, the 10%: Issue card, Approve, Submit. One per region; Abyss text, never white. |
| `primaryForeground` | `--primary-foreground` | `#000710` | 6.44:1 on primary | Text and icons on Ember (Abyss: 6.5:1; white fails at 3.1:1) |
| `secondary` | `--secondary` | `#1E232A` |  | Quiet fills: icon tiles, secondary buttons |
| `secondaryForeground` | `--secondary-foreground` | `#FFFFFF` | 15.80:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#252A32` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); never Ember |
| `accentForeground` | `--accent-foreground` | `#FFFFFF` | 14.42:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.1)` |  | Hairlines between rows and around cards |
| `input` | `--input` | `rgba(255,255,255,0.24)` |  | Input, chip and outline-button borders (Mist) |
| `ring` | `--ring` | `#FFFFFF` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#FF6B7D` |  | Declines, overdue items, errors |
| `destructiveForeground` | `--destructive-foreground` | `#1A0308` | 7.22:1 on destructive | Text on destructive |
| `success` | `--success` | `#3DD68C` |  | Receipts matched, approved, synced |
| `successForeground` | `--success-foreground` | `#03170C` | 9.89:1 on success | Text on success |
| `warning` | `--warning` | `#F2B33D` |  | Missing receipts, limits close to full |
| `warningForeground` | `--warning-foreground` | `#241600` | 9.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#FFFFFF` `#A6A9B3` `#6F737B` `#3A3F47` `#FF5900` | | Monochrome series in this order; `chart-5` (Ember) marks the one bar or point that answers the question |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--wash` | `#F6F1EC` | `#0B1119` | Warm paper band behind app headers and detail sheets. |
| `--carbon` | `#15191E` | `#15191E` | Announcement bar and card art; never a generic body surface. |
| `--abyss` | `#000710` | `#000710` | Footer frame and the deepest dark surface. |
| `--mist` | `#B9BBC6` | `#3A3F47` | Hairlines and disabled strokes when `border` is too faint. |
| `--steel` | `#8B8D98` | `#6F737B` | Icon strokes and placeholders only; 3.3:1, never body text. |
| `--structure` | `#15191E` | `#2A3038` | Dark chrome inside the body: card art, wallet button, brand mark. One step above `card` in dark mode. |
| `--structure-foreground` | `#FFFFFF` | `#FFFFFF` | Text on structure. |
| `--structure-muted` | `#A6A9B3` | `#A6A9B3` | Secondary text on structure. |
| `--overlay` | `rgba(0,7,16,0.4)` | `rgba(0,0,0,0.65)` | Dialog backdrop. |
| `--card-mark-1` | `#6F737B` | `#6F737B` | Neutral card mark on the card art only (back square). Decorative, never text. |
| `--card-mark-2` | `#A6A9B3` | `#A6A9B3` | Neutral card mark on the card art only (front square). Decorative, never text. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500;600&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Inter Tight | 40px → 72px | 1 | 600 | -0.03em | – | `.type-display` |
| `h1` | Inter Tight | 32px → 48px | 1.1 | 600 | -0.025em | – | `.type-h1` |
| `h2` | Inter | 21px → 24px | 1.33 | 600 | -0.01em | – | `.type-h2` |
| `h3` | Inter | 18px → 20px | 1.4 | 600 | -0.01em | – | `.type-h3` |
| `body` | Inter | 16px | 1.5 | 400 | -0.01em | – | `.type-body` |
| `small` | Inter | 14px | 1.43 | 400 | -0.01em | – | `.type-small` |
| `label` | Inter | 12px | 1.5 | 500 | -0.01em | – | `.type-label` |
| `mono` | System mono (SF Mono / Cascadia) | 13px | 1.5 | 400 | 0em | – | `.type-mono` |
| `figure` | Inter Tight | 32px → 40px | 1.1 | 600 | -0.03em | – | `.type-figure` |

- Inter Tight carries the display sizes and figures; any condensed display grotesk can take its place. Inter handles everything below 48px.
- Keep negative tracking at every size. Disable contextual alternates and ligatures (`font-feature-settings: "calt" 0, "liga" 0`).
- Weight 500 carries UI chrome, 600 is emphasis. Labels are sentence case, never uppercase.
- Money uses tabular figures; the hero balance is Inter Tight 600 at 40px.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-12` | `--space-18` | `--space-20` | `--space-40` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 48 | 72 | 80 | 160 |

- Content max 1200px; body copy stops at 64ch and stays left-aligned.
- Sections breathe: 48-80px between sections, 24-32px card padding, 8-16px element gaps.
- App shell: announcement bar, white top nav with one Ember button, then a two-column workspace (list and detail). Below 768px the detail becomes a full sheet and the nav a bottom bar.
- z-index contract: base 0, sticky nav 100, overlay 200, modal 300, toast 500.
- Use `min-height: 100dvh`, never `100vh` alone. No horizontal overflow at any width.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 6px | tags, status chips and small badges |
| `--radius-md` | 12px | buttons, inputs and selects |
| `--radius-lg` | 12px | cards, panels and the card art |
| `--radius-xl` | 12px | dialogs and sheets (still 12px: one radius per group) |
| `--radius-full` | 9999px | avatars, the round action button and status dots |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 0 0 0 transparent` |
| `--shadow-md` | light | `0 0 0 0 transparent` |
| `--shadow-lg` | light | `0 16px 40px -12px rgba(0,7,16,0.22)` |
| `--shadow-sm` | dark | `0 0 0 0 transparent` |
| `--shadow-md` | dark | `0 0 0 0 transparent` |
| `--shadow-lg` | dark | `0 16px 40px -12px rgba(0,0,0,0.6)` |

Flat by rule. Cards are Paper with 1px hairlines or Fog bands; `--shadow-lg` exists only for floating UI (dialogs, toasts, the round action button).

## 6. Motion

**Quick and exact.** Hover and focus change color over 160ms. Panels slide 8px and fade over 240ms; dialogs over 360ms. No springs, no bounce, no parallax.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | press feedback and toggles |
| `--duration-fast` | 160ms | hover, focus and color changes |
| `--duration-base` | 240ms | tabs, the transaction detail panel and the card carousel |
| `--duration-slow` | 360ms | dialogs and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`): rise 8px and fade over `--duration-base`, 60ms stagger.
- The active tab line slides under the selected tab on `--ease-standard`.
- `prefers-reduced-motion: reduce` → no slides or reveals.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Base type

```html
<body>…</body>  <!-- tight Inter: negative tracking, no ligatures or contextual alternates -->
```

```css
body {
  font-feature-settings: "calt" 0, "liga" 0, "ss03", "cv01", "cv10";
}
.tabular {
  font-variant-numeric: tabular-nums;
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-card" /></svg>  <!-- 1.5px line icons; icon-sm -->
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

### Announcement bar

```html
<div class="announce">Year-end close starts Dec 15. <a href="#">Review missing receipts</a></div>  <!-- Carbon, top of the page only -->
```

```css
.announce {
  padding: 8px 16px;
  background: var(--carbon);
  color: var(--structure-foreground);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
}
.announce a {
  margin-left: 6px;
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
}
.announce a:hover {
  text-decoration: underline;
}
```

### Navigation

```html
<nav class="nav-bar"><a class="nav-link" aria-current="page" href="#">Card</a>…</nav>  <!-- active item gets the ember line -->
```

```css
.nav-bar {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 12px;
  border-radius: var(--radius-md);
  color: var(--muted-foreground);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.nav-link:hover {
  color: var(--foreground);
  background: var(--accent);
}
.nav-link[aria-current="page"] {
  color: var(--foreground);
}
.nav-link[aria-current="page"]::after {
  content: "";
  position: absolute;
  right: 12px;
  bottom: 2px;
  left: 12px;
  height: 2px;
  border-radius: var(--radius-full);
  background: var(--primary);
}
.nav-link:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Card

```html
<article class="card"><header class="card-header"><h2 class="card-title">Transactions</h2>…</header>…</article>  <!-- flat Paper + hairline; card-band for a Fog panel -->
```

```css
.card {
  background: var(--card);
  color: var(--card-foreground);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px;
}
.card-band {
  background: var(--muted);
  border-color: transparent;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}
.card-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.card-subtitle {
  margin: 2px 0 0;
  color: var(--muted-foreground);
  font-size: 14px;
}
```

### Sheet head

```html
<header class="sheet-head"><h1 class="sheet-title">Card</h1><p class="sheet-meta">Available to spend</p><span class="figure">$603,149.00</span></header>  <!-- warm wash band behind app headers -->
```

```css
.sheet-head {
  position: relative;
  display: grid;
  gap: 4px;
  padding: 24px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  background: var(--wash);
}
.sheet-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 28px;
  line-height: 1.2;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.sheet-meta {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 13px;
}
```

### Button

```html
<button class="btn btn-primary">Issue card</button>  <!-- btn-secondary · btn-ghost · btn-dark · btn-sm · btn-icon · btn-block -->
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  font-weight: 600;
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 88%, black);
}
.btn-secondary {
  border-color: var(--input);
  background: var(--card);
}
.btn-secondary:hover:not(:disabled) {
  border-color: var(--foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
}
.btn-dark {
  background: var(--structure);
  color: var(--structure-foreground);
}
.btn-dark:hover:not(:disabled) {
  background: color-mix(in oklab, var(--structure) 85%, white);
}
.btn-sm {
  height: 32px;
  padding: 0 12px;
  font-size: 13px;
}
.btn-icon {
  width: 40px;
  padding: 0;
}
.btn-icon.btn-sm {
  width: 32px;
}
.btn-block {
  width: 100%;
}
.btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
```

### Action button

```html
<button class="fab" aria-label="Issue card"><svg class="icon"><use href="#i-card" /></svg></button>  <!-- the round ember action of a screen -->
```

```css
.fab {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  transition: transform var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.fab:hover {
  background: color-mix(in oklab, var(--primary) 88%, black);
}
.fab:active {
  transform: scale(0.96);
}
.fab:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Field & input

```html
<label class="field"><span class="field-label">Card name</span><input class="input" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error -->
```

```css
.field {
  display: grid;
  gap: 6px;
}
.field-label {
  color: var(--foreground);
  font-size: 13px;
  font-weight: 500;
}
.field-hint {
  color: var(--muted-foreground);
  font-size: 13px;
}
.field-error {
  color: var(--destructive);
  font-size: 13px;
}
.input {
  display: block;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 15px;
  letter-spacing: -0.01em;
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.input::placeholder {
  color: var(--steel);
  opacity: 1;
}
.input:focus-visible {
  border-color: var(--foreground);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--foreground) 10%, transparent);
}
.input[aria-invalid="true"] {
  border-color: var(--destructive);
}
.input:disabled {
  background: var(--muted);
  color: var(--muted-foreground);
}
.input-group {
  position: relative;
  display: block;
}
.input-group .input {
  padding-left: 30px;
}
.input-prefix {
  position: absolute;
  top: 50%;
  left: 14px;
  color: var(--muted-foreground);
  transform: translateY(-50%);
  pointer-events: none;
}
.input-memo {
  height: 40px;
  border-width: 0 0 1px;
  border-radius: 0;
  padding: 0;
  background: transparent;
}
.input-memo:focus-visible {
  box-shadow: none;
}
```

### Search

```html
<label class="search"><svg class="icon"><use href="#i-search" /></svg><input placeholder="Search transactions" /></label>
```

```css
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--steel);
  transition: border-color var(--duration-fast) var(--ease-standard);
}
.search:focus-within {
  border-color: var(--foreground);
}
.search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 15px;
  letter-spacing: -0.01em;
}
.search input::placeholder {
  color: var(--steel);
}
```

### Select

```html
<div class="select"><select class="input"><option>Meals &amp; entertainment</option></select></div>
```

```css
.select {
  position: relative;
}
.select .input {
  padding-right: 40px;
  appearance: none;
  cursor: pointer;
}
.select::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 16px;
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
<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true">All</button>…</div>  <!-- underline tabs; the ember line marks the selected one -->
```

```css
.tabs {
  display: flex;
  gap: 20px;
  border-bottom: 1px solid var(--border);
  overflow-x: auto;
  scrollbar-width: none;
}
.tab {
  position: relative;
  height: 40px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--muted-foreground);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-standard);
}
.tab:hover {
  color: var(--foreground);
}
.tab[aria-selected="true"] {
  color: var(--foreground);
}
.tab[aria-selected="true"]::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: var(--primary);
}
.tab:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Chip

```html
<button class="chip" aria-pressed="true">Missing receipt</button>  <!-- filters; pressed chips are Ink, never Ember -->
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--input);
  border-radius: var(--radius-full);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  background: var(--accent);
}
.chip[aria-pressed="true"] {
  border-color: var(--foreground);
  background: var(--foreground);
  color: var(--background);
}
```

### Tag

```html
<span class="tag" data-tone="warning">Missing receipt</span>  <!-- 6px radius; tones: neutral · success · warning · destructive -->
```

```css
.tag {
  --tone: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 8px;
  border-radius: var(--radius-sm);
  background: var(--muted);
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}
.tag::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--tone);
}
.tag[data-tone="success"] {
  --tone: var(--success);
}
.tag[data-tone="warning"] {
  --tone: var(--warning);
}
.tag[data-tone="destructive"] {
  --tone: var(--destructive);
}
.tag-plain::before {
  display: none;
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" /><span class="switch-track"></span>Lock card</label>  <!-- checked is Ink -->
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: 14px;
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
  height: 24px;
  border-radius: var(--radius-full);
  background: var(--input);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  background: var(--card);
  transition: transform var(--duration-fast) var(--ease-standard);
}
.switch input:checked + .switch-track {
  background: var(--foreground);
}
.switch input:checked + .switch-track::after {
  background: var(--background);
  transform: translateX(16px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Transaction list

```html
<ul class="txn-list"><li class="txn-day">December 10, 2026</li><li><button class="txn"><span class="txn-main"><b>Fernhollow Stays</b><span>Lodging</span></span><span class="txn-side"><span class="amount">$410.43</span><span class="txn-status">Pending <svg class="icon icon-sm receipt-ok">…</svg></span></span></button></li></ul>
```

```css
.txn-list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.txn-day {
  padding: 18px 0 6px;
  color: var(--foreground);
  font-size: 13px;
  font-weight: 600;
}
.txn {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 8px;
  border: 0;
  border-bottom: 1px solid var(--border);
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.txn:hover {
  background: var(--accent);
}
.txn[aria-current="true"] {
  background: var(--muted);
  box-shadow: inset 2px 0 0 var(--primary);
}
.txn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: -2px;
}
.txn-main,
.txn-side {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.txn-main b {
  overflow: hidden;
  font-size: 15px;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.txn-main span {
  color: var(--muted-foreground);
  font-size: 13px;
}
.txn-side {
  justify-items: end;
}
.txn-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted-foreground);
  font-size: 13px;
}
.receipt-ok {
  color: var(--success);
}
.receipt-missing {
  color: var(--warning);
}
```

### Details list

```html
<dl class="details"><div><dt>Card</dt><dd>•• 2345</dd></div>…</dl>  <!-- label above value, hairline between -->
```

```css
.details {
  display: grid;
  gap: 14px;
  margin: 0;
}
.details div {
  display: grid;
  gap: 2px;
}
.details dt {
  color: var(--foreground);
  font-size: 13px;
  font-weight: 600;
}
.details dd {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 14px;
}
.section-label {
  margin: 0 0 12px;
  color: var(--muted-foreground);
  font-size: 13px;
  font-weight: 500;
}
```

### Card art

```html
<div class="card-art"><span class="card-art-type">Virtual</span><span class="card-art-number">1239 0098 5545 4985</span>…<span class="card-mark" aria-hidden="true"><i></i><i></i></span></div>  <!-- Carbon, 1.586:1 like a real card; data-state="locked" dims it; .card-mark is a neutral, brand-free mark -->
```

```css
.card-art {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 12px;
  aspect-ratio: 1.586;
  width: 100%;
  max-width: 360px;
  padding: 20px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(120% 60% at 100% 100%, color-mix(in oklab, var(--structure-foreground) 7%, transparent), transparent 60%),
    var(--structure);
  color: var(--structure-foreground);
  transition: filter var(--duration-base) var(--ease-standard);
}
.card-art[data-state="locked"] {
  filter: grayscale(1) brightness(0.8);
}
.card-art-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 500;
}
.card-art-number {
  align-self: end;
  font-family: var(--font-mono);
  font-size: 17px;
  letter-spacing: 0.06em;
}
.card-art-meta {
  display: flex;
  gap: 16px;
  color: var(--structure-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}
.card-art-meta b {
  margin-left: 4px;
  color: var(--structure-foreground);
  font-weight: 400;
}
.card-art-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
}
.card-mark {
  display: inline-flex;
}
.card-mark i {
  width: 22px;
  height: 22px;
  border-radius: var(--radius-sm);
  background: var(--card-mark-1);
}
.card-mark i + i {
  margin-left: -8px;
  background: var(--card-mark-2);
}
```

### Dots

```html
<div class="dots" role="tablist"><button aria-selected="true" aria-label="Card 1"></button>…</div>  <!-- carousel position; the current dot is Ember -->
```

```css
.dots {
  display: flex;
  justify-content: center;
  gap: 6px;
}
.dots button {
  width: 6px;
  height: 6px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--input);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), width var(--duration-base) var(--ease-standard);
}
.dots button[aria-selected="true"] {
  width: 16px;
  background: var(--primary);
}
```

### Action list

```html
<ul class="action-list"><li><button class="action-row"><svg class="icon">…</svg>Unlock card</button></li></ul>  <!-- full-width rows with a leading line icon -->
```

```css
.action-list {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}
.action-row {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 16px 4px;
  border: 0;
  border-bottom: 1px solid var(--border);
  background: transparent;
  color: var(--foreground);
  font: inherit;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}
.action-row .icon {
  color: var(--steel);
}
.action-row:hover {
  background: var(--accent);
}
.action-row small {
  display: block;
  color: var(--muted-foreground);
  font-size: 13px;
}
```

### Receipt

```html
<figure class="receipt"><pre># ITEMS SOLD 5</pre><span class="receipt-barcode"></span></figure>  <!-- paper stub on Fog; mono text -->
```

```css
.receipt {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 16px 18px;
  border-radius: var(--radius-md);
  background: var(--muted);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--foreground);
}
.receipt pre {
  margin: 0;
  font: inherit;
  white-space: pre-wrap;
}
.receipt-barcode {
  height: 28px;
  background: repeating-linear-gradient(90deg, var(--foreground) 0 2px, transparent 2px 4px, var(--foreground) 4px 5px, transparent 5px 8px);
  opacity: 0.85;
}
```

### Amount

```html
<span class="amount">$410.43</span> · <span class="figure">$603,149.00</span>  <!-- amount-out · amount-in · amount-pending -->
```

```css
.amount {
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.figure {
  font-family: var(--font-figure);
  font-size: var(--type-figure-size);
  line-height: var(--type-figure-leading);
  font-weight: var(--type-figure-weight);
  letter-spacing: var(--type-figure-tracking);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.amount-out {
  color: var(--foreground);
}
.amount-in {
  color: var(--success);
}
.amount-pending {
  color: var(--muted-foreground);
}
```

### Stat

```html
<div class="stat"><span class="stat-label">Spent this month</span><span class="stat-value">$146,851.00</span><span class="stat-delta">of $750,000 limit</span></div>
```

```css
.stat {
  display: grid;
  gap: 4px;
}
.stat-label {
  color: var(--muted-foreground);
  font-size: 13px;
  font-weight: 500;
}
.stat-value {
  font-family: var(--font-figure);
  font-size: 24px;
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  color: var(--muted-foreground);
  font-size: 13px;
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="20" style="--value: 20%"><span class="progress-fill"></span></div>  <!-- Ink fill; data-tone="warning" near the limit -->
```

```css
.progress {
  height: 6px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--muted);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: var(--foreground);
  transition: width var(--duration-slow) var(--ease-out);
}
.progress[data-tone="warning"] .progress-fill {
  background: var(--warning);
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 600 200"><rect class="chart-bar" …/><rect class="chart-bar chart-bar-hl" …/></svg>  <!-- monochrome; one ember bar answers the question -->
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
.chart-bar {
  fill: var(--chart-1);
}
.chart-bar-muted {
  fill: var(--chart-4);
}
.chart-bar-hl {
  fill: var(--chart-5);
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><svg class="icon">…</svg><div><b>3 receipts missing</b><p>…</p></div></div>  <!-- Fog panel; the tone colors the icon only -->
```

```css
.alert {
  --tone: var(--muted-foreground);
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: var(--muted);
  font-size: 14px;
}
.alert > .icon {
  color: var(--tone);
}
.alert b {
  display: block;
  font-weight: 600;
}
.alert p {
  margin: 2px 0 0;
  color: var(--muted-foreground);
}
.alert[data-tone="warning"] {
  --tone: var(--warning);
}
.alert[data-tone="success"] {
  --tone: var(--success);
}
.alert[data-tone="destructive"] {
  --tone: var(--destructive);
}
```

### Avatar

```html
<span class="avatar">VC</span>  <!-- avatar-sm -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--secondary);
  color: var(--secondary-foreground);
  font-size: 13px;
  font-weight: 600;
}
.avatar-sm {
  width: 28px;
  height: 28px;
  font-size: 11px;
}
```

### Skeleton

```html
<span class="skeleton" style="width: 60%; height: 14px"></span>
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-sm);
  background: linear-gradient(90deg, var(--muted) 0%, var(--accent) 50%, var(--muted) 100%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.4s linear infinite;
}
@keyframes skeleton-shimmer {
  to {
    background-position: -200% 0;
  }
}
```

### Dialog

```html
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>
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
  transition: opacity var(--duration-slow) var(--ease-standard);
}
.dialog-overlay[hidden] {
  display: none;
}
.dialog-overlay.is-open {
  opacity: 1;
}
.dialog {
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  overflow: auto;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--card-foreground);
  box-shadow: var(--shadow-lg);
  transform: translateY(8px);
  transition: transform var(--duration-slow) var(--ease-out);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Card locked</div>  <!-- Carbon; add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: 500;
  max-width: calc(100% - 32px);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  background: var(--carbon);
  color: var(--structure-foreground);
  font-size: 14px;
  box-shadow: var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 8px);
  transition: opacity var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-out);
}
.toast.is-in {
  opacity: 1;
  transform: translate(-50%, 0);
}
```

### Text link

```html
<a class="link" href="…">View policy</a>  <!-- Ink with an underline; never Ember on Paper -->
```

```css
.link {
  color: var(--foreground);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
.link:hover {
  text-decoration-thickness: 2px;
}
```

### Footer

```html
<footer class="footer"><div class="footer-cols">…</div></footer>  <!-- Abyss frame at the bottom of the page -->
```

```css
.footer {
  padding: 48px 24px;
  background: var(--abyss);
  color: var(--structure-foreground);
  font-size: 14px;
}
.footer h4 {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
}
.footer a {
  display: block;
  padding: 4px 0;
  color: var(--structure-muted);
  text-decoration: none;
}
.footer a:hover {
  color: var(--structure-foreground);
}
```

## 8. Data, imagery & iconography

**Money.** Tabular Inter figures with two decimals; spend carries a minus sign (−$120.02). Pending amounts read in `muted-foreground`.

**Charts.** Monochrome bars and lines in Ink and grays; one Ember bar or point for the answer. No gradients, no area fills over 8%.

**Imagery.** Product only: card art, receipts and phone screens on Paper. No lifestyle photos.

**Icons.** Line icons at 1.5px in Steel or Ink; Ember only inside the round action button.

## 9. Do / Don't

**Do**

- Use Ember for exactly one primary action per region
- Keep negative tracking on every Inter size
- Use 12px radius on all buttons, inputs and cards, 6px on tags
- Separate surfaces with hairlines and Fog bands, not shadows
- Write precise finance copy ("Lock card", "Add receipt", "Export to accounting")

**Don't**

- Don't add a second accent color or use Ember as a fill or background
- Don't set white text on Ember or Ember text on Paper
- Don't add drop shadows to cards
- Don't use Carbon as a generic body surface; it belongs to the announcement bar and card art
- Don't center body paragraphs or uppercase labels

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Ember Ledger, tokens.css
 * Local design library: designs/ember-ledger
 * Based on Corporate card and spend-management dashboards (https://dribbble.com/tags/fintech).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500;600&display=swap");

:root {
  --font-display: "Inter Tight", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  --font-figure: "Inter Tight", "Inter", ui-sans-serif, system-ui, sans-serif;
  --type-display-size: clamp(40px, 28.11px + 3.048vw, 72px);
  --type-display-leading: 1;
  --type-display-weight: 600;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(32px, 26.06px + 1.524vw, 48px);
  --type-h1-leading: 1.1;
  --type-h1-weight: 600;
  --type-h1-tracking: -0.025em;
  --type-h2-size: clamp(21px, 19.89px + 0.286vw, 24px);
  --type-h2-leading: 1.33;
  --type-h2-weight: 600;
  --type-h2-tracking: -0.01em;
  --type-h3-size: clamp(18px, 17.26px + 0.19vw, 20px);
  --type-h3-leading: 1.4;
  --type-h3-weight: 600;
  --type-h3-tracking: -0.01em;
  --type-body-size: 16px;
  --type-body-leading: 1.5;
  --type-body-weight: 400;
  --type-body-tracking: -0.01em;
  --type-small-size: 14px;
  --type-small-leading: 1.43;
  --type-small-weight: 400;
  --type-small-tracking: -0.01em;
  --type-label-size: 12px;
  --type-label-leading: 1.5;
  --type-label-weight: 500;
  --type-label-tracking: -0.01em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.5;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(32px, 29.03px + 0.762vw, 40px);
  --type-figure-leading: 1.1;
  --type-figure-weight: 600;
  --type-figure-tracking: -0.03em;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-18: 72px;
  --space-20: 80px;
  --space-40: 160px;
  --radius: 12px;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 12px;
  --radius-xl: 12px;
  --radius-full: 9999px;
  --duration-instant: 100ms;
  --duration-fast: 160ms;
  --duration-base: 240ms;
  --duration-slow: 360ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --reveal-distance: 8px;
  --reveal-stagger: 60ms;
  --container-max: 1200px;
  --gutter: 24px;
  --section-y: 80px;
  --section-y-mobile: 48px;
  --measure: 64ch;
  --background: #FFFFFF;
  --foreground: #000000;
  --card: #FFFFFF;
  --card-foreground: #000000;
  --muted: #F3F3F7;
  --muted-foreground: #60646C;
  --primary: #FF5900;
  --primary-foreground: #000710;
  --secondary: #F3F3F7;
  --secondary-foreground: #000000;
  --accent: #EDEDF2;
  --accent-foreground: #000000;
  --border: #E3E4EA;
  --input: #B9BBC6;
  --ring: #000710;
  --destructive: #C4122F;
  --destructive-foreground: #FFFFFF;
  --success: #0F7B4B;
  --success-foreground: #FFFFFF;
  --warning: #F2B33D;
  --warning-foreground: #241600;
  --chart-1: #000000;
  --chart-2: #60646C;
  --chart-3: #8B8D98;
  --chart-4: #B9BBC6;
  --chart-5: #FF5900;
  --shadow-sm: 0 0 0 0 transparent;
  --shadow-md: 0 0 0 0 transparent;
  --shadow-lg: 0 16px 40px -12px rgba(0,7,16,0.22);
  --wash: #F6F1EC;
  --carbon: #15191E;
  --abyss: #000710;
  --mist: #B9BBC6;
  --steel: #8B8D98;
  --structure: #15191E;
  --structure-foreground: #FFFFFF;
  --structure-muted: #A6A9B3;
  --overlay: rgba(0,7,16,0.4);
  --card-mark-1: #6F737B;
  --card-mark-2: #A6A9B3;
}

.dark {
  --background: #000710;
  --foreground: #FFFFFF;
  --card: #15191E;
  --card-foreground: #FFFFFF;
  --muted: #0C1119;
  --muted-foreground: #A6A9B3;
  --primary: #FF5900;
  --primary-foreground: #000710;
  --secondary: #1E232A;
  --secondary-foreground: #FFFFFF;
  --accent: #252A32;
  --accent-foreground: #FFFFFF;
  --border: rgba(255,255,255,0.1);
  --input: rgba(255,255,255,0.24);
  --ring: #FFFFFF;
  --destructive: #FF6B7D;
  --destructive-foreground: #1A0308;
  --success: #3DD68C;
  --success-foreground: #03170C;
  --warning: #F2B33D;
  --warning-foreground: #241600;
  --chart-1: #FFFFFF;
  --chart-2: #A6A9B3;
  --chart-3: #6F737B;
  --chart-4: #3A3F47;
  --chart-5: #FF5900;
  --shadow-sm: 0 0 0 0 transparent;
  --shadow-md: 0 0 0 0 transparent;
  --shadow-lg: 0 16px 40px -12px rgba(0,0,0,0.6);
  --wash: #0B1119;
  --carbon: #15191E;
  --abyss: #000710;
  --mist: #3A3F47;
  --steel: #6F737B;
  --structure: #2A3038;
  --structure-foreground: #FFFFFF;
  --structure-muted: #A6A9B3;
  --overlay: rgba(0,0,0,0.65);
  --card-mark-1: #6F737B;
  --card-mark-2: #A6A9B3;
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
    font-family: var(--font-sans);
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
    font-family: var(--font-sans);
    font-size: var(--type-label-size);
    line-height: var(--type-label-leading);
    font-weight: var(--type-label-weight);
    letter-spacing: var(--type-label-tracking);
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
    font-family: var(--font-sans);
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
