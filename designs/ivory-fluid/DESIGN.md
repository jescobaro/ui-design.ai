---
name: "Ivory Fluid"
slug: "ivory-fluid"
schema: "freedesignmd/v2"
description: "Fluid Glass in antique ivory and piano-black lacquer: warm paper-glass panes over slowly morphing champagne blobs, glossy black structure panels, and a single surf-turquoise signal for the instruction that moves money. Built for private banking and wealth concierge apps."
family: "Fluid Glass"
edition: ""
based_on: "Liquid Glass by designmd.app (CC BY 4.0), adapted"
based_on_url: "https://designmd.app/library/liquid-glass"
aesthetic: "glass"
industry: "finance"
tags: ["private banking", "wealth", "wire transfers", "fluid glass", "60-30-10", "luxury", "light"]
default_mode: "light"
created: "2026-12-11"
order: 3
demo: "Maison Lisserand, private banking"
i18n:
  es:
    description: "Fluid Glass en marfil antiguo y laca negro piano: paneles de vidrio-papel cálidos sobre manchas champán que cambian de forma despacio, paneles de estructura negros y brillantes, y una sola señal turquesa surf para la instrucción que mueve dinero. Pensado para banca privada y gestión patrimonial."
    demo: "Maison Lisserand, banca privada"
palette:
  - { role: dominant, share: 60, name: "Antique Ivory", hex: "#EEE3CC" }
  - { role: secondary, share: 30, name: "Piano Black", hex: "#151515" }
  - { role: accent, share: 10, name: "Surf Turquoise", hex: "#00C2B5" }
fonts:
  display: "System UI (SF Pro / Segoe UI)"
  body: "System UI (SF Pro / Segoe UI)"
  mono: "JetBrains Mono"
  figure: "System UI (SF Pro / Segoe UI)"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#EEE3CC"
    foreground: "#151515"
    card: "#FBF7EE"
    cardForeground: "#151515"
    muted: "#E4D8BE"
    mutedForeground: "#4F473A"
    primary: "#00C2B5"
    primaryForeground: "#151515"
    secondary: "#E6DAC1"
    secondaryForeground: "#151515"
    accent: "#E0EDE6"
    accentForeground: "#0B4A45"
    border: "rgba(21,21,21,0.12)"
    input: "rgba(21,21,21,0.3)"
    ring: "#0B7D75"
    destructive: "#A8321C"
    destructiveForeground: "#FFFFFF"
    success: "#2E6B3F"
    successForeground: "#FFFFFF"
    warning: "#E0A526"
    warningForeground: "#1F1500"
  dark:
    background: "#121212"
    foreground: "#EEE3CC"
    card: "#1C1B19"
    cardForeground: "#EEE3CC"
    muted: "#23211D"
    mutedForeground: "#B8AD96"
    primary: "#00C2B5"
    primaryForeground: "#0A1A19"
    secondary: "#262420"
    secondaryForeground: "#EEE3CC"
    accent: "#10302D"
    accentForeground: "#BDEFEA"
    border: "rgba(238,227,204,0.1)"
    input: "rgba(238,227,204,0.22)"
    ring: "#00C2B5"
    destructive: "#FF8F70"
    destructiveForeground: "#1C0700"
    success: "#7FD69A"
    successForeground: "#05160A"
    warning: "#F2C14E"
    warningForeground: "#2A1D00"
chart:
  light: ["#151515", "#8C6D3F", "#0B7D75", "#B5A68A", "#00C2B5"]
  dark: ["#EEE3CC", "#C9A86A", "#6FB7AE", "#7D7466", "#00C2B5"]
type:
  display: { font: display, size: 64, size_mobile: 40, leading: 1.04, weight: 700, tracking: "-0.035em" }
  h1: { font: display, size: 36, size_mobile: 28, leading: 1.12, weight: 700, tracking: "-0.025em" }
  h2: { font: display, size: 24, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.01em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.6, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.3, weight: 500, tracking: "0.06em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 44, size_mobile: 32, leading: 1.08, weight: 700, tracking: "-0.03em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "8px", md: "12px", lg: "20px", xl: "28px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(40,30,15,0.08)"
    md: "0 2px 12px rgba(40,30,15,0.08), 0 1px 2px rgba(40,30,15,0.05)"
    lg: "0 30px 70px -24px rgba(40,30,15,0.35), 0 2px 12px rgba(40,30,15,0.08)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.4)"
    md: "0 2px 12px rgba(0,0,0,0.45), 0 0 0 1px rgba(238,227,204,0.04)"
    lg: "0 30px 80px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(238,227,204,0.06)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 480, slow: 600 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)", spring: "cubic-bezier(0.34, 1.32, 0.64, 1)" }
  reveal: { distance_px: 16, stagger_ms: 100 }
