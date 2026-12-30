---
name: "Halo Spatial"
slug: "halo-spatial"
schema: "freedesignmd/v2"
description: "Halo Soft inside the Spatial UI structure: frosted pillows with a bright rim, the glowing gradient button and heavy headlines float as glass windows over a night landscape, with ornaments outside the window, light that follows the pointer and a slight tilt toward it. It wears the Spatial UI palette: night sky, white glass and Vibrant Active cyan as the only accent."
family: "Halo Soft"
edition: "Spatial"
based_on: "Halo Soft with Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted"
based_on_url: "https://designmd.app/library/spatial-ui-visionos"
aesthetic: "glass"
industry: "finance"
tags: ["money lessons", "savings", "spatial", "visionos", "soft glass", "gaze", "dark"]
default_mode: "dark"
created: "2026-12-21"
order: 2
demo: "Orbit, money lessons in floating windows"
i18n:
  es:
    description: "Halo Soft dentro de la estructura de Spatial UI: las almohadas esmeriladas con borde brillante, el botÃ³n con degradado que resplandece y los titulares muy gruesos flotan como ventanas de cristal sobre un paisaje nocturno, con ornamentos fuera de la ventana, luz que sigue al puntero y una ligera inclinaciÃ³n hacia Ã©l. Usa la paleta de Spatial UI: cielo nocturno, cristal blanco y el cian Vibrant Active como Ãºnico acento."
    demo: "Orbit, lecciones de dinero en ventanas flotantes"
palette:
  - { role: dominant, share: 60, name: "Environment", hex: "#0B1220" }
  - { role: secondary, share: 30, name: "Frosted Glass", hex: "#FFFFFF" }
  - { role: accent, share: 10, name: "Vibrant Active", hex: "#64D2FF" }
fonts:
  display: "Plus Jakarta Sans"
  body: "Inter"
  mono: "System mono (SF Mono / Cascadia)"
  figure: "Plus Jakarta Sans"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
colors:
  light:
    background: "#DCE3EC"
    foreground: "#1C1C1E"
    card: "#F7F9FC"
    cardForeground: "#1C1C1E"
    muted: "#E4E9F0"
    mutedForeground: "#4E5560"
    primary: "#156FDC"
    primaryForeground: "#FFFFFF"
    secondary: "#EBEFF5"
    secondaryForeground: "#1C1C1E"
    accent: "#E1E7EF"
    accentForeground: "#1C1C1E"
    border: "rgba(28,28,30,0.12)"
    input: "rgba(28,28,30,0.3)"
    ring: "#0071E3"
    destructive: "#C9302C"
    destructiveForeground: "#FFFFFF"
    success: "#1E7B34"
    successForeground: "#FFFFFF"
    warning: "#FFCC00"
    warningForeground: "#1C1C1E"
  dark:
    background: "#0B1220"
    foreground: "#F5F7FA"
    card: "#1C2433"
    cardForeground: "#F5F7FA"
    muted: "#222B3C"
    mutedForeground: "#C5CBD5"
    primary: "#5DC4F0"
    primaryForeground: "#04121F"
    secondary: "#1E2738"
    secondaryForeground: "#F5F7FA"
    accent: "#263044"
    accentForeground: "#F5F7FA"
    border: "rgba(255,255,255,0.12)"
    input: "rgba(255,255,255,0.26)"
    ring: "#64D2FF"
    destructive: "#FF6961"
    destructiveForeground: "#2A0707"
    success: "#32D74B"
    successForeground: "#03170C"
    warning: "#FFD60A"
    warningForeground: "#2A1A00"
chart:
  light: ["#0071E3", "#5AA9F5", "#A8CCF5", "#1E7B34", "#FFCC00"]
  dark: ["#64D2FF", "#3A8FC2", "#2A4A66", "#32D74B", "#FFD60A"]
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
    sm: "0 4px 12px rgba(30,45,70,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"
    md: "0 12px 28px rgba(30,45,70,0.16), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -3px 8px rgba(90,110,140,0.1)"
    lg: "0 40px 100px -30px rgba(20,30,60,0.45), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -6px 16px rgba(90,110,140,0.12)"
  dark:
    sm: "0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)"
    md: "0 12px 28px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -3px 8px rgba(0,0,0,0.2)"
    lg: "0 50px 120px -30px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -6px 16px rgba(0,0,0,0.24)"
