<div align="center">

# Design Library

Sistemas de diseño para cualquier app, listos para tu agente de IA de código.

![Node 18+](https://img.shields.io/badge/node-%E2%89%A518-3c873a?style=flat-square)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-1f6feb?style=flat-square)
![Diseños](https://img.shields.io/badge/dise%C3%B1os-17-8250df?style=flat-square)
![Inglés · Español](https://img.shields.io/badge/i18n-EN%20%C2%B7%20ES-555?style=flat-square)
![Licencia MIT](https://img.shields.io/badge/licencia-MIT-555?style=flat-square)

[English](README.md) · **Español**

</div>

![Galería de Design Library](docs/images/gallery-es.jpg)

## Descripción

Design Library es una galería local de sistemas de diseño. Cada diseño incluye un `DESIGN.md` que los agentes de IA de código pueden seguir, `tokens.css` y `components.css` listos para usar, y una demo de producto en vivo hecha con esos mismos archivos.

## Características

- **Diecisiete sistemas de diseño**, de vidrio y espaciales a neumórficos, editoriales y planos, cada uno en modo claro y oscuro y con contraste WCAG AA verificado. Cada uno trae una demo en vivo de un producto realista.
- **Galería en vivo** con paletas, roles de color, escala tipográfica y todos los archivos listos para copiar.
- **Listos para agentes**: instala un diseño en un proyecto para OpenCode, Claude Code, GitHub Copilot, Cursor y Codex, o préstalo como contexto para cambiar el estilo de una app existente.
- **Paquetes portables**: descarga cualquier diseño como un `.zip` que se instala solo.
- **Inglés y español** en la galería, las demos y la documentación.
- **Sin dependencias**: módulos nativos del navegador y Node puro.

## Arranque rápido

```bash
npm start
```

Luego abre http://localhost:4321. Requiere Node.js 18 o superior.

## Diseños

| Diseño | Producto de la demo | Familia | Modo |
|---|---|---|---|
| [Aurora Polar](designs/aurora-polar/DESIGN.md) | Kvitbre, banca personal | Aurora Finance | Claro |
| [Aurora Desert](designs/aurora-desert/DESIGN.md) | Mesaline, banca de empresas | Aurora Finance | Claro |
| [Aurora Storm](designs/aurora-storm/DESIGN.md) | Squallmark, inversión y trading | Aurora Finance | Oscuro |
| [Fluid Glass](designs/fluid-glass/DESIGN.md) | Merilune, billetera multidivisa | Fluid Glass | Claro |
| [Fluid Storm](designs/fluid-storm/DESIGN.md) | Squallvane, exchange cripto | Fluid Glass | Oscuro |
| [Ivory Fluid](designs/ivory-fluid/DESIGN.md) | Maison Lisserand, banca privada | Fluid Glass | Claro |
| [Spatial UI](designs/spatial-ui/DESIGN.md) | Horizon, planificación patrimonial | Spatial UI | Oscuro |
| [Spatial Polar](designs/spatial-polar/DESIGN.md) | Hemmly, finanzas compartidas del hogar | Spatial UI | Claro |
| [Spatial Relief](designs/spatial-relief/DESIGN.md) | Summit, un planificador patrimonial quieto en ventanas de arcilla | Spatial UI | Oscuro |
| [Midnight Gallery](designs/midnight-gallery/DESIGN.md) | Atelier, asesor financiero con IA | Midnight Gallery | Oscuro |
| [Ember Ledger](designs/ember-ledger/DESIGN.md) | Flint, tarjetas corporativas y control de gastos | Ember Ledger | Claro |
| [Soft Relief](designs/soft-relief/DESIGN.md) | Pebble, banca diaria y ahorro | Soft Relief | Claro |
| [Halo Soft](designs/halo-soft/DESIGN.md) | Rillwise, lecciones de dinero y ahorro | Halo Soft | Claro |
| [Halo Spatial](designs/halo-spatial/DESIGN.md) | Orbit, lecciones de dinero en ventanas flotantes | Halo Soft | Oscuro |
| [Halo Relief](designs/halo-relief/DESIGN.md) | Cairn, un coach de ahorro quieto en ventanas de arcilla | Halo Soft | Oscuro |
| [Halo Dusk](designs/halo-dusk/DESIGN.md) | Duskpenny, presupuesto nocturno y lecciones de dinero | Halo Soft | Oscuro |
| [Contour](designs/contour/DESIGN.md) | Finanzas, un presupuesto del hogar en colones y dólares | Contour | Claro |

## Documentación

| Guía | Contenido |
|---|---|
| [Usar un diseño con agentes de código](docs/coding-agents.es.md) | Instalar en un proyecto, prestar como contexto, descargar paquetes |
| [Añadir un diseño](docs/adding-a-design.es.md) | Crear la carpeta, escribir `DESIGN.md`, construir la demo, validarla |
| [Referencia](docs/reference.es.md) | Familias y paletas, comandos, estructura del proyecto, front matter |

## Licencia

[MIT](LICENSE). Algunos diseños adaptan material de [freedesignmd](https://freedesignmd.com) (MIT) y [designmd.app](https://designmd.app) (CC BY 4.0), y las demos usan íconos de [Lucide](https://lucide.dev); sus créditos y licencias están en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Design Library es un proyecto independiente y no tiene relación, patrocinio ni aval de ninguna empresa que se mencione. Los nombres de productos, empresas y fuentes pertenecen a sus dueños y solo describen compatibilidad o un estilo visual. Todas las marcas, personas, cuentas y movimientos de las demos son ficticios.
