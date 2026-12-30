---
name: design-qa
description: Verify a design in this Design Library after creating or changing it - sync of tokens.css and DESIGN.md, WCAG contrast (including extras and glass), horizontal overflow at 390px, complete Spanish translation, the gallery contract, and a visual review with screenshots. Use before finishing any change under designs/, templates/ or the demo language script, and when the user asks to review, audit or check a design.
---

# Design QA

Run these in order for each design you touched. Each command exits with code 1 when something is wrong. Fix the
cause, then rerun from the first failing step. The commands need Node.js 18+; `qa` and `shot` also need Chrome,
Edge or Chromium (set `BROWSER_PATH` if it is not found). They start their own server, so `npm start` is not required.

## 1. Generated files are in sync

```bash
npm run sync -- <slug> --check
```

If it reports drift, run `npm run sync -- <slug>` and review `git diff`. `tokens.css` comes from the front matter
and sections 7 and 10 of `DESIGN.md` come from `components.css` and `tokens.css`; never fix them by hand.

## 2. Library checks

```bash
npm run check
```

Required files and keys, slug, WCAG AA (4.5:1) for every role pair in both modes, `tokens.css` against the front
matter, and sections 7 and 10. Fix contrast in the front matter, then sync again.

## 3. Contrast that check cannot see

List every place text sits on something other than its role pair: extras such as `brand-text` on `card`,
`secondary` or `muted`; text on gradients, tinted badges or navy cards; text on glass. Then measure each in both modes:

```bash
npm run contrast -- brand-text card --design <slug> --mode light
npm run contrast -- foreground glass env-sky --design <slug> --mode dark
```

Values are colors or token names (without `--`). Extra arguments are the layers underneath, top first, so glass is
measured over the darkest and the lightest part of the backdrop behind it. Every body-size text needs 4.5:1.

## 4. Demo in the browser

```bash
npm run qa -- <slug>
```

It opens the demo in English and Spanish, light and dark, at 390px and 1024px, visits the empty hash, every in-page
`#…` link and `#kit`, and reports:

- horizontal overflow per screen, with the narrowest elements that stick out;
- text missing from the Spanish dictionary;
- runtime errors after load;
- contract problems: `?theme`, `?lang`, a `[data-lang-toggle]` next to every `[data-theme-toggle]`, and
  `tokens.css` loaded before `components.css`.

Add widths or screens with `--widths 390,768,1440` and `--screens "#kit,#budget"`. Fixes for common failures are in
[references/fixes.md](references/fixes.md).

`qa` only sees what renders without clicks. Open each dialog, toast, drawer, validation error and empty state
yourself, in Spanish too (with a browser tool, or by temporarily rendering that state), and confirm
`window.demoI18n.missing` stays empty.

## 5. Look at it

```bash
npm run shot -- <slug> --theme light --lang en
npm run shot -- <slug> --hash kit --theme dark --lang es --width 390 --height 1400
```

The command prints the PNG path (in the OS temp folder unless `--out` is given). Review at least: the app and the
kit, light and dark, 1440px and 390px, English and Spanish, plus a 1024px tablet view. Look for clipped or
truncated text, controls that wrap badly, low-contrast text, decorative layers covering content, and anything that
differs from the references or from section 9 (Do / Don't).

For the gallery itself, `npm run shot -- --gallery --hash /d/<slug>` shows the design's detail page.

## 6. Report

State which steps ran and passed, what you fixed, and anything you could not verify (for example interaction-only
text you did not open). Do not report the design as done while any step fails.
