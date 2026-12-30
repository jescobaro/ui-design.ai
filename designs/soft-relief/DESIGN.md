---
name: "Soft Relief"
slug: "soft-relief"
schema: "freedesignmd/v2"
description: "Neumorphism for banking: everything is pressed from one soft gray clay. Raised surfaces catch a light from the top left and cast a shade to the bottom right, wells sink for inputs and tracks, controls press in when you tap them, and a single cobalt accent marks the main action. Tactile, calm and legible, with AA contrast in both modes."
family: "Soft Relief"
edition: ""
based_on: "Neumorphism (soft UI) references"
based_on_url: "https://dribbble.com/tags/neumorphism"
aesthetic: "neumorphism"
industry: "finance"
tags: ["banking", "savings", "cards", "neumorphism", "soft ui", "tactile", "light"]
default_mode: "light"
created: "2026-12-21"
order: 1
demo: "Pebble, everyday banking and savings"
i18n:
  es:
    description: "Neumorfismo para banca: todo se presiona en una misma arcilla gris suave. Superficies en relieve con una luz arriba a la izquierda y una sombra abajo a la derecha, pozos hundidos para campos y pistas, controles que se hunden al pulsarlos y un solo acento cobalto para la acción principal. Táctil, tranquilo y legible, con contraste AA en ambos modos."
    demo: "Pebble, banca diaria y ahorro"
palette:
  - { role: dominant, share: 60, name: "Clay", hex: "#E6E9EF" }
  - { role: secondary, share: 30, name: "Relief", hex: "#A3B1C6" }
  - { role: accent, share: 10, name: "Cobalt", hex: "#3B5BDB" }
fonts:
  display: "Manrope"
  body: "Nunito Sans"
  mono: "System mono (SF Mono / Cascadia)"
  figure: "Manrope"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Nunito+Sans:wght@400;600;700&display=swap"
colors:
  light:
    background: "#E6E9EF"
    foreground: "#2B3242"
    card: "#E6E9EF"
    cardForeground: "#2B3242"
    muted: "#DDE1E8"
    mutedForeground: "#545D6E"
    primary: "#3B5BDB"
    primaryForeground: "#FFFFFF"
    secondary: "#DFE3EA"
    secondaryForeground: "#2B3242"
    accent: "#DCE0E8"
    accentForeground: "#2B3242"
    border: "rgba(130,145,170,0.28)"
    input: "rgba(84,93,110,0.45)"
    ring: "#3B5BDB"
    destructive: "#C2364A"
    destructiveForeground: "#FFFFFF"
    success: "#1F7A55"
    successForeground: "#FFFFFF"
    warning: "#E9A23B"
    warningForeground: "#2A1A00"
  dark:
    background: "#292D35"
    foreground: "#E6E9EF"
    card: "#292D35"
    cardForeground: "#E6E9EF"
    muted: "#24282F"
    mutedForeground: "#A9B0BE"
    primary: "#8DA2FF"
    primaryForeground: "#10172E"
    secondary: "#2E323B"
    secondaryForeground: "#E6E9EF"
    accent: "#323743"
    accentForeground: "#E6E9EF"
    border: "rgba(255,255,255,0.07)"
    input: "rgba(255,255,255,0.22)"
    ring: "#8DA2FF"
    destructive: "#FF7A8A"
    destructiveForeground: "#2A0710"
    success: "#5BD69B"
    successForeground: "#04190F"
    warning: "#F2B65A"
    warningForeground: "#2A1A00"
chart:
  light: ["#3B5BDB", "#7C8AA5", "#A9B4C8", "#1F7A55", "#E9A23B"]
  dark: ["#8DA2FF", "#8A93A6", "#5C6475", "#5BD69B", "#F2B65A"]
type:
  display: { font: display, size: 56, size_mobile: 36, leading: 1.08, weight: 800, tracking: "-0.03em" }
  h1: { font: display, size: 36, size_mobile: 28, leading: 1.15, weight: 800, tracking: "-0.02em" }
  h2: { font: display, size: 24, size_mobile: 21, leading: 1.3, weight: 700, tracking: "-0.01em" }
  h3: { font: display, size: 18, size_mobile: 17, leading: 1.4, weight: 700, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.6, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 13, size_mobile: 13, leading: 1.4, weight: 700, tracking: "0.01em" }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 44, size_mobile: 34, leading: 1.1, weight: 800, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 20, 24, 32, 40, 56, 80]
radius: { sm: "12px", md: "16px", lg: "24px", xl: "32px", full: "9999px" }
shadow:
  light:
    sm: "-3px -3px 7px #FFFFFF, 3px 3px 7px rgba(163,177,198,0.7)"
    md: "-7px -7px 16px #FFFFFF, 7px 7px 16px rgba(163,177,198,0.75)"
    lg: "-14px -14px 32px #FFFFFF, 14px 14px 32px rgba(163,177,198,0.8)"
  dark:
    sm: "-3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.45)"
    md: "-7px -7px 16px rgba(255,255,255,0.05), 7px 7px 18px rgba(0,0,0,0.5)"
    lg: "-14px -14px 32px rgba(255,255,255,0.05), 16px 16px 36px rgba(0,0,0,0.55)"
