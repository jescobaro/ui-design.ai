---
name: "Aurora Polar"
slug: "aurora-polar"
schema: "freedesignmd/v2"
description: "Aurora Glass for personal banking: a polar-white canvas, glacier-blue frosted glass and structure, and a single racing-red signal for the action, alert or number that must be seen first. Light as air, exact with money."
family: "Aurora Finance"
edition: "Polar"
based_on: "Aurora Glass by freedesignmd (MIT), adapted"
based_on_url: "https://freedesignmd.com/system/aurora-glass"
aesthetic: "glass"
industry: "finance"
tags: ["banking", "personal finance", "dashboard", "glass", "60-30-10", "light"]
default_mode: "light"
created: "2026-12-11"
order: 1
demo: "Kvitbre, a personal banking dashboard"
i18n:
  es:
    description: "Aurora Glass para la banca personal: lienzo blanco polar, vidrio esmerilado y estructura azul glaciar, y una sola señal rojo racing para la acción, la alerta o la cifra que debe verse primero. Ligero como el aire, exacto con el dinero."
    demo: "Kvitbre, un panel de banca personal"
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
    mutedForeground: "#9FB4C5"
    primary: "#E4002B"
    primaryForeground: "#FFFFFF"
    secondary: "#1A2C3A"
    secondaryForeground: "#E4EEF5"
    accent: "#183243"
    accentForeground: "#CBE5F5"
    border: "rgba(233,241,247,0.1)"
    input: "rgba(233,241,247,0.22)"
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
  display: { font: display, size: 60, size_mobile: 34, leading: 1.08, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 40, size_mobile: 27, leading: 1.14, weight: 700, tracking: "-0.025em" }
  h2: { font: display, size: 26, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.65, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.55, weight: 400, tracking: "0em" }
  label: { font: body, size: 13, size_mobile: 13, leading: 1.3, weight: 600, tracking: "0.01em" }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 40, size_mobile: 30, leading: 1.1, weight: 700, tracking: "-0.02em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "10px", md: "14px", lg: "22px", xl: "32px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(19,45,70,0.06)"
    md: "0 12px 32px -12px rgba(36,92,135,0.24), 0 1px 2px rgba(19,45,70,0.06)"
    lg: "0 40px 90px -24px rgba(36,92,135,0.36), 0 0 0 1px rgba(255,255,255,0.7)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.3)"
    md: "0 12px 32px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)"
    lg: "0 40px 90px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 320, slow: 700 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 16, stagger_ms: 90 }
layout: { max_width: 1120, columns: 12, gutter: 24, section_y: 112, section_y_mobile: 64, measure: "60ch" }
extras:
  glass: { light: "rgba(226,238,246,0.62)", dark: "rgba(156,198,224,0.08)" }
  glass-edge: { light: "rgba(255,255,255,0.9)", dark: "rgba(156,198,224,0.16)" }
  bleed-1: { light: "rgba(156,198,224,0.6)", dark: "rgba(156,198,224,0.2)" }
  bleed-2: { light: "rgba(98,154,196,0.34)", dark: "rgba(56,118,168,0.26)" }
  bleed-3: { light: "rgba(206,228,242,0.8)", dark: "rgba(190,225,245,0.1)" }
  structure: { light: "#9CC6E0", dark: "#24577A" }
  structure-foreground: { light: "#0D2131", dark: "#F1F7FB" }
  structure-muted: { light: "#2F4B60", dark: "#C4DCEC" }
  overlay: { light: "rgba(13,33,49,0.3)", dark: "rgba(2,6,10,0.62)" }
---

# Aurora Polar, DESIGN.md