motion:
  duration_ms: { instant: 100, fast: 180, base: 280, slow: 480 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)", spring: "cubic-bezier(0.34, 1.25, 0.64, 1)" }
  reveal: { distance_px: 16, stagger_ms: 70 }
layout: { max_width: 1320, columns: 12, gutter: 24, section_y: 72, section_y_mobile: 40, measure: "60ch" }
extras:
  rim: { light: "rgba(255,255,255,0.9)", dark: "rgba(255,255,255,0.18)" }
  glass: { light: "rgba(255,255,255,0.72)", dark: "rgba(40,50,70,0.55)" }
  shade: { light: "rgba(30,45,70,0.16)", dark: "rgba(0,0,0,0.42)" }
  glow: { light: "rgba(21,111,220,0.36)", dark: "rgba(100,210,255,0.32)" }
  halo-1: { light: "#2A86F5", dark: "#8ADFFF" }
  halo-2: { light: "#0057C2", dark: "#2FA8E0" }
  brand-text: { light: "#0058B3", dark: "#64D2FF" }
  gaze-light: { light: "rgba(255,255,255,0.75)", dark: "rgba(255,255,255,0.12)" }
  env-sky: { light: "#9FB7D4", dark: "#0B1220" }
  env-horizon: { light: "#E9D9C8", dark: "#22324F" }
  env-ground: { light: "#7D8C8A", dark: "#070B12" }
  structure: { light: "#1C1C1E", dark: "#F5F7FA" }
  structure-foreground: { light: "#FFFFFF", dark: "#1C1C1E" }
  structure-muted: { light: "#C5CBD5", dark: "#4E5560" }
  overlay: { light: "rgba(20,30,50,0.32)", dark: "rgba(2,5,12,0.62)" }
---

# Halo Spatial, DESIGN.md

> Halo Soft inside the Spatial UI structure: frosted pillows with a bright rim, the glowing gradient button and heavy headlines float as glass windows over a night landscape, with ornaments outside the window, light that follows the pointer and a slight tilt toward it. It wears the Spatial UI palette: night sky, white glass and Vibrant Active cyan as the only accent.

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/halo-spatial/` into your project. Load `tokens.css` first, then `components.css`; section 7 is the same CSS, rule for rule.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **dark**: keep `class="dark"` on `<html>`; light mode is `:root` without it (both modes are fully specified). Use semantic names only (`bg-primary`, `text-muted-foreground`, `.btn-primary`, `var(--radius-lg)`); if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

Halo Spatial puts the Halo Soft pillows in a Spatial UI room. The page is an environment, a night sky (`#0B1220`) with a horizon glow and dark ridges, and the content lives in frosted glass windows with a bright 1.5px rim, a grabber under each one and ornaments floating outside them. Inside a window everything is a Halo pillow: rimmed fields with a divider, the glowing gradient button with its arrow badge, spaced capitals and heavy Plus Jakarta Sans headlines. The accent is Spatial UI's Vibrant Active cyan, and the room reacts: light follows the pointer across pillows and windows tilt up to 3Â° toward it.

**At a glance**

