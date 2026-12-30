# Editions of an existing family

An edition shares a family's component vocabulary and changes one or more axes: palette, material, layout shell or
motion. Examples in the library:

| Edition | Base | What changed |
|---|---|---|
| `aurora-desert`, `aurora-storm` | `aurora-polar` | Palette only |
| `fluid-storm`, `spatial-polar` | `fluid-glass`, `spatial-ui` | Palette and type borrowed from an Aurora edition |
| `spatial-relief` | `spatial-ui` | Material (solid clay, no blur) and motion (still) |
| `halo-spatial`, `halo-relief` | `halo-soft` | Layout shell (environment, windows, ornaments) and palette of Spatial UI or Spatial Relief |
| `halo-dusk` | `halo-soft` | Neutral palette; the accent appears only in the 10% |

## Steps

1. Read the family's rule in `AGENTS.md` ("Gallery and family conventions") and the base's `DESIGN.md`.
2. Scaffold with `npm run new`, then copy the base's `components.css` and `demo.html` into the new folder.
3. Copy the base front matter and change `name`, `slug`, `edition`, `order`, `created`, `description`, `demo`,
   `i18n.es`, `palette`, `colors`, `chart`, `extras` and anything else on the changed axes. Keep `family`.
4. Change components only on the changed axes. Keep class names, banner titles and usage lines so demos, agents and
   docs transfer. When a base token is named after a color (`--blue-1`), rename it to the role in the base and every
   edition (`--halo-1`), in the same change.
5. Rework the demo: a different product name, person and data, its own art colors, and the layout shell if that
   axis changed. Keep the language script and contract.
6. When you change the base itself, decide for each edition whether it follows, and say so in your report.

Still editions (like Spatial Relief and Halo Relief) drop tilt, gaze scaling, springs and transform transitions:
`reveal.distance_px: 0`, no `spring` easing, presses change shadow or color only, toasts and dialogs only fade.