layout: { max_width: 1280, columns: 12, gutter: 24, section_y: 128, section_y_mobile: 64, measure: "72ch" }
extras:
  glass: { light: "rgba(255,251,242,0.5)", dark: "rgba(238,227,204,0.05)" }
  glass-edge: { light: "rgba(255,253,247,0.85)", dark: "rgba(238,227,204,0.12)" }
  bleed-1: { light: "rgba(214,186,140,0.45)", dark: "rgba(214,186,140,0.12)" }
  bleed-2: { light: "rgba(160,130,90,0.22)", dark: "rgba(0,0,0,0.5)" }
  bleed-3: { light: "rgba(255,250,238,0.85)", dark: "rgba(238,227,204,0.06)" }
  sheen: { light: "rgba(255,255,255,0.55)", dark: "rgba(238,227,204,0.08)" }
  chroma-r: { light: "rgba(190,120,60,0.22)", dark: "rgba(214,160,100,0.22)" }
  chroma-c: { light: "rgba(90,120,150,0.2)", dark: "rgba(140,170,200,0.2)" }
  primary-edge: { light: "rgba(21,21,21,0.85)", dark: "rgba(0,194,181,0)" }
  structure: { light: "#151515", dark: "#1E1D1B" }
  structure-foreground: { light: "#EEE3CC", dark: "#EEE3CC" }
  structure-muted: { light: "#B8AD96", dark: "#B8AD96" }
  overlay: { light: "rgba(21,21,21,0.34)", dark: "rgba(0,0,0,0.6)" }
---

# Ivory Fluid, DESIGN.md