- Aesthetic: Glass & gradient · Industry: Finance (savings goals and money lessons) · Default mode: dark
- Edition: Spatial, “Halo pillows floating in a room” · Based on Halo Soft with [Spatial UI (VisionOS)](https://designmd.app/library/spatial-ui-visionos) by designmd.app ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), adapted
- Type: Plus Jakarta Sans (display) · Inter (body) · System mono (SF Mono / Cascadia) (mono) · Plus Jakarta Sans (figures)
- 60-30-10: Environment `#0B1220` · Frosted Glass `#FFFFFF` · Vibrant Active `#64D2FF`
- Brand color (`primary`): `#156FDC` light · `#5DC4F0` dark, on primary, text is `#FFFFFF` / `#04121F`
- Corners: 14px / 22px / 28px / 44px · Container 1320px · Base motion 280ms
- Demo: Orbit, money lessons in floating windows

**Signature moves**

- An environment (sky, horizon glow, ridges) is always behind the content; there is no flat page.
- Windows are frosted glass with a 1.5px rim, a deep float shadow and a grabber bar below.
- Navigation is an ornament outside the window: vertical on desktop, a bottom pill on mobile.
- Inside windows everything is a Halo pillow; one glowing gradient button per window, with the arrow badge.
- Gaze light follows the pointer over pillows and windows tilt up to 3Â° toward it.

## 2. Color

Roles follow shadcn/ui naming, so `primary` is always the main-action color and `foreground` is always body text. Every text pair below is WCAG AA (≥ 4.5:1) in both modes.

### The 60-30-10 split

| Share | Color | Value | Carried by | Where it goes |
|---|---|---|---|---|
| 60% | Environment | `#0B1220` | `background`, `--env-sky`, `--env-horizon`, `--env-ground` | The room: sky, horizon glow and ridges behind every window |
| 30% | Frosted Glass | `#FFFFFF` | `--glass`, `--rim`, `card`, `foreground` | Window glass, pillow rims, headlines and text |
| 10% | Vibrant Active | `#64D2FF` | `primary`, `--halo-1`, `--halo-2`, `--glow`, `--brand-text` | The gradient button and its glow, the current ornament item, checkboxes and links |

- Accent text uses `--brand-text`, never `primary` on its own: it stays AA on the glass, pillows and wells in both modes.
- Dark text sits on the cyan gradient in dark mode (7:1 or more along it); in light mode the gradient is a deeper blue with white text, 4.8:1 at its midpoint. The lighter `--halo-1` stop is never under text alone in light mode.
- Check text on windows against the glass composited over the lightest and darkest part of the environment, not only against `background`.
- Light mode is Spatial UI's daylight room (sky `#9FB7D4`, sand horizon, sage ridges) with whiter glass.

### Light mode (`:root`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#DCE3EC` |  | Environment base: the room behind every window; never a flat page |
| `foreground` | `--foreground` | `#1C1C1E` | 13.16:1 on background | Headings and body text (Navy Ink) |
| `card` | `--card` | `#F7F9FC` |  | Pillows inside windows: inputs, cards, tiles, chips and list rows |
| `cardForeground` | `--card-foreground` | `#1C1C1E` | 16.13:1 on card | Text on card |
| `muted` | `--muted` | `#E4E9F0` |  | Tinted wells: the current ornament item, progress tracks, check circles |
| `mutedForeground` | `--muted-foreground` | `#4E5560` | 6.16:1 on muted | Placeholders, captions, meta text, unselected nav labels |
| `primary` | `--primary` | `#156FDC` |  | Vibrant Active, the 10%: the gradient button (`--halo-1` â†’ `--halo-2`) with a glow, the current ornament item, the selected chip and checkboxes. One gradient button per window. |
| `primaryForeground` | `--primary-foreground` | `#FFFFFF` | 4.84:1 on primary | Text and icons on the blue gradient |
| `secondary` | `--secondary` | `#EBEFF5` |  | Quiet fills: icon wells and secondary pills when the pillow is too much |
| `secondaryForeground` | `--secondary-foreground` | `#1C1C1E` | 14.74:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#E1E7EF` |  | Hover tint on rows, pills and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#1C1C1E` | 13.68:1 on accent | Text on accent |
| `border` | `--border` | `rgba(28,28,30,0.12)` |  | Hairline dividers: the field divider, stat divider, "or continue with" rules |
| `input` | `--input` | `rgba(28,28,30,0.3)` |  | Outline for fields in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#0071E3` |  | Focus ring (2px, offset 3px) |
| `destructive` | `--destructive` | `#C9302C` |  | Wrong password, failed payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#FFFFFF` | 5.33:1 on destructive | Text on destructive |
| `success` | `--success` | `#1E7B34` |  | Requirement met, lesson complete, money in |
| `successForeground` | `--success-foreground` | `#FFFFFF` | 5.33:1 on success | Text on success |
| `warning` | `--warning` | `#FFCC00` |  | Streak at risk, goal behind |
| `warningForeground` | `--warning-foreground` | `#1C1C1E` | 11.25:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#0071E3` `#5AA9F5` `#A8CCF5` `#1E7B34` `#FFCC00` | | Series in this order; `chart-1` (Vibrant Active) leads, quieter blues compare, green and yellow mark states |

### Dark mode (`.dark`)

| Role | CSS variable | Value | Contrast | Usage |
|---|---|---|---|---|
| `background` | `--background` | `#0B1220` |  | Environment base: the room behind every window; never a flat page |
| `foreground` | `--foreground` | `#F5F7FA` | 17.45:1 on background | Headings and body text (Navy Ink) |
| `card` | `--card` | `#1C2433` |  | Pillows inside windows: inputs, cards, tiles, chips and list rows |
| `cardForeground` | `--card-foreground` | `#F5F7FA` | 14.50:1 on card | Text on card |
| `muted` | `--muted` | `#222B3C` |  | Tinted wells: the current ornament item, progress tracks, check circles |
| `mutedForeground` | `--muted-foreground` | `#C5CBD5` | 8.71:1 on muted | Placeholders, captions, meta text, unselected nav labels |
| `primary` | `--primary` | `#5DC4F0` |  | Vibrant Active, the 10%: the gradient button (`--halo-1` â†’ `--halo-2`) with a glow, the current ornament item, the selected chip and checkboxes. One gradient button per window. |
| `primaryForeground` | `--primary-foreground` | `#04121F` | 9.55:1 on primary | Text and icons on the blue gradient |
| `secondary` | `--secondary` | `#1E2738` |  | Quiet fills: icon wells and secondary pills when the pillow is too much |
| `secondaryForeground` | `--secondary-foreground` | `#F5F7FA` | 13.95:1 on secondary | Text on secondary |
| `accent` | `--accent` | `#263044` |  | Hover tint on rows, pills and ghost buttons |
| `accentForeground` | `--accent-foreground` | `#F5F7FA` | 12.32:1 on accent | Text on accent |
| `border` | `--border` | `rgba(255,255,255,0.12)` |  | Hairline dividers: the field divider, stat divider, "or continue with" rules |
| `input` | `--input` | `rgba(255,255,255,0.26)` |  | Outline for fields in forced-colors and high-contrast fallbacks |
| `ring` | `--ring` | `#64D2FF` |  | Focus ring (2px, offset 3px) |
| `destructive` | `--destructive` | `#FF6961` |  | Wrong password, failed payments, errors |
| `destructiveForeground` | `--destructive-foreground` | `#2A0707` | 6.58:1 on destructive | Text on destructive |
| `success` | `--success` | `#32D74B` |  | Requirement met, lesson complete, money in |
| `successForeground` | `--success-foreground` | `#03170C` | 9.68:1 on success | Text on success |
| `warning` | `--warning` | `#FFD60A` |  | Streak at risk, goal behind |
| `warningForeground` | `--warning-foreground` | `#2A1A00` | 11.94:1 on warning | Text on warning |
| `chart-1…5` | `--chart-1…5` | `#64D2FF` `#3A8FC2` `#2A4A66` `#32D74B` `#FFD60A` | | Series in this order; `chart-1` (Vibrant Active) leads, quieter blues compare, green and yellow mark states |

### System extras

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--rim` | `rgba(255,255,255,0.9)` | `rgba(255,255,255,0.18)` | The 1.5px bright edge around every window, pillow and ornament. |
| `--glass` | `rgba(255,255,255,0.72)` | `rgba(40,50,70,0.55)` | Window and ornament fill; pair with blur(40px) saturate(180%). |
| `--shade` | `rgba(30,45,70,0.16)` | `rgba(0,0,0,0.42)` | Drop shade under pillows inside windows. |
| `--glow` | `rgba(21,111,220,0.36)` | `rgba(100,210,255,0.32)` | Halo under the gradient button and the selected chip. |
| `--halo-1` | `#2A86F5` | `#8ADFFF` | Top stop of the halo gradient and 3D icon highlights. |
| `--halo-2` | `#0057C2` | `#2FA8E0` | Bottom stop of the halo gradient and 3D icon shadows. |
| `--brand-text` | `#0058B3` | `#64D2FF` | Accent text: links, "Forgot password?", active labels. |
| `--gaze-light` | `rgba(255,255,255,0.75)` | `rgba(255,255,255,0.12)` | Radial light that follows the pointer on gaze targets. |
| `--env-sky` | `#9FB7D4` | `#0B1220` | Top of the environment gradient. |
| `--env-horizon` | `#E9D9C8` | `#22324F` | Horizon glow and the moon behind the windows. |
| `--env-ground` | `#7D8C8A` | `#070B12` | Ridges at the bottom of the environment. |
| `--structure` | `#1C1C1E` | `#F5F7FA` | Solid slab for the toast. Never a body surface. |
| `--structure-foreground` | `#FFFFFF` | `#1C1C1E` | Text on structure. |
| `--structure-muted` | `#C5CBD5` | `#4E5560` | Secondary text on structure. |
| `--overlay` | `rgba(20,30,50,0.32)` | `rgba(2,5,12,0.62)` | Dialog backdrop; the environment dims behind it. |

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

- Desktop: a 60px ornament column, a main window and a 340px column of side windows; max width 1320px.
- Auth screens are one centered window up to 480px wide, with a grabber below and a small ornament for theme and language.
- Below 900px the side column drops under the main window; below 640px the ornament moves to a bottom pill and windows pad 20px.
- Pillows breathe: 16-20px between stacked fields, 24px between cards inside a window.
- z-index contract: environment -1, windows 0, ornaments 100, overlay 200, dialog 300, toast 500. No horizontal overflow at any width.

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
| `--shadow-sm` | light | `0 4px 12px rgba(30,45,70,0.12), inset 0 1px 0 rgba(255,255,255,0.9)` |
| `--shadow-md` | light | `0 12px 28px rgba(30,45,70,0.16), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -3px 8px rgba(90,110,140,0.1)` |
| `--shadow-lg` | light | `0 40px 100px -30px rgba(20,30,60,0.45), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -6px 16px rgba(90,110,140,0.12)` |
| `--shadow-sm` | dark | `0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)` |
| `--shadow-md` | dark | `0 12px 28px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -3px 8px rgba(0,0,0,0.2)` |
| `--shadow-lg` | dark | `0 50px 120px -30px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -6px 16px rgba(0,0,0,0.24)` |

Windows use `--shadow-lg`, a long float shadow below the glass, plus the white inner top edge. Pillows inside use `--shadow-md`, presses drop to `--shadow-sm`. The gradient button adds `0 10px 24px var(--glow)`.

## 6. Motion

**Present and responsive.** The room answers the pointer: gaze light in 180ms, a 3% lift on gaze targets with a gentle spring, windows tilting up to 3Â° and settling over 480ms. Presses sink 1px in 100ms. Screens fade and rise 16px.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | press: pillows sink 1px and lose part of their shade |
| `--duration-fast` | 180ms | hover, gaze light, focus and glow changes |
| `--duration-base` | 280ms | screen changes, ornament selection and progress fills |
| `--duration-slow` | 480ms | window tilt settling, dialogs and scroll reveals |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | state changes |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entrances and reveals |
| `--ease-in` | `cubic-bezier(0.55, 0, 0.8, 0.4)` | exits |
| `--ease-spring` | `cubic-bezier(0.34, 1.25, 0.64, 1)` | morphs, presses and window moves |

- Gaze (`.gaze`): set `--mx`/`--my` from `pointermove`; a radial `--gaze-light` fades in and the target scales to 1.03 with `--ease-spring`.
- Tilt (`[data-tilt]` windows): up to 4Â° on Y and 3Â° on X toward the pointer, only with a fine pointer.
- Reveal (`.reveal` â†’ `.reveal.is-in`): rise 16px and fade over `--duration-slow`, 70ms stagger.
- `prefers-reduced-motion: reduce` â†’ no tilt, no gaze scale, no rise.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

### Environment

```html
<div class="environment" aria-hidden="true"><span></span><span></span></div>  <!-- first child of <body>: the room behind every window, never a flat background -->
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

### Window

```html
<div class="scene"><section class="window" data-tilt><header class="window-bar"><h1 class="window-title">Welcome back</h1>…</header>…</section><span class="window-grabber"></span></div>  <!-- frosted glass; window-side for a receded secondary window -->
```

```css
.scene {
  position: relative;
  perspective: 1600px;
}
.window {
  position: relative;
  min-width: 0;
  padding: 32px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-xl);
  background: var(--glass);
  color: var(--foreground);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
  transition: transform var(--duration-slow) var(--ease-out);
}
.window-side {
  padding: 26px;
  transform: scale(0.97) rotateY(-5deg);
  transform-origin: left center;
}
.window-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 26px;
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
  margin: 16px auto 0;
  border: 1px solid var(--rim);
  border-radius: var(--radius-full);
  background: var(--glass);
  box-shadow: var(--shadow-sm);
}
```

### Ornament

```html
<nav class="ornament ornament-vertical"><a class="ornament-item" href="#home" aria-current="page" aria-label="Home">…</a>…</nav>  <!-- floats outside its window; the current item is the halo gradient -->
```

```css
.ornament {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px;
  border: 1.5px solid var(--rim);
  border-radius: var(--radius-full);
  background: var(--glass);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(40px) saturate(180%);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
}
.ornament-vertical {
  flex-direction: column;
}
.ornament-item {
  display: inline-grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1.5px solid transparent;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--muted-foreground);
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-spring);
}
.ornament-item:hover {
  color: var(--foreground);
  background: var(--gaze-light);
  transform: scale(1.06);
}
.ornament-item[aria-current="page"],
.ornament-item[aria-pressed="true"] {
  border-color: color-mix(in oklab, var(--halo-1) 55%, white);
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  color: var(--primary-foreground);
  box-shadow: 0 6px 16px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.4);
}
.ornament-item[aria-current="page"] .icon {
  fill: currentColor;
}
.ornament-item:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

