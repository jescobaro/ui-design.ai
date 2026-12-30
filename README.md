<div align="center">

# Design Library

Design systems for any app, ready for your AI coding agent.

![Node 18+](https://img.shields.io/badge/node-%E2%89%A518-3c873a?style=flat-square)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-1f6feb?style=flat-square)
![Designs](https://img.shields.io/badge/designs-17-8250df?style=flat-square)
![English · Spanish](https://img.shields.io/badge/i18n-EN%20%C2%B7%20ES-555?style=flat-square)
![MIT License](https://img.shields.io/badge/license-MIT-555?style=flat-square)

**English** · [Español](README.es.md)

</div>

![Design Library gallery](docs/images/gallery-en.jpg)

## Overview

Design Library is a local gallery of design systems. Each design ships a `DESIGN.md` that AI coding agents can follow, drop-in `tokens.css` and `components.css`, and a live product demo built from those same files.

## Features

- **Seventeen design systems**, from glass and spatial to neumorphic, editorial and flat, each in light and dark mode and checked for WCAG AA contrast. Every one comes with a live demo of a realistic product.
- **Live gallery** with palettes, color roles, type scale and every file ready to copy.
- **Agent-ready**: install a design into a project for OpenCode, Claude Code, GitHub Copilot, Cursor and Codex, or lend it as context to restyle an existing app.
- **Portable bundles**: download any design as a `.zip` that installs itself.
- **English and Spanish** across the gallery, the demos and the docs.
- **No dependencies**: vanilla browser modules and plain Node.

## Quick start

```bash
npm start
```

Then open http://localhost:4321. Requires Node.js 18 or newer.

## Designs

| Design | Demo product | Family | Mode |
|---|---|---|---|
| [Aurora Polar](designs/aurora-polar/DESIGN.md) | Kvitbre, personal banking | Aurora Finance | Light |
| [Aurora Desert](designs/aurora-desert/DESIGN.md) | Mesaline, business banking | Aurora Finance | Light |
| [Aurora Storm](designs/aurora-storm/DESIGN.md) | Squallmark, investing and trading | Aurora Finance | Dark |
| [Fluid Glass](designs/fluid-glass/DESIGN.md) | Merilune, multi-currency wallet | Fluid Glass | Light |
| [Fluid Storm](designs/fluid-storm/DESIGN.md) | Squallvane, crypto exchange | Fluid Glass | Dark |
| [Ivory Fluid](designs/ivory-fluid/DESIGN.md) | Maison Lisserand, private banking | Fluid Glass | Light |
| [Spatial UI](designs/spatial-ui/DESIGN.md) | Horizon, wealth planner | Spatial UI | Dark |
| [Spatial Polar](designs/spatial-polar/DESIGN.md) | Hemmly, shared household finances | Spatial UI | Light |
| [Spatial Relief](designs/spatial-relief/DESIGN.md) | Summit, a still wealth planner in clay windows | Spatial UI | Dark |
| [Midnight Gallery](designs/midnight-gallery/DESIGN.md) | Atelier, AI money advisor | Midnight Gallery | Dark |
| [Ember Ledger](designs/ember-ledger/DESIGN.md) | Flint, corporate cards and spend management | Ember Ledger | Light |
| [Soft Relief](designs/soft-relief/DESIGN.md) | Pebble, everyday banking and savings | Soft Relief | Light |
| [Halo Soft](designs/halo-soft/DESIGN.md) | Rillwise, money lessons and savings | Halo Soft | Light |
| [Halo Spatial](designs/halo-spatial/DESIGN.md) | Orbit, money lessons in floating windows | Halo Soft | Dark |
| [Halo Relief](designs/halo-relief/DESIGN.md) | Cairn, a still savings coach in clay windows | Halo Soft | Dark |
| [Halo Dusk](designs/halo-dusk/DESIGN.md) | Duskpenny, evening budgeting and money lessons | Halo Soft | Dark |
| [Contour](designs/contour/DESIGN.md) | Finanzas, a household budget in colones and dollars | Contour | Light |

## Documentation

| Guide | Covers |
|---|---|
| [Use a design with coding agents](docs/coding-agents.md) | Install into a project, lend as context, download bundles |
| [Add a design](docs/adding-a-design.md) | Scaffold, write `DESIGN.md`, build the demo, check it |
| [Reference](docs/reference.md) | Design families and palettes, commands, project layout, front matter |

## License

[MIT](LICENSE). Some designs adapt material from [freedesignmd](https://freedesignmd.com) (MIT) and [designmd.app](https://designmd.app) (CC BY 4.0), and the demos use [Lucide](https://lucide.dev) icons; their credits and licenses are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Design Library is an independent project and is not affiliated with, sponsored or endorsed by any company named in it. Product, company and font names belong to their owners and only describe compatibility or a visual style. All demo brands, people, accounts and transactions are fictional.
