# Document and hand off

A new design touches these files besides its own folder. Keep every English/Spanish pair in sync.

## README.md and README.es.md

- The badge count (`designs-17-8250df` / `dise%C3%B1os-17-8250df`) and the spelled-out count in the features list
  ("Seventeen design systems" / "Diecisiete sistemas de diseño").
- One row in the designs table: `| [Name](designs/<slug>/DESIGN.md) | <demo line> | <Family> | <Light|Dark> |`,
  with the Spanish demo line and `Claro|Oscuro` in `README.es.md`. Editions go right after their family.

## docs/reference.md and docs/reference.es.md

- **Design families** table: a new row for a new family, or the edition's name appended to its family's list.
  For editions, extend the paragraph under the table with one sentence on what the edition changes.
- **Palettes** table: one row, `| Name | <60% name> \`#HEX\` | <30% name> \`#HEX\` | <10% name> \`#HEX\` |`.

## AGENTS.md

Add a bullet under "Gallery and family conventions": for a standalone design, its non-negotiable rules (material,
the one accent and where it may appear, radius, what never happens); for an edition, what it keeps from the base,
what it changes, and that base recipe changes need a decision per edition.

## Gallery facets

A new `aesthetic` or `industry` value needs a Spanish label in `FACETS_ES` in `app/lib/i18n.js`.

## Screenshots

The README images show the gallery home, so they change whenever a design is added:

```bash
npm run shot -- --gallery --lang en --scale 0.8334 --out docs/images/gallery-en.jpg
npm run shot -- --gallery --lang es --scale 0.8334 --out docs/images/gallery-es.jpg
```

Open both files and check that the count and the first cards look right.

## Hand-off

- Run `npm run check` one last time; it must end with `0 with problems`.
- Delete anything temporary you created in the repository. Never commit `registry.json`, `llms.txt`, `context/`
  or `*.zip`.
- Report in the user's language: what the design is, the demo, the checks that passed, and any change to shared
  files (a base family, scripts, docs).
- Propose commits and wait for approval: one per new design (`Add the <Name> design`, with a body that says what
  it is and what the demo shows), one per change to an existing design, then one for docs. Never push.