> Aurora Glass for personal banking: a polar-white canvas, glacier-blue frosted glass and structure, and a single racing-red signal for the action, alert or number that must be seen first. Light as air, exact with money.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/aurora-polar/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Aurora Polar is Aurora Glass taken north and put to work for money. A polar-white canvas (`#F1F3F4`) fills sixty percent of every screen; glacier blue (`#9CC6E0`) takes thirty through the frosted panes, the hero slab, icon tiles and every chart; and racing red (`#E4002B`), the only warm color in the system, is held back for the ten percent that must be seen first: the one action that moves money, the bill that is due, the bar that is today. Corners stay generous (22px cards, pill buttons), balances are set large in Plus Jakarta Sans with tabular figures, and nothing competes with the red. It reads light as air, and every number is exact.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (personal banking) · Default mode: light
- Edition: Polar, “Light as air” · Based on [Aurora Glass](https://freedesignmd.com/system/aurora-glass) by freedesignmd ([MIT](https://github.com/tammo1007/freedesignmd-library/blob/main/LICENSE)), adapted
- Type: Plus Jakarta Sans (display) · Figtree (body) · DM Mono (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Polar White `#F1F3F4` · Glacier Blue `#9CC6E0` · Racing Red `#E4002B`
- Brand color (`primary`): `#E4002B` light · `#E4002B` dark, on primary, text is `#FFFFFF` / `#FFFFFF`
- Corners: 10px / 14px / 22px / 32px · Container 1120px · Base motion 320ms
- Demo: Kvitbre, a personal banking dashboard

**Signature moves**

- Glacier bleed: three 480px blurred blobs (`--bleed-1` glacier, `--bleed-2` fjord, `--bleed-3` ice) drift behind the glass. Never red.
- Ice-frosted cards: 62% glacier-tinted glass, 24px blur, a 1px white edge and a soft blue shadow.
- One glacier slab per screen (`.card-structure`) carries the hero number: the total balance.
- Racing red appears at most three times per view: the primary button, one alert, one highlighted data point.
- Money in tabular Plus Jakarta Sans; the cents drop to 58% size in `muted-foreground`.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Polar White | `#F1F3F4` | `background`, `--glass`, `card` | Canvas, breathing room and the frosted panes that sit on it |
| 30% | Glacier Blue | `#9CC6E0` | `--structure`, `secondary`, `muted`, `accent`, `chart-1…4`, `--bleed-*` | The hero slab, active navigation, icon tiles, table headers, charts and the color bleed |
| 10% | Racing Red | `#E4002B` | `primary`, `chart-5` | One primary action, the alert that is due, the data point that is today |

- `primary` is the 10%. The shadcn `accent` role is a quiet glacier hover tint, not the accent color.
- Red never sets text: on `background` it reaches 4.35:1, so links are ink with a 2px red underline and badges use red only as a fill.
- Money out is ink with a minus sign, never red; money in is `success` with a plus sign.
- Dark mode keeps racing red unchanged (white on red is 4.85:1) and deepens glacier blue to `#24577A` for the structure slab.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#F1F3F4` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#13212D` | 14.70:1 on background | Body text and headings on background |
| `card` | `--card` | `#FFFFFF` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#13212D` | 16.37:1 on card | Text on card |
| `muted` | `--muted` | `#E4ECF1` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#4B5E6D` | 5.63:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#E4002B` |  | Racing red, the 10%: Send money, Pay now, Confirm transfer. One per screen. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.85:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#DDEAF2` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#13212D` | 13.35:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#E3EFF6` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#0F3C5A` | 9.89:1 on accent | Text on accent |
| `border` | `--border` | `rgba(19,33,45,0.1)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(19,33,45,0.3)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#2C6F99` |  | Focus ring |
| `destructive` | `--destructive` | `#B0001F` |  | Blocking errors, declined payments, closing an account |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 7.33:1 on destructive | Text on destructive |
| `success` | `--success` | `#17775A` |  | Money in, paid, on track |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.49:1 on success | Text on success |
| `warning` | `--warning` | `#F3C969` |  | Soft amber for gentle nudges, like a budget that is nearly spent; red is for what is due or blocked |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#2C6F99` `#9CC6E0` `#13212D` `#5E93B7` `#E4002B` | | Data series, in this order; `chart-5` is racing red and marks one point only |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#0A131B` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#E9F1F7` | 16.39:1 on background | Body text and headings on background |
| `card` | `--card` | `#111E29` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#E9F1F7` | 14.81:1 on card | Text on card |
| `muted` | `--muted` | `#172633` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#9FB4C5` | 7.20:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#E4002B` |  | Racing red, the 10%: Send money, Pay now, Confirm transfer. One per screen. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.85:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#1A2C3A` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#E4EEF5` | 12.18:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#183243` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#CBE5F5` | 10.19:1 on accent | Text on accent |
| `border` | `--border` | `rgba(233,241,247,0.1)` |  | Table rows and quiet dividers |
| `input` | `--input` | `rgba(233,241,247,0.22)` |  | Input, chip and switch borders |
| `ring` | `--ring` | `#9CC6E0` |  | Focus ring |
| `destructive` | `--destructive` | `#FF7A8C` |  | Blocking errors, declined payments, closing an account |
| `destructiveForeground` | `--destructive-foreground` | `#1A0509` | 7.87:1 on destructive | Text on destructive |
| `success` | `--success` | `#5ED1A5` |  | Money in, paid, on track |
| `successForeground` | `--success-foreground` | `#03170F` | 9.83:1 on success | Text on success |
| `warning` | `--warning` | `#F3C969` |  | Soft amber for gentle nudges, like a budget that is nearly spent; red is for what is due or blocked |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 10.49:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#9CC6E0` `#5B9CC8` `#E9F1F7` `#3B7CA6` `#E4002B` | | Data series, in this order; `chart-5` is racing red and marks one point only |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--glass` | `rgba(226,238,246,0.62)` | `rgba(156,198,224,0.08)` | Card fill over the color bleed; pair with blur(24px). |
| `--glass-edge` | `rgba(255,255,255,0.9)` | `rgba(156,198,224,0.16)` | 1px border on glass cards. |
| `--bleed-1` | `rgba(156,198,224,0.6)` | `rgba(156,198,224,0.2)` | Glacier blob, top-left of the canvas. |
| `--bleed-2` | `rgba(98,154,196,0.34)` | `rgba(56,118,168,0.26)` | Fjord blob, center-right. |
| `--bleed-3` | `rgba(206,228,242,0.8)` | `rgba(190,225,245,0.1)` | Ice blob, bottom-left. |
| `--structure` | `#9CC6E0` | `#24577A` | The 30% as a solid surface: hero slab, active nav item, avatars, pressed chips. |
| `--structure-foreground` | `#0D2131` | `#F1F7FB` | Text and icons on structure. |
| `--structure-muted` | `#2F4B60` | `#C4DCEC` | Secondary text on structure. |
| `--overlay` | `rgba(13,33,49,0.3)` | `rgba(2,6,10,0.62)` | Dialog backdrop under blur(14px). |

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
| `label` | Figtree | 13px | 1.3 | 600 | 0.01em | – | `.type-label` |
| `mono` | DM Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | Plus Jakarta Sans | 30px → 40px | 1.1 | 700 | -0.02em | – | `.type-figure` |

- `h1`–`h3` elements map to the roles of the same name; `display` is for one hero headline per page.
- `figure` sets balances and totals (`.amount`, `.stat-value`) with `font-variant-numeric: tabular-nums`.
- Fluid sizes use `clamp()` between the two values (see `--type-*-size` in tokens.css).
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
| `--shadow-sm` | light | `0 1px 2px rgba(19,45,70,0.06)` |
| `--shadow-md` | light | `0 12px 32px -12px rgba(36,92,135,0.24), 0 1px 2px rgba(19,45,70,0.06)` |
| `--shadow-lg` | light | `0 40px 90px -24px rgba(36,92,135,0.36), 0 0 0 1px rgba(255,255,255,0.7)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.3)` |
| `--shadow-md` | dark | `0 12px 32px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)` |
| `--shadow-lg` | dark | `0 40px 90px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08)` |

`sm` = resting chips and selected tabs · `md` = cards · `lg` = dialogs, popovers and hovered cards. Nothing else casts a shadow.

## 6. Motion

**Slow breath.** Color bleeds drift on a 40-second loop and cards rise 16px with a long ease-out. Progress bars and rings fill over the slow duration. Balances never count up digit by digit; they arrive with their card.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback, toggles |
| `--duration-fast` | 200ms | hover, focus, color changes |
| `--duration-base` | 320ms | menus, tabs, popovers, cards lifting |
| `--duration-slow` | 700ms | dialogs, progress fills and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Scroll reveal (`.reveal` → `.reveal.is-in` via IntersectionObserver): rise 16px and fade over `--duration-slow` with `--ease-out`; siblings stagger by 90ms (`--reveal-index`).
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
  padding: 28px;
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
  --accent: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  --accent-foreground: var(--structure-foreground);
  --glass: color-mix(in oklab, var(--card) 36%, transparent);
  --glass-edge: color-mix(in oklab, var(--card) 55%, transparent);
  background: var(--structure);
  color: var(--structure-foreground);
}
.card-structure {
  border-color: color-mix(in oklab, var(--structure) 55%, var(--card));
  background: linear-gradient(150deg, color-mix(in oklab, var(--structure) 78%, var(--card)), var(--structure) 62%);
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
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 10px 24px -10px var(--primary);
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
<span class="badge badge-soft" data-tone="success">Received</span>  <!-- badge-solid · badge-outline; tones: structure (default) · accent · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--structure);
  --tone-foreground: var(--structure-foreground);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 12px;
  border-radius: var(--radius-full);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0em;
  line-height: 1;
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
<nav class="nav nav-vertical"><a class="nav-link" aria-current="page">Overview</a><a class="nav-link">Cards</a></nav>  <!-- nav-bar for a glass top bar -->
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
  background: var(--structure);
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
  font-size: 13px;
  font-weight: 600;
  background: var(--muted);
  color: var(--muted-foreground);
  white-space: nowrap;
}
.table th:first-child {
  border-radius: var(--radius-md) 0 0 var(--radius-md);
}
.table th:last-child {
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}
.table td {
  height: 60px;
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
<div class="alert" data-tone="accent" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Electricity bill due tomorrow</b><span>…</span></div><button class="btn btn-sm btn-secondary">Pay now</button></div>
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
  width: 9px;
  height: 9px;
  border-radius: var(--radius-full);
  background: var(--primary);
  box-shadow: 0 0 0 2px var(--background);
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

**Money.** Format with the account locale: currency symbol, thousands separators and two decimals (`€48,250.72`). Money in gets a plus sign and `success`; money out gets a true minus (U+2212) in `foreground`; pending amounts use `muted-foreground` and a `Pending` badge. Never round balances.

**Charts.** Bars and lines use `chart-1` (deep glacier) with `chart-2` (glacier) for comparison series. `chart-5` (racing red) marks exactly one thing: today, the current month or an overspend. Gridlines use `--border`; no chart borders, no 3D, no pie charts with more than five slices.

**Imagery.** Cool daylight photography: snowfields, fjords, frosted windows and white interiors. Overlay a 15% glacier wash so images sit in the palette. Illustrations are soft glacier gradients, never line-art people.

**Icons.** Rounded 1.75px stroke icons at 22px (Lucide, round caps). Icon tiles use `secondary`; the active nav item sits on `--structure`. A 9px `.signal-dot` in red marks the single unread alert.

## 9. Do / Don't

**Do**

- Keep at least 16px of polar-white canvas around every glass card so the bleed shows
- Use one red button per screen; every other action is secondary, outline or ghost
- Put the hero number on the glacier slab, and only one slab per view
- Pair every red alert with an icon and a plain action ("Pay €96.40 now")
- Write in second person and present tense ("You spent 12% less than in November")

**Don't**

- Don't use red for decoration, illustration, the bleed or more than one chart point
- Don't set text in red; use red fills, dots and underlines
- Don't use hard black or pure white for text; ink is `#13212D`
- Don't stack glass on glass more than once; the second layer loses the bleed
- Don't animate faster than 200ms or add bounce; money should feel calm

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Aurora Polar, tokens.css
 * Local design library: designs/aurora-polar
 * Polar edition of Aurora Finance, based on Aurora Glass by freedesignmd (MIT), adapted (https://freedesignmd.com/system/aurora-glass).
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
  --type-label-size: 13px;
  --type-label-leading: 1.3;
  --type-label-weight: 600;
  --type-label-tracking: 0.01em;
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
  --shadow-md: 0 12px 32px -12px rgba(36,92,135,0.24), 0 1px 2px rgba(19,45,70,0.06);
  --shadow-lg: 0 40px 90px -24px rgba(36,92,135,0.36), 0 0 0 1px rgba(255,255,255,0.7);
  --glass: rgba(226,238,246,0.62);
  --glass-edge: rgba(255,255,255,0.9);
  --bleed-1: rgba(156,198,224,0.6);
  --bleed-2: rgba(98,154,196,0.34);
  --bleed-3: rgba(206,228,242,0.8);
  --structure: #9CC6E0;
  --structure-foreground: #0D2131;
  --structure-muted: #2F4B60;
  --overlay: rgba(13,33,49,0.3);
}

.dark {
  --background: #0A131B;
  --foreground: #E9F1F7;
  --card: #111E29;
  --card-foreground: #E9F1F7;
  --muted: #172633;
  --muted-foreground: #9FB4C5;
  --primary: #E4002B;
  --primary-foreground: #FFFFFF;
  --secondary: #1A2C3A;
  --secondary-foreground: #E4EEF5;
  --accent: #183243;
  --accent-foreground: #CBE5F5;
  --border: rgba(233,241,247,0.1);
  --input: rgba(233,241,247,0.22);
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
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.3);
  --shadow-md: 0 12px 32px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05);
  --shadow-lg: 0 40px 90px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08);
  --glass: rgba(156,198,224,0.08);
  --glass-edge: rgba(156,198,224,0.16);
  --bleed-1: rgba(156,198,224,0.2);
  --bleed-2: rgba(56,118,168,0.26);
  --bleed-3: rgba(190,225,245,0.1);
  --structure: #24577A;
  --structure-foreground: #F1F7FB;
  --structure-muted: #C4DCEC;
  --overlay: rgba(2,6,10,0.62);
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