motion:
  duration_ms: { instant: 100, fast: 180, base: 260, slow: 400 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 8, stagger_ms: 70 }
layout: { max_width: 1200, columns: 12, gutter: 24, section_y: 72, section_y_mobile: 40, measure: "64ch" }
extras:
  relief-light: { light: "#FFFFFF", dark: "#363B45" }
  relief-dark: { light: "#A3B1C6", dark: "#16181D" }
  cobalt: { light: "#3B5BDB", dark: "#3B5BDB" }
  cobalt-deep: { light: "#2A3FA8", dark: "#2A3FA8" }
  structure: { light: "#2B3242", dark: "#1C1F25" }
  structure-foreground: { light: "#FFFFFF", dark: "#E6E9EF" }
  structure-muted: { light: "#B8C0CF", dark: "#A9B0BE" }
  overlay: { light: "rgba(43,50,66,0.28)", dark: "rgba(8,10,14,0.6)" }
---

# Soft Relief, DESIGN.md

> Neumorphism for banking: everything is pressed from one soft gray clay. Raised surfaces catch a light from the top left and cast a shade to the bottom right, wells sink for inputs and tracks, controls press in when you tap them, and a single cobalt accent marks the main action. Tactile, calm and legible, with AA contrast in both modes.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/soft-relief/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Soft Relief is neumorphism for money. There are no borders and no second surface color: the canvas, the cards and the wells are all Clay (`#E6E9EF`), and shape comes only from light. A white highlight sits on the top-left edge and a cool shade (`#A3B1C6`) on the bottom-right, so cards rise out of the page and wells sink into it. Buttons are raised until you press them; then they sink and stay sunk while active. Type is Manrope, wide and friendly, with Nunito Sans for reading. Color is rare: Ink for text, Cobalt for the one action that matters, and status colors only as small dots and signs.

**At a glance**

