# Front matter and DESIGN.md prose

The front matter is the machine-readable source of truth. `npm run sync` builds `tokens.css` from it, and
`npm run check` verifies contrast and that `tokens.css` agrees. The YAML subset is parsed by
`scripts/lib/frontmatter.js`: block maps and lists, flow maps `{ a: 1 }`, flow arrays, quoted scalars and block
scalars. Quote every string that contains `:`, `#`, `,` or a leading symbol.

## Identity keys

| Key | Rule |
|---|---|
| `name`, `slug` | Display name; `slug` equals the folder name (kebab-case). |
| `schema` | Always `"freedesignmd/v2"`. |
| `description` | One or two sentences: canvas, surfaces, the one accent and where it shows, type, who it is for. The gallery and the agent bundle show it. |
| `family`, `edition` | Standalone: `family` is the design name and `edition` is `""`. Edition: the base family name and a one-word edition (`"Dusk"`). |
| `based_on`, `based_on_url` | Credit the reference. For user screenshots or a company's product, describe the style without naming the company (`"Corporate card and spend-management dashboards"`) and link a public gallery page of the style, never the company's site. For an adapted design system, name it, its author and license (`"Liquid Glass by designmd.app (CC BY 4.0), adapted"`), use only sources whose license allows adaptation, and add the credit to `THIRD_PARTY_NOTICES.md`. |
| `aesthetic` | One gallery facet: `glass`, `minimal`, `neumorphism`, `editorial` or `spatial`. A new value needs a Spanish label in `FACETS_ES` in `app/lib/i18n.js`. |
| `industry` | The domain of the demo product (`finance`, `saas`, `health`…), not a limit on where the design can be used. Every current demo is `finance`. A new value also needs `FACETS_ES`. |
| `tags` | Search terms: product type, material, accent color name, mode. |
| `default_mode` | `light` or `dark`. The demo and gallery open in it. |
| `created`, `order` | `created` is today (`YYYY-MM-DD`); `order` is 1 for a base, then 2, 3… for editions. Newest `created` sorts first. |
| `demo` | `"<Product>, <what the screen is>"`, in English. |
| `i18n.es.description`, `i18n.es.demo` | Natural Spanish for the two lines above. Nothing else is translated. |

## Palette and colors

- `palette` lists the 60-30-10 split as `{ role: dominant|secondary|accent, share, name, hex }`. The accent is the
  10%: the primary action, the active state and one detail that must be seen first. Give each color an evocative name.
- `colors.light` and `colors.dark` both need all 21 roles: `background`, `foreground`, `card`, `cardForeground`,
  `muted`, `mutedForeground`, `primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `accent`,
  `accentForeground`, `border`, `input`, `ring`, `destructive`, `destructiveForeground`, `success`,
  `successForeground`, `warning`, `warningForeground`.
- `primary` is the 10% action color. shadcn `accent` is only a hover tint, never the palette accent.
- Values are hex or `rgba()`. Translucent values are fine for `border` and `input`.
- `npm run check` requires 4.5:1 for each `*Foreground` on its role and `foreground` on `background`, in both modes.
  It does not see extras, text on glass, or text placed on `secondary` or `muted` with a color other than its pair.
  Check those with `npm run contrast` (see the `design-qa` skill).
- `chart.light` and `chart.dark`: five series colors, primary first.

## Extras

`extras` holds every design-specific variable as `name: { light: "…", dark: "…" }`. Names are kebab-case and become
`--name` in both blocks of `tokens.css`. Conventions shared by the library:

| Extra | Purpose |
|---|---|
| `structure`, `structure-foreground`, `structure-muted` | An inverted slab for toasts and `::selection`. Include all three. |
| `overlay` | Dialog and drawer backdrop. |
| `brand-text` | Accent-colored text when `primary` itself fails 4.5:1 as text on the canvas or cards. |
| `glass`, `glass-edge`, `rim`, `shade`, `glow` | Materials: translucent fills, edges and shadows that components read. |
| `env-*`, `bleed-*`, `bubble*` | Decorative backdrops. |

Give every extra a usage line in section 2 so agents know where it may appear.

## Type, space, shape, motion, layout

- `fonts`: `display`, `body`, `mono` and optionally `figure` (numbers), plus `google_fonts_url`. Prefer Google
  Fonts; use the system stack (`"System mono (…)"`) when no web font is needed. `npm run sync` keeps the font
  stacks already in `tokens.css`, so edit those lines to change fallbacks.
- `type`: roles `display`, `h1`, `h2`, `h3`, `body`, `small`, `label`, `mono` and optionally `figure`, each
  `{ font, size, size_mobile, leading, weight, tracking }`, plus `transform: uppercase` when needed. Sizes become a
  fluid `clamp()` between 390px and 1440px when `size_mobile` differs.
- `spacing`: ten pixel steps, multiples of 4 (`--space-<px/4>`).
- `radius`: `sm`, `md`, `lg`, `xl`, `full`. `shadow.light|dark`: `sm`, `md`, `lg`.
- `motion`: `duration_ms` (`instant`, `fast`, `base`, `slow`), `easing` (`standard`, `out`, `in`, optional
  `spring`), `reveal` (`distance_px`, `stagger_ms`). A still design uses `distance_px: 0` and no spring.
- `layout`: `max_width`, `columns`, `gutter`, `section_y`, `section_y_mobile`, `measure`.

## Prose sections

`DESIGN.md` keeps this exact outline; agents and the context pack read the numbered `## ` headings.

1. `# <Name>, DESIGN.md`, a `>` quote of the description, then `## How to use this file` (keep the template text and
   set the default mode).
2. `## 1. Overview & personality`: one paragraph, then **At a glance** and **Signature moves** bullets.
3. `## 2. Color`: the 60-30-10 table, light and dark role tables (value, contrast, usage), extras with usage, color rules.
4. `## 3. Typography`: font loading snippet, the type scale table, type notes.
5. `## 4. Spacing & layout`: spacing scale, container and grid, breakpoints, z-index contract.
6. `## 5. Shape & elevation`: radius and shadow tables, when each is used.
7. `## 6. Motion`: personality line, duration and easing table, reveal and reduced-motion notes.
8. `## 7. Components`: generated by `npm run sync`.
9. `## 8. Data, imagery & iconography`: money format, charts, imagery, icon set and stroke.
10. `## 9. Do / Don't`: five or more of each, concrete and checkable.
11. `## 10. tokens.css`: intro paragraph and a ```` ```css ```` block that `npm run sync` fills; keep the
    Tailwind v3 snippet below it if present.

Copy the table shapes from a recent design (`designs/contour/DESIGN.md`, `designs/halo-soft/DESIGN.md`) rather than
inventing new ones.