### Gaze hover

```html
<a class="list-row gaze" href="…">…</a>  <!-- set --mx/--my from pointermove; light follows the pointer and the pillow grows 3% -->
```

```css
.gaze {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.gaze::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: radial-gradient(200px circle at var(--mx, 50%) var(--my, 50%), var(--gaze-light), transparent 70%);
  opacity: 0;
  transition: opacity var(--duration-fast) var(--ease-standard);
}
.gaze:hover {
  transform: scale(1.03);
  transition: transform var(--duration-fast) var(--ease-spring), box-shadow var(--duration-fast) var(--ease-standard);
}
.gaze:hover::after {
  opacity: 1;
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
  filter: drop-shadow(0 8px 14px var(--glow));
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
  filter: drop-shadow(0 10px 14px var(--glow));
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
  color: var(--brand-text);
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
  border: 1.5px solid color-mix(in oklab, var(--halo-1) 55%, white);
  border-radius: 16px;
  background: linear-gradient(180deg, var(--halo-1), var(--halo-2));
  color: var(--primary-foreground);
  box-shadow: 0 6px 14px var(--glow), inset 0 1px 0 rgba(255, 255, 255, 0.4);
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
  color: var(--brand-text);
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
  background: radial-gradient(circle at 35% 30%, var(--card), var(--muted) 75%);
  color: var(--brand-text);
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
  background: var(--border);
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
<div class="toast" role="status" aria-live="polite">Lesson saved</div>  <!-- a solid pill above the ornament; add is-in to show -->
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

**Money.** Plus Jakarta Sans tabular figures; savings carry two decimals ("$3,120.00 of $5,000.00"). Progress is a percentage and a gradient bar.

**Charts.** Rounded gradient bars and rings in Vibrant Active on tinted tracks. One series is the norm; quieter blues compare.

**Imagery.** Glossy 3D icons in the halo gradient inside pillow tiles. No photos.

**Icons.** Lucide at 22px, 1.75px stroke in foreground or muted text; ornament icons sit alone with an `aria-label`.

## 9. Do / Don't

**Do**

- Keep the environment behind every screen
- Put content in windows and navigation in ornaments outside them
- Give every surface inside a window the full Halo pillow
- Use one glowing gradient button per window
- Let gaze light and tilt respond only to a fine pointer

**Don't**

- Don't place text directly on the environment without a window or pillow under it
- Don't add a second accent color
- Don't tilt more than 4Â° or animate the environment
- Don't put white text on the cyan gradient in dark mode
- Don't use the Halo Soft bubbles; the environment replaces them

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `bg-structure`, `text-muted-foreground`, `font-heading`, `font-numeric`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* Halo Spatial, tokens.css
 * Local design library: designs/halo-spatial
 * Spatial edition of Halo Soft, based on Halo Soft with Spatial UI (VisionOS) by designmd.app (CC BY 4.0), adapted (https://designmd.app/library/spatial-ui-visionos).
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
  --duration-base: 280ms;
  --duration-slow: 480ms;
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.55, 0, 0.8, 0.4);
  --ease-spring: cubic-bezier(0.34, 1.25, 0.64, 1);
  --reveal-distance: 16px;
  --reveal-stagger: 70ms;
  --container-max: 1320px;
  --gutter: 24px;
  --section-y: 72px;
  --section-y-mobile: 40px;
  --measure: 60ch;
  --background: #DCE3EC;
  --foreground: #1C1C1E;
  --card: #F7F9FC;
  --card-foreground: #1C1C1E;
  --muted: #E4E9F0;
  --muted-foreground: #4E5560;
  --primary: #156FDC;
  --primary-foreground: #FFFFFF;
  --secondary: #EBEFF5;
  --secondary-foreground: #1C1C1E;
  --accent: #E1E7EF;
  --accent-foreground: #1C1C1E;
  --border: rgba(28,28,30,0.12);
  --input: rgba(28,28,30,0.3);
  --ring: #0071E3;
  --destructive: #C9302C;
  --destructive-foreground: #FFFFFF;
  --success: #1E7B34;
  --success-foreground: #FFFFFF;
  --warning: #FFCC00;
  --warning-foreground: #1C1C1E;
  --chart-1: #0071E3;
  --chart-2: #5AA9F5;
  --chart-3: #A8CCF5;
  --chart-4: #1E7B34;
  --chart-5: #FFCC00;
  --shadow-sm: 0 4px 12px rgba(30,45,70,0.12), inset 0 1px 0 rgba(255,255,255,0.9);
  --shadow-md: 0 12px 28px rgba(30,45,70,0.16), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -3px 8px rgba(90,110,140,0.1);
  --shadow-lg: 0 40px 100px -30px rgba(20,30,60,0.45), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -6px 16px rgba(90,110,140,0.12);
  --rim: rgba(255,255,255,0.9);
  --glass: rgba(255,255,255,0.72);
  --shade: rgba(30,45,70,0.16);
  --glow: rgba(21,111,220,0.36);
  --halo-1: #2A86F5;
  --halo-2: #0057C2;
  --brand-text: #0058B3;
  --gaze-light: rgba(255,255,255,0.75);
  --env-sky: #9FB7D4;
  --env-horizon: #E9D9C8;
  --env-ground: #7D8C8A;
  --structure: #1C1C1E;
  --structure-foreground: #FFFFFF;
  --structure-muted: #C5CBD5;
  --overlay: rgba(20,30,50,0.32);
}

.dark {
  --background: #0B1220;
  --foreground: #F5F7FA;
  --card: #1C2433;
  --card-foreground: #F5F7FA;
  --muted: #222B3C;
  --muted-foreground: #C5CBD5;
  --primary: #5DC4F0;
  --primary-foreground: #04121F;
  --secondary: #1E2738;
  --secondary-foreground: #F5F7FA;
  --accent: #263044;
  --accent-foreground: #F5F7FA;
  --border: rgba(255,255,255,0.12);
  --input: rgba(255,255,255,0.26);
  --ring: #64D2FF;
  --destructive: #FF6961;
  --destructive-foreground: #2A0707;
  --success: #32D74B;
  --success-foreground: #03170C;
  --warning: #FFD60A;
  --warning-foreground: #2A1A00;
  --chart-1: #64D2FF;
  --chart-2: #3A8FC2;
  --chart-3: #2A4A66;
  --chart-4: #32D74B;
  --chart-5: #FFD60A;
  --shadow-sm: 0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1);
  --shadow-md: 0 12px 28px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -3px 8px rgba(0,0,0,0.2);
  --shadow-lg: 0 50px 120px -30px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -6px 16px rgba(0,0,0,0.24);
  --rim: rgba(255,255,255,0.18);
  --glass: rgba(40,50,70,0.55);
  --shade: rgba(0,0,0,0.42);
  --glow: rgba(100,210,255,0.32);
  --halo-1: #8ADFFF;
  --halo-2: #2FA8E0;
  --brand-text: #64D2FF;
  --gaze-light: rgba(255,255,255,0.12);
  --env-sky: #0B1220;
  --env-horizon: #22324F;
  --env-ground: #070B12;
  --structure: #F5F7FA;
  --structure-foreground: #1C1C1E;
  --structure-muted: #4E5560;
  --overlay: rgba(2,5,12,0.62);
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
