# demo.html

The demo is what people judge the design by. It is a working product screen set plus a UI kit, built only from
`tokens.css`, `components.css` and a small demo-only `<style>` block. Good models:
`designs/contour/demo.html` (sidebar app, drawer, dialogs, live recalculation), `designs/halo-soft/demo.html`
(sign-in flow, app, kit) and `designs/ember-ledger/demo.html` (dashboard, detail panel).

## Contract with the gallery

- `<html lang="en">`. The first `<script>` in `<head>` applies `?theme=light|dark` by toggling `class="dark"` on
  `<html>`; copy it from `templates/design/demo.html`.
- Link `tokens.css`, then `components.css`. No external JavaScript libraries; web fonts come from `tokens.css`.
- `#kit` shows the UI kit; any other hash shows the app. Route screens by hash (`#budget`, `#profile`) with a
  `hashchange` listener, and reach every screen through a real `<a href="#…">` link: `npm run qa` discovers screens
  from those links.
- Every `[data-theme-toggle]` button has a `[data-lang-toggle]` button next to it (sign-in screens included).
- No horizontal overflow at 390px in any screen, theme or language.

## Language

Keep the language script from the template verbatim, just before the main script. Only these parts change:

- `ES`: exact trimmed English text → Spanish, one entry per text node or attribute value (`placeholder`,
  `aria-label`, `title`, `alt`) and per `document.title`.
- `ES_PATTERNS`: anchored regexes for text built with variables, such as
  `[/^(\d+)% of your income$/, '$1% de tus ingresos']`. Amounts and dates are captured, not translated.
- The `CODE` character class may gain a currency symbol the demo uses (for example `₡`). Do not change the engine
  otherwise.

Rules that keep `window.demoI18n.missing` empty:

- Every English string counts, including the ones JavaScript writes later: toasts, dialog titles and labels,
  `<option>` text, badges, validation messages, empty states, aria-labels set at runtime.
- Text assembled from pieces needs each piece in its own element (`<span>You have</span> <b>2.6 months</b>
  <span>saved…</span>`) or a pattern for the whole node.
- Brands, people, merchants, codes and anything the user types go inside `translate="no"`, or get an identity entry
  (`Mercado Brisa: 'Mercado Brisa'`).
- JavaScript never reads visible text: use `data-*` attributes and option `value`s. Uppercase with CSS
  `text-transform`, not `toUpperCase()`, so dictionary keys still match.
- Numbers and currency stay in en-US format in both languages (`$1,240.00`, `₡1,197,500`).
- Write the dictionary in natural, product-quality Spanish, not word-for-word.

## Fictional content

The repository is public under the MIT License, so demos never use real third-party identities:

- Invent the product, people, merchants, banks, brokers, utilities and employers. Check that a new brand name is not a
  known company in the demo's industry. Listed stock tickers, crypto assets and a central bank cited as a data
  source may stay.
- No third-party logos or brand colors: no "Continue with Google/Apple/Facebook" marks, no card-network circles. Use
  neutral options (passkey, email link, phone) and generic icons.
- No real product features as labels ("Add to Apple Wallet", "Export to QuickBooks"): write "Add to mobile wallet",
  "Export to accounting".
- Websites use the `.example` domain and emails `example.com`. Card numbers fail the Luhn check, addresses are
  invented and bank codes are impossible (a BIC with country `ZZ`). The published example IBANs are fine.
- Do not copy a real product's slogans, navigation or marketing copy.

## Content

- One named product with a believable person, data and copy. No lorem ipsum, no "Item 1".
- Figures agree with each other: totals add up, percentages match, recalculated values update everywhere.
- Make the main flows work: navigation, segmented controls and filters, at least one dialog with validation and a
  toast, theme and language toggles. State lives in a plain object and one `render()` function.
- References that show an empty state still get realistic data in the demo; show the empty state as a component in
  the kit instead.

## UI kit (`#kit`)

- A token swatch grid that re-renders when the `dark` class changes (a `MutationObserver` on `<html>`), with token
  names in `translate="no"`, and a badge showing the current mode.
- Every component in `components.css`, with its variants and states (disabled, invalid, active, empty).
- Type specimens for each role, buttons to open the dialog and show a toast.

## Layout patterns that avoid overflow

- Grid columns: write `minmax(0, 1fr)`, never `1fr`, including one-column mobile overrides. A `1fr` track grows to
  its widest unbreakable content.
- Flex rows: give the flexible child `min-width: 0`; truncate names with
  `overflow: hidden; text-overflow: ellipsis; white-space: nowrap`.
- Headers with a title and a badge or button: `flex-wrap: wrap`, and on mobile move the badge to its own row.
- Buttons inside narrow cards: allow wrapping (`white-space: normal; height: auto; min-height: …`).
- A desktop sidebar becomes a drawer below about 900px (menu button with `aria-expanded`, scrim, Escape closes) or a
  bottom bar at 640px and below. Top bars wrap into two rows on mobile.
- Decorative layers: `position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none`.
- Keep a z-index contract (content, top bar, drawer, overlay, dialog, toast) and document it in section 4.
