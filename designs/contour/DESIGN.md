---
name: "Contour"
slug: "contour"
schema: "freedesignmd/v2"
description: "A calm household ledger on a topographic map: a fog-gray canvas with thin contour lines, translucent white cards with generous corners, and one Harbor Navy for the main action, the active segment and the featured card. A sidebar menu, pill segmented controls, outline buttons and dashed add buttons, all in Plus Jakarta Sans. Built for budgets, debts and savings in colones and dollars."
family: "Contour"
edition: ""
based_on: "Finanzas app screens and topographic map references"
based_on_url: "https://dribbble.com/tags/topographic"
aesthetic: "minimal"
industry: "finance"
tags: ["budgeting", "household", "debts", "savings", "topographic", "navy", "light"]
default_mode: "light"
created: "2026-12-21"
order: 1
demo: "Finanzas, a household budget in colones and dollars"
i18n:
  es:
    description: "Un libro de cuentas del hogar, tranquilo, sobre un mapa topográfico: un lienzo gris niebla con curvas de nivel finas, tarjetas blancas translúcidas de esquinas amplias y un único azul marino para la acción principal, el segmento activo y la tarjeta destacada. Barra lateral con menú, controles segmentados en píldora, botones de contorno y botones punteados para añadir. Plus Jakarta Sans de principio a fin. Pensado para presupuestos, deudas y ahorros en colones y dólares."
    demo: "Finanzas, un presupuesto del hogar en colones y dólares"
