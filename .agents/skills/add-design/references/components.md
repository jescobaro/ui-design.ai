# components.css

## Format

Every component starts with exactly one banner. The context pack, the agent bundle and `npm run sync` parse it:

```css
/* ==========================================================================
   Segmented control
   <div class="segmented" role="group" aria-label="Period"><button class="segment" aria-pressed="true">Monthly</button>…</div>  <!-- segment-round for a symbol -->
   ========================================================================== */
.segmented {
  …
}
```

- Line 1 is the title (Title case, unique). Line 2 is one HTML usage line; put variants and notes in a trailing
  `<!-- … -->`. Everything until the next banner belongs to that component, including its variants and states.
- The file opens with a short header comment (name, what the system is, "Every rule reads tokens only").
- Read only tokens: `var(--primary)`, `var(--radius-lg)`, `var(--duration-fast)`, extras. Derived shades use
  `color-mix(in oklab, var(--token) N%, transparent|white|black)`. No raw hex, no fixed font names.
- Name classes in the family's vocabulary. Editions keep the base's class names so demos and agents transfer.
- Write state selectors with attributes the demo sets: `[aria-pressed="true"]`, `[aria-current="page"]`,
  `[aria-selected="true"]`, `[aria-invalid="true"]`, `[data-tone="success"]`, `[data-state="current"]`, `.is-open`, `.is-in`.
- Give every interactive component a `:focus-visible` ring with `var(--ring)`, a hover state and a disabled state.
- Decorative art (patterns, maps, noise) goes inline as an SVG data URI (`mask-image` or `background-image`),
  never as an external file. Keep the path data small: simplify points and round coordinates.
- Respect `prefers-reduced-motion` for anything that moves.

## A complete set

Cover what the demo and real apps need, in roughly this order: decorative backdrop (if any), icon, app shell pieces
(sidebar, top bar, nav, bottom bar or ornament), buttons (primary, secondary or outline, ghost, sizes, icon button),
avatar, page header, card and its parts, metric or stat card, list rows, fields (input, money input, select,
checkbox, switch, field hint and error), segmented control or tabs, chips or badges, progress, alert, dialog,
toast, skeleton, text link. Add what the references show (steps, meters, ledgers, charts).

## After each edit

```bash
npm run sync -- <slug>
```

Section 7 of `DESIGN.md` must mirror `components.css` rule for rule; `npm run check` fails when it does not.
