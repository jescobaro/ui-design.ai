---
name: "{{name}}"
slug: "{{slug}}"
schema: "freedesignmd/v2"
description: "TODO: one sentence that names the look, the key colors and fonts, and who it is for."
family: "TODO family"
edition: ""
based_on: ""
based_on_url: ""
aesthetic: "minimal"
industry: "TODO"
tags: ["starter"]
default_mode: "light"
created: "{{date}}"
order: 1
demo: "TODO: product name, what the demo screen is"
palette:
  - { role: dominant, share: 60, name: "Paper", hex: "#F6F6F4" }
  - { role: secondary, share: 30, name: "Stone", hex: "#E8E8E4" }
  - { role: accent, share: 10, name: "Cobalt", hex: "#2B59C3" }
fonts:
  display: "Inter"
  body: "Inter"
  mono: "JetBrains Mono"
  google_fonts_url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
colors:
  light:
    background: "#F6F6F4"
    foreground: "#1A1A1A"
    card: "#FFFFFF"
    cardForeground: "#1A1A1A"
    muted: "#EDEDEA"
    mutedForeground: "#5C5C57"
    primary: "#2B59C3"
    primaryForeground: "#FFFFFF"
    secondary: "#E8E8E4"
    secondaryForeground: "#1A1A1A"
    accent: "#E9EEF9"
    accentForeground: "#1E3F8A"
    border: "rgba(26,26,26,0.1)"
    input: "rgba(26,26,26,0.3)"
    ring: "#2B59C3"
    destructive: "#B42318"
    destructiveForeground: "#FFFFFF"
    success: "#1F7A4D"
    successForeground: "#FFFFFF"
    warning: "#F2C14E"
    warningForeground: "#2A1D00"
  dark:
    background: "#121212"
    foreground: "#EDEDEA"
    card: "#1B1B1B"
    cardForeground: "#EDEDEA"
    muted: "#242424"
    mutedForeground: "#A3A39E"
    primary: "#8AB4FF"
    primaryForeground: "#0B1A33"
    secondary: "#262626"
    secondaryForeground: "#EDEDEA"
    accent: "#1F2A40"
    accentForeground: "#CFE0FF"
    border: "rgba(255,255,255,0.1)"
    input: "rgba(255,255,255,0.22)"
    ring: "#8AB4FF"
    destructive: "#FF8A80"
    destructiveForeground: "#2A0500"
    success: "#6FD8A0"
    successForeground: "#04170C"
    warning: "#F2C14E"
    warningForeground: "#2A1D00"
chart:
  light: ["#2B59C3", "#7C93C9", "#1A1A1A", "#A3A39E", "#F2C14E"]
  dark: ["#8AB4FF", "#5B7BC0", "#EDEDEA", "#76766F", "#F2C14E"]
type:
  display: { font: display, size: 56, size_mobile: 34, leading: 1.05, weight: 700, tracking: "-0.03em" }
  h1: { font: display, size: 40, size_mobile: 28, leading: 1.15, weight: 700, tracking: "-0.02em" }
  h2: { font: display, size: 26, size_mobile: 21, leading: 1.25, weight: 600, tracking: "-0.015em" }
  h3: { font: display, size: 18, size_mobile: 18, leading: 1.4, weight: 600, tracking: "-0.005em" }
  body: { font: body, size: 16, size_mobile: 16, leading: 1.6, weight: 400, tracking: "0em" }
  small: { font: body, size: 14, size_mobile: 14, leading: 1.5, weight: 400, tracking: "0em" }
  label: { font: body, size: 13, size_mobile: 13, leading: 1.3, weight: 600, tracking: "0.01em" }
  mono: { font: mono, size: 13, size_mobile: 13, leading: 1.55, weight: 400, tracking: "0em" }
spacing: [4, 8, 12, 16, 24, 32, 40, 56, 80, 112]
radius: { sm: "8px", md: "12px", lg: "16px", xl: "24px", full: "9999px" }
shadow:
  light:
    sm: "0 1px 2px rgba(0,0,0,0.06)"
    md: "0 12px 32px -12px rgba(0,0,0,0.18), 0 1px 2px rgba(0,0,0,0.06)"
    lg: "0 40px 90px -24px rgba(0,0,0,0.3)"
  dark:
    sm: "0 1px 2px rgba(0,0,0,0.3)"
    md: "0 12px 32px -12px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)"
    lg: "0 40px 90px -24px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08)"
motion:
  duration_ms: { instant: 120, fast: 200, base: 320, slow: 700 }
  easing: { standard: "cubic-bezier(0.4, 0, 0.2, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)", in: "cubic-bezier(0.55, 0, 0.8, 0.4)" }
  reveal: { distance_px: 16, stagger_ms: 90 }
layout: { max_width: 1120, columns: 12, gutter: 24, section_y: 112, section_y_mobile: 64, measure: "60ch" }
---

# {{name}}, DESIGN.md

> TODO: repeat the description from the front matter.

<!--
How to fill this file (delete this comment when done):
- The front matter is the machine-readable source of truth. The gallery reads it, and `npm run check`
  verifies WCAG AA for every text/background pair and that tokens.css matches it.
- Keep the numbered sections; agents rely on them. Look at designs/aurora-polar/DESIGN.md for a complete example.
- Sections 7 and 10 are generated: edit components.css or the front matter, then run `npm run sync -- {{slug}}`.
- If the design uses a 60-30-10 palette, document it in section 2 and list it under `palette` above.
-->

## How to use this file

1. Copy `DESIGN.md`, `tokens.css` and `components.css` from `designs/{{slug}}/` into your project. Load `tokens.css` first, then `components.css`.
2. **Claude Code:** add `Before any UI work, read @DESIGN.md and use only its tokens and component recipes.` to `CLAUDE.md`.
3. **OpenCode, Codex and other AGENTS.md agents:** add the same line to `AGENTS.md`.
4. **Cursor:** create `.cursor/rules/design.mdc` with `alwaysApply: true` and the line `Follow @DESIGN.md for every color, font, radius, shadow, spacing and duration.`
5. Default mode is **light**: dark mode is `class="dark"` on `<html>`. Use semantic names only; if a value is not in this file, it does not belong in the UI.

## 1. Overview & personality

TODO: one paragraph on the feeling, the canvas, the action color and the type. Then **At a glance** and **Signature moves** bullets.

## 2. Color

TODO: the role tables for light and dark mode (value, contrast, usage), plus any system extras.

## 3. Typography

TODO: font loading snippet and the type scale table (role, font, size, leading, weight, tracking, class).

## 4. Spacing & layout

TODO: spacing scale, container, grid and layout rules.

## 5. Shape & elevation

TODO: radius and shadow tables, and when each is used.

## 6. Motion

TODO: durations, easings and the motion personality.

## 7. Components

Every component reads only variables from section 10, so light and dark mode work with no extra code. These are the exact rules in `components.css`. In React/shadcn projects, put the same declarations on the matching component variants.

## 8. Data, imagery & iconography

TODO: how numbers, charts, images and icons look.

## 9. Do / Don't

**Do**

- TODO

**Don't**

- TODO

## 10. tokens.css

Drop-in, shadcn/ui-compatible, identical to `tokens.css` in this folder. Works with Tailwind v4 as-is (the `@theme inline` block creates `bg-primary`, `text-muted-foreground`, `font-heading`, `text-display`, `rounded-ui-lg`, `shadow-ui-md`…). Plain CSS projects can ignore the `@theme` block.

```css
/* npm run sync copies tokens.css here. */
```

Dependencies: none.
