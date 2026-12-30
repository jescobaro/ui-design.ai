---
name: "Halo Dusk"
slug: "halo-dusk"
schema: "freedesignmd/v2"
description: "Halo Soft without the blue overload: the same frosted pillows with a bright rim, corner bubbles and heavy headlines, in neutral graphite and pearl gray. Vibrant Active cyan appears only in the 10%: the main button, the active state and one key figure. The 3D icons are pearl and graphite with a touch of cyan. Dark by default, with a neutral fog light mode."
family: "Halo Soft"
edition: "Dusk"
based_on: "Halo Soft, in a Spatial Relief palette"
based_on_url: "https://dribbble.com/tags/neumorphism"
aesthetic: "neumorphism"
industry: "finance"
tags: ["money lessons", "budgeting", "neumorphism", "soft glass", "graphite", "calm", "dark"]
default_mode: "dark"
created: "2026-12-21"
order: 4
demo: "Duskpenny, evening budgeting and money lessons"
i18n:
  es:
    description: "Halo Soft sin el exceso de azul: las mismas almohadas esmeriladas con borde brillante, burbujas en las esquinas y titulares gruesos, pero en grafito y gris perla neutros. El cian Vibrant Active aparece solo en el 10%: el botÃ³n principal, el estado activo y un dato clave. Los iconos 3D son de perla y grafito con un toque de cian. Oscuro por defecto, con un modo claro de niebla neutra."
    demo: "Duskpenny, presupuesto nocturno y lecciones de dinero"