palette:
  - { role: dominant, share: 60, name: "Contour Fog", hex: "#EEF1F4" }
  - { role: secondary, share: 30, name: "Cloud", hex: "#FFFFFF" }
  - { role: accent, share: 10, name: "Harbor Navy", hex: "#1B3A6B" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Plus Jakarta Sans"
  mono: "System mono (SF Mono / Cascadia)"
  figure: "Plus Jakarta Sans"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
colors:
  light:
    background: "#EEF1F4"
    foreground: "#121821"
    card: "#FFFFFF"
    cardForeground: "#121821"
    muted: "#F2F4F7"
    mutedForeground: "#59626E"
    primary: "#1B3A6B"
    primaryForeground: "#FFFFFF"
    secondary: "#E3E9F2"
    secondaryForeground: "#121821"
    accent: "#EDF1F6"
    accentForeground: "#121821"
    border: "rgba(18,24,33,0.1)"
    input: "rgba(18,24,33,0.32)"
    ring: "#2C5BA8"
    destructive: "#B93448"
    destructiveForeground: "#FFFFFF"
    success: "#1E7F4E"
    successForeground: "#FFFFFF"
    warning: "#F2B33D"
    warningForeground: "#2A1A00"
  dark:
    background: "#0D131C"
    foreground: "#EEF2F7"
    card: "#151D29"
    cardForeground: "#EEF2F7"
    muted: "#1B2533"
    mutedForeground: "#A7B1BF"
    primary: "#2E5596"
    primaryForeground: "#FFFFFF"
    secondary: "#1E2B40"
    secondaryForeground: "#EEF2F7"
    accent: "#1F2A3A"
    accentForeground: "#EEF2F7"
    border: "rgba(255,255,255,0.09)"
    input: "rgba(255,255,255,0.3)"
    ring: "#8DB4F0"
    destructive: "#FF8A98"
    destructiveForeground: "#2A0710"
    success: "#4CC98A"
    successForeground: "#03170C"
    warning: "#F2B65A"
    warningForeground: "#2A1A00"
chart:
  light: ["#1B3A6B", "#4F77B3", "#9DB4D6", "#1E7F4E", "#F2B33D"]
  dark: ["#8DB4F0", "#4F77B3", "#2E4468", "#4CC98A", "#F2B65A"]
type:
  display: { font: display, size: 44, size_mobile: 32, leading: 1.1, weight: 600, tracking: "-0.025em" }
  h1: { font: display, size: 40, size_mobile: 30, leading: 1.12, weight: 600, tracking: "-0.025em" }
  h2: { font: display, size: 20, size_mobile: 19, leading: 1.3, weight: 600, tracking: "-0.01em" }
  h3: { font: display, size: 17, size_mobile: 16, leading: 1.35, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 15, size_mobile: 15, leading: 1.55, weight: 400, tracking: "0em" }
  small: { font: body, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.4, weight: 500, tracking: "0.08em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 34, size_mobile: 28, leading: 1.1, weight: 600, tracking: "-0.02em" }
spacing: [4, 8, 12, 16, 20, 24, 32, 40, 56, 80]
radius: { sm: "10px", md: "14px", lg: "20px", xl: "24px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(18,28,45,0.05)"
    md: "0 1px 2px rgba(18,28,45,0.04), 0 8px 24px rgba(18,28,45,0.06)"
    lg: "0 18px 48px rgba(18,32,60,0.14)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.4)"
    md: "0 1px 2px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.35)"
    lg: "0 18px 48px rgba(0,0,0,0.55)"
motion:
  duration_ms: { instant: 100, fast: 160, base: 240, slow: 360 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 8, stagger_ms: 50 }
layout: { max_width: 1440, columns: 12, gutter: 20, section_y: 32, section_y_mobile: 24, measure: "68ch" }
extras:
  contour: { light: "rgba(70,82,98,0.2)", dark: "rgba(160,180,210,0.1)" }
  glass: { light: "rgba(255,255,255,0.86)", dark: "rgba(21,29,41,0.88)" }
  navy-1: { light: "#13294D", dark: "#132A4F" }
  navy-2: { light: "#2A4C80", dark: "#2A4C80" }
  navy-foreground: { light: "#FFFFFF", dark: "#FFFFFF" }
  navy-muted: { light: "#C3D0E4", dark: "#C3D0E4" }
  brand-text: { light: "#1F4E9A", dark: "#8DB4F0" }
  logo-green: { light: "#2E9E5B", dark: "#4CC98A" }
  logo-blue: { light: "#2C6FD1", dark: "#6E9BE0" }
  structure: { light: "#121821", dark: "#EEF2F7" }
  structure-foreground: { light: "#FFFFFF", dark: "#121821" }
  structure-muted: { light: "#B8C1CC", dark: "#59626E" }
  overlay: { light: "rgba(18,24,33,0.32)", dark: "rgba(4,7,12,0.62)" }
---

# Contour, DESIGN.md

> A calm household ledger on a topographic map: a fog-gray canvas with thin contour lines, translucent white cards with generous corners, and one Harbor Navy for the main action, the active segment and the featured card. A sidebar menu, pill segmented controls, outline buttons and dashed add buttons, all in Plus Jakarta Sans. Built for budgets, debts and savings in colones and dollars.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/contour/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>` (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Contour is a household budget that feels like a quiet map. The canvas is a pale fog (`#EEF1F4`) crossed by thin topographic contour lines, and everything sits on it as translucent white: a sidebar with a small ring logo, a top bar of pill segmented controls (Monthly / Biweekly, ₡ / US$), and cards with 20px corners and almost no shadow. Type is Plus Jakarta Sans throughout, at regular weights; titles are 600, never heavy. Color is one Harbor Navy (`#1B3A6B`): the filled primary button, the active segment, the current nav marker and step, and a featured metric card in a navy gradient. Everything else is ink, gray and white, with outline pills for secondary actions and dashed pills for "add".

**At a glance**

- Aesthetic: Minimal & precise · Industry: Finance (household budgeting, debts and savings) · Default mode: light
- “A calm household ledger on a topographic map” · Based on [Finanzas app screens and topographic map references](https://dribbble.com/tags/topographic)
- Type: Plus Jakarta Sans (display) · Plus Jakarta Sans (body) · System mono (SF Mono / Cascadia) (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Contour Fog `#EEF1F4` · Cloud `#FFFFFF` · Harbor Navy `#1B3A6B`
- Brand color (`primary`): `#1B3A6B` light · `#2E5596` dark, on primary, text is `#FFFFFF` / `#FFFFFF`
- Corners: 10px / 14px / 20px / 24px · Container 1440px · Base motion 240ms
- Demo: Finanzas, a household budget in colones and dollars

**Signature moves**

- A topographic contour map behind the whole app, and again, faintly, inside navy cards.
- Translucent white cards and sidebar with 20-24px corners and almost no shadow.
- Pill segmented controls in the top bar: the active segment is a solid navy pill.
- Outline pill buttons for secondary actions, a solid navy pill for the main one, dashed pills to add items.
- One featured metric card in a navy gradient with a white circular arrow button; the others are white with an outline arrow.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Contour Fog | `#EEF1F4` | `background`, `--contour` | Canvas and the topographic lines across it |
| 30% | Cloud | `#FFFFFF` | `card`, `--glass`, `muted` | Cards, the sidebar, pills and inset panels |
| 10% | Harbor Navy | `#1B3A6B` | `primary`, `--navy-1`, `--navy-2`, `--brand-text` | Primary button, active segment, current step, the featured metric and the balance card |

- Navy is the 10%: one filled primary button per view, the active segment, the current nav marker, the current step and one featured card.
- Blue text uses `--brand-text` (AA on white, fog and inset panels); body text is ink or muted gray.
- White text sits only on navy: 11:1 on `primary`, 9:1 or more along the navy gradient.
- Dark mode is a deep ink canvas (`#0D131C`) with faint light contour lines, slate cards and a brighter navy primary.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#EEF1F4` |  | Contour fog canvas: the 60%, always under the contour map |
| `foreground` | `--foreground` | `#121821` | 15.72:1 on background | Page titles, card titles, amounts and body text (Ink) |
| `card` | `--card` | `#FFFFFF` |  | Cards, the sidebar, segmented pills and icon buttons |
| `cardForeground` | `--card-foreground` | `#121821` | 17.82:1 on card | Text on card |
| `muted` | `--muted` | `#F2F4F7` |  | Inset panels inside cards: fields, the exchange-rate panel, empty notes, list rows |
| `mutedForeground` | `--muted-foreground` | `#59626E` | 5.61:1 on muted | Subtitles, captions, field labels, inactive nav items |
| `primary` | `--primary` | `#1B3A6B` |  | Harbor Navy, the 10%: the primary button, the active segment, the current step and the featured metric card |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 11.27:1 on primary | Text and icons on navy |
| `secondary` | `--secondary` | `#E3E9F2` |  | Quiet fills: the current step card and the avatar circle |
| `secondaryForeground` | `--secondary-foreground` | `#121821` | 14.60:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#EDF1F6` |  | Hover tint on nav items, rows and outline buttons |
| `accentForeground` | `--accent-foreground` | `#121821` | 15.71:1 on accent | Text on accent |
| `border` | `--border` | `rgba(18,24,33,0.1)` |  | Hairlines: card dividers, field outlines, step cards |
| `input` | `--input` | `rgba(18,24,33,0.32)` |  | Field outlines and the dashed add buttons |
| `ring` | `--ring` | `#2C5BA8` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#B93448` |  | Overspent budget lines, debts in the net worth list, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.76:1 on destructive | Text on destructive |
| `success` | `--success` | `#1E7F4E` |  | Steps done, money in, the green arc of the logo |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.00:1 on success | Text on success |
| `warning` | `--warning` | `#F2B33D` |  | Card due soon, cushion below three months |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 9.06:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#1B3A6B` `#4F77B3` `#9DB4D6` `#1E7F4E` `#F2B33D` | | Series in this order; `chart-1` (Harbor Navy) leads, lighter blues compare, green and amber mark states |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#0D131C` |  | Contour fog canvas: the 60%, always under the contour map |
| `foreground` | `--foreground` | `#EEF2F7` | 16.57:1 on background | Page titles, card titles, amounts and body text (Ink) |
| `card` | `--card` | `#151D29` |  | Cards, the sidebar, segmented pills and icon buttons |
| `cardForeground` | `--card-foreground` | `#EEF2F7` | 15.07:1 on card | Text on card |
| `muted` | `--muted` | `#1B2533` |  | Inset panels inside cards: fields, the exchange-rate panel, empty notes, list rows |
| `mutedForeground` | `--muted-foreground` | `#A7B1BF` | 7.13:1 on muted | Subtitles, captions, field labels, inactive nav items |
| `primary` | `--primary` | `#2E5596` |  | Harbor Navy, the 10%: the primary button, the active segment, the current step and the featured metric card |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 7.35:1 on primary | Text and icons on navy |
| `secondary` | `--secondary` | `#1E2B40` |  | Quiet fills: the current step card and the avatar circle |
| `secondaryForeground` | `--secondary-foreground` | `#EEF2F7` | 12.67:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#1F2A3A` |  | Hover tint on nav items, rows and outline buttons |
| `accentForeground` | `--accent-foreground` | `#EEF2F7` | 12.88:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.09)` |  | Hairlines: card dividers, field outlines, step cards |
| `input` | `--input` | `rgba(255,255,255,0.3)` |  | Field outlines and the dashed add buttons |
| `ring` | `--ring` | `#8DB4F0` |  | Focus ring (2px, offset 2px) |
| `destructive` | `--destructive` | `#FF8A98` |  | Overspent budget lines, debts in the net worth list, errors |
| `destructiveForeground` | `--destructive-foreground` | `#2A0710` | 8.22:1 on destructive | Text on destructive |
| `success` | `--success` | `#4CC98A` |  | Steps done, money in, the green arc of the logo |
| `successForeground` | `--success-foreground` | `#03170C` | 8.86:1 on success | Text on success |
| `warning` | `--warning` | `#F2B65A` |  | Card due soon, cushion below three months |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 9.32:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#8DB4F0` `#4F77B3` `#2E4468` `#4CC98A` `#F2B65A` | | Series in this order; `chart-1` (Harbor Navy) leads, lighter blues compare, green and amber mark states |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--contour` | `rgba(70,82,98,0.2)` | `rgba(160,180,210,0.1)` | Stroke color of the topographic contour map behind the app. |
| `--glass` | `rgba(255,255,255,0.86)` | `rgba(21,29,41,0.88)` | Translucent fill of cards and the sidebar so the contour lines show faintly; pair with blur(6px). |
| `--navy-1` | `#13294D` | `#132A4F` | Top-left stop of the navy gradient on the featured metric and the balance card. |
| `--navy-2` | `#2A4C80` | `#2A4C80` | Bottom-right stop of the navy gradient. |
| `--navy-foreground` | `#FFFFFF` | `#FFFFFF` | Text on the navy gradient. |
| `--navy-muted` | `#C3D0E4` | `#C3D0E4` | Secondary text on the navy gradient. |
| `--brand-text` | `#1F4E9A` | `#8DB4F0` | Blue text: inline links, "(edit in Debts)", the next-step headline. |
| `--logo-green` | `#2E9E5B` | `#4CC98A` | The green arc of the logo ring. Never a surface. |
| `--logo-blue` | `#2C6FD1` | `#6E9BE0` | The blue arc of the logo ring. Never a surface. |
| `--structure` | `#121821` | `#EEF2F7` | Ink slab for the toast. Never a body surface. |
| `--structure-foreground` | `#FFFFFF` | `#121821` | Text on structure. |
| `--structure-muted` | `#B8C1CC` | `#59626E` | Secondary text on structure. |
| `--overlay` | `rgba(18,24,33,0.32)` | `rgba(4,7,12,0.62)` | Dialog and drawer backdrop. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Plus Jakarta Sans | 32px → 44px | 1.1 | 600 | -0.025em | – | `.type-display` |
| `h1` | Plus Jakarta Sans | 30px → 40px | 1.12 | 600 | -0.025em | – | `.type-h1` |
| `h2` | Plus Jakarta Sans | 19px → 20px | 1.3 | 600 | -0.01em | – | `.type-h2` |
| `h3` | Plus Jakarta Sans | 16px → 17px | 1.35 | 600 | -0.005em | – | `.type-h3` |
| `body` | Plus Jakarta Sans | 15px | 1.55 | 400 | 0em | – | `.type-body` |
| `small` | Plus Jakarta Sans | 13px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | Plus Jakarta Sans | 12px | 1.4 | 500 | 0.08em | uppercase | `.type-label` |
| `mono` | System mono (SF Mono / Cascadia) | 13px | 1.5 | 400 | 0em | – | `.type-mono` |
| `figure` | Plus Jakarta Sans | 28px → 34px | 1.1 | 600 | -0.02em | – | `.type-figure` |

- Plus Jakarta Sans sets everything. Page titles are 40px at 600 with tight tracking; card titles 20px at 500; body 15px at 400.
- The `label` role is the small caps menu heading (MENU, GENERAL): 12px, 500, 0.08em tracking.
- Amounts use tabular figures at 600, prefixed by the currency symbol (₡ or US$) with no space.
- Subtitles are one calm sentence in muted gray under every title.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-5` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 80 |

- Desktop: a 260px sidebar panel beside a column with the top bar and the workspace, a large translucent panel that holds the page. Pages are centered at up to 880px for forms and 1120px for dashboards.
- Cards stack with 16-20px gaps; metric cards sit in a four-column row that drops to two and then one.
- Below 900px the sidebar becomes a drawer opened from a menu button in the top bar; segmented controls wrap under it.
- The contour map is a fixed decorative layer (`z-index: -1`); content never depends on it.
- z-index contract: contour -1, content 0, top bar 50, drawer 150, overlay 200, dialog 300, toast 500. No horizontal overflow at any width.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 10px | badges, small inset rows and the logo tile |
| `--radius-md` | 14px | fields, inset panels, step cards and list rows |
| `--radius-lg` | 20px | cards, metric cards and the balance card |
| `--radius-xl` | 24px | the sidebar, the top bar panel and dialogs |
| `--radius-full` | 9999px | buttons, segmented pills, icon buttons, avatars and progress tracks |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 1px 2px rgba(18,28,45,0.05)` |
| `--shadow-md` | light | `0 1px 2px rgba(18,28,45,0.04), 0 8px 24px rgba(18,28,45,0.06)` |
| `--shadow-lg` | light | `0 18px 48px rgba(18,32,60,0.14)` |
| `--shadow-sm` | dark | `0 1px 2px rgba(0,0,0,0.4)` |
| `--shadow-md` | dark | `0 1px 2px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.35)` |
| `--shadow-lg` | dark | `0 18px 48px rgba(0,0,0,0.55)` |

Elevation is almost flat: cards use `--shadow-md`, a 1px contact shadow plus a wide, faint lift. Only dialogs and the drawer use `--shadow-lg`. Translucent fills let the contour map show through cards.

## 6. Motion

**Quiet and quick.** Segments switch in 100ms, hover and focus change in 160ms, screens fade and rise 8px in 240ms, the drawer slides in 240ms and dialogs fade in 360ms. No bounces.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | press feedback and segment switches |
| `--duration-fast` | 160ms | hover, focus and color changes |
| `--duration-base` | 240ms | screen changes, the drawer and progress fills |
| `--duration-slow` | 360ms | dialogs and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`): rise 8px and fade over `--duration-slow`, 50ms stagger.
- Progress bars fill over `--duration-base` when amounts change.
- `prefers-reduced-motion: reduce` → no rise, no drawer slide.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Contour map

```html
<div class="contour" aria-hidden="true"></div>  <!-- first child of <body>: thin topographic lines over the fog canvas -->
```

```css
.contour {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background: var(--background);
}
.contour::before,
.metric-navy::before,
.balance-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--contour);
  /* Original artwork: these contour lines were procedurally generated for this project, not traced from a real map. */
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 600' preserveAspectRatio='xMidYMid slice'%3E%3Cpath d='M840 47L840 47M840 30L840 30M216 390L216 390M848 16L848 16M248 367L248 367M824 8L824 8M240 358L240 358M807 0Q785 16 778 28Q771 40 769 56Q767 72 771 88Q775 104 784 115Q792 126 804 135Q816 143 832 149Q848 155 860 156Q872 158 884 155Q896 152 908 144Q920 136 928 124Q935 112 938 100Q940 88 939 76Q938 64 933 51Q928 39 919 27Q909 16 897 8L884 0M240 349L240 349M779 0Q760 23 756 35Q753 48 754 68Q755 88 761 104Q766 120 774 128Q782 136 797 144Q812 152 830 159Q848 165 860 167Q872 168 884 166Q896 164 908 157Q920 151 930 139Q939 128 944 116Q949 104 949 88Q950 72 947 60Q944 48 936 35Q928 21 917 11L906 0M240 341L240 341M750 0Q738 24 737 36Q735 48 740 88Q745 128 749 136Q754 144 801 160Q848 175 868 176Q888 177 900 174Q912 170 924 161Q935 152 944 140Q952 128 956 115L960 103M923 0Q948 32 954 49L960 67M240 333L240 333M8 534L8 534M717 0Q713 32 719 64Q724 96 724 120Q724 144 726 150Q728 155 732 159Q736 163 760 165Q784 167 820 177Q856 188 872 189Q888 189 900 186Q912 183 920 179Q928 174 936 167Q944 160 952 149L960 138M939 0L960 32M232 328L232 328M0 578Q16 578 26 573Q36 568 43 556Q51 544 53 532Q55 520 54 512Q52 504 46 501Q40 497 28 499Q16 500 8 504L0 508M677 0Q705 88 707 120Q709 152 714 160Q718 168 723 172Q728 176 736 178Q744 179 768 180Q792 180 824 190Q856 199 872 201Q888 202 900 200Q912 198 920 194Q928 190 944 176L960 162M0 594Q24 593 36 586Q48 578 55 569Q62 560 74 536Q87 512 95 505Q104 499 160 485Q216 471 232 464Q248 457 260 450Q272 442 283 433Q294 424 305 412Q315 400 322 388Q329 376 331 368Q334 360 332 352Q331 344 326 338Q320 333 306 326Q292 320 278 317Q264 314 252 315Q240 316 216 325Q192 334 184 334Q176 333 156 329Q136 324 120 326Q105 328 99 332Q94 336 89 344Q84 352 73 392Q62 432 56 444Q51 456 42 464Q32 472 16 481L0 489M637 0Q660 32 668 48Q677 64 683 80Q689 96 694 128Q699 160 703 168Q708 176 714 181Q720 185 732 188Q744 191 768 191Q792 192 824 202Q856 213 872 215Q888 218 900 216Q912 215 920 212Q928 209 944 197L960 186M680 276L680 276M44 600Q64 581 80 557Q96 533 104 525Q112 518 125 511Q139 504 185 488Q232 472 248 463Q264 454 279 443Q293 432 305 420Q317 408 328 392Q339 376 344 364Q348 352 347 344Q346 336 343 332Q340 328 332 324Q325 320 294 313Q264 306 252 306Q240 306 216 315Q192 324 160 318Q128 312 112 314Q96 316 92 318Q88 321 82 328Q77 336 68 368Q60 400 53 416Q47 432 39 441Q32 451 16 462L0 473M599 0Q632 32 644 48Q655 64 664 84Q673 104 681 136Q689 168 694 176Q700 184 706 189Q712 194 724 198Q736 201 764 203Q792 204 828 218Q864 231 880 235Q896 238 912 236Q928 234 944 224L960 214M680 262L680 262M67 600Q109 544 118 536Q127 528 141 520Q155 512 201 491Q248 470 275 451Q301 432 317 416Q332 400 343 384Q355 368 359 356Q364 344 364 336Q364 328 361 324Q359 320 352 315Q344 311 300 303Q256 296 244 297Q232 298 216 304Q200 310 192 311Q184 312 156 307Q128 301 108 301Q88 302 80 306Q72 311 69 316Q67 320 60 352Q54 384 47 402Q40 419 32 429Q24 439 12 448L0 457M562 0Q608 36 620 50Q633 64 643 84Q654 104 666 140Q678 176 684 184Q690 192 697 198Q704 205 716 209Q728 213 752 214Q776 215 788 218Q800 221 860 251Q920 281 932 282Q944 283 952 277L960 272M688 248L688 248M89 600Q118 560 130 548Q142 536 203 502Q264 467 295 442Q326 416 340 400Q354 384 364 368Q375 352 378 340Q381 328 379 320Q377 312 372 307Q368 302 360 299Q352 296 328 295Q304 294 280 291Q256 287 244 287Q232 287 208 293Q184 299 136 291Q88 284 76 284Q64 284 60 286Q56 288 53 292Q50 296 49 328Q48 360 44 378Q40 395 32 409Q24 422 12 432L0 442M527 0Q584 40 600 56Q616 72 625 88Q634 104 647 140Q661 176 672 196Q684 216 684 220Q684 224 670 237Q656 250 650 261Q645 272 644 284Q644 296 648 304Q652 312 656 316Q660 320 666 323Q672 327 680 328Q688 330 696 329Q704 329 713 324Q722 320 728 312Q734 304 736 296Q738 288 734 264Q729 240 735 236Q741 232 755 231Q768 231 783 235Q798 240 811 248Q824 256 865 292Q905 328 921 335Q936 342 948 345L960 348M113 600Q134 568 145 556Q156 544 218 503Q280 463 311 435Q342 408 356 392Q370 376 379 364Q387 352 391 340Q395 328 394 320Q393 312 389 303Q384 295 380 291Q376 288 368 285Q360 282 332 283Q304 284 268 280Q232 276 204 280Q176 285 144 280Q112 275 92 265Q71 256 36 228L0 199M0 427Q16 413 23 403Q30 392 32 384Q35 376 36 364Q37 352 35 340Q33 328 29 318Q24 308 20 303Q16 299 8 293L0 288M17 0Q8 16 4 27L0 39M494 0Q576 57 587 68Q598 80 606 92Q613 104 632 156Q652 208 652 216Q652 224 645 240Q638 256 636 268Q634 280 636 292Q639 304 647 314Q656 325 664 329Q672 333 680 334Q688 336 696 336Q704 335 714 332Q725 328 730 324Q735 320 741 312Q747 304 754 284Q760 265 764 262Q768 259 772 259Q776 259 789 266Q801 272 824 296Q847 320 860 330Q872 340 892 349Q912 359 936 368L960 376M138 600Q157 568 167 556Q178 544 237 500Q296 457 335 420Q374 384 388 364Q402 344 405 332Q408 320 406 312Q405 304 397 292Q389 280 382 276Q376 271 368 269Q360 267 328 270Q296 273 264 268Q232 264 196 268Q160 272 144 270Q128 267 116 261Q104 256 95 248Q85 240 80 232Q74 224 44 172Q14 120 7 100L0 80M0 410Q17 392 20 384Q23 376 24 368Q25 360 20 345Q16 331 8 324L0 317M688 516L688 516M121 0Q104 11 96 19Q88 27 83 38Q77 48 76 56Q75 64 83 100Q90 136 92 172Q93 208 96 216Q99 224 105 232Q110 240 123 248Q136 256 148 258Q160 260 192 255Q224 250 260 256Q296 261 324 257Q352 253 360 253Q368 254 376 257Q384 260 392 266Q400 273 405 281Q411 288 415 300Q419 312 419 320Q419 328 416 336Q414 344 402 360Q391 376 351 413Q312 450 258 493Q205 536 191 552Q178 568 170 584L163 600M460 0Q552 60 563 70Q574 80 583 92Q591 104 598 120Q604 136 614 176Q625 216 624 244Q623 272 625 284Q627 296 630 304Q634 312 641 319Q648 327 664 334Q680 340 696 340Q712 341 724 337Q736 333 752 322Q768 311 776 309Q784 308 815 330Q846 352 903 374L960 396M0 389Q9 368 8 360Q7 352 3 347L0 343M688 502L688 502M359 0Q315 16 294 32Q273 48 265 60Q257 72 249 100Q241 128 236 136Q231 144 224 148Q216 152 196 152Q176 152 164 154Q152 156 143 162Q135 168 127 180Q120 192 119 200Q119 208 121 216Q124 224 130 230Q136 237 144 240Q152 243 164 243Q176 243 200 237Q224 231 256 238Q288 245 320 241Q352 237 364 239Q376 241 384 245Q392 249 400 257Q408 264 416 276Q423 288 427 300Q431 312 430 324Q429 336 419 352Q409 368 384 392Q359 416 290 476Q221 536 209 552Q197 568 191 584L185 600M412 0Q448 11 468 22Q488 34 514 53Q540 72 554 87Q568 103 577 123Q585 144 599 216Q613 288 618 300Q624 312 631 320Q638 328 651 335Q664 342 676 344Q688 347 704 347Q720 347 740 344Q760 341 768 342Q776 343 800 355Q824 367 868 378Q912 389 936 401L960 412M680 495L680 495M960 426Q936 410 920 404Q904 397 888 394Q872 391 838 387Q804 384 778 372Q752 360 712 355Q672 350 654 343Q636 336 623 324Q610 312 603 300Q597 288 581 216Q565 144 560 132Q556 120 548 108Q540 96 517 76Q495 56 472 41Q448 26 428 20Q408 14 388 15Q368 16 357 20Q345 24 337 30Q328 35 318 46Q308 56 304 64Q299 72 295 84Q291 96 288 124Q284 152 278 176Q272 200 273 204Q275 208 281 213Q288 219 296 220Q304 222 332 221Q360 221 372 225Q384 229 392 234Q400 239 408 248Q416 256 426 272Q435 288 439 300Q443 312 442 324Q441 336 434 348Q427 360 415 372Q404 384 323 456Q242 528 228 548Q214 568 210 584L205 600M707 600Q725 560 727 540Q729 520 724 508Q720 496 716 492Q712 489 704 487Q696 485 684 487Q672 489 665 492Q659 496 656 500Q652 504 650 516Q648 528 650 552Q653 576 651 584Q650 592 647 596L645 600M960 440Q936 420 916 412Q896 404 880 402Q864 400 832 402Q800 404 792 403Q784 402 759 385Q734 368 691 359Q648 350 627 339Q606 328 598 320Q589 312 581 300Q574 288 562 224Q550 160 544 144Q538 128 531 116Q523 104 508 88Q492 72 470 56Q448 40 428 33Q408 26 392 27Q376 27 360 35Q344 42 337 49Q330 56 325 64Q320 72 315 92Q311 112 313 136Q316 160 322 172Q328 184 360 200Q392 216 404 227Q416 237 434 267Q452 296 454 304Q457 312 457 320Q457 328 454 336Q451 344 441 356Q431 368 367 424Q302 480 279 504Q255 528 242 548Q230 568 227 584L224 600M725 600Q735 544 734 524Q733 504 731 498Q728 491 724 487Q720 483 708 480Q696 478 680 480Q664 483 654 490Q645 496 642 504Q639 512 641 536Q642 560 641 568Q640 576 633 584Q627 592 616 596L606 600M960 454Q948 440 938 432Q928 425 908 418Q888 410 868 410Q848 410 816 417Q784 424 776 423Q768 421 752 403Q736 384 728 378Q720 373 672 362Q625 352 597 340Q569 328 565 324Q560 320 555 312Q551 304 550 272Q549 240 547 224Q544 208 536 181Q528 154 520 137Q512 120 496 100Q480 80 464 67Q448 53 432 46Q416 38 400 38Q384 37 370 43Q357 48 346 60Q335 72 331 88Q326 104 328 120Q330 136 336 148Q342 160 347 166Q352 172 376 187Q400 203 412 215Q424 226 446 261Q467 296 471 304Q475 312 475 320Q476 328 472 336Q468 344 461 352Q454 360 396 408Q338 456 309 484Q280 512 270 524Q261 536 254 548Q248 560 245 572Q242 584 242 592L242 600M741 600Q742 520 740 504Q738 488 733 481Q728 474 716 472Q704 470 680 473Q656 477 646 482Q635 488 632 496Q628 504 630 532Q632 560 628 568Q624 577 616 581Q608 586 584 588Q560 590 549 595L538 600M960 569L940 600M384 48L384 48M960 471Q945 448 937 441Q928 433 916 427Q904 421 892 419Q880 417 860 419Q840 421 796 438Q752 456 748 452Q745 448 744 436Q743 424 738 412Q734 400 727 392Q721 384 714 380Q707 376 689 372Q672 368 632 365Q592 362 560 352Q528 341 520 340Q512 339 500 344Q488 350 448 378Q408 407 377 431Q346 456 325 476Q304 496 291 512Q278 528 271 540Q264 552 261 564Q258 576 259 588L260 600M757 600Q751 584 750 572Q749 560 750 508Q751 456 748 453Q744 449 738 453Q732 456 686 463Q640 470 632 473Q624 476 620 480Q616 485 614 490Q613 496 617 520Q622 544 619 554Q616 565 608 569Q600 573 576 574Q552 576 534 588L517 600M960 544Q944 575 934 588L924 600M376 61L376 61M499 600Q552 558 560 556Q568 554 584 553Q600 552 602 544Q604 536 598 520Q592 504 592 496Q592 488 594 480Q596 472 602 465Q608 458 616 457Q624 456 644 458Q664 459 680 457Q696 455 708 449Q720 443 724 434Q728 424 727 416Q725 408 720 400Q715 392 710 388Q704 383 696 380Q688 377 668 376Q648 374 620 381Q592 387 564 378Q536 368 524 366Q512 364 496 368Q480 371 460 382Q440 393 408 416Q376 439 348 464Q321 488 307 504Q294 520 287 532Q280 544 276 560Q273 576 275 588L277 600M905 600Q930 576 940 560Q950 544 954 528Q958 512 958 500Q957 488 953 476Q948 464 938 453Q928 441 916 435Q904 428 888 426Q872 423 860 425Q848 427 836 432Q824 437 801 450Q779 464 772 472Q764 480 761 492Q758 504 757 528Q756 552 759 564Q761 576 768 588L776 600M384 70L384 70M482 600Q560 528 564 520Q567 512 574 476Q581 440 577 428Q574 416 566 408Q557 400 543 392Q528 385 516 383Q504 381 488 384Q472 387 452 397Q432 407 404 427Q376 447 353 467Q329 488 317 504Q304 520 298 532Q291 544 289 560Q287 576 291 588L295 600M656 382L656 382M879 600Q904 586 917 573Q930 560 937 548Q944 535 947 520Q951 504 949 492Q947 480 941 468Q934 456 923 447Q912 438 896 434Q880 430 864 432Q848 435 836 441Q824 447 804 462Q784 478 777 487Q770 496 767 512Q764 528 766 545Q768 561 776 574Q784 586 795 593L806 600M384 86L384 86M664 391L664 391M465 600Q504 568 522 548Q539 528 545 516Q552 504 555 488Q559 472 559 456Q559 440 553 428Q547 416 535 408Q524 400 510 397Q496 394 480 397Q464 400 444 410Q424 420 399 438Q374 456 353 476Q331 496 320 512Q309 528 305 540Q301 552 301 564Q301 576 307 588L313 600M856 439L856 439M446 600Q480 577 493 565Q506 552 518 536Q530 520 536 504Q543 488 544 472Q545 456 541 444Q538 432 529 423Q520 415 512 411Q504 408 496 407Q488 406 472 410Q456 413 436 423Q416 434 392 452Q368 469 351 487Q334 504 326 520Q317 536 315 548Q313 560 316 572Q320 584 327 592L334 600M664 406L664 406M856 446L856 446M418 600Q455 584 470 572Q485 560 499 544Q512 528 520 512Q528 496 530 480Q532 464 528 452Q525 440 514 431Q504 422 492 420Q480 418 464 422Q448 426 428 436Q408 447 387 464Q366 480 353 496Q339 512 333 528Q326 544 327 556Q328 568 336 579Q344 590 354 595L363 600M856 453L856 453M464 431L464 431M872 455L872 455M448 446L448 446M872 463L872 463M432 463L432 463M872 471L872 471M432 478L432 478M872 485L872 485' fill='none' stroke='black' stroke-width='0.9'/%3E%3C/svg%3E");
  mask-position: center;
  mask-size: cover;
  mask-repeat: no-repeat;
  pointer-events: none;
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wallet" /></svg>  <!-- Lucide paths · icon-sm -->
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

### Sidebar

```html
<aside class="sidebar"><a class="brand" href="#">…</a><p class="nav-label">Menu</p><nav class="nav"><a class="nav-item" href="#" aria-current="page"><svg class="icon">…</svg>Overview</a>…</nav></aside>
```

```css
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 22px 18px;
  border-radius: var(--radius-xl);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 8px 14px;
  color: var(--foreground);
  text-decoration: none;
}
.brand-mark {
  width: 36px;
  height: 36px;
  flex: none;
}
.brand-name {
  display: block;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.1;
}
.brand-version {
  display: block;
  color: var(--muted-foreground);
  font-size: 12px;
}
.nav-label {
  margin: 16px 10px 6px;
  color: var(--muted-foreground);
  font-family: var(--font-body);
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
}
.nav {
  display: grid;
  gap: 2px;
}
.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--muted-foreground);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.nav-item:hover {
  background: var(--accent);
  color: var(--foreground);
}
.nav-item[aria-current="page"] {
  color: var(--foreground);
  font-weight: 600;
}
.nav-item[aria-current="page"] .icon {
  color: var(--brand-text);
}
.nav-item[aria-current="page"]::before {
  content: "";
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: -18px;
  width: 4px;
  border-radius: 0 4px 4px 0;
  background: var(--primary);
}
.nav-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Top bar

```html
<header class="topbar"><div class="topbar-group">…segmented controls…</div><div class="topbar-group">…icon button, avatar…</div></header>  <!-- a translucent strip above the workspace -->
```

```css
.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  padding: 10px 14px;
  border-radius: var(--radius-xl);
  background: color-mix(in oklab, var(--glass) 55%, transparent);
}
.topbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.profile-chip {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 0 6px 0 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}
.profile-chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Workspace

```html
<main class="workspace"><div class="workspace-inner">…page…</div></main>  <!-- the large translucent panel that holds every page -->
```

```css
.workspace {
  min-width: 0;
  padding: 28px 32px 40px;
  border-radius: var(--radius-xl);
  background: color-mix(in oklab, var(--glass) 45%, transparent);
  box-sizing: border-box;
}
.workspace-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  max-width: 1120px;
  margin: 0 auto;
}
.workspace-narrow {
  max-width: 880px;
}
```

### Segmented control

```html
<div class="segmented" role="group" aria-label="Period"><button class="segment" type="button" aria-pressed="true">Monthly</button><button class="segment" type="button" aria-pressed="false">Biweekly</button></div>  <!-- segment-round for a symbol -->
```

```css
.segmented {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px;
  border-radius: var(--radius-full);
  background: var(--glass);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.segment {
  height: 40px;
  padding: 0 18px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duration-instant) var(--ease-standard), color var(--duration-instant) var(--ease-standard);
}
.segment:hover {
  color: var(--foreground);
}
.segment[aria-pressed="true"] {
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: 0 2px 8px color-mix(in oklab, var(--primary) 35%, transparent);
}
.segment-round {
  width: 40px;
  padding: 0;
}
.segment:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Button

```html
<button class="btn btn-primary" type="button"><svg class="icon">…</svg>Edit budget</button>  <!-- btn (outline pill) · btn-primary (navy) · btn-dashed (add) · btn-ghost · btn-sm · btn-lg · btn-block -->
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border: 1.5px solid var(--foreground);
  border-radius: var(--radius-full);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.btn .icon {
  width: 18px;
  height: 18px;
}
.btn:hover:not(:disabled) {
  background: var(--accent);
}
.btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.btn:disabled {
  border-color: var(--border);
  color: var(--muted-foreground);
  cursor: not-allowed;
}
.btn-primary {
  border-color: transparent;
  background: var(--primary);
  color: var(--primary-foreground);
  box-shadow: 0 6px 16px color-mix(in oklab, var(--primary) 28%, transparent);
}
.btn-primary:hover:not(:disabled) {
  background: color-mix(in oklab, var(--primary) 88%, white);
}
.btn-ghost {
  border-color: transparent;
  background: transparent;
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  color: var(--foreground);
}
.btn-dashed {
  width: 100%;
  height: 46px;
  border: 1.5px dashed var(--input);
  background: transparent;
  color: var(--brand-text);
}
.btn-dashed:hover:not(:disabled) {
  border-color: var(--brand-text);
  background: color-mix(in oklab, var(--card) 60%, transparent);
}
.btn-sm {
  height: 36px;
  padding: 0 14px;
  font-size: 14px;
}
.btn-sm .icon {
  width: 16px;
  height: 16px;
}
.btn-lg {
  height: 50px;
  padding: 0 24px;
  font-size: 16px;
}
.btn-block {
  width: 100%;
}
```

### Icon button

```html
<button class="btn-icon" type="button" aria-label="Display"><svg class="icon">…</svg></button>
```

```css
.btn-icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.btn-icon:hover {
  background: var(--card);
}
.btn-icon:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Avatar

```html
<span class="avatar">AR</span>  <!-- initials in a soft blue circle -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-full);
  background: var(--secondary);
  color: var(--brand-text);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
}
.avatar-lg {
  width: 72px;
  height: 72px;
  font-size: 24px;
}
```

### Page header

```html
<header class="page-header"><div><h1 class="page-title">Overview</h1><p class="page-sub">Your monthly plan…</p></div><div class="page-actions">…</div></header>
```

```css
.page-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 24px;
}
.page-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h1-size);
  line-height: var(--type-h1-leading);
  font-weight: var(--type-h1-weight);
  letter-spacing: var(--type-h1-tracking);
}
.page-sub {
  margin: 6px 0 0;
  color: var(--muted-foreground);
  font-size: 16px;
}
.page-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
```

### Card

```html
<section class="card"><header class="card-header"><div><h2 class="card-title">Income</h2><p class="card-sub">What comes in each period</p></div><b class="card-amount">₡1,266,600</b></header>…</section>
```

```css
.card {
  position: relative;
  padding: 22px 22px 24px;
  border-radius: var(--radius-lg);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}
.card-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: var(--type-h2-size);
  line-height: var(--type-h2-leading);
  font-weight: 500;
  letter-spacing: var(--type-h2-tracking);
}
.card-sub {
  margin: 4px 0 0;
  color: var(--muted-foreground);
  font-size: 14px;
}
.card-amount {
  font-family: var(--font-figure);
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.card-aside {
  display: grid;
  justify-items: end;
  gap: 2px;
  text-align: right;
}
```

### Metric card

```html
<article class="metric"><header class="metric-head"><h3 class="metric-label">Total assigned</h3><a class="arrow-btn" href="#" aria-label="Open budget">…</a></header><b class="metric-value">₡1,153,500</b><span class="metric-sub">91% of your income</span></article>  <!-- metric-navy for the one featured figure -->
```

```css
.metric {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 4px;
  min-width: 0;
  min-height: 164px;
  padding: 20px 20px 18px;
  border-radius: var(--radius-lg);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}
.metric-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.metric-label {
  margin: 0;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 500;
}
.metric-value {
  align-self: end;
  overflow: hidden;
  font-family: var(--font-figure);
  font-size: var(--type-figure-size);
  line-height: var(--type-figure-leading);
  font-weight: var(--type-figure-weight);
  letter-spacing: var(--type-figure-tracking);
  font-variant-numeric: tabular-nums;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.metric-sub {
  color: var(--muted-foreground);
  font-size: 14px;
}
.metric-navy {
  --contour: color-mix(in oklab, var(--navy-foreground) 12%, transparent);
  background: linear-gradient(150deg, var(--navy-1), var(--navy-2));
  color: var(--navy-foreground);
  box-shadow: var(--shadow-lg);
}
.metric-navy .metric-sub {
  color: var(--navy-muted);
}
.arrow-btn {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1.5px solid var(--foreground);
  border-radius: var(--radius-full);
  color: var(--foreground);
  text-decoration: none;
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.arrow-btn:hover {
  background: var(--accent);
}
.arrow-btn:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
.metric-navy .arrow-btn {
  border-color: transparent;
  background: var(--navy-foreground);
  color: var(--navy-1);
}
```

### Steps

```html
<ol class="steps"><li class="step" data-state="current"><span class="step-num">1</span><b class="step-title">Add your income</b><p class="step-text">…</p><a class="btn btn-primary btn-sm step-action" href="#">…</a></li>…</ol>  <!-- data-state: current · done · todo -->
```

```css
.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.step {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  gap: 6px 10px;
  min-height: 196px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--card);
}
.step-num {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 1.5px solid var(--muted-foreground);
  border-radius: var(--radius-full);
  color: var(--muted-foreground);
  font-size: 13px;
  font-weight: 500;
}
.step-num .icon {
  width: 14px;
  height: 14px;
  stroke-width: 2.4;
}
.step-title {
  align-self: start;
  padding-top: 2px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.3;
}
.step-text {
  grid-column: 2;
  margin: 0;
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1.5;
}
.step-action {
  grid-column: 1 / -1;
  align-self: end;
  justify-self: start;
  max-width: 100%;
  height: auto;
  min-height: 36px;
  margin-top: 8px;
  padding-block: 8px;
  line-height: 1.25;
  white-space: normal;
}
.step-note {
  grid-column: 1 / -1;
  align-self: end;
  color: var(--muted-foreground);
  font-size: 13px;
}
.step[data-state="current"] {
  border: 1.5px solid var(--primary);
  background: var(--secondary);
}
.step[data-state="done"] .step-num {
  border-color: var(--success);
  background: var(--success);
  color: var(--success-foreground);
}
.step[data-state="done"] .step-title {
  color: var(--muted-foreground);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="91" style="--value: 91%"><span class="progress-fill"></span></div>  <!-- data-tone="over" when past 100% -->
```

```css
.progress {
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
  background: var(--primary);
  transition: width var(--duration-base) var(--ease-out);
}
.progress[data-tone="over"] .progress-fill {
  background: var(--destructive);
}
.progress[data-tone="success"] .progress-fill {
  background: var(--success);
}
```

### Meter

```html
<ul class="meters"><li class="meter"><div class="meter-head"><span class="meter-name">Groceries</span><span class="meter-figures"><b>₡118,240</b> of ₡160,000</span></div><div class="progress" style="--value: 74%"><span class="progress-fill"></span></div></li></ul>  <!-- spent against plan; data-tone="over" on the progress past 100% -->
```

```css
.meters {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.meter {
  display: grid;
  gap: 8px;
  min-width: 0;
}
.meter-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
}
.meter-name {
  font-size: 15px;
  font-weight: 500;
}
.meter-figures {
  color: var(--muted-foreground);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}
.meter-figures b {
  color: var(--foreground);
  font-weight: 600;
}
```

### Field

```html
<label class="field"><span class="field-label">Salary</span><span class="money-input"><span class="money-prefix">₡</span><input inputmode="numeric" value="1,250,000" /></span></label>  <!-- field-hint · field-error; select inside .select -->
```

```css
.field {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.field-label {
  color: var(--foreground);
  font-size: 14px;
}
.money-input,
.input {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  height: 46px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--muted);
  color: var(--foreground);
  font-family: var(--font-body);
  font-size: 15px;
  box-sizing: border-box;
}
.money-input:focus-within,
.input:focus {
  outline: 2px solid var(--ring);
  outline-offset: 1px;
}
.money-input input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-variant-numeric: tabular-nums;
  text-align: right;
  outline: none;
}
.money-prefix {
  color: var(--muted-foreground);
}
.input::placeholder,
.money-input input::placeholder {
  color: var(--muted-foreground);
}
.field-hint {
  color: var(--muted-foreground);
  font-size: 13px;
}
.field-error {
  color: var(--destructive);
  font-size: 13px;
}
.input[aria-invalid="true"],
.money-input:has(input[aria-invalid="true"]) {
  border-color: var(--destructive);
}
.select {
  position: relative;
  display: inline-block;
  min-width: 0;
}
.select select {
  width: 100%;
  height: 46px;
  padding: 0 42px 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--font-body);
  font-size: 15px;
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
  border-right: 1.5px solid var(--foreground);
  border-bottom: 1.5px solid var(--foreground);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
.select select:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 1px;
}
```

### Inset panel

```html
<div class="panel"><span class="panel-label">Official exchange rate (₡ per US$1)</span><b class="panel-figure">₡505.40</b><p class="panel-text">…</p></div>  <!-- a gray block inside a card -->
```

```css
.panel {
  display: grid;
  gap: 6px;
  padding: 16px 16px 14px;
  border-radius: var(--radius-md);
  background: var(--muted);
}
.panel-label {
  font-size: 14px;
}
.panel-figure {
  font-family: var(--font-figure);
  font-size: 26px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}
.panel-text {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 13px;
}
```

### Line item

```html
<ul class="lines"><li class="line"><span class="line-name">Rent</span><b class="line-amount">₡380,000</b></li></ul>  <!-- gray rows inside a card; line-empty for the empty note -->
```

```css
.lines {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  min-height: 46px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  background: var(--muted);
  box-sizing: border-box;
}
.line-name {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  overflow: hidden;
  font-size: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.line-meta {
  color: var(--muted-foreground);
  font-size: 13px;
}
.line-amount {
  flex: none;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.line-empty {
  justify-content: flex-start;
  color: var(--muted-foreground);
  font-size: 14px;
}
```

### Ledger

```html
<dl class="ledger"><div class="ledger-row"><dt>Available today</dt><dd>₡312,400</dd></div>…</dl>  <!-- quiet label and amount rows; ledger-total for the sum -->
```

```css
.ledger {
  display: grid;
  gap: 2px;
  margin: 0;
}
.ledger-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 5px 0;
  font-size: 15px;
}
.ledger-row dt {
  color: var(--muted-foreground);
}
.ledger-row dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}
.ledger-total {
  margin-top: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-weight: 600;
}
.ledger-total dt {
  color: var(--foreground);
}
```

### Empty note

```html
<p class="empty-note">You have not noted any money yet. Add your cash, everyday account or savings.</p>
```

```css
.empty-note {
  margin: 0;
  padding: 16px;
  border-radius: var(--radius-md);
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 14px;
  text-align: center;
}
```

### Balance card

```html
<aside class="balance-card"><span class="balance-label">Monthly balance</span><b class="balance-value">₡113,100</b><span class="balance-sub">91% of your income assigned</span><div class="progress">…</div><a class="btn btn-block" href="#">Open budget</a></aside>  <!-- navy with contour lines, at the foot of the sidebar -->
```

```css
.balance-card {
  --contour: color-mix(in oklab, var(--navy-foreground) 13%, transparent);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  gap: 4px;
  padding: 16px 16px 14px;
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, color-mix(in oklab, var(--navy-1) 70%, black), var(--navy-2));
  color: var(--navy-foreground);
}
.balance-label,
.balance-sub {
  color: var(--navy-muted);
  font-size: 13px;
}
.balance-value {
  font-family: var(--font-figure);
  font-size: 26px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.balance-card .progress {
  margin: 10px 0 14px;
  background: color-mix(in oklab, var(--navy-foreground) 18%, transparent);
}
.balance-card .progress-fill {
  background: var(--navy-foreground);
}
.balance-card .btn {
  border-color: transparent;
  background: color-mix(in oklab, var(--navy-2) 82%, var(--navy-foreground));
  color: var(--navy-foreground);
  font-weight: 600;
}
.balance-card .btn:hover:not(:disabled) {
  background: color-mix(in oklab, var(--navy-2) 70%, var(--navy-foreground));
}
```

### Badge

```html
<span class="badge" data-tone="success">On track</span>  <!-- a dot and ink text; tones: neutral (default) · primary · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--foreground);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.badge::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: var(--radius-full);
  background: var(--tone);
}
.badge[data-tone="primary"] {
  --tone: var(--brand-text);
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

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>I pay it in full every month</label>
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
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
  width: 44px;
  height: 26px;
  border-radius: var(--radius-full);
  background: color-mix(in oklab, var(--foreground) 18%, transparent);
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
  transition: transform var(--duration-fast) var(--ease-out);
}
.switch input:checked + .switch-track {
  background: var(--primary);
}
.switch input:checked + .switch-track::after {
  transform: translateX(18px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Alert

```html
<div class="alert" data-tone="warning" role="status"><svg class="icon">…</svg><div><b>Card closes in 3 days</b><span>…</span></div></div>
```

```css
.alert {
  --tone: var(--brand-text);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-left: 3px solid var(--tone);
  border-radius: var(--radius-md);
  background: var(--muted);
  font-size: 14px;
}
.alert > .icon {
  color: var(--tone);
}
.alert b {
  display: block;
  margin-bottom: 2px;
  font-weight: 600;
}
.alert span {
  color: var(--muted-foreground);
}
.alert[data-tone="success"] {
  --tone: var(--success);
}
.alert[data-tone="warning"] {
  --tone: var(--warning);
}
.alert[data-tone="destructive"] {
  --tone: var(--destructive);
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
  width: min(460px, 100%);
  max-height: calc(100dvh - 40px);
  overflow: auto;
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--card);
  color: var(--foreground);
  box-shadow: var(--shadow-lg);
  box-sizing: border-box;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Expense saved</div>  <!-- an ink pill; add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: 500;
  max-width: calc(100vw - 32px);
  padding: 12px 20px;
  border-radius: var(--radius-full);
  background: var(--structure);
  color: var(--structure-foreground);
  box-shadow: var(--shadow-lg);
  font-size: 14px;
  font-weight: 500;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 8px);
  transition: opacity var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out);
  box-sizing: border-box;
}
.toast.is-in {
  opacity: 1;
  transform: translate(-50%, 0);
}
```

### Skeleton

```html
<span class="skeleton" style="width: 40%; height: 14px"></span>
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-sm);
  background: linear-gradient(90deg, var(--muted), color-mix(in oklab, var(--muted) 60%, var(--card)), var(--muted));
  background-size: 200% 100%;
  animation: skeleton 1.4s var(--ease-standard) infinite;
}
@keyframes skeleton {
  to {
    background-position: -200% 0;
  }
}
```

### Text link

```html
<a class="link" href="#debts">(edit in Debts)</a>
```

```css
.link {
  color: var(--brand-text);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 3px;
  transition: text-decoration-color var(--duration-fast) var(--ease-standard);
}
.link:hover {
  text-decoration-color: currentColor;
}
.link:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
  border-radius: 4px;
}
```

## 8. Data, imagery & iconography

**Money.** Plus Jakarta Sans tabular figures at 600 with the currency symbol attached: "₡1,266,600" or "US$2,506.13". Colones have no decimals; dollars carry two.

**Charts.** Progress bars on a gray track in navy; budget groups show amount and share of income ("62% of your income").

**Imagery.** No photos. The contour map is the only decoration; the logo is a ring with navy, blue and green arcs.

**Icons.** Lucide at 20-22px, 1.5px stroke in muted gray; the current nav item turns ink.

## 9. Do / Don't

**Do**

- Keep the contour map behind every screen
- Use one filled navy pill per view and outline pills for the rest
- Write a one-line subtitle under every title
- Use dashed pills for every "add" action
- Show both currencies with the symbol attached and the rate visible where it matters

**Don't**

- Don't add a second accent color; green and blue live only in the logo and status marks
- Don't use heavy weights above 700 or uppercase for anything but menu labels
- Don't put strong shadows on cards
- Don't place white text anywhere but on navy
- Don't darken the contour lines past `--contour`; titles sit on the canvas and need them faint

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Contour, tokens.css
 * Local design library: designs/contour
 * Based on Finanzas app screens and topographic map references (https://dribbble.com/tags/topographic).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: light.
 */
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap");

:root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  --font-figure: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --type-display-size: clamp(32px, 27.54px + 1.143vw, 44px);
  --type-display-leading: 1.1;
  --type-display-weight: 600;
  --type-display-tracking: -0.025em;
  --type-h1-size: clamp(30px, 26.29px + 0.952vw, 40px);
  --type-h1-leading: 1.12;
  --type-h1-weight: 600;
  --type-h1-tracking: -0.025em;
  --type-h2-size: clamp(19px, 18.63px + 0.095vw, 20px);
  --type-h2-leading: 1.3;
  --type-h2-weight: 600;
  --type-h2-tracking: -0.01em;
  --type-h3-size: clamp(16px, 15.63px + 0.095vw, 17px);
  --type-h3-leading: 1.35;
  --type-h3-weight: 600;
  --type-h3-tracking: -0.005em;
  --type-body-size: 15px;
  --type-body-leading: 1.55;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 13px;
  --type-small-leading: 1.5;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 12px;
  --type-label-leading: 1.4;
  --type-label-weight: 500;
  --type-label-tracking: 0.08em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.5;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(28px, 25.77px + 0.571vw, 34px);
  --type-figure-leading: 1.1;
  --type-figure-weight: 600;
  --type-figure-tracking: -0.02em;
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
  --radius: 14px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 24px;
  --radius-full: 9999px;
  --duration-instant: 100ms;
  --duration-fast: 160ms;
  --duration-base: 240ms;
  --duration-slow: 360ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 8px;
  --reveal-stagger: 50ms;
  --container-max: 1440px;
  --gutter: 20px;
  --section-y: 32px;
  --section-y-mobile: 24px;
  --measure: 68ch;
  --background: #EEF1F4;
  --foreground: #121821;
  --card: #FFFFFF;
  --card-foreground: #121821;
  --muted: #F2F4F7;
  --muted-foreground: #59626E;
  --primary: #1B3A6B;
  --primary-foreground: #FFFFFF;
  --secondary: #E3E9F2;
  --secondary-foreground: #121821;
  --accent: #EDF1F6;
  --accent-foreground: #121821;
  --border: rgba(18,24,33,0.1);
  --input: rgba(18,24,33,0.32);
  --ring: #2C5BA8;
  --destructive: #B93448;
  --destructive-foreground: #FFFFFF;
  --success: #1E7F4E;
  --success-foreground: #FFFFFF;
  --warning: #F2B33D;
  --warning-foreground: #2A1A00;
  --chart-1: #1B3A6B;
  --chart-2: #4F77B3;
  --chart-3: #9DB4D6;
  --chart-4: #1E7F4E;
  --chart-5: #F2B33D;
  --shadow-sm: 0 1px 2px rgba(18,28,45,0.05);
  --shadow-md: 0 1px 2px rgba(18,28,45,0.04), 0 8px 24px rgba(18,28,45,0.06);
  --shadow-lg: 0 18px 48px rgba(18,32,60,0.14);
  --contour: rgba(70,82,98,0.2);
  --glass: rgba(255,255,255,0.86);
  --navy-1: #13294D;
  --navy-2: #2A4C80;
  --navy-foreground: #FFFFFF;
  --navy-muted: #C3D0E4;
  --brand-text: #1F4E9A;
  --logo-green: #2E9E5B;
  --logo-blue: #2C6FD1;
  --structure: #121821;
  --structure-foreground: #FFFFFF;
  --structure-muted: #B8C1CC;
  --overlay: rgba(18,24,33,0.32);
}

.dark {
  --background: #0D131C;
  --foreground: #EEF2F7;
  --card: #151D29;
  --card-foreground: #EEF2F7;
  --muted: #1B2533;
  --muted-foreground: #A7B1BF;
  --primary: #2E5596;
  --primary-foreground: #FFFFFF;
  --secondary: #1E2B40;
  --secondary-foreground: #EEF2F7;
  --accent: #1F2A3A;
  --accent-foreground: #EEF2F7;
  --border: rgba(255,255,255,0.09);
  --input: rgba(255,255,255,0.3);
  --ring: #8DB4F0;
  --destructive: #FF8A98;
  --destructive-foreground: #2A0710;
  --success: #4CC98A;
  --success-foreground: #03170C;
  --warning: #F2B65A;
  --warning-foreground: #2A1A00;
  --chart-1: #8DB4F0;
  --chart-2: #4F77B3;
  --chart-3: #2E4468;
  --chart-4: #4CC98A;
  --chart-5: #F2B65A;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.4);
  --shadow-md: 0 1px 2px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.35);
  --shadow-lg: 0 18px 48px rgba(0,0,0,0.55);
  --contour: rgba(160,180,210,0.1);
  --glass: rgba(21,29,41,0.88);
  --navy-1: #132A4F;
  --navy-2: #2A4C80;
  --navy-foreground: #FFFFFF;
  --navy-muted: #C3D0E4;
  --brand-text: #8DB4F0;
  --logo-green: #4CC98A;
  --logo-blue: #6E9BE0;
  --structure: #EEF2F7;
  --structure-foreground: #121821;
  --structure-muted: #59626E;
  --overlay: rgba(4,7,12,0.62);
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
