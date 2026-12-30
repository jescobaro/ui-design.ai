---
name: add-design
description: Add a new design system to this Design Library (designs/<slug>/ with DESIGN.md, tokens.css, components.css and a bilingual demo.html), either standalone, as a new family, or as an edition of an existing family such as Halo Soft or Spatial UI. Use when the user asks to add, create or derive a design, theme or style, including from reference screenshots, a brand, or a website.
---

# Add a design

A design is one folder, `designs/<slug>/`, with four files that must agree with each other. The front matter of
`DESIGN.md` is the source of truth; `tokens.css` and sections 7 and 10 of `DESIGN.md` are generated from it and
from `components.css`. Follow the steps in order; each ends with a command that proves it is done.

Read `AGENTS.md` first. Its "Design folder contract" and "Gallery and family conventions" sections are binding,
and they list rules for every existing family.

## 1. Agree on the brief

Before writing files, settle these with the user (ask in one round, recommend an option for each):

- **Base**: standalone, a new family, or an edition of an existing family. Editions reuse the family's component
  vocabulary and layout and change palette, material or motion. Read [references/editions.md](references/editions.md)
  for editions.
- **Name and slug**: offer two or three names drawn from the references; the slug is the kebab-case name.
- **Default mode** (light or dark) and, for motion-heavy bases, whether the edition moves or is still.
- **Demo content**: a named product with realistic data, even when the references show an empty state.
  Write the demo in English; Spanish comes from the translation dictionary. The product, people, merchants, banks
  and websites are invented (see "Fictional content" in [references/demo.md](references/demo.md)).
- **Names**: the design, its family and the demo product must not be a company's or a platform's trademark (for
  example Apple's "Liquid Glass"). Describe a reference style ("visionOS-style") instead of borrowing its name.
- **Pending work**: if `git status` shows finished, uncommitted designs, ask whether to commit them first.

With reference images, study every screen: canvas, surfaces, corner radii, type weights, the single accent and
where it appears, icon style, and decorative layers. Write down the 60-30-10 split before choosing colors.

## 2. Scaffold

```bash
npm run new -- <slug> "Display Name"
```

For an edition, scaffold anyway and then copy the base's `components.css` and `demo.html` over the template ones.

## 3. Front matter

Fill every key in `designs/<slug>/DESIGN.md` front matter. Follow [references/front-matter.md](references/front-matter.md)
for each key, the color roles, `extras` and the contrast rules. Then regenerate and verify:

```bash
npm run sync -- <slug>
npm run check
```

`check` lists every text/background pair under 4.5:1. Fix the color in the front matter, not in `tokens.css`, and run
both again. Check pairs that `check` cannot see (extras, text on glass, badges) with `npm run contrast`.

## 4. Components

Write `components.css`: one banner per component, tokens only, no raw colors. The format, and what a complete
component set contains, is in [references/components.md](references/components.md). After every edit:

```bash
npm run sync -- <slug>
```

This copies the CSS into section 7 verbatim. Never edit section 7 or section 10 by hand.

## 5. DESIGN.md prose

Write the remaining sections (title quote, How to use, 1–6, 8, 9) in English. Use a recent design such as
`designs/contour/DESIGN.md` as the model for length and table shapes; the section list is in
[references/front-matter.md](references/front-matter.md#prose-sections). Keep the ten numbered `## ` headings.

## 6. Demo

Build `demo.html`: a real product app plus the UI kit at `#kit`, in English with a complete Spanish dictionary.
The contract, the translation rules and the layout patterns that avoid overflow at 390px are in
[references/demo.md](references/demo.md). Read it before writing markup.

## 7. Verify

Load the `design-qa` skill and run its full checklist. At minimum:

```bash
npm run sync -- <slug> --check
npm run check
npm run qa -- <slug>
```

Then take screenshots with `npm run shot` and look at them: app and kit, light and dark, desktop and 390px, English
and Spanish.

## 8. Document and hand off

Update the README pair, the reference pair, `AGENTS.md` and the gallery screenshots as described in
[references/finish.md](references/finish.md). Report what was built, anything you changed in shared files, and the
checks that passed. Propose commits (one per design, then one for docs) and wait for approval. Never push.