> Fluid Glass in antique ivory and piano-black lacquer: warm paper-glass panes over slowly morphing champagne blobs, glossy black structure panels, and a single surf-turquoise signal for the instruction that moves money. Built for private banking and wealth concierge apps.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/ivory-fluid/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Ivory Fluid is Fluid Glass dressed for a private bank. The canvas is antique ivory (`#EEE3CC`) with champagne and bronze blobs that slowly change shape; panes are ivory paper-glass with a warm-to-cool chromatic edge; and the structure is piano-black lacquer (`#151515`) with a soft gloss, used for the portfolio panel, the nav and every active pill. Surf turquoise (`#00C2B5`) is the single signal and it behaves like a jewel: a filled button with ink text, brightest on black lacquer, never a line or text on ivory. Motion comes from the Fluid Glass base: 400-600ms springs and real morphs.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (private banking) · Default mode: light
- “Lacquer, ivory and one turquoise signal” · Based on [Liquid Glass](https://designmd.app/library/liquid-glass) by designmd.app ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted
- Type: System UI (SF Pro / Segoe UI) (display) · System UI (SF Pro / Segoe UI) (body) · JetBrains Mono (mono) · System UI (SF Pro / Segoe UI) (figures)
- 60-30-10: Antique Ivory `#EEE3CC` · Piano Black `#151515` · Surf Turquoise `#00C2B5`
- Brand color (`primary`): `#00C2B5` light · `#00C2B5` dark, on primary, text is `#151515` / `#0A1A19`
- Corners: 8px / 12px / 20px / 28px · Container 1280px · Base motion 480ms
- Demo: Maison Lisserand, private banking

**Signature moves**

- Champagne bleed that morphs; never turquoise.
- Piano-black lacquer panels with a glossy top sheen (`.card-structure`).
- Ivory paper-glass panes with a warm/cool 1px chromatic edge.
- Turquoise as a jewel: filled buttons with ink text and an ink inner outline on ivory.
- Morph, never cut: segmented pills, switches and dialogs move on `--ease-spring`.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Antique Ivory | `#EEE3CC` | `background`, `--glass`, `card` | Canvas, breathing room and ivory glass panes |
| 30% | Piano Black | `#151515` | `--structure`, `foreground`, `chart-1` | Lacquer panels, type, the nav, data |
| 10% | Surf Turquoise | `#00C2B5` | `primary`, `chart-5` | The instruction button and the one detail that must be seen first |

- Turquoise is a fill, never text or a thin line on ivory (1.74:1). On piano black it reaches 8:1, so the strongest home for the primary button is a lacquer panel.
- On ivory, turquoise fills carry a 1px `--primary-edge` inner outline; links are ink with a deep-turquoise (`ring`) underline.
- Charts lead with piano black; turquoise marks one point only.
- Dark mode is lacquer night: piano-black canvas, ivory text, turquoise unchanged.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#EEE3CC` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#151515` | 14.34:1 on background | Body text and headings on background |
| `card` | `--card` | `#FBF7EE` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#151515` | 17.08:1 on card | Text on card |
| `muted` | `--muted` | `#E4D8BE` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#4F473A` | 6.48:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#00C2B5` |  | Surf turquoise, the 10%: Instruct transfer, Confirm. A fill only, with ink text; strongest on lacquer. |
| `primaryForeground` | `--primary-foreground` | `#151515` | 8.16:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#E6DAC1` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#151515` | 13.19:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#E0EDE6` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#0B4A45` | 8.38:1 on accent | Text on accent |
| `border` | `--border` | `rgba(21,21,21,0.12)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(21,21,21,0.3)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#0B7D75` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#A8321C` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 6.69:1 on destructive | Text on destructive |
| `success` | `--success` | `#2E6B3F` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 6.38:1 on success | Text on success |
| `warning` | `--warning` | `#E0A526` |  | Amber for pending wires and documents to sign |
| `warningForeground` | `--warning-foreground` | `#1F1500` | 8.22:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#151515` `#8C6D3F` `#0B7D75` `#B5A68A` `#00C2B5` | | Data series, in this order; `chart-5` is surf turquoise for one highlighted point only, outlined in ink on ivory |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#121212` |  | Page canvas: the 60% |
| `foreground` | `--foreground` | `#EEE3CC` | 14.71:1 on background | Body text and headings on background |
| `card` | `--card` | `#1C1B19` |  | Solid surfaces: inputs, selected tabs, popovers, switch thumbs |
| `cardForeground` | `--card-foreground` | `#EEE3CC` | 13.52:1 on card | Text on card |
| `muted` | `--muted` | `#23211D` |  | Subtle fills: table headers, skeletons |
| `mutedForeground` | `--muted-foreground` | `#B8AD96` | 7.24:1 on muted | Secondary text, captions, placeholders |
| `primary` | `--primary` | `#00C2B5` |  | Surf turquoise, the 10%: Instruct transfer, Confirm. A fill only, with ink text; strongest on lacquer. |
| `primaryForeground` | `--primary-foreground` | `#0A1A19` | 7.99:1 on primary | Text and icons on primary |
| `secondary` | `--secondary` | `#262420` |  | Icon tiles and quiet fills |
| `secondaryForeground` | `--secondary-foreground` | `#EEE3CC` | 12.17:1 on secondary | Text and icons on secondary |
| `accent` | `--accent` | `#10302D` |  | Hover and selected backgrounds (rows, menu items, ghost buttons); not the 10% accent |
| `accentForeground` | `--accent-foreground` | `#BDEFEA` | 11.26:1 on accent | Text on accent |
| `border` | `--border` | `rgba(238,227,204,0.1)` |  | Hairlines and table rows |
| `input` | `--input` | `rgba(238,227,204,0.22)` |  | Input, chip and outline-button borders |
| `ring` | `--ring` | `#00C2B5` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#FF8F70` |  | Errors, declines, losses |
| `destructiveForeground` | `--destructive-foreground` | `#1C0700` | 8.72:1 on destructive | Text on destructive |
| `success` | `--success` | `#7FD69A` |  | Money in, completed, gains |
| `successForeground` | `--success-foreground` | `#05160A` | 10.65:1 on success | Text on success |
| `warning` | `--warning` | `#F2C14E` |  | Amber for pending wires and documents to sign |
| `warningForeground` | `--warning-foreground` | `#2A1D00` | 9.82:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#EEE3CC` `#C9A86A` `#6FB7AE` `#7D7466` `#00C2B5` | | Data series, in this order; `chart-5` is surf turquoise for one highlighted point only, outlined in ink on ivory |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--glass` | `rgba(255,251,242,0.5)` | `rgba(238,227,204,0.05)` | Ivory paper-glass pane; pair with blur(28px) saturate(160%). |
| `--glass-edge` | `rgba(255,253,247,0.85)` | `rgba(238,227,204,0.12)` | 1px inner edge on panes. |
| `--bleed-1` | `rgba(214,186,140,0.45)` | `rgba(214,186,140,0.12)` | Champagne blob, top-left; morphs. |
| `--bleed-2` | `rgba(160,130,90,0.22)` | `rgba(0,0,0,0.5)` | Bronze haze, center-right; morphs. |
| `--bleed-3` | `rgba(255,250,238,0.85)` | `rgba(238,227,204,0.06)` | Light pool, bottom-left; morphs. |
| `--sheen` | `rgba(255,255,255,0.55)` | `rgba(238,227,204,0.08)` | Warm-white stop in the conic sheen and the rim. Never turquoise. |
| `--chroma-r` | `rgba(190,120,60,0.22)` | `rgba(214,160,100,0.22)` | Warm channel of the chromatic edge. |
| `--chroma-c` | `rgba(90,120,150,0.2)` | `rgba(140,170,200,0.2)` | Cool channel of the chromatic edge. |
| `--primary-edge` | `rgba(21,21,21,0.85)` | `rgba(0,194,181,0)` | 1px inner outline on turquoise fills so they read on ivory. |
| `--structure` | `#151515` | `#1E1D1B` | The 30% as glossy lacquer: hero panel, nav, active pills, avatars. |
| `--structure-foreground` | `#EEE3CC` | `#EEE3CC` | Ivory text on lacquer. |
| `--structure-muted` | `#B8AD96` | `#B8AD96` | Secondary text on lacquer. |
| `--overlay` | `rgba(21,21,21,0.34)` | `rgba(0,0,0,0.6)` | Dialog backdrop under blur(16px). |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | System UI (SF Pro / Segoe UI) | 40px → 64px | 1.04 | 700 | -0.035em | – | `.type-display` |
| `h1` | System UI (SF Pro / Segoe UI) | 28px → 36px | 1.12 | 700 | -0.025em | – | `.type-h1` |
| `h2` | System UI (SF Pro / Segoe UI) | 21px → 24px | 1.25 | 600 | -0.015em | – | `.type-h2` |
| `h3` | System UI (SF Pro / Segoe UI) | 18px | 1.4 | 600 | -0.01em | – | `.type-h3` |
| `body` | System UI (SF Pro / Segoe UI) | 16px | 1.6 | 400 | 0em | – | `.type-body` |
| `small` | System UI (SF Pro / Segoe UI) | 14px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | System UI (SF Pro / Segoe UI) | 12px | 1.3 | 500 | 0.06em | uppercase | `.type-label` |
| `mono` | JetBrains Mono | 13px | 1.55 | 400 | 0em | – | `.type-mono` |
| `figure` | System UI (SF Pro / Segoe UI) | 32px → 44px | 1.08 | 700 | -0.03em | – | `.type-figure` |

- All text uses the platform UI font; only JetBrains Mono is downloaded.
- `figure` sets balances with tabular figures; account numbers and SWIFT codes use `mono`.
- `label` is uppercase, 0.06em tracking.
- Body text stops at 72ch.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` | `--space-28` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 56 | 80 | 112 |

- Container: max 1280px centered with 24px side padding (`.container`).
- Grid: 12 columns, 24px gap. Use asymmetric splits (7 + 5, 8 + 4); never three equal columns.
- App shell: a floating glass nav bar at the top (no sidebar). Below 768px every split collapses to one column and the nav becomes a bottom bar.
- z-index contract: base 0, sticky nav 100, overlay 200, modal 300, toast 500.
- Use `min-height: 100dvh`, never `100vh` alone. No horizontal overflow at any width.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 8px | badges, chips |
| `--radius-md` | 12px | buttons, inputs, panes (the Fluid Glass base of 0.75rem) |
| `--radius-lg` | 20px | lacquer panels and the hero |
| `--radius-xl` | 28px | dialogs and sheets |
| `--radius-full` | 9999px | avatars, switches, segmented pills, the nav |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 2px rgba(40,30,15,0.08)` |
| `--shadow-md` | light | `0 2px 12px rgba(40,30,15,0.08), 0 1px 2px rgba(40,30,15,0.05)` |
| `--shadow-lg` | light | `0 30px 70px -24px rgba(40,30,15,0.35), 0 2px 12px rgba(40,30,15,0.08)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.4)` |
| `--shadow-md` | dark | `0 2px 12px rgba(0,0,0,0.45), 0 0 0 1px rgba(238,227,204,0.04)` |
| `--shadow-lg` | dark | `0 30px 80px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(238,227,204,0.06)` |

`sm` = chips and selected pills · `md` = panes · `lg` = lacquer panel, dialogs and hovered panes.

## 6. Motion

**Fluid and composed.** Spring physics approximated by `--ease-spring`. Entrances rise 16px over 480ms with 100ms stagger; hovers lift to 1.03 over 200ms. Only transform and opacity animate, plus the ambient blob morph.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 120ms | press feedback, toggles |
| `--duration-fast` | 200ms | hover lift (scale 1.03), focus, color changes |
| `--duration-base` | 480ms | entrances, tabs, morphs between states |
| `--duration-slow` | 600ms | dialogs, sheets and the longest morphs |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |
| `--ease-spring` | `cubic-bezier(0.34, 1.32, 0.64, 1)` | morphs, presses and window moves |

- Scroll reveal (`.reveal` → `.reveal.is-in`): rise 16px and fade over `--duration-base`; siblings stagger by 100ms.
- The blob morph (18s) and rim rotation (12s) are the only ambient loops.
- `prefers-reduced-motion: reduce` → no morph, no rim, no transforms.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Canvas & liquid bleed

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
.bleed::before {
  content: "";
  position: absolute;
  inset: -30%;
  background: conic-gradient(from 210deg at 60% 40%, transparent 0deg, var(--sheen) 60deg, transparent 120deg, var(--bleed-3) 200deg, transparent 260deg);
  filter: blur(80px);
  opacity: 0.7;
}
.bleed span {
  position: absolute;
  width: 520px;
  height: 460px;
  filter: blur(70px);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
  animation: liquid-morph 18s var(--ease-standard) infinite alternate;
}
.bleed span:nth-child(1) {
  top: -140px;
  left: -80px;
  background: var(--bleed-1);
}
.bleed span:nth-child(2) {
  top: 24%;
  right: -120px;
  background: var(--bleed-2);
  animation-delay: -6s;
}
.bleed span:nth-child(3) {
  bottom: -180px;
  left: 26%;
  background: var(--bleed-3);
  animation-delay: -12s;
}
@keyframes liquid-morph {
  0% {
    border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
    transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
  }
  50% {
    border-radius: 62% 38% 34% 66% / 55% 62% 38% 45%;
    transform: translate3d(40px, 30px, 0) rotate(24deg) scale(1.08);
  }
  100% {
    border-radius: 35% 65% 52% 48% / 63% 37% 63% 37%;
    transform: translate3d(-30px, 50px, 0) rotate(-12deg) scale(0.96);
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

### Glass pane

```html
<article class="card"><header class="card-header"><h3 class="card-title">Allocation</h3>…</header>…</article>  <!-- card-interactive lifts on hover -->
```

```css
.card {
  position: relative;
  background: var(--glass);
  color: var(--card-foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-md);
  box-shadow: inset 1px 0 0 var(--chroma-c), inset -1px 0 0 var(--chroma-r), var(--shadow-md);
  padding: 24px;
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  transition: transform var(--duration-fast) var(--ease-spring), box-shadow var(--duration-fast) var(--ease-standard);
}
.card-interactive {
  cursor: pointer;
}
.card-interactive:hover {
  transform: scale(1.03);
  box-shadow: inset 1px 0 0 var(--chroma-c), inset -1px 0 0 var(--chroma-r), var(--shadow-lg);
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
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

### Iridescent rim

```html
<section class="card rim">…</section>  <!-- the hero pane only; rotates slowly -->
```

```css
@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.rim {
  border: 1.5px solid transparent;
  background:
    linear-gradient(var(--glass), var(--glass)) padding-box,
    conic-gradient(from var(--angle), var(--bleed-1), var(--bleed-2), var(--sheen), var(--bleed-3), var(--bleed-1)) border-box;
  animation: rim-turn 12s linear infinite;
}
@keyframes rim-turn {
  to {
    --angle: 360deg;
  }
}
```

### Structure surface

```html
<section class="card card-structure">…</section>  <!-- the charcoal pane · or surface-structure on any region -->
```

```css
.surface-structure,
.card-structure {
  --foreground: var(--structure-foreground);
  --card-foreground: var(--structure-foreground);
  --muted-foreground: var(--structure-muted);
  --border: color-mix(in oklab, var(--structure-foreground) 14%, transparent);
  --input: color-mix(in oklab, var(--structure-foreground) 30%, transparent);
  --muted: color-mix(in oklab, var(--structure-foreground) 10%, var(--structure));
  --accent: color-mix(in oklab, var(--structure-foreground) 12%, var(--structure));
  --accent-foreground: var(--structure-foreground);
  --card: color-mix(in oklab, var(--structure-foreground) 8%, var(--structure));
  --secondary: color-mix(in oklab, var(--structure-foreground) 12%, var(--structure));
  --secondary-foreground: var(--structure-foreground);
  --glass: color-mix(in oklab, var(--structure-foreground) 8%, transparent);
  --glass-edge: color-mix(in oklab, var(--structure-foreground) 16%, transparent);
  background: var(--structure);
  color: var(--structure-foreground);
}
.card-structure {
  border-color: color-mix(in oklab, var(--structure-foreground) 14%, transparent);
  background:
    linear-gradient(180deg, color-mix(in oklab, var(--structure-foreground) 14%, transparent) 0%, transparent 22%),
    linear-gradient(160deg, color-mix(in oklab, var(--structure) 88%, var(--bleed-1)), var(--structure) 50%);
}
```

### Button

```html
<button class="btn btn-primary">Send</button>  <!-- btn-secondary (outline) · btn-glass · btn-ghost · btn-sm · btn-icon · btn-block -->
```

```css
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.005em;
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
  box-shadow: inset 0 0 0 1px var(--primary-edge);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 92%, black);
  box-shadow: inset 0 0 0 1px var(--primary-edge), var(--shadow-lg);
  transform: translateY(-1px);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: inset 0 0 0 1px var(--primary-edge), var(--shadow-sm);
}
.btn-secondary {
  border-color: var(--input);
  color: var(--foreground);
}
.btn-secondary:hover:not(:disabled) {
  background: var(--accent);
  color: var(--accent-foreground);
}
.btn-glass {
  background: var(--glass);
  border-color: var(--glass-edge);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
}
.btn-glass:hover:not(:disabled) {
  transform: scale(1.03);
  box-shadow: var(--shadow-md);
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
  padding: 0 14px;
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
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}
```

### Field & input

```html
<label class="field"><span class="field-label">Amount</span><input class="input" /><span class="field-hint">…</span></label>  <!-- aria-invalid="true" + field-error · input-amount -->
```

```css
.field {
  display: grid;
  gap: 8px;
}
.field-label {
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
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
  padding: 0 16px;
  font-family: var(--font-sans);
  font-size: 16px;
  color: var(--foreground);
  background: color-mix(in oklab, var(--card) 78%, transparent);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-standard), outline-color var(--duration-fast) var(--ease-standard);
}
.input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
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
  cursor: not-allowed;
}
.input-amount {
  height: 64px;
  font-family: var(--font-figure);
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.input-group {
  position: relative;
}
.input-group > .input {
  padding-right: 72px;
}
.input-suffix {
  position: absolute;
  top: 50%;
  right: 16px;
  transform: translateY(-50%);
  color: var(--muted-foreground);
  font-family: var(--font-mono);
  font-size: 13px;
  pointer-events: none;
}
```

### Select

```html
<div class="select"><select class="input"><option>EUR · Euro</option></select></div>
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
  border-right: 1.75px solid var(--muted-foreground);
  border-bottom: 1.75px solid var(--muted-foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
```

### Segmented control

```html
<div class="segmented" role="tablist" style="--count: 3; --index: 0"><button class="segment" role="tab" aria-selected="true">1W</button>…</div>  <!-- set --index on change; the pill morphs -->
```

```css
.segmented {
  position: relative;
  display: inline-grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: 4px;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 7%, transparent);
}
.segmented::before {
  content: "";
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc((100% - 8px) / var(--count, 2));
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  transform: translateX(calc(var(--index, 0) * 100%));
  transition: transform var(--duration-base) var(--ease-spring);
}
.segment {
  position: relative;
  z-index: 1;
  height: 34px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  transition: color var(--duration-fast) var(--ease-standard);
}
.segment[aria-selected="true"] {
  color: var(--foreground);
  font-weight: 600;
}
.segment:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Badge

```html
<span class="badge badge-soft" data-tone="success">Received</span>  <!-- badge-solid · badge-outline; tones: neutral (default) · accent · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--foreground);
  --tone-foreground: var(--background);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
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
}
.badge-soft {
  background: color-mix(in oklab, var(--tone) 14%, var(--card));
  color: var(--foreground);
  border: 1px solid color-mix(in oklab, var(--tone) 26%, transparent);
}
.badge-outline {
  border: 1px solid var(--border);
  color: var(--foreground);
}
```

### Navigation

```html
<nav class="nav nav-bar"><a class="nav-link" aria-current="page">Wallet</a><a class="nav-link">Cards</a></nav>  <!-- floating glass bar · blue indicator on the active item -->
```

```css
.nav {
  display: flex;
  align-items: center;
  gap: 2px;
}
.nav-bar {
  padding: 6px;
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-full);
  background: var(--glass);
  box-shadow: inset 1px 0 0 var(--chroma-c), inset -1px 0 0 var(--chroma-r), var(--shadow-md);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border-radius: var(--radius-full);
  color: var(--muted-foreground);
  font-size: 14px;
  font-weight: 400;
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-standard), background-color var(--duration-fast) var(--ease-standard);
}
.nav-link:hover {
  color: var(--foreground);
  background: color-mix(in oklab, var(--foreground) 6%, transparent);
}
.nav-link[aria-current="page"] {
  color: var(--foreground);
  font-weight: 500;
}
.nav-link[aria-current="page"]::after {
  content: "";
  position: absolute;
  bottom: 4px;
  left: 50%;
  width: 18px;
  height: 3px;
  border-radius: var(--radius-full);
  background: var(--foreground);
  transform: translateX(-50%);
}
```

### Chip

```html
<button class="chip" aria-pressed="true">EUR</button>
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--input);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--foreground);
  cursor: pointer;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  background: var(--accent);
}
.chip[aria-pressed="true"] {
  background: var(--structure);
  border-color: var(--structure);
  color: var(--structure-foreground);
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Round-ups</label>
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
  width: 46px;
  height: 28px;
  border-radius: var(--radius-full);
  background: var(--input);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  border-radius: var(--radius-full);
  background: var(--card);
  box-shadow: var(--shadow-sm);
  transition: transform var(--duration-base) var(--ease-spring);
}
.switch input:checked + .switch-track {
  background: var(--foreground);
}
.switch input:checked + .switch-track::after {
  transform: translateX(18px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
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
  border-collapse: collapse;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.table th {
  height: 36px;
  padding: 0 12px;
  text-align: left;
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}
.table td {
  height: 56px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border);
}
.table tbody tr:last-child td {
  border-bottom: 0;
}
.table tbody tr {
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.table tbody tr:hover {
  background: color-mix(in oklab, var(--foreground) 4%, transparent);
}
.table .num {
  text-align: right;
}
```

### List row

```html
<ul class="list"><li class="list-row"><span class="icon-tile">…</span><span><b class="list-row-title">Notaire Dufour</b><span class="list-row-meta">Today</span></span><span class="amount">−EUR 86,500.00</span></li></ul>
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
  margin: 0 -10px;
  padding: 10px;
  border-radius: var(--radius-md);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.list-row:hover {
  background: color-mix(in oklab, var(--foreground) 5%, transparent);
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
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--secondary);
  color: var(--secondary-foreground);
}
.icon-tile .icon {
  width: 19px;
  height: 19px;
}
```

### Amount

```html
<span class="amount amount-chroma">€18,402<span class="amount-minor">.36</span></span>  <!-- amount-in · amount-out · amount-pending · amount-chroma (hero only) -->
```

```css
.amount {
  font-family: var(--font-figure);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.amount-minor {
  font-size: 0.55em;
  font-weight: 600;
  letter-spacing: 0;
  color: var(--muted-foreground);
}
.amount-chroma {
  text-shadow: -1px 0 0 var(--chroma-r), 1px 0 0 var(--chroma-c);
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
<div class="stat"><span class="stat-label">Spent this month</span><span class="stat-value">€2,140.80</span><span class="stat-delta" data-trend="down">8% less than November</span></div>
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
  height: 6px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 10%, transparent);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--chart-1), var(--chart-2));
  transition: width var(--duration-slow) var(--ease-spring);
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
<svg class="ring" viewBox="0 0 120 120" style="--value: 62"><circle class="ring-track" cx="60" cy="60" r="52" /><circle class="ring-fill" cx="60" cy="60" r="52" pathLength="100" /></svg>
```

```css
.ring {
  width: 112px;
  height: 112px;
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
  transition: stroke-dashoffset var(--duration-slow) var(--ease-spring);
}
```

### Chart

```html
<svg class="chart" viewBox="0 0 640 220"><path class="chart-area" …/><path class="chart-line" …/></svg>  <!-- chart-grid · chart-axis · chart-bar · chart-bar-muted · chart-dot -->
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
  opacity: 0.12;
}
.chart-bar {
  fill: var(--chart-1);
}
.chart-bar-muted {
  fill: color-mix(in oklab, var(--chart-4) 22%, transparent);
}
.chart-dot {
  fill: var(--chart-5);
  stroke: var(--foreground);
  stroke-width: 2;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Rate alert hit</b><span>…</span></div></div>
```

```css
.alert {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  background: color-mix(in oklab, var(--tone) 9%, var(--card));
  border: 1px solid color-mix(in oklab, var(--tone) 24%, transparent);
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
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--tone);
  color: var(--tone-foreground);
  box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--foreground) 30%, transparent);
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
<span class="avatar">MV</span>  <!-- avatar-sm · avatar-lg -->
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
  font-size: 14px;
  font-weight: 600;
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

### Skeleton

```html
<span class="skeleton" style="width: 60%; height: 14px"></span>  <!-- loading states; never circular spinners -->
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-sm);
  background: linear-gradient(100deg, color-mix(in oklab, var(--foreground) 7%, transparent) 30%, color-mix(in oklab, var(--foreground) 14%, transparent) 50%, color-mix(in oklab, var(--foreground) 7%, transparent) 70%) 0 0 / 220% 100%;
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
<div class="dialog-overlay" hidden><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="t">…</div></div>  <!-- add is-open after removing hidden -->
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
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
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
  width: min(480px, 100%);
  max-height: calc(100dvh - 48px);
  overflow: auto;
  background: color-mix(in oklab, var(--card) 86%, transparent);
  color: var(--card-foreground);
  border: 1px solid var(--glass-edge);
  border-radius: var(--radius-xl);
  box-shadow: inset 1px 0 0 var(--chroma-c), inset -1px 0 0 var(--chroma-r), var(--shadow-lg);
  padding: 32px;
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  transform: translateY(var(--reveal-distance)) scale(0.97);
  transition: transform var(--duration-slow) var(--ease-spring);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">€500 exchanged to USD</div>  <!-- add is-in to show -->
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
  padding: 12px 18px;
  border-radius: var(--radius-md);
  background: var(--structure);
  color: var(--structure-foreground);
  font-weight: 500;
  box-shadow: var(--shadow-lg);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 16px);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-spring);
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
  color: var(--foreground);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--ring);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
