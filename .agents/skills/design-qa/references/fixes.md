# Fixes for common QA failures

| Symptom | Usual cause | Fix |
|---|---|---|
| `overflow Npx` with a grid as offender | A `1fr` track grew to fit long content | Use `minmax(0, 1fr)` for every track, including mobile overrides |
| `overflow` with a flex row or a title | A child without `min-width: 0`, or a `nowrap` label | `min-width: 0` on the flexible child; truncate with ellipsis or let the row wrap |
| `overflow` from a top bar or button row | Fixed widths or too many controls on one line | `flex-wrap: wrap`; on mobile put secondary controls on a second row or in a menu |
| `overflow` only in Spanish | Longer Spanish labels in buttons or tabs | Let the button wrap (`white-space: normal; height: auto`) or shorten the Spanish text |
| A sidebar or drawer counted as overflow | Hidden off-canvas without `visibility: hidden` | Hide it with `visibility: hidden` plus a transform, and show it with `.is-open` |
| `untranslated` for a name or brand | Proper noun outside `translate="no"` | Wrap it in `translate="no"` or add an identity entry to `ES` |
| `untranslated` for text with a number | No pattern for text built from variables | Add an anchored `ES_PATTERNS` entry, or split the number into its own element |
| `untranslated` text that only appears in Spanish runs | Translated output reused as English input | Write the English text in the markup and let the engine translate; do not mix languages in JS |
| `?theme=dark did not set the .dark class` | Missing or edited head script | Restore the first `<script>` in `<head>` from the template |
| `?lang was not applied` / `window.demoI18n is missing` | The language script was edited or moved | Restore it from `templates/design/demo.html`; only `ES`, `ES_PATTERNS` and the `CODE` class may differ |
| `theme toggle(s) but … [data-lang-toggle]` | A screen (often sign-in) has only a theme toggle | Add a language button next to it |
| `runtime error` | Usually a selector that is null on some screen | Guard the code or scope it to the screen that has the element |
| `npm run check`: sections 7 and 10 out of sync | `components.css` or the front matter changed without sync | `npm run sync -- <slug>` |
| `npm run check`: contrast below 4.5:1 | A role pair is too close | Darken or lighten one color in the front matter (both modes), then sync |
| Glass text fails `npm run contrast` | The glass is too clear over a busy backdrop | Raise the glass opacity, darken the text color, or soften the backdrop behind text |