palette:
  - { role: dominant, share: 60, name: "Graphite Dusk", hex: "#202227" }
  - { role: secondary, share: 30, name: "Pearl", hex: "#2A2D34" }
  - { role: accent, share: 10, name: "Vibrant Active", hex: "#64D2FF" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Inter"
  mono: "System mono (SF Mono / Cascadia)"
  figure: "Plus Jakarta Sans"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
colors:
  light:
    background: "#ECEDEF"
    foreground: "#1D2026"
    card: "#F6F7F8"
    cardForeground: "#1D2026"
    muted: "#E2E4E8"
    mutedForeground: "#50555F"
    primary: "#1379A2"
    primaryForeground: "#FFFFFF"
    secondary: "#E7E9EC"
    secondaryForeground: "#1D2026"
    accent: "#E4E6EA"
    accentForeground: "#1D2026"
    border: "rgba(29,32,38,0.12)"
    input: "rgba(29,32,38,0.3)"
    ring: "#0A6A8F"
    destructive: "#C2304A"
    destructiveForeground: "#FFFFFF"
    success: "#1B7A4C"
    successForeground: "#FFFFFF"
    warning: "#E9B23E"
    warningForeground: "#2A1A00"
  dark:
    background: "#202227"
    foreground: "#F1F2F4"
    card: "#2A2D34"
    cardForeground: "#F1F2F4"
    muted: "#25282E"
    mutedForeground: "#B0B5BF"
    primary: "#62C7EF"
    primaryForeground: "#06161F"
    secondary: "#272A30"
    secondaryForeground: "#F1F2F4"
    accent: "#31353D"
    accentForeground: "#F1F2F4"
    border: "rgba(255,255,255,0.09)"
    input: "rgba(255,255,255,0.24)"
    ring: "#6FD4FF"
    destructive: "#FF7A85"
    destructiveForeground: "#2A0710"
    success: "#4AD394"
    successForeground: "#03170C"
    warning: "#F2B65A"
    warningForeground: "#2A1A00"
chart:
  light: ["#1379A2", "#8A919C", "#C3C8D0", "#1B7A4C", "#E9B23E"]
  dark: ["#64D2FF", "#8B919C", "#4A4F59", "#4AD394", "#F2B65A"]
type:
  display: { font: display, size: 56, size_mobile: 40, leading: 1.08, weight: 800, tracking: "-0.03em" }
  h1: { font: display, size: 40, size_mobile: 32, leading: 1.12, weight: 800, tracking: "-0.025em" }
  h2: { font: display, size: 26, size_mobile: 22, leading: 1.25, weight: 800, tracking: "-0.015em" }
  h3: { font: display, size: 19, size_mobile: 18, leading: 1.35, weight: 700, tracking: "-0.01em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.55, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 12, size_mobile: 12, leading: 1.4, weight: 600, tracking: "0.28em", transform: uppercase }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.5, weight: 400, tracking: "0em" }
  figure: { font: figure, size: 40, size_mobile: 32, leading: 1.1, weight: 800, tracking: "-0.02em" }
spacing: [4, 8, 12, 16, 20, 24, 32, 40, 56, 80]
radius: { sm: "14px", md: "22px", lg: "28px", xl: "44px", full: "9999px" }
shadow:
  light:
    sm: "0 4px 12px rgba(40,44,52,0.1), inset 0 1px 0 rgba(255,255,255,0.95)"
    md: "0 12px 28px rgba(40,44,52,0.14), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 8px rgba(90,96,108,0.08)"
    lg: "0 24px 56px rgba(40,44,52,0.2), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -6px 16px rgba(90,96,108,0.1)"
  dark:
    sm: "0 4px 12px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.07)"
    md: "0 12px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -3px 8px rgba(0,0,0,0.2)"
    lg: "0 24px 56px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -6px 16px rgba(0,0,0,0.24)"
motion:
  duration_ms: { instant: 100, fast: 180, base: 260, slow: 420 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 12, stagger_ms: 70 }
layout: { max_width: 1120, columns: 12, gutter: 24, section_y: 72, section_y_mobile: 40, measure: "60ch" }
extras:
  rim: { light: "rgba(255,255,255,0.95)", dark: "rgba(255,255,255,0.1)" }
  glass: { light: "rgba(248,249,250,0.8)", dark: "rgba(42,45,52,0.8)" }
  shade: { light: "rgba(40,44,52,0.14)", dark: "rgba(0,0,0,0.45)" }
  glow: { light: "rgba(19,121,162,0.3)", dark: "rgba(100,210,255,0.28)" }
  halo-1: { light: "#1E95C4", dark: "#8FE3FF" }
  halo-2: { light: "#075C80", dark: "#34ABDF" }
  brand-text: { light: "#0A6A8F", dark: "#6FD4FF" }
  bubble: { light: "#E0E2E6", dark: "#2A2D34" }
  bubble-rim: { light: "#B9BEC7", dark: "#4A505C" }
  structure: { light: "#1D2026", dark: "#F1F2F4" }
  structure-foreground: { light: "#FFFFFF", dark: "#1D2026" }
  structure-muted: { light: "#C3C8D0", dark: "#50555F" }
  overlay: { light: "rgba(29,32,38,0.3)", dark: "rgba(8,9,11,0.62)" }
---

# Halo Dusk, DESIGN.md

> Halo Soft without the blue overload: the same frosted pillows with a bright rim, corner bubbles and heavy headlines, in neutral graphite and pearl gray. Vibrant Active cyan appears only in the 10%: the main button, the active state and one key figure. The 3D icons are pearl and graphite with a touch of cyan. Dark by default, with a neutral fog light mode.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/halo-dusk/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **dark**: keep `class="dark"` on `<html>`; light mode is `:root` without it (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Halo Dusk is Halo Soft after sunset. The pillows, rims, corner bubbles, spaced capitals and heavy Plus Jakarta Sans headlines are all there, but the color is gone from everything except one thing. The canvas is graphite (`#202227`), pillows are one step lighter with a faint rim, bubbles are pearl-rimmed graphite, and the 3D icons are pearl and graphite. Vibrant Active cyan is the spark: the glowing gradient button, the selected chip and nav item, the checkbox and a single key figure. The light mode is a neutral fog with a deep teal-cyan accent.

**At a glance**

- Aesthetic: Neumorphism (soft UI) · Industry: Finance (evening budgeting and money lessons) · Default mode: dark
- Edition: Dusk, “Graphite pillows with one cyan spark” · Based on [Halo Soft, in a Spatial Relief palette](https://dribbble.com/tags/neumorphism)
- Type: Plus Jakarta Sans (display) · Inter (body) · System mono (SF Mono / Cascadia) (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Graphite Dusk `#202227` · Pearl `#2A2D34` · Vibrant Active `#64D2FF`
- Brand color (`primary`): `#1379A2` light · `#62C7EF` dark, on primary, text is `#FFFFFF` / `#06161F`
- Corners: 14px / 22px / 28px / 44px · Container 1120px · Base motion 260ms
- Demo: Duskpenny, evening budgeting and money lessons

**Signature moves**

- Pillows in graphite or pearl: lighter fill, 1.5px rim, inner bottom shade and a neutral drop shade.
- One glowing cyan gradient button per screen, with a round arrow badge; everything else is neutral.
- Fields carry a leading icon, a hairline divider, then the placeholder.
- Spaced capitals (0.28em) for subtitles, dividers and taglines; headlines are 800.
- Pearl-rimmed bubbles in the corners and pearl-and-graphite 3D icons with a touch of cyan.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Graphite Dusk | `#202227` | `background`, `--bubble` | Canvas and the corner bubbles |
| 30% | Pearl | `#2A2D34` | `card`, `--rim`, `--shade`, `--structure` | Pillows, rims and shades that give shape |
| 10% | Vibrant Active | `#64D2FF` | `primary`, `--halo-1`, `--halo-2`, `--glow`, `--brand-text` | The gradient button, the selected chip and nav item, checkboxes, one key figure |

- Cyan is the 10% and nothing more: icon squares, bubbles, rims and 3D art stay neutral except for one cyan detail.
- Accent text uses `--brand-text`, never `primary` on its own: it stays AA on graphite, pillows and wells in both modes.
- Dark text sits on the cyan gradient in dark mode (7:1 or more); in light mode the gradient is a deep teal with white text, 4.9:1 at its midpoint.
- Light mode is a neutral fog (`#ECEDEF`) with white rims and graphite shades.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#ECEDEF` |  | Graphite canvas: the 60%, always under the bubble layer |
| `foreground` | `--foreground` | `#1D2026` | 13.93:1 on background | Headings and body text (Navy Ink) |
| `card` | `--card` | `#F6F7F8` |  | Pillow surfaces: inputs, cards, tiles, chips, the nav pill |
| `cardForeground` | `--card-foreground` | `#1D2026` | 15.21:1 on card | Text on card |
| `muted` | `--muted` | `#E2E4E8` |  | Tinted wells: the selected nav item, progress tracks, check circles |
| `mutedForeground` | `--muted-foreground` | `#50555F` | 5.88:1 on muted | Placeholders, captions, meta text, unselected nav labels |
| `primary` | `--primary` | `#1379A2` |  | Vibrant Active, the 10%: the gradient button (`--halo-1` â†’ `--halo-2`) with a glow, the selected chip and nav item, checkboxes and one key figure. One gradient button per screen. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.90:1 on primary | Text and icons on the blue gradient |
| `secondary` | `--secondary` | `#E7E9EC` |  | Quiet fills: icon wells and secondary pills when the pillow is too much |
| `secondaryForeground` | `--secondary-foreground` | `#1D2026` | 13.42:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#E4E6EA` |  | Hover tint on rows, pills and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#1D2026` | 13.06:1 on accent | Text on accent |
| `border` | `--border` | `rgba(29,32,38,0.12)` |  | Hairline dividers: the field divider, stat divider, "or continue with" rules |
| `input` | `--input` | `rgba(29,32,38,0.3)` |  | Outline for fields in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#0A6A8F` |  | Focus ring (2px, offset 3px) |
| `destructive` | `--destructive` | `#C2304A` |  | Wrong password, failed payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.50:1 on destructive | Text on destructive |
| `success` | `--success` | `#1B7A4C` |  | Requirement met, lesson complete, money in |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.34:1 on success | Text on success |
| `warning` | `--warning` | `#E9B23E` |  | Streak at risk, goal behind |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 8.75:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#1379A2` `#8A919C` `#C3C8D0` `#1B7A4C` `#E9B23E` | | Series in this order; `chart-1` (Vibrant Active) is the one highlighted series, pearl grays carry the rest, green and amber mark states |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#202227` |  | Graphite canvas: the 60%, always under the bubble layer |
| `foreground` | `--foreground` | `#F1F2F4` | 14.21:1 on background | Headings and body text (Navy Ink) |
| `card` | `--card` | `#2A2D34` |  | Pillow surfaces: inputs, cards, tiles, chips, the nav pill |
| `cardForeground` | `--card-foreground` | `#F1F2F4` | 12.31:1 on card | Text on card |
| `muted` | `--muted` | `#25282E` |  | Tinted wells: the selected nav item, progress tracks, check circles |
| `mutedForeground` | `--muted-foreground` | `#B0B5BF` | 7.18:1 on muted | Placeholders, captions, meta text, unselected nav labels |
| `primary` | `--primary` | `#62C7EF` |  | Vibrant Active, the 10%: the gradient button (`--halo-1` â†’ `--halo-2`) with a glow, the selected chip and nav item, checkboxes and one key figure. One gradient button per screen. |
| `primaryForeground` | `--primary-foreground` | `#06161F` | 9.57:1 on primary | Text and icons on the blue gradient |
| `secondary` | `--secondary` | `#272A30` |  | Quiet fills: icon wells and secondary pills when the pillow is too much |
| `secondaryForeground` | `--secondary-foreground` | `#F1F2F4` | 12.84:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#31353D` |  | Hover tint on rows, pills and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#F1F2F4` | 10.98:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.09)` |  | Hairline dividers: the field divider, stat divider, "or continue with" rules |
| `input` | `--input` | `rgba(255,255,255,0.24)` |  | Outline for fields in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#6FD4FF` |  | Focus ring (2px, offset 3px) |
| `destructive` | `--destructive` | `#FF7A85` |  | Wrong password, failed payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#2A0710` | 7.37:1 on destructive | Text on destructive |
| `success` | `--success` | `#4AD394` |  | Requirement met, lesson complete, money in |
| `successForeground` | `--success-foreground` | `#03170C` | 9.75:1 on success | Text on success |
| `warning` | `--warning` | `#F2B65A` |  | Streak at risk, goal behind |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 9.32:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#64D2FF` `#8B919C` `#4A4F59` `#4AD394` `#F2B65A` | | Series in this order; `chart-1` (Vibrant Active) is the one highlighted series, pearl grays carry the rest, green and amber mark states |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--rim` | `rgba(255,255,255,0.95)` | `rgba(255,255,255,0.1)` | The 1.5px bright edge around every pillow, tile and bubble. |
| `--glass` | `rgba(248,249,250,0.8)` | `rgba(42,45,52,0.8)` | Frosted fill of pillows that float over bubbles; pair with blur(18px). |
| `--shade` | `rgba(40,44,52,0.14)` | `rgba(0,0,0,0.45)` | Neutral drop shade under pillows. |
| `--glow` | `rgba(19,121,162,0.3)` | `rgba(100,210,255,0.28)` | Halo under the gradient button and the selected chip. |
| `--halo-1` | `#1E95C4` | `#8FE3FF` | Top stop of the halo gradient and the cyan touch in 3D icons. |
| `--halo-2` | `#075C80` | `#34ABDF` | Bottom stop of the halo gradient. |
| `--brand-text` | `#0A6A8F` | `#6FD4FF` | Accent text: links, the selected nav label, one key figure. |
| `--bubble` | `#E0E2E6` | `#2A2D34` | Fill of the decorative corner bubbles. |
| `--bubble-rim` | `#B9BEC7` | `#4A505C` | Pearl rim light on the decorative bubbles. |
| `--structure` | `#1D2026` | `#F1F2F4` | Graphite slab for the toast. Never a body surface. |
| `--structure-foreground` | `#FFFFFF` | `#1D2026` | Text on structure. |
| `--structure-muted` | `#C3C8D0` | `#50555F` | Secondary text on structure. |
| `--overlay` | `rgba(29,32,38,0.3)` | `rgba(8,9,11,0.62)` | Dialog backdrop. |

## 3. Typography

Load fonts with:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" />
```

| Role | Font | Size (390px → 1440px) | Line height | Weight | Tracking | Style | Class |
|---|---|---|---|---|---|---|---|
| `display` | Plus Jakarta Sans | 40px → 56px | 1.08 | 800 | -0.03em | – | `.type-display` |
| `h1` | Plus Jakarta Sans | 32px → 40px | 1.12 | 800 | -0.025em | – | `.type-h1` |
| `h2` | Plus Jakarta Sans | 22px → 26px | 1.25 | 800 | -0.015em | – | `.type-h2` |
| `h3` | Plus Jakarta Sans | 18px → 19px | 1.35 | 700 | -0.01em | – | `.type-h3` |
| `body` | Inter | 16px | 1.55 | 400 | 0em | – | `.type-body` |
| `small` | Inter | 14px | 1.5 | 400 | 0em | – | `.type-small` |
| `label` | Inter | 12px | 1.4 | 600 | 0.28em | uppercase | `.type-label` |
| `mono` | System mono (SF Mono / Cascadia) | 13px | 1.5 | 400 | 0em | – | `.type-mono` |
| `figure` | Plus Jakarta Sans | 32px → 40px | 1.1 | 800 | -0.02em | – | `.type-figure` |

- Plus Jakarta Sans 800 sets headlines and figures with tight tracking; Inter sets everything you read.
- The `label` role is the spaced capital: 12px, 600, 0.28em tracking. Use it for subtitles ("Sign in to continue"), dividers and taglines, never for sentences longer than six words.
- Buttons use Plus Jakarta Sans 700 at 18px on the primary, 16px elsewhere.
- Money and percentages use tabular figures.

## 4. Spacing & layout

Spacing is a 4px scale. Use these steps only (`--space-N` = N × 4px):

| Token | `--space-1` | `--space-2` | `--space-3` | `--space-4` | `--space-5` | `--space-6` | `--space-8` | `--space-10` | `--space-14` | `--space-20` |
|---|---|---|---|---|---|---|---|---|---|---|
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 56 | 80 |

- Mobile-first. Auth screens are one centered column up to 440px; app screens use a 1120px container with a 12-column grid on desktop.
- Pillows breathe: 16-20px between stacked fields, 24px between cards, 24px card padding.
- The nav pill floats 16px above the bottom edge, centered, up to 520px wide, on every viewport.
- Bubbles are a fixed decorative layer behind everything (`z-index: -1`); content never depends on them.
- z-index contract: bubbles -1, content 0, nav pill 100, overlay 200, dialog 300, toast 500. No horizontal overflow at any width.

## 5. Shape & elevation

| Radius | Value | Use |
|---|---|---|
| `--radius-sm` | 14px | checkboxes, icon squares in list rows, small badges |
| `--radius-md` | 22px | inputs, cards, list rows, square icon buttons |
| `--radius-lg` | 28px | course tiles, the stat card and the nav pill |
| `--radius-xl` | 44px | the app icon tile and dialogs |
| `--radius-full` | 9999px | buttons, chips, avatars, arrow badges and progress tracks |

| Shadow | Mode | Value |
|---|---|---|
| `--shadow-sm` | light | `0 4px 12px rgba(40,44,52,0.1), inset 0 1px 0 rgba(255,255,255,0.95)` |
| `--shadow-md` | light | `0 12px 28px rgba(40,44,52,0.14), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 8px rgba(90,96,108,0.08)` |
| `--shadow-lg` | light | `0 24px 56px rgba(40,44,52,0.2), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -6px 16px rgba(90,96,108,0.1)` |
| `--shadow-sm` | dark | `0 4px 12px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.07)` |
| `--shadow-md` | dark | `0 12px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -3px 8px rgba(0,0,0,0.2)` |
| `--shadow-lg` | dark | `0 24px 56px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -6px 16px rgba(0,0,0,0.24)` |

Every shadow token mixes a neutral drop shade with inner highlights: `inset 0 1px 0` for the bright top edge and a soft inset at the bottom for the pillow curve. The gradient button adds `0 10px 24px var(--glow)`. Pressed states sink 1px and drop to `--shadow-sm`.

## 6. Motion

**Soft and buoyant.** Pillows respond quickly: a press sinks them 1px in 100ms, hover and glow change in 180ms, screens and the nav pill selection change in 260ms, dialogs rise 12px and fade over 420ms. No bounces.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | press: pillows sink 1px and lose part of their shade |
| `--duration-fast` | 180ms | hover, focus, color and glow changes |
| `--duration-base` | 260ms | screen changes, the nav pill selection and progress fills |
| `--duration-slow` | 420ms | dialogs and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |

- Reveal (`.reveal` → `.reveal.is-in`): rise 12px and fade over `--duration-slow`, 70ms stagger.
- The arrow badge on the primary button moves 3px right on hover.
- `prefers-reduced-motion: reduce` → no rise, no badge nudge, instant presses.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Bubbles

```html
<div class="bubbles" aria-hidden="true"><span></span><span></span><span></span><span></span></div>  <!-- first child of <body>: rimmed spheres drifting off the corners -->
```

```css
.bubbles {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background: radial-gradient(80% 60% at 50% 0%, color-mix(in oklab, var(--card) 70%, transparent), transparent 70%), var(--background);
}
.bubbles span {
  --rx: -16px;
  --ry: -16px;
  position: absolute;
  border-radius: var(--radius-full);
  background: radial-gradient(circle at 35% 30%, color-mix(in oklab, var(--bubble) 55%, var(--card)), var(--bubble) 70%);
  border: 1.5px solid var(--rim);
  box-shadow: inset var(--rx) var(--ry) 26px -6px var(--bubble-rim), 0 24px 60px var(--shade);
}
.bubbles span:nth-child(1) {
  top: -220px;
  left: -200px;
  width: 460px;
  height: 460px;
}
.bubbles span:nth-child(2) {
  --rx: 16px;
  --ry: 6px;
  top: 20%;
  right: -120px;
  width: 240px;
  height: 240px;
}
.bubbles span:nth-child(3) {
  --rx: -16px;
  --ry: 16px;
  bottom: -170px;
  left: -130px;
  width: 300px;
  height: 300px;
}
.bubbles span:nth-child(4) {
  --rx: 16px;
  --ry: 16px;
  right: -160px;
  bottom: -190px;
  width: 400px;
  height: 400px;
}
@media (max-width: 640px) {
  .bubbles span:nth-child(1) { top: -170px; left: -170px; width: 300px; height: 300px; }
  .bubbles span:nth-child(2) { right: -90px; width: 150px; height: 150px; }
  .bubbles span:nth-child(3) { bottom: -130px; left: -110px; width: 200px; height: 200px; }
  .bubbles span:nth-child(4) { right: -130px; bottom: -150px; width: 260px; height: 260px; }
}
```

### Icon

```html
<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-user" /></svg>  <!-- Lucide paths · icon-sm · icon-lg -->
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
  width: 28px;
  height: 28px;
}
```

### Pillow

```html
<div class="pillow">…</div>  <!-- the base surface; pillow-sm for small controls, pillow-lg for hero surfaces -->
```

```css
.pillow,
.pillow-sm,
.pillow-lg {
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--card-foreground);
  border: 1.5px solid var(--rim);
}
.pillow {
  box-shadow: var(--shadow-md);
}
.pillow-sm {
  box-shadow: var(--shadow-sm);
}
.pillow-lg {
  box-shadow: var(--shadow-lg);
}
```

### App tile

```html
<span class="app-tile"><svg class="app-tile-art" viewBox="0 0 100 100">…</svg></span>  <!-- the glossy app icon on a large pillow; app-tile-sm in headers -->
```

```css
.app-tile {
  display: grid;
  place-items: center;
  flex: none;
  width: 180px;
  height: 180px;
  border-radius: var(--radius-xl);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  border: 1.5px solid var(--rim);
  box-shadow: var(--shadow-lg);
}
.app-tile-art {
  width: 62%;
  height: 62%;
  filter: drop-shadow(0 8px 14px var(--shade));
}
.app-tile-sm {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}
```

### Card

```html
<section class="card"><header class="card-header"><h2 class="card-title">Continue learning</h2></header>…</section>
```

```css
.card {
  position: relative;
  min-width: 0;
  padding: 24px;
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--card-foreground);
  border: 1.5px solid var(--rim);
  box-shadow: var(--shadow-md);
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
  font-family: var(--font-display);
  font-size: var(--type-h3-size);
  line-height: var(--type-h3-leading);
  font-weight: var(--type-h3-weight);
  letter-spacing: var(--type-h3-tracking);
}
.card-sub {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--muted-foreground);
}
```

### Spaced capitals

```html
<p class="spaced">Sign in to continue</p>  <!-- subtitles, dividers and taglines -->
```

```css
.spaced {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--type-label-size);
  line-height: var(--type-label-leading);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  color: var(--muted-foreground);
}
```

### Button

```html
<button class="btn btn-primary btn-block">Login<span class="btn-badge"><svg class="icon">…</svg></span></button>  <!-- btn (pillow) · btn-primary (glowing gradient) · btn-ghost · btn-sm · btn-block -->
```

```css
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 56px;
  padding: 0 26px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: transform var(--duration-instant) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), filter var(--duration-fast) var(--ease-standard);
}
.btn:hover:not(:disabled) {
  color: var(--brand-text);
}
.btn:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow: 0 2px 6px var(--shade);
}
.btn-primary {
  height: 60px;
  padding: 0 64px;
  border-color: color-mix(in oklab, var(--halo-1) 55%, white);
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  color: var(--primary-foreground);
  box-shadow: 0 10px 24px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -4px 10px rgba(10, 30, 120, 0.25);
  font-size: 18px;
}
.btn-primary:hover:not(:disabled) {
  color: var(--primary-foreground);
  filter: brightness(1.05);
  box-shadow: 0 14px 30px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -4px 10px rgba(10, 30, 120, 0.25);
}
.btn-primary:active:not(:disabled) {
  box-shadow: 0 4px 12px var(--glow), inset 0 2px 8px rgba(10, 30, 120, 0.35);
}
.btn-badge {
  position: absolute;
  top: 50%;
  right: 9px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.16);
  transform: translateY(-50%);
  transition: transform var(--duration-fast) var(--ease-out);
}
.btn-primary:hover .btn-badge {
  transform: translate(3px, -50%);
}
.btn-ghost {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: var(--muted-foreground);
}
.btn-ghost:hover:not(:disabled) {
  background: var(--accent);
  color: var(--foreground);
}
.btn-sm {
  height: 44px;
  padding: 0 18px;
  font-size: 15px;
}
.btn-primary.btn-sm {
  padding: 0 22px;
  font-size: 15px;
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
@media (prefers-reduced-motion: reduce) {
  .btn-primary:hover .btn-badge {
    transform: translateY(-50%);
  }
}
```

### Square button

```html
<button class="btn-square" aria-label="Settings"><svg class="icon">…</svg></button>  <!-- theme toggle, settings, sign-in options (btn-square-lg) -->
```

```css
.btn-square {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 1.5px solid var(--rim);
  border-radius: 18px;
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: transform var(--duration-instant) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.btn-square:hover {
  color: var(--brand-text);
}
.btn-square:active {
  transform: translateY(1px);
  box-shadow: var(--shadow-sm);
}
.btn-square:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.btn-square-lg {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-md);
}
.btn-square-lg svg {
  width: 32px;
  height: 32px;
}
```

### Field group

```html
<label class="field-group"><svg class="icon">…</svg><span class="field-divider"></span><input placeholder="Username or Email" /><button class="field-action" type="button" aria-label="Show password">…</button></label>  <!-- aria-invalid on the input marks the group -->
```

```css
.field-group {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 60px;
  padding: 0 18px 0 20px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--muted-foreground);
  box-shadow: var(--shadow-sm);
  cursor: text;
  transition: box-shadow var(--duration-fast) var(--ease-standard);
}
.field-group:focus-within {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.field-group:has([aria-invalid="true"]) {
  border-color: var(--destructive);
}
.field-group input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: 16px;
  outline: none;
}
.field-group input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.field-divider {
  flex: none;
  width: 1.5px;
  height: 24px;
  border-radius: 1px;
  background: var(--border);
}
.field-action {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
}
.field-action:hover {
  color: var(--foreground);
}
.field-action:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 1px;
}
.field-error {
  font-size: 13px;
  font-weight: 600;
  color: var(--destructive);
}
.field-hint {
  font-size: 13px;
  color: var(--muted-foreground);
}
```

### Checkbox

```html
<label class="checkbox"><input type="checkbox" checked /><span class="checkbox-box"></span>Remember me</label>  <!-- gradient square with a white check when on -->
```

```css
.checkbox {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
}
.checkbox input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}
.checkbox-box {
  position: relative;
  flex: none;
  width: 28px;
  height: 28px;
  border: 1.5px solid var(--rim);
  border-radius: 9px;
  background: var(--muted);
  box-shadow: inset 0 2px 4px var(--shade);
  transition: background-color var(--duration-fast) var(--ease-standard);
}
.checkbox input:checked + .checkbox-box {
  border-color: color-mix(in oklab, var(--halo-1) 55%, white);
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  box-shadow: 0 4px 10px var(--glow);
}
.checkbox input:checked + .checkbox-box::after {
  content: "";
  position: absolute;
  top: 5px;
  left: 9px;
  width: 7px;
  height: 12px;
  border-right: 2.5px solid var(--primary-foreground);
  border-bottom: 2.5px solid var(--primary-foreground);
  transform: rotate(45deg);
}
.checkbox input:focus-visible + .checkbox-box {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Checklist

```html
<ul class="checklist"><li data-met="true"><span class="check"><svg class="icon">…</svg></span>At least 8 characters</li></ul>  <!-- password rules and onboarding steps -->
```

```css
.checklist {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.checklist li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15px;
  font-weight: 500;
  color: var(--foreground);
}
.check {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--brand-text);
  box-shadow: var(--shadow-sm);
  transition: opacity var(--duration-fast) var(--ease-standard);
}
.check .icon {
  width: 15px;
  height: 15px;
  stroke-width: 2.5;
}
.checklist li[data-met="false"] {
  color: var(--muted-foreground);
}
.checklist li[data-met="false"] .check {
  color: var(--muted-foreground);
  opacity: 0.55;
}
```

### Chip

```html
<button class="chip" aria-pressed="true">All</button>  <!-- pillow; the selected chip becomes the glowing gradient -->
```

```css
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 48px;
  padding: 0 26px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--muted-foreground);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.chip:hover {
  color: var(--foreground);
}
.chip[aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--halo-1) 55%, white);
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  color: var(--primary-foreground);
  box-shadow: 0 8px 18px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}
.chip:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Switch

```html
<label class="switch"><input type="checkbox" role="switch" checked /><span class="switch-track"></span>Daily reminder</label>
```

```css
.switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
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
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 0 2px 5px var(--shade);
  transition: background-color var(--duration-base) var(--ease-standard);
}
.switch-track::after {
  content: "";
  position: absolute;
  top: 2.5px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  background: #FFFFFF;
  box-shadow: 0 2px 6px var(--shade);
  transition: transform var(--duration-base) var(--ease-out);
}
.switch input:checked + .switch-track {
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  box-shadow: 0 4px 12px var(--glow);
}
.switch input:checked + .switch-track::after {
  transform: translateX(23px);
}
.switch input:focus-visible + .switch-track {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
```

### Course tile

```html
<a class="tile" href="…"><svg class="tile-art" viewBox="0 0 160 110">…</svg><span class="tile-foot"><b class="tile-title">Budget basics</b><span class="arrow-badge">…</span></span></a>  <!-- a pillow with a glossy 3D illustration -->
```

```css
.tile {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  gap: 14px;
  min-width: 0;
  padding: 20px 20px 18px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  text-decoration: none;
  cursor: pointer;
  transition: transform var(--duration-instant) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard);
}
.tile:hover {
  box-shadow: var(--shadow-lg);
}
.tile:active {
  transform: translateY(1px);
}
.tile:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.tile-art {
  justify-self: center;
  width: 100%;
  max-width: 180px;
  height: auto;
  filter: drop-shadow(0 10px 14px var(--shade));
}
.tile-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.tile-title {
  min-width: 0;
  overflow: hidden;
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.arrow-badge {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
}
.arrow-badge .icon {
  width: 18px;
  height: 18px;
  stroke-width: 2.25;
}
```

### List row

```html
<a class="list-row" href="…"><span class="icon-square">…</span><span><b class="list-row-title">Investing fundamentals</b><span class="list-row-meta">Continue · 62% complete</span></span><svg class="icon">…</svg></a>
```

```css
.list {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.list-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 16px 18px 16px 16px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  text-decoration: none;
  transition: box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-instant) var(--ease-standard);
}
a.list-row:hover {
  box-shadow: var(--shadow-lg);
}
a.list-row:active {
  transform: translateY(1px);
}
a.list-row:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 3px;
}
.list-row > .icon {
  color: var(--muted-foreground);
}
.list-row-title {
  display: block;
  overflow: hidden;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.list-row-meta {
  display: block;
  overflow: hidden;
  margin-top: 2px;
  font-size: 15px;
  font-weight: 500;
  color: var(--muted-foreground);
  text-overflow: ellipsis;
  white-space: nowrap;
}
.icon-square {
  display: grid;
  place-items: center;
  flex: none;
  width: 56px;
  height: 56px;
  border: 1.5px solid var(--rim);
  border-radius: 16px;
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 92%, var(--foreground)), var(--muted));
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
}
.icon-square .icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
}
.icon-well {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border: 1.5px solid var(--rim);
  border-radius: 14px;
  background: var(--muted);
  color: var(--foreground);
  box-shadow: var(--shadow-sm);
}
```

### Stat group

```html
<div class="stat-group"><div class="stat"><svg class="icon">…</svg><div><b class="stat-value">12</b><span class="stat-label">Courses</span></div></div>…</div>  <!-- one pillow, hairline between stats -->
```

```css
.stat-group {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  padding: 20px 8px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  box-shadow: var(--shadow-md);
}
.stat {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-width: 0;
  padding: 0 12px;
}
.stat + .stat {
  border-left: 1.5px solid var(--border);
}
.stat > .icon {
  width: 34px;
  height: 34px;
  stroke-width: 1.6;
}
.stat-value {
  display: block;
  font-family: var(--font-figure);
  font-size: var(--type-h1-size);
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.stat-label {
  display: block;
  margin-top: 4px;
  font-size: 16px;
  font-weight: 500;
  color: var(--muted-foreground);
}
```

### Progress

```html
<div class="progress" role="progressbar" aria-valuenow="60" style="--value: 60%"><span class="progress-fill"></span></div>  <!-- tinted track, gradient fill -->
```

```css
.progress {
  height: 12px;
  overflow: hidden;
  border-radius: var(--radius-full);
  background: var(--muted);
  box-shadow: inset 0 1px 3px var(--shade);
}
.progress-fill {
  display: block;
  width: var(--value, 0%);
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--halo-2), var(--halo-1));
  box-shadow: 0 0 10px var(--glow);
  transition: width var(--duration-base) var(--ease-out);
}
```

### Ring

```html
<svg class="ring" viewBox="0 0 120 120" style="--value: 70"><circle class="ring-track" cx="60" cy="60" r="50" /><circle class="ring-fill" cx="60" cy="60" r="50" pathLength="100" /></svg>
```

```css
.ring {
  width: 96px;
  height: 96px;
  transform: rotate(-90deg);
}
.ring circle {
  fill: none;
  stroke-width: 12;
}
.ring-track {
  stroke: var(--muted);
}
.ring-fill {
  stroke: var(--primary);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--value, 0));
  filter: drop-shadow(0 2px 4px var(--glow));
  transition: stroke-dashoffset var(--duration-slow) var(--ease-out);
}
```

### Badge

```html
<span class="badge" data-tone="success">On track</span>  <!-- a small pillow with a status dot; tones: neutral (default) · primary · success · warning · destructive -->
```

```css
.badge {
  --tone: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 30px;
  padding: 0 12px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: var(--muted);
  color: var(--foreground);
  font-size: 13px;
  font-weight: 600;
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

### Avatar

```html
<span class="avatar">AM</span>  <!-- white-rimmed circle with a tinted face; avatar-xl on the profile -->
```

```css
.avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 56px;
  height: 56px;
  border: 3px solid var(--rim);
  border-radius: var(--radius-full);
  background: radial-gradient(circle at 35% 30%, var(--card), var(--bubble) 75%);
  color: var(--foreground);
  box-shadow: var(--shadow-md);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
  text-decoration: none;
}
.avatar-xl {
  width: 168px;
  height: 168px;
  border-width: 5px;
  font-size: 56px;
  box-shadow: var(--shadow-lg);
}
```

### Nav pill

```html
<nav class="nav-pill"><a class="nav-pill-item" href="#home" aria-current="page"><svg class="icon">…</svg>Home</a>…</nav>  <!-- floats at the bottom; the current item sits in a tinted well -->
```

```css
.nav-pill {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 6px;
  padding: 8px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-lg);
  background: var(--glass);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
}
.nav-pill-item {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 8px;
  border: 1.5px solid transparent;
  border-radius: 22px;
  color: var(--muted-foreground);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color var(--duration-base) var(--ease-standard), color var(--duration-fast) var(--ease-standard);
}
.nav-pill-item .icon {
  width: 26px;
  height: 26px;
}
.nav-pill-item:hover {
  color: var(--foreground);
}
.nav-pill-item[aria-current="page"] {
  border-color: var(--rim);
  background: var(--muted);
  color: var(--brand-text);
  box-shadow: inset 0 1px 3px var(--shade);
}
.nav-pill-item[aria-current="page"] .icon {
  fill: currentColor;
}
.nav-pill-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Divider label

```html
<p class="divider-label">Or continue with</p>  <!-- spaced capitals between two hairlines -->
```

```css
.divider-label {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
  font-size: var(--type-label-size);
  font-weight: var(--type-label-weight);
  letter-spacing: var(--type-label-tracking);
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--muted-foreground);
}
.divider-label::before,
.divider-label::after {
  content: "";
  flex: 1;
  height: 1.5px;
  background: color-mix(in oklab, var(--bubble-rim) 55%, transparent);
}
```

### Amount

```html
<span class="amount">$2,480<span class="amount-minor">.00</span></span>  <!-- amount-in for money in -->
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
  color: var(--muted-foreground);
}
.amount-in {
  color: var(--success);
}
```

### Alert

```html
<div class="alert" data-tone="success" role="status"><span class="alert-icon">…</span><div class="alert-body"><b>Password saved</b><span>…</span></div></div>
```

```css
.alert {
  --tone: var(--primary);
  --tone-foreground: var(--primary-foreground);
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, color-mix(in oklab, var(--card) 80%, var(--rim)), var(--card));
  box-shadow: var(--shadow-sm);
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
  border-radius: 12px;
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
  font-family: var(--font-display);
  font-weight: 700;
}
.alert-body span {
  font-size: 14px;
  color: var(--muted-foreground);
}
```

### Skeleton

```html
<span class="skeleton" style="width: 60%; height: 14px"></span>
```

```css
.skeleton {
  display: block;
  border-radius: var(--radius-full);
  background: linear-gradient(100deg, var(--muted) 30%, var(--card) 50%, var(--muted) 70%) 0 0 / 220% 100%;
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
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-xl);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(24px) saturate(140%);
  -webkit-backdrop-filter: blur(24px) saturate(140%);
  transform: translateY(12px);
  transition: transform var(--duration-slow) var(--ease-out);
}
.dialog-overlay.is-open .dialog {
  transform: none;
}
```

### Toast

```html
<div class="toast" role="status" aria-live="polite">Lesson saved</div>  <!-- a graphite pill above the nav; add is-in to show -->
```

```css
.toast {
  position: fixed;
  bottom: 120px;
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
  box-shadow: var(--shadow-lg);
  font-weight: 600;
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
<a class="link" href="…">Forgot password?</a>
```

```css
.link {
  color: var(--brand-text);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--brand-text) 30%, transparent);
  text-decoration-thickness: 1.5px;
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