.link:hover {
  text-decoration-color: currentColor;
}
```

## 8. Data, imagery & iconography

**Money.** Totals with currency code (`CHF 4,812,330.00`); lists with symbol. Money in is `success` with a plus sign; money out is ink with a true minus. Wire details (IBAN, SWIFT) in mono.

**Charts.** Piano-black line with a 10% area; bronze and deep teal for comparisons; one turquoise point outlined in ink.

**Imagery.** No photography inside the product; marketing uses close-ups of lacquer, paper and brass.

**Icons.** Lucide at 20-22px, 1.75px stroke. No emoji.

## 9. Do / Don't

**Do**

- Put the turquoise button on lacquer, or give it the ink edge on ivory
- Use one turquoise control per view
- Keep panes translucent enough for the champagne bleed to show
- Use skeleton shimmer for loading; never circular spinners
- Write discreet, precise copy ("Wire CHF 250,000 to Castelbrun & Cie")

**Don't**

- Don't set text or hairlines in turquoise on ivory
- Don't use pure black or pure white; ink is `#151515`, paper is `#FBF7EE`
- Don't use emoji or saturation above 80% in new colors
- Don't add outer glows; depth comes from blur, edges and shadow
- Don't use AI clichés ("Elevate", "Seamless", "Unleash", "Next-gen") or lorem ipsum
- Don't animate layout properties; only transform, opacity and the bleed morph

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Ivory Fluid, tokens.css
 * Local design library: designs/ivory-fluid
 * Based on Liquid Glass by designmd.app (CC BY 4.0), adapted (https://designmd.app/library/liquid-glass).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap");

:root {
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --font-figure: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif;
  --type-display-size: clamp(40px, 31.09px + 2.286vw, 64px);
  --type-display-leading: 1.04;
  --type-display-weight: 700;
  --type-display-tracking: -0.035em;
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
  --type-h3-tracking: -0.01em;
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
  --type-label-weight: 500;
  --type-label-tracking: 0.06em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.55;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(32px, 27.54px + 1.143vw, 44px);
  --type-figure-leading: 1.08;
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
  --radius: 12px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-full: 9999px;
  --duration-instant: 120ms;
  --duration-fast: 200ms;
  --duration-base: 480ms;
  --duration-slow: 600ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --ease-spring: cubic-bezier(0.34, 1.32, 0.64, 1);
  --reveal-distance: 16px;
  --reveal-stagger: 100ms;
  --container-max: 1280px;
  --gutter: 24px;
  --section-y: 128px;
  --section-y-mobile: 64px;
  --measure: 72ch;
  --background: #EEE3CC;
  --foreground: #151515;
  --card: #FBF7EE;
  --card-foreground: #151515;
  --muted: #E4D8BE;
  --muted-foreground: #4F473A;
  --primary: #00C2B5;
  --primary-foreground: #151515;
  --secondary: #E6DAC1;
  --secondary-foreground: #151515;
  --accent: #E0EDE6;
  --accent-foreground: #0B4A45;
  --border: rgba(21,21,21,0.12);
  --input: rgba(21,21,21,0.3);
  --ring: #0B7D75;
  --destructive: #A8321C;
  --destructive-foreground: #FFFFFF;
  --success: #2E6B3F;
  --success-foreground: #FFFFFF;
  --warning: #E0A526;
  --warning-foreground: #1F1500;
  --chart-1: #151515;
  --chart-2: #8C6D3F;
  --chart-3: #0B7D75;
  --chart-4: #B5A68A;
  --chart-5: #00C2B5;
  --shadow-sm: 0 1px 2px rgba(40,30,15,0.08);
  --shadow-md: 0 2px 12px rgba(40,30,15,0.08), 0 1px 2px rgba(40,30,15,0.05);
  --shadow-lg: 0 30px 70px -24px rgba(40,30,15,0.35), 0 2px 12px rgba(40,30,15,0.08);
  --glass: rgba(255,251,242,0.5);
  --glass-edge: rgba(255,253,247,0.85);
  --bleed-1: rgba(214,186,140,0.45);
  --bleed-2: rgba(160,130,90,0.22);
  --bleed-3: rgba(255,250,238,0.85);
  --sheen: rgba(255,255,255,0.55);
  --chroma-r: rgba(190,120,60,0.22);
  --chroma-c: rgba(90,120,150,0.2);
  --primary-edge: rgba(21,21,21,0.85);
  --structure: #151515;
  --structure-foreground: #EEE3CC;
  --structure-muted: #B8AD96;
  --overlay: rgba(21,21,21,0.34);
}

.dark {
  --background: #121212;
  --foreground: #EEE3CC;
  --card: #1C1B19;
  --card-foreground: #EEE3CC;
  --muted: #23211D;
  --muted-foreground: #B8AD96;
  --primary: #00C2B5;
  --primary-foreground: #0A1A19;
  --secondary: #262420;
  --secondary-foreground: #EEE3CC;
  --accent: #10302D;
  --accent-foreground: #BDEFEA;
  --border: rgba(238,227,204,0.1);
  --input: rgba(238,227,204,0.22);
  --ring: #00C2B5;
  --destructive: #FF8F70;
  --destructive-foreground: #1C0700;
  --success: #7FD69A;
  --success-foreground: #05160A;
  --warning: #F2C14E;
  --warning-foreground: #2A1D00;
  --chart-1: #EEE3CC;
  --chart-2: #C9A86A;
  --chart-3: #6FB7AE;
  --chart-4: #7D7466;
  --chart-5: #00C2B5;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.4);
  --shadow-md: 0 2px 12px rgba(0,0,0,0.45), 0 0 0 1px rgba(238,227,204,0.04);
  --shadow-lg: 0 30px 80px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(238,227,204,0.06);
  --glass: rgba(238,227,204,0.05);
  --glass-edge: rgba(238,227,204,0.12);
  --bleed-1: rgba(214,186,140,0.12);
  --bleed-2: rgba(0,0,0,0.5);
  --bleed-3: rgba(238,227,204,0.06);
  --sheen: rgba(238,227,204,0.08);
  --chroma-r: rgba(214,160,100,0.22);
  --chroma-c: rgba(140,170,200,0.2);
  --primary-edge: rgba(0,194,181,0);
  --structure: #1E1D1B;
  --structure-foreground: #EEE3CC;
  --structure-muted: #B8AD96;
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
