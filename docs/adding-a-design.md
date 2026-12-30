# Add a design

**English** · [Español](adding-a-design.es.md) · [Back to README](../README.md)

Coding agents can follow the same steps with the `add-design` and `design-qa` skills in `.agents/skills/`.

## 1. Scaffold it

```bash
npm run new -- nordic-ledger "Nordic Ledger"
```

This creates `designs/nordic-ledger/` from `templates/design/` and generates its `tokens.css`. For an edition of an existing family, scaffold anyway, then copy the base's `components.css` and `demo.html` into the new folder.

Folders that start with `_` or `.` are ignored, which is handy for drafts.

## 2. Write `DESIGN.md`

1. Fill in the front matter: name, description, palette, colors for both modes, type, radius and so on. See the [front matter keys](reference.md#designmd-front-matter).
2. Write the ten numbered sections. `designs/aurora-polar/DESIGN.md` is a complete reference.
3. Keep every text and background pair at WCAG AA (4.5:1) in both modes.
4. Add `i18n.es.description` and `i18n.es.demo` so the gallery shows Spanish text.

## 3. Keep the CSS in sync

- Put each component in `components.css` with one banner comment (title and HTML usage line), using tokens only.
- After changing the front matter or `components.css`, run:

  ```bash
  npm run sync -- nordic-ledger
  ```

  It rebuilds `tokens.css` from the front matter and copies the CSS into sections 7 and 10 of `DESIGN.md`. Do not edit those sections by hand.

## 4. Build the demo

`demo.html` is a real product screen plus a UI kit, never lorem ipsum. It must:

- link `tokens.css` and then `components.css`;
- honor `?theme=light|dark` and toggle `class="dark"` on `<html>`;
- show the UI kit when the URL hash is `#kit`;
- work at 390px wide without horizontal overflow;
- keep the template's language script and its ES/EN button.

### Spanish text in the demo

Markup and JavaScript stay in English. The language script translates them in the browser:

| Part | What goes in it |
|---|---|
| `ES` | Exact English text → Spanish, one entry per text fragment |
| `ES_PATTERNS` | Anchored regular expressions for text built with variables, such as `/^Pay (.+)$/` → `'Pagar $1'` |
| `translate="no"` | Brand names, people and codes that must not change |

Do not make JavaScript depend on visible text; read data attributes or option values instead. `npm run qa` lists any text the dictionary misses; open dialogs and toasts with `?lang=es` yourself, since they only appear after a click.

## 5. Check it

```bash
npm run check
npm run qa -- nordic-ledger
npm run shot -- nordic-ledger --width 390 --height 900
```

`check` validates files, contrast and sync. `qa` opens the demo in a headless Chrome or Edge in both languages and themes and reports overflow, missing translations, errors and contract problems. `shot` saves a screenshot to review; `npm run contrast` measures text on glass or extras that `check` cannot see.

Refresh the gallery to see the new design. To use a screenshot as its thumbnail instead of the live demo, add `preview.png`, `preview.webp` or `preview.jpg` next to `DESIGN.md`.