**Money.** Plus Jakarta Sans tabular figures with two decimals ("$1,240.00 left of $2,800.00"). One key figure per screen may use `--brand-text`.

**Charts.** One highlighted series in Vibrant Active; the rest in pearl grays on graphite tracks.

**Imagery.** Glossy 3D icons in pearl and graphite with a single cyan detail, inside pillow tiles. No photos.

**Icons.** Lucide at 22-24px, 1.75px stroke in foreground or muted text; the selected nav icon turns `--brand-text`.

## 9. Do / Don't

**Do**

- Keep every surface neutral and let one cyan detail lead
- Give every surface the full pillow: rim, inner shade and drop shade
- Use one glowing gradient button per screen, with the arrow badge
- Set subtitles and taglines in spaced capitals
- Keep the decorative bubbles in the corners, away from text

**Don't**

- Don't tint pillows, rims or bubbles cyan
- Don't use more than one cyan figure per screen
- Don't put white text on the cyan gradient in dark mode
- Don't place body copy in spaced capitals
- Don't let bubbles sit behind text or controls on mobile

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Halo Dusk, tokens.css
 * Local design library: designs/halo-dusk
 * Dusk edition of Halo Soft, based on Halo Soft, in a Spatial Relief palette (https://dribbble.com/tags/neumorphism).
 * shadcn/ui-compatible variables. Light on :root, dark on .dark.
 * MIT License. Credits and third-party licenses: THIRD_PARTY_NOTICES.md (shipped with this design).
 * Default mode: dark.
 */
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&display=swap");

:root {
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace;
  --font-figure: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --type-display-size: clamp(40px, 34.06px + 1.524vw, 56px);
  --type-display-leading: 1.08;
  --type-display-weight: 800;
  --type-display-tracking: -0.03em;
  --type-h1-size: clamp(32px, 29.03px + 0.762vw, 40px);
  --type-h1-leading: 1.12;
  --type-h1-weight: 800;
  --type-h1-tracking: -0.025em;
  --type-h2-size: clamp(22px, 20.51px + 0.381vw, 26px);
  --type-h2-leading: 1.25;
  --type-h2-weight: 800;
  --type-h2-tracking: -0.015em;
  --type-h3-size: clamp(18px, 17.63px + 0.095vw, 19px);
  --type-h3-leading: 1.35;
  --type-h3-weight: 700;
  --type-h3-tracking: -0.01em;
  --type-body-size: 16px;
  --type-body-leading: 1.55;
  --type-body-weight: 400;
  --type-body-tracking: 0em;
  --type-small-size: 14px;
  --type-small-leading: 1.5;
  --type-small-weight: 400;
  --type-small-tracking: 0em;
  --type-label-size: 12px;
  --type-label-leading: 1.4;
  --type-label-weight: 600;
  --type-label-tracking: 0.28em;
  --type-mono-size: 13px;
  --type-mono-leading: 1.5;
  --type-mono-weight: 400;
  --type-mono-tracking: 0em;
  --type-figure-size: clamp(32px, 29.03px + 0.762vw, 40px);
  --type-figure-leading: 1.1;
  --type-figure-weight: 800;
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
  --radius: 22px;
  --radius-sm: 14px;
  --radius-md: 22px;
  --radius-lg: 28px;
  --radius-xl: 44px;
  --radius-full: 9999px;
  --duration-instant: 100ms;
  --duration-fast: 180ms;
  --duration-base: 260ms;
  --duration-slow: 420ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --reveal-distance: 12px;
  --reveal-stagger: 70ms;
  --container-max: 1120px;
  --gutter: 24px;
  --section-y: 72px;
  --section-y-mobile: 40px;
  --measure: 60ch;
  --background: #ECEDEF;
  --foreground: #1D2026;
  --card: #F6F7F8;
  --card-foreground: #1D2026;
  --muted: #E2E4E8;
  --muted-foreground: #50555F;
  --primary: #1379A2;
  --primary-foreground: #FFFFFF;
  --secondary: #E7E9EC;
  --secondary-foreground: #1D2026;
  --accent: #E4E6EA;
  --accent-foreground: #1D2026;
  --border: rgba(29,32,38,0.12);
  --input: rgba(29,32,38,0.3);
  --ring: #0A6A8F;
  --destructive: #C2304A;
  --destructive-foreground: #FFFFFF;
  --success: #1B7A4C;
  --success-foreground: #FFFFFF;
  --warning: #E9B23E;
  --warning-foreground: #2A1A00;
  --chart-1: #1379A2;
  --chart-2: #8A919C;
  --chart-3: #C3C8D0;
  --chart-4: #1B7A4C;
  --chart-5: #E9B23E;
  --shadow-sm: 0 4px 12px rgba(40,44,52,0.1), inset 0 1px 0 rgba(255,255,255,0.95);
  --shadow-md: 0 12px 28px rgba(40,44,52,0.14), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -3px 8px rgba(90,96,108,0.08);
  --shadow-lg: 0 24px 56px rgba(40,44,52,0.2), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -6px 16px rgba(90,96,108,0.1);
  --rim: rgba(255,255,255,0.95);
  --glass: rgba(248,249,250,0.8);
  --shade: rgba(40,44,52,0.14);
  --glow: rgba(19,121,162,0.3);
  --halo-1: #1E95C4;
  --halo-2: #075C80;
  --brand-text: #0A6A8F;
  --bubble: #E0E2E6;
  --bubble-rim: #B9BEC7;
  --structure: #1D2026;
  --structure-foreground: #FFFFFF;
  --structure-muted: #C3C8D0;
  --overlay: rgba(29,32,38,0.3);
}

.dark {
  --background: #202227;
  --foreground: #F1F2F4;
  --card: #2A2D34;
  --card-foreground: #F1F2F4;
  --muted: #25282E;
  --muted-foreground: #B0B5BF;
  --primary: #62C7EF;
  --primary-foreground: #06161F;
  --secondary: #272A30;
  --secondary-foreground: #F1F2F4;
  --accent: #31353D;
  --accent-foreground: #F1F2F4;
  --border: rgba(255,255,255,0.09);
  --input: rgba(255,255,255,0.24);
  --ring: #6FD4FF;
  --destructive: #FF7A85;
  --destructive-foreground: #2A0710;
  --success: #4AD394;
  --success-foreground: #03170C;
  --warning: #F2B65A;
  --warning-foreground: #2A1A00;
  --chart-1: #64D2FF;
  --chart-2: #8B919C;
  --chart-3: #4A4F59;
  --chart-4: #4AD394;
  --chart-5: #F2B65A;
  --shadow-sm: 0 4px 12px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.07);
  --shadow-md: 0 12px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08), inset 0 -3px 8px rgba(0,0,0,0.2);
  --shadow-lg: 0 24px 56px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.09), inset 0 -6px 16px rgba(0,0,0,0.24);
  --rim: rgba(255,255,255,0.1);
  --glass: rgba(42,45,52,0.8);
  --shade: rgba(0,0,0,0.45);
  --glow: rgba(100,210,255,0.28);
  --halo-1: #8FE3FF;
  --halo-2: #34ABDF;
  --brand-text: #6FD4FF;
  --bubble: #2A2D34;
  --bubble-rim: #4A505C;
  --structure: #F1F2F4;
  --structure-foreground: #1D2026;
  --structure-muted: #50555F;
  --overlay: rgba(8,9,11,0.62);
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