- Aesthetic: Neumorphism (soft UI) · Industry: Finance (everyday banking and savings) · Default mode: light
- “Pressed from one piece of clay” · Based on [Neumorphism (soft UI) references](https://dribbble.com/tags/neumorphism)
- Type: Manrope (display) · Nunito Sans (body) · System mono (SF Mono / Cascadia) (mono) · Manrope (figures)
- 60-30-10: Clay `#E6E9EF` · Relief `#A3B1C6` · Cobalt `#3B5BDB`
- Brand color (`primary`): `#3B5BDB` light · `#8DA2FF` dark, on primary, text is `#FFFFFF` / `#10172E`
- Corners: 12px / 16px / 24px / 32px · Container 1200px · Base motion 260ms
- Demo: Pebble, everyday banking and savings

**Signature moves**

- One material: background, cards and wells share Clay; depth comes from two shadows, never borders.
- Light from the top left: highlight `-x -y` in `--relief-light`, shade `+x +y` in `--relief-dark`, always as a pair.
- Raised to pressed: buttons, chips, keys and tabs swap the outer shadow for an inset one when pressed or selected.
- Wells hold input: fields, tracks, the segmented groove and list containers are pressed into the clay.
- One cobalt action per region, plus the cobalt bank card; everything else is clay and ink.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Clay | `#E6E9EF` | `background`, `card`, `muted` | Canvas, every raised card and every pressed well: one material |
| 30% | Relief | `#A3B1C6` | `--relief-dark`, `--relief-light`, `--shadow-*`, `foreground` | The light and shade that give shape, plus Ink text and icons |
| 10% | Cobalt | `#3B5BDB` | `primary`, `ring`, `chart-1` | The main action, progress fills, the active tab and the selected data point |

- Relief is decoration, not contrast. Every text pair still meets AA (Ink 10.5:1, muted text 5.4:1 on Clay) and focus always draws a 2px Cobalt ring.
- Never put relief on a colored surface. The bank card and primary buttons get a flat `--shadow-sm` lift, not highlight and shade in their own hue.
- Status colors mark state only: a dot, a sign or a small badge. They never fill a card.
- Dark mode is graphite clay (`#292D35`): the highlight becomes a faint lighter edge and the shade nearly black.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#E6E9EF` |  | Clay canvas: the 60%. Every raised and pressed surface is cut from this same color |
| `foreground` | `--foreground` | `#2B3242` | 10.54:1 on background | Headings and body text (Ink) |
| `card` | `--card` | `#E6E9EF` |  | Raised surfaces: the same clay as the canvas, lifted by the relief shadows |
| `cardForeground` | `--card-foreground` | `#2B3242` | 10.54:1 on card | Text on card |
| `muted` | `--muted` | `#DDE1E8` |  | Pressed wells: inputs, tracks, the segmented groove, skeletons |
| `mutedForeground` | `--muted-foreground` | `#545D6E` | 5.05:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#3B5BDB` |  | Cobalt, the 10%: Send, Pay, Save. One per region, raised like every other button. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 5.67:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#DFE3EA` |  | Quiet fills: icon tiles and secondary buttons when relief is off |
| `secondaryForeground` | `--secondary-foreground` | `#2B3242` | 9.96:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#DCE0E8` |  | Hover tint on rows, menu items and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#2B3242` | 9.69:1 on accent | Text on accent |
| `border` | `--border` | `rgba(130,145,170,0.28)` |  | Hairlines between list rows and inside tables (relief replaces borders elsewhere) |
| `input` | `--input` | `rgba(84,93,110,0.45)` |  | Outline for inputs in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#3B5BDB` |  | Focus ring (2px, offset 3px): relief alone never shows focus |
| `destructive` | `--destructive` | `#C2364A` |  | Declines, overdue payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.36:1 on destructive | Text on destructive |
| `success` | `--success` | `#1F7A55` |  | Money in, goals reached, card unlocked |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.29:1 on success | Text on success |
| `warning` | `--warning` | `#E9A23B` |  | Bills due soon, low balance |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 7.78:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#3B5BDB` `#7C8AA5` `#A9B4C8` `#1F7A55` `#E9A23B` | | Series in this order; `chart-1` (Cobalt) leads and marks the selected bar, the grays carry comparisons |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#292D35` |  | Clay canvas: the 60%. Every raised and pressed surface is cut from this same color |
| `foreground` | `--foreground` | `#E6E9EF` | 11.35:1 on background | Headings and body text (Ink) |
| `card` | `--card` | `#292D35` |  | Raised surfaces: the same clay as the canvas, lifted by the relief shadows |
| `cardForeground` | `--card-foreground` | `#E6E9EF` | 11.35:1 on card | Text on card |
| `muted` | `--muted` | `#24282F` |  | Pressed wells: inputs, tracks, the segmented groove, skeletons |
| `mutedForeground` | `--muted-foreground` | `#A9B0BE` | 6.79:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#8DA2FF` |  | Cobalt, the 10%: Send, Pay, Save. One per region, raised like every other button. |
| `primaryForeground` | `--primary-foreground` | `#10172E` | 7.39:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#2E323B` |  | Quiet fills: icon tiles and secondary buttons when relief is off |
| `secondaryForeground` | `--secondary-foreground` | `#E6E9EF` | 10.56:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#323743` |  | Hover tint on rows, menu items and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#E6E9EF` | 9.79:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.07)` |  | Hairlines between list rows and inside tables (relief replaces borders elsewhere) |
| `input` | `--input` | `rgba(255,255,255,0.22)` |  | Outline for inputs in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#8DA2FF` |  | Focus ring (2px, offset 3px): relief alone never shows focus |
| `destructive` | `--destructive` | `#FF7A8A` |  | Declines, overdue payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#2A0710` | 7.39:1 on destructive | Text on destructive |
| `success` | `--success` | `#5BD69B` |  | Money in, goals reached, card unlocked |
| `successForeground` | `--success-foreground` | `#04190F` | 10.02:1 on success | Text on success |
| `warning` | `--warning` | `#F2B65A` |  | Bills due soon, low balance |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 9.32:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#8DA2FF` `#8A93A6` `#5C6475` `#5BD69B` `#F2B65A` | | Series in this order; `chart-1` (Cobalt) leads and marks the selected bar, the grays carry comparisons |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--relief-light` | `#FFFFFF` | `#363B45` | The highlight: the top-left half of every raised and pressed shadow. |
| `--relief-dark` | `#A3B1C6` | `#16181D` | The shade: the bottom-right half of every raised and pressed shadow. |
| `--cobalt` | `#3B5BDB` | `#3B5BDB` | Bank card art and the cobalt half of the dial gradient; the same in both modes. |
| `--cobalt-deep` | `#2A3FA8` | `#2A3FA8` | Second stop of the bank card gradient. |
| `--structure` | `#2B3242` | `#1C1F25` | Ink slab: the keypad display and the toast. Never a body surface. |
| `--structure-foreground` | `#FFFFFF` | `#E6E9EF` | Text on structure and on the bank card. |
| `--structure-muted` | `#B8C0CF` | `#A9B0BE` | Secondary text on structure and on the bank card. |
| `--overlay` | `rgba(43,50,66,0.28)` | `rgba(8,10,14,0.6)` | Dialog backdrop. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Nunito+Sans:wght@400;600;700&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Manrope | 36px → 56px | 1.08 | 800 | -0.03em | – | `.type-display` |
| `h1` | Manrope | 28px → 36px | 1.15 | 800 | -0.02em | – | `.type-h1` |
| `h2` | Manrope | 21px → 24px | 1.3 | 700 | -0.01em | – | `.type-h2` |
| `h3` | Manrope | 17px → 18px | 1.4 | 700 | -0.005em | – | `.type-h3` |
| `body` | Nunito Sans | 16px | 1.6 | 400 | 0em | – | `.type-body` |
| `small` | Nunito Sans | 14px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | Nunito Sans | 13px | 1.4 | 700 | 0.01em | – | `.type-label` |
| `mono` | System mono (SF Mono / Cascadia) | 13px | 1.5 | 400 | 0em | – | `.type-mono` |
| `figure` | Manrope | 34px → 44px | 1.1 | 800 | -0.03em | – | `.type-figure` |

- Manrope sets headings, balances and figures (700-800); Nunito Sans sets body and labels.
- Labels are sentence case at 13px/700, never uppercase; soft UI reads as friendly, not technical.
- Money uses tabular figures; the hero balance is Manrope 800 at 44px.
- Never use light text weights on Clay: below 600, gray text loses the relief contrast.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-5` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 80 |

- Content max 1200px. Relief needs air: at least 24px between raised surfaces, or the shadows touch and turn muddy.
- Cards pad 24-28px. Wells sit inside cards with 16-20px padding.
- App shell: a raised sidebar of round icon buttons, a balance panel, then a grid of cards. Below 768px the sidebar becomes a raised bottom bar.
- z-index contract: base 0, sticky bar 100, overlay 200, dialog 300, toast 500.
- Use `min-height: 100dvh`. No horizontal overflow at any width; shadows are allowed to bleed into the gutter, not past the viewport.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 12px | badges, small tiles and keypad keys on mobile |
| `--radius-md` | 16px | buttons, inputs, chips and list rows |
| `--radius-lg` | 24px | cards, the bank card and wells that hold lists |
| `--radius-xl` | 32px | dialogs, sheets and the hero balance panel |
| `--radius-full` | 9999px | round icon buttons, switches, the dial, avatars and progress tracks |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `-3px -3px 7px #FFFFFF, 3px 3px 7px rgba(163,177,198,0.7)` |
| `--shadow-md` | light | `-7px -7px 16px #FFFFFF, 7px 7px 16px rgba(163,177,198,0.75)` |
| `--shadow-lg` | light | `-14px -14px 32px #FFFFFF, 14px 14px 32px rgba(163,177,198,0.8)` |
| `--shadow-sm` | dark | `-3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.45)` |
| `--shadow-md` | dark | `-7px -7px 16px rgba(255,255,255,0.05), 7px 7px 18px rgba(0,0,0,0.5)` |
| `--shadow-lg` | dark | `-14px -14px 32px rgba(255,255,255,0.05), 16px 16px 36px rgba(0,0,0,0.55)` |

Three raised levels (`--shadow-sm` for keys and chips, `--shadow-md` for cards and buttons, `--shadow-lg` for the hero panel and dialogs) and two pressed levels built in components from the same pair: `inset 3px 3px 6px var(--relief-dark), inset -3px -3px 6px var(--relief-light)`.

## 6. Motion

**Tactile and short.** A press swaps the raised shadow for the inset one in 100ms; hover and focus change in 180ms; knobs, thumbs and fills move in 260ms. Nothing bounces and nothing scales.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | the press: raised to pressed on pointer down |
| `--duration-fast` | 180ms | hover, focus and color changes |
| `--duration-base` | 260ms | switch knobs, segmented thumbs and progress fills |
| `--duration-slow` | 400ms | dialogs, the card flip and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`): rise 8px and fade over `--duration-slow`, 70ms stagger.
- Only `box-shadow`, color, transform and opacity animate.
- `prefers-reduced-motion: reduce` → instant presses, no reveals.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-send" /></svg>  <!-- Lucide paths · icon-sm · icon-lg -->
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
.icon-lg {
  width: 26px;
  height: 26px;
}
```

### Relief surfaces

```html
<div class="raised">…</div>  <!-- raised-sm · raised-lg · pressed · pressed-sm: the same clay, lifted or sunk -->
```

```css
.raised,
.raised-sm,
.raised-lg {
  background: var(--card);
  color: var(--card-foreground);
}
.raised {
  box-shadow: var(--shadow-md);
}
.raised-sm {
  box-shadow: var(--shadow-sm);
}
.raised-lg {
  box-shadow: var(--shadow-lg);
}
.pressed {
  background: var(--muted);
  box-shadow: inset 5px 5px 10px var(--relief-dark), inset -5px -5px 10px var(--relief-light);
}
.pressed-sm {
  background: var(--muted);
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
```

### Card

```html
<article class="card"><header class="card-header"><h3 class="card-title">Savings</h3>…</header>…</article>  <!-- card-lg for the hero panel -->
```

```css
.card {
  position: relative;
  min-width: 0;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--card);
  color: var(--card-foreground);
  box-shadow: var(--shadow-md);
}
.card-lg {
  padding: 32px;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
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
.card-sub {
  margin: 2px 0 0;
  font-size: 14px;
  color: var(--muted-foreground);
}
```

### Well

```html
<div class="well">…</div>  <!-- a pressed container inside a card: lists, charts, the keypad display -->
```

```css
.well {
  min-width: 0;
  padding: 16px;
  border-radius: var(--radius-lg);
  background: var(--muted);
  box-shadow: inset 5px 5px 10px var(--relief-dark), inset -5px -5px 10px var(--relief-light);
}
```

### Button

```html
<button class="btn btn-primary">Send money</button>  <!-- btn (raised clay) · btn-primary · btn-ghost · btn-sm · btn-icon · btn-block; aria-pressed="true" stays sunk -->
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 22px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: box-shadow var(--duration-instant) var(--ease-standard), color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.btn .icon {
  width: 18px;
  height: 18px;
}
.btn:hover:not(:disabled) {
  color: var(--primary);
}
.btn:active:not(:disabled),
.btn[aria-pressed="true"] {
  color: var(--primary);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
}
.btn-primary {
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: 4px 4px 10px color-mix(in oklab, var(--relief-dark) 85%, transparent), -4px -4px 10px var(--relief-light);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 90%, var(--foreground));
  color: var(--primary-foreground);
}
.btn-primary:active:not(:disabled) {
  color: var(--primary-foreground);
  box-shadow: inset 3px 3px 7px color-mix(in oklab, var(--primary) 55%, black), inset -2px -2px 6px color-mix(in oklab, var(--primary) 70%, white);
}
.btn-ghost {
  background: transparent;
  box-shadow: none;
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
  color: var(--foreground);
}
.btn-sm {
  height: 38px;
  padding: 0 16px;
  font-size: 14px;
}
.btn-icon {
  width: 48px;
  padding: 0;
  border-radius: var(--radius-full);
}
.btn-icon.btn-sm {
  width: 38px;
}
.btn-block {
  width: 100%;
}
.btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.btn:disabled {
  opacity: 0.45;
  box-shadow: none;
  cursor: not-allowed;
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
  min-width: 0;
}
.field-label {
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  color: var(--foreground);
}
.field-hint {
  font-size: 13px;
  color: var(--muted-foreground);
}
.field-error {
  font-size: 13px;
  font-weight: 700;
  color: var(--destructive);
}
.input {
  display: block;
  width: 100%;
  height: 50px;
  padding: 0 18px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--muted);
  color: var(--foreground);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
  font-family: var(--font-sans);
  font-size: 16px;
  outline: none;
  transition: box-shadow var(--duration-fast) var(--ease-standard);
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
  opacity: 0.55;
}
@media (forced-colors: active) {
  .input {
    border: 1px solid var(--input);
  }
}
```

### Select

```html
<div class="select"><select class="input"><option>Checking ·· 4821</option></select></div>
```

```css
.select {
  position: relative;
}
.select .input {
  padding-right: 46px;
  appearance: none;
  cursor: pointer;
}
.select::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 20px;
  width: 7px;
  height: 7px;
  border-right: 2px solid var(--muted-foreground);
  border-bottom: 2px solid var(--muted-foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
```

### Segmented control

```html
<div class="segmented" role="tablist" style="--count: 3; --index: 1"><button class="segment" role="tab" aria-selected="true">Month</button>…</div>  <!-- a pressed groove with a raised thumb -->
```

```css
.segmented {
  position: relative;
  display: inline-grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: 5px;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
}
.segmented::before {
  content: "";
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 5px;
  width: calc((100% - 10px) / var(--count, 2));
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  transform: translateX(calc(var(--index, 0) * 100%));
  transition: transform var(--duration-base) var(--ease-out);
}
.segment {
  position: relative;
  z-index: 1;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-standard);
}
.segment[aria-selected="true"] {
  color: var(--primary);
}
.segment:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Chip

```html
<button class="chip" aria-pressed="true">Groceries</button>  <!-- raised; pressed in when selected -->
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--card);
  color: var(--muted-foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: box-shadow var(--duration-instant) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  color: var(--foreground);
}
.chip[aria-pressed="true"] {
  background: var(--muted);
  color: var(--primary);
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
.chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Contactless</label>  <!-- pressed track, raised knob, cobalt when on -->
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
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
  width: 56px;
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
  background: var(--card);
  box-shadow: 2px 2px 5px var(--relief-dark), -1px -1px 3px var(--relief-light);
  transition: transform var(--duration-base) var(--ease-out), background-color var(--duration-base) var(--ease-standard);
}
.switch input:checked + .switch-track::after {
  background: var(--primary);
  transform: translateX(24px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Slider

```html
<input class="slider" type="range" min="0" max="2000" value="400" style="--value: 20%" aria-label="Monthly saving" />  <!-- update --value on input -->
```

```css
.slider {
  width: 100%;
  height: 28px;
  margin: 0;
  background: transparent;
  appearance: none;
  cursor: pointer;
}
.slider::-webkit-slider-runnable-track {
  height: 12px;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, var(--primary) var(--value, 0%), var(--muted) var(--value, 0%));
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
.slider::-moz-range-track {
  height: 12px;
  border-radius: var(--radius-full);
  background: linear-gradient(90deg, var(--primary) var(--value, 0%), var(--muted) var(--value, 0%));
  box-shadow: inset 2px 2px 5px var(--relief-dark), inset -2px -2px 5px var(--relief-light);
}
.slider::-webkit-slider-thumb {
  width: 28px;
  height: 28px;
  margin-top: -8px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  appearance: none;
}
.slider::-moz-range-thumb {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
}
.slider:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 4px;
  border-radius: var(--radius-full);
}
```

### Badge

```html
<span class="badge" data-tone="success">Received</span>  <!-- a pressed pill with a status dot; tones: neutral (default) · primary · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 0 12px;
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--foreground);
  box-shadow: inset 2px 2px 4px var(--relief-dark), inset -2px -2px 4px var(--relief-light);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}
.badge::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--tone);
}
.badge[data-tone="primary"] {
  --tone: var(--primary);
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
```

### List row

```html
<ul class="list"><li class="list-row"><span class="icon-tile">…</span><span><b class="list-row-title">Fernhill Market</b><span class="list-row-meta">Groceries · 9:42 AM</span></span><span class="amount">−$64.20</span></li></ul>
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
  padding: 12px 8px;
  border-radius: var(--radius-md);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.list-row + .list-row {
  border-top: 1px solid var(--border);
}
.list-row:hover {
  background: var(--accent);
}
.list-row-title {
  display: block;
  overflow: hidden;
  font-weight: 700;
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
```

### Icon tile

```html
<span class="icon-tile"><svg class="icon">…</svg></span>  <!-- raised round tile; icon-tile-lg for quick actions; aria-pressed="true" sinks it -->
```

```css
.icon-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 800;
}
.icon-tile .icon {
  width: 20px;
  height: 20px;
}
.icon-tile-lg {
  width: 60px;
  height: 60px;
  box-shadow: var(--shadow-md);
  color: var(--primary);
}
.icon-tile-lg .icon {
  width: 24px;
  height: 24px;
}
.icon-tile[aria-pressed="true"] {
  background: var(--muted);
  box-shadow: inset 3px 3px 6px var(--relief-dark), inset -3px -3px 6px var(--relief-light);
}
```

### Amount

```html
<span class="amount">$12,480<span class="amount-minor">.36</span></span>  <!-- amount-in · amount-out · amount-pending -->
```

```css
.amount {
  font-family: var(--font-figure);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.amount-minor {
  font-size: 0.6em;
  font-weight: 700;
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
<div class="stat"><span class="stat-label">Spent this month</span><span class="stat-value">$2,184.50</span><span class="stat-delta" data-trend="down">−8% vs November</span></div>
```

```css
.stat {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.stat-label {
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  color: var(--muted-foreground);
}
.stat-value {
  font-family: var(--font-figure);
  font-size: var(--type-h2-size);
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.stat-delta {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted-foreground);
}
.stat-delta[data-trend="up"] {
  color: var(--success);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="64" style="--value: 64%"><span class="progress-fill"></span></div>  <!-- a pressed track with a cobalt fill; data-tone: warning · success -->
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
  background: var(--primary);
  transition: width var(--duration-base) var(--ease-out);
}
.progress[data-tone="warning"] .progress-fill {
  background: var(--warning);
}
.progress[data-tone="success"] .progress-fill {
  background: var(--success);
}
```

### Dial

```html
<div class="dial" style="--value: 72"><svg class="dial-ring" viewBox="0 0 120 120"><circle class="dial-track" cx="60" cy="60" r="50" /><circle class="dial-fill" cx="60" cy="60" r="50" pathLength="100" /></svg><div class="dial-face"><b class="amount">72%</b><span>of goal</span></div></div>
```

```css
.dial {
  position: relative;
  display: grid;
  place-items: center;
  width: 180px;
  height: 180px;
  flex: none;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-md);
}
.dial-ring {
  position: absolute;
  inset: 12px;
  width: calc(100% - 24px);
  height: calc(100% - 24px);
  transform: rotate(-90deg);
}
.dial-ring circle {
  fill: none;
  stroke-width: 10;
}
.dial-track {
  stroke: var(--muted);
}
.dial-fill {
  stroke: var(--primary);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--value, 0));
  transition: stroke-dashoffset var(--duration-slow) var(--ease-out);
}
.dial-face {
  position: relative;
  display: grid;
  place-items: center;
  align-content: center;
  width: 62%;
  height: 62%;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 4px 4px 9px var(--relief-dark), inset -4px -4px 9px var(--relief-light);
  text-align: center;
}
.dial-face .amount {
  font-size: 26px;
  line-height: 1.1;
}
.dial-face span {
  font-size: 12px;
  font-weight: 700;
  color: var(--muted-foreground);
}
```

### Bank card

```html
<div class="bank-card"><span class="bank-card-chip"></span><span class="bank-card-number">•••• 4821</span><div class="bank-card-foot"><span>Maya Collins</span><span>09/29</span></div></div>  <!-- the only cobalt surface; flat lift, no relief -->
```

```css
.bank-card {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 18px;
  width: 100%;
  max-width: 360px;
  aspect-ratio: 1.586;
  padding: 22px 24px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(90% 80% at 100% 0%, color-mix(in oklab, var(--structure-foreground) 18%, transparent), transparent 60%),
    linear-gradient(135deg, var(--cobalt), var(--cobalt-deep));
  color: var(--structure-foreground);
  box-shadow: 10px 12px 24px color-mix(in oklab, var(--relief-dark) 90%, transparent), -8px -8px 18px var(--relief-light);
}
.bank-card-chip {
  width: 42px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, color-mix(in oklab, var(--structure-foreground) 70%, var(--cobalt)), color-mix(in oklab, var(--structure-foreground) 40%, var(--cobalt)));
}
.bank-card-number {
  align-self: end;
  font-family: var(--font-figure);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}
.bank-card-foot {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--structure-muted);
}
.bank-card[data-locked="true"] {
  filter: grayscale(0.85);
}
```

### Keypad

```html
<div class="keypad"><button class="key" type="button">1</button>…<button class="key key-quiet" type="button" aria-label="Delete">…</button></div>  <!-- raised keys that press in -->
```

```css
.keypad {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.key {
  display: grid;
  place-items: center;
  height: 56px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-figure);
  font-size: 22px;
  font-weight: 700;
  cursor: pointer;
  transition: box-shadow var(--duration-instant) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.key:active {
  color: var(--primary);
  box-shadow: inset 3px 3px 6px var(--relief-dark), inset -3px -3px 6px var(--relief-light);
}
.key-quiet {
  color: var(--muted-foreground);
}
.key:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 600 200"><rect class="chart-bar" …/><rect class="chart-bar chart-bar-active" …/><text class="chart-axis" …>Mon</text></svg>  <!-- place inside a .well; chart-line · chart-dot -->
```

```css
.chart {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.chart-bar {
  fill: var(--chart-3);
  transition: fill var(--duration-fast) var(--ease-standard);
}
.chart-bar-active {
  fill: var(--chart-1);
}
.chart-axis {
  fill: var(--muted-foreground);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
}
.chart-value {
  fill: var(--foreground);
  font-family: var(--font-figure);
  font-size: 12px;
  font-weight: 800;
}
.chart-line {
  fill: none;
  stroke: var(--chart-1);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.chart-dot {
  fill: var(--card);
  stroke: var(--chart-1);
  stroke-width: 3;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Rent due Friday</b><span>…</span></div></div>  <!-- a pressed panel; the tone shows only in the icon -->
```

```css
.alert {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-lg);
  background: var(--muted);
  box-shadow: inset 3px 3px 7px var(--relief-dark), inset -3px -3px 7px var(--relief-light);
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
  font-weight: 700;
}
.alert-body span {
  font-size: 14px;
  color: var(--muted-foreground);
}
```

### Avatar

```html
<span class="avatar">MC</span>  <!-- raised ring around a pressed face; avatar-sm · avatar-lg -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border: 4px solid var(--card);
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--foreground);
  box-shadow: var(--shadow-sm), inset 2px 2px 4px var(--relief-dark);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 800;
}
.avatar-sm {
  width: 36px;
  height: 36px;
  border-width: 3px;
  font-size: 12px;
}
.avatar-lg {
  width: 64px;
  height: 64px;
  font-size: 20px;
}
```

### Nav rail

```html
<nav class="nav-rail"><a class="nav-item" href="#" aria-current="page" aria-label="Home">…</a>…</nav>  <!-- raised rail of round items; the current one presses in and turns cobalt; nav-rail-bottom on mobile -->
```

```css
.nav-rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-md);
}
.nav-rail-bottom {
  flex-direction: row;
  justify-content: space-around;
}
.nav-item {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  transition: box-shadow var(--duration-instant) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.nav-item:hover {
  color: var(--foreground);
}
.nav-item[aria-current="page"] {
  background: var(--muted);
  color: var(--primary);
  box-shadow: inset 3px 3px 6px var(--relief-dark), inset -3px -3px 6px var(--relief-light);
}
.nav-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Skeleton

```html
<span class="skeleton" style="width: 50%; height: 14px"></span>  <!-- pressed placeholder that breathes -->
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 2px 2px 4px var(--relief-dark), inset -2px -2px 4px var(--relief-light);
  animation: skeleton-breathe 1.6s var(--ease-standard) infinite alternate;
}
@keyframes skeleton-breathe {
  to {
    opacity: 0.55;
  }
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
  z-index: 300;
  display: grid;
  place-items: center;
  padding: 20px;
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
  width: min(440px, 100%);
  max-height: calc(100dvh - 40px);
  overflow: auto;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--card-foreground);
  box-shadow: var(--shadow-lg);
  transform: translateY(12px);
  transition: transform var(--duration-slow) var(--ease-out);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">$120.00 sent to Leo</div>  <!-- an ink pill; add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 28px;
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
  box-shadow: var(--shadow-md);
  font-weight: 700;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 12px);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out);
}
.toast.is-in {
  opacity: 1;
  transform: translate(-50%, 0);
}
```

### Text link

```html
<a class="link" href="…">See all activity</a>
```

```css
.link {
  color: var(--primary);
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
.link:hover {
  text-decoration-color: var(--foreground);
}
.link:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
  border-radius: 4px;
}
```

## 8. Data, imagery & iconography

**Money.** Manrope tabular figures with two decimals; money in carries a plus and `success`, money out a true minus in Ink.

**Charts.** Rounded bars standing in a pressed well, grays for the past and Cobalt for the selected period. No gridlines; values sit above the bars.

**Imagery.** None. The only picture is the cobalt bank card; merchants are shown as round raised tiles with an icon or initials.

**Icons.** Lucide at 20-22px, 1.75px stroke, inside 44-56px round raised tiles. Active icons turn Cobalt and the tile presses in.

## 9. Do / Don't

**Do**

- Keep canvas, cards and wells in the same clay color
- Always pair the light and dark shadow, light from the top left
- Show pressed and selected states with an inset shadow plus a color or weight change
- Give every control a visible 2px focus ring
- Leave at least 24px between raised surfaces

**Don't**

- Don't add borders to raised cards or use a second surface color
- Don't rely on relief alone to show a state or a boundary
- Don't put relief shadows on cobalt or status-colored surfaces
- Don't stack raised cards inside raised cards; nest a pressed well instead
- Don't set body text below weight 400 or in gray lighter than `muted-foreground`

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Soft Relief, tokens.css
 * Local design library: designs/soft-relief
 * Based on Neumorphism (soft UI) references (https://dribbble.com/tags/neumorphism).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Nunito+Sans:wght@400;600;700&display=swap");

:root {
  --font-display: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Nunito Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  --font-figure: "Manrope", ui-sans-serif, system-ui, sans-serif;
  --type-display-size: clamp(36px, 28.57px + 1.905vw, 56px);
  --type-display-leading: 1.08;
  --type-display-weight: 800;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(28px, 25.03px + 0.762vw, 36px);
  --type-h1-leading: 1.15;
  --type-h1-weight: 800;
  --type-h1-tracking: -0.02em;
  --type-h2-size: clamp(21px, 19.89px + 0.286vw, 24px);
  --type-h2-leading: 1.3;
  --type-h2-weight: 700;
  --type-h2-tracking: -0.01em;
  --type-h3-size: clamp(17px, 16.63px + 0.095vw, 18px);
  --type-h3-leading: 1.4;
  --type-h3-weight: 700;
  --type-h3-tracking: -0.005em;
  --type-body-size: 16px;
  --type-body-leading: 1.6;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 14px;
  --type-small-leading: 1.5;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 13px;
  --type-label-leading: 1.4;
  --type-label-weight: 700;
  --type-label-tracking: 0.01em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.5;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(34px, 30.29px + 0.952vw, 44px);
  --type-figure-leading: 1.1;
  --type-figure-weight: 800;
  --type-figure-tracking: -0.03em;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-14: 56px;
  --space-20: 80px;
  --radius: 16px;
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-full: 9999px;
  --duration-instant: 100ms;
  --duration-fast: 180ms;
  --duration-base: 260ms;
  --duration-slow: 400ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 8px;
  --reveal-stagger: 70ms;
  --container-max: 1200px;
  --gutter: 24px;
  --section-y: 72px;
  --section-y-mobile: 40px;
  --measure: 64ch;
  --background: #E6E9EF;
  --foreground: #2B3242;
  --card: #E6E9EF;
  --card-foreground: #2B3242;
  --muted: #DDE1E8;
  --muted-foreground: #545D6E;
  --primary: #3B5BDB;
  --primary-foreground: #FFFFFF;
  --secondary: #DFE3EA;
  --secondary-foreground: #2B3242;
  --accent: #DCE0E8;
  --accent-foreground: #2B3242;
  --border: rgba(130,145,170,0.28);
  --input: rgba(84,93,110,0.45);
  --ring: #3B5BDB;
  --destructive: #C2364A;
  --destructive-foreground: #FFFFFF;
  --success: #1F7A55;
  --success-foreground: #FFFFFF;
  --warning: #E9A23B;
  --warning-foreground: #2A1A00;
  --chart-1: #3B5BDB;
  --chart-2: #7C8AA5;
  --chart-3: #A9B4C8;
  --chart-4: #1F7A55;
  --chart-5: #E9A23B;
  --shadow-sm: -3px -3px 7px #FFFFFF, 3px 3px 7px rgba(163,177,198,0.7);
  --shadow-md: -7px -7px 16px #FFFFFF, 7px 7px 16px rgba(163,177,198,0.75);
  --shadow-lg: -14px -14px 32px #FFFFFF, 14px 14px 32px rgba(163,177,198,0.8);
  --relief-light: #FFFFFF;
  --relief-dark: #A3B1C6;
  --cobalt: #3B5BDB;
  --cobalt-deep: #2A3FA8;
  --structure: #2B3242;
  --structure-foreground: #FFFFFF;
  --structure-muted: #B8C0CF;
  --overlay: rgba(43,50,66,0.28);
}

.dark {
  --background: #292D35;
  --foreground: #E6E9EF;
  --card: #292D35;
  --card-foreground: #E6E9EF;
  --muted: #24282F;
  --muted-foreground: #A9B0BE;
  --primary: #8DA2FF;
  --primary-foreground: #10172E;
  --secondary: #2E323B;
  --secondary-foreground: #E6E9EF;
  --accent: #323743;
  --accent-foreground: #E6E9EF;
  --border: rgba(255,255,255,0.07);
  --input: rgba(255,255,255,0.22);
  --ring: #8DA2FF;
  --destructive: #FF7A8A;
  --destructive-foreground: #2A0710;
  --success: #5BD69B;
  --success-foreground: #04190F;
  --warning: #F2B65A;
  --warning-foreground: #2A1A00;
  --chart-1: #8DA2FF;
  --chart-2: #8A93A6;
  --chart-3: #5C6475;
  --chart-4: #5BD69B;
  --chart-5: #F2B65A;
  --shadow-sm: -3px -3px 7px rgba(255,255,255,0.045), 3px 3px 8px rgba(0,0,0,0.45);
  --shadow-md: -7px -7px 16px rgba(255,255,255,0.05), 7px 7px 18px rgba(0,0,0,0.5);
  --shadow-lg: -14px -14px 32px rgba(255,255,255,0.05), 16px 16px 36px rgba(0,0,0,0.55);
  --relief-light: #363B45;
  --relief-dark: #16181D;
  --cobalt: #3B5BDB;
  --cobalt-deep: #2A3FA8;
  --structure: #1C1F25;
  --structure-foreground: #E6E9EF;
  --structure-muted: #A9B0BE;
  --overlay: rgba(8,10,14,0.6);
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
