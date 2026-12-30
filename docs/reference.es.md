# Referencia

[English](reference.md) · **Español** · [Volver al README](../README.es.md)

## Familias de diseño

| Familia | Diseños | Carácter |
|---|---|---|
| Aurora Finance | Aurora Polar, Aurora Desert, Aurora Storm | [Aurora Glass](https://freedesignmd.com/system/aurora-glass): vidrio esmerilado sobre manchas de color difuminadas, Plus Jakarta Sans, botones píldora |
| Fluid Glass | Fluid Glass, Fluid Storm, Ivory Fluid | Manchas iridiscentes que cambian de forma, bordes cromáticos, esquinas de 12px, resortes de 400-600 ms |
| Spatial UI | Spatial UI, Spatial Polar, Spatial Relief | Ventanas y ornamentos al estilo visionOS, esquinas de 24/48/72px, luz al pasar la mirada y profundidad |
| Midnight Gallery | Midnight Gallery | Galería nocturna plana y editorial, titulares serif, mosaicos de color luminosos |
| Ember Ledger | Ember Ledger | Instrumento de gastos en concreto blanco: Inter compacta, tarjetas planas de 12px, líneas finas, una sola acción ember |
| Soft Relief | Soft Relief | Neumorfismo: un solo material de arcilla, luz y sombra en pareja, controles que se hunden, una sola acción cobalto |
| Halo Soft | Halo Soft, Halo Spatial, Halo Relief, Halo Dusk | Neumorfismo de vidrio suave: almohadas blancas esmeriladas con borde brillante sobre bruma lavanda, arte 3D azul brillante, una acción en degradado que resplandece |
| Contour | Contour | Libro de cuentas del hogar sobre un mapa topográfico: curvas de nivel finas sobre gris niebla, tarjetas blancas translúcidas, controles segmentados en píldora, un solo azul marino |

Fluid Storm y Spatial Polar toman los colores y la tipografía de Aurora Storm y Aurora Polar, y conservan los componentes de su propia familia. Spatial Relief mantiene la estructura y el vocabulario de Spatial UI, pero cambia el vidrio por el material de Soft Relief y quita la inclinación, el crecimiento al mirar y los rebotes. Halo Spatial y Halo Relief conservan los componentes de Halo Soft dentro de la estructura (entorno, ventanas, ornamentos) y los colores de Spatial UI y Spatial Relief; Halo Relief es quieto como Spatial Relief. Halo Dusk mantiene la estructura de Halo Soft en grafito neutro con un solo acento cian.

## Paletas

Cada diseño sigue un reparto 60-30-10: el 60% es el lienzo y el espacio para respirar, el 30% son tarjetas, estructura y profundidad, y el 10% es para la acción principal, las alertas y el único detalle que debe verse primero.

| Diseño | 60% | 30% | 10% |
|---|---|---|---|
| Aurora Polar | Polar White `#F1F3F4` | Glacier Blue `#9CC6E0` | Racing Red `#E4002B` |
| Aurora Desert | Desert Sand `#D8C3A0` | Olive Green `#5B5E3C` | Signal Yellow `#FFD21F` |
| Aurora Storm | Storm Gray `#5A6068` | Matte Black `#1C1D20` | Safety Orange `#FF5F00` |
| Fluid Glass | Neutral White `#FFFFFF` | Charcoal `#1A1A1A` | Electric Blue `#0066FF` |
| Fluid Storm | Storm Gray `#5A6068` | Matte Black `#1C1D20` | Safety Orange `#FF5F00` |
| Ivory Fluid | Antique Ivory `#EEE3CC` | Piano Black `#151515` | Surf Turquoise `#00C2B5` |
| Spatial UI | Environment `#0B1220` | Frosted Glass `#FFFFFF` | Vibrant Active `#64D2FF` |
| Spatial Polar | Polar White `#F1F3F4` | Glacier Blue `#9CC6E0` | Racing Red `#E4002B` |
| Midnight Gallery | Obsidian `#0F1011` | Graphite `#2E2E2E` | Iris Gleam `#847DFF` |
| Spatial Relief | Dusk Clay `#2C3039` | Relief `#16181D` | Vibrant Active `#64D2FF` |
| Ember Ledger | Paper `#FFFFFF` | Carbon `#15191E` | Ember `#FF5900` |
| Soft Relief | Clay `#E6E9EF` | Relief `#A3B1C6` | Cobalt `#3B5BDB` |
| Halo Soft | Periwinkle Mist `#E9EFFC` | Navy Ink `#0B1233` | Halo Blue `#1F55E8` |
| Halo Spatial | Environment `#0B1220` | Frosted Glass `#FFFFFF` | Vibrant Active `#64D2FF` |
| Halo Relief | Dusk Clay `#2C3039` | Relief `#16181D` | Vibrant Active `#64D2FF` |
| Halo Dusk | Graphite Dusk `#202227` | Pearl `#2A2D34` | Vibrant Active `#64D2FF` |
| Contour | Contour Fog `#EEF1F4` | Cloud `#FFFFFF` | Harbor Navy `#1B3A6B` |

## Comandos

`qa` y `shot` necesitan Chrome, Edge o Chromium; define `BROWSER_PATH` si no lo encuentran. Levantan su propio servidor.

| Comando | Qué hace |
|---|---|
| `npm start` | Sirve la librería en el puerto 4321 (`PORT` lo cambia). El registro, `/llms.txt` y `/context/<slug>.md` se regeneran en cada petición. |
| `npm run check` | Valida cada diseño: archivos y campos obligatorios, WCAG AA (4.5:1) para cada par de texto en ambos modos, `tokens.css` contra el front matter y las secciones 7 y 10 de `DESIGN.md` contra el CSS. Sale con código 1 si hay problemas. |
| `npm run new -- <slug> ["Nombre"]` | Crea `designs/<slug>/` a partir de `templates/design/` y le aplica `sync`. |
| `npm run sync -- <slug>… \| --all [--no-tokens] [--check]` | Regenera `tokens.css` desde el front matter (conserva sus pilas de fuentes) y las secciones 7 y 10 de `DESIGN.md` desde `components.css` y `tokens.css`. Con `--check` solo informa de diferencias. |
| `npm run qa -- <slug> [--widths 390,1024] [--langs en,es] [--themes light,dark] [--screens "#kit"]` | Abre la demo en un navegador sin interfaz y reporta desbordamiento horizontal por pantalla, texto sin traducir al español, errores en tiempo de ejecución y fallos del contrato con la galería. |
| `npm run shot -- <slug> [--hash kit] [--theme dark] [--lang es] [--width 390] [--height 900] [--out archivo]` | Guarda una captura de la demo (PNG en la carpeta temporal por defecto). `--gallery` captura la galería; `--scale 0.8334 --out docs/images/gallery-es.jpg` genera las imágenes del README. |
| `npm run contrast -- <texto> <fondo> [<capa>…] [--design <slug> --mode dark]` | Contraste WCAG sobre capas apiladas, incluso translúcidas; los valores son colores o nombres de tokens de un diseño. |
| `npm run build` | Escribe `registry.json`, `llms.txt` y `context/<slug>.md` para hosting estático. Git los ignora. |
| `npm run design -- <comando>` | `list`, `install`, `update`, `uninstall`, `context` y `pack`. Ejecuta `npm run design -- help` para ver las opciones. |

## Idiomas

- La galería, todas las demos y la documentación están en inglés y español.
- El switch **EN | ES** de la galería cambia la galería y las demos que muestra; la primera visita sigue el idioma del navegador.
- Cada demo tiene su propio botón ES/EN, acepta `?lang=en|es` y comparte la elección guardada con la galería.
- Solo cambia el texto: los números y las monedas conservan el formato en-US.
- `DESIGN.md`, los tokens, los componentes y los archivos para agentes se mantienen en inglés.

## Estructura del proyecto

```text
index.html               Estructura de la galería
app/                     Código de la galería (módulos ES nativos, sin compilación)
  app.js, app.css        Galería, página de detalle y guía
  lib/color.js           Cálculo de contraste, compartido con los scripts
  lib/i18n.js            Mensajes de la galería en inglés y español
  lib/bundle.js          Paquete de contexto, skill, fragmentos para agentes y archivos del paquete
  lib/zip.js             Generador ZIP mínimo
  vendor/marked.min.js   Renderizador de Markdown (MIT)
scripts/                 Scripts de Node: serve, check, new, sync, qa, shot, contrast, build, design
  lib/apply-bundle.js    El instalador, que viaja como install.mjs en cada paquete
  lib/tokens.js          Generador de tokens.css que usan new y sync
  lib/browser.js         Ejecutor de Chrome/Edge sin interfaz y servidor temporal para qa y shot
.agents/skills/          Skills para agentes: add-design y design-qa
templates/design/        Archivos base para npm run new
designs/<slug>/          Una carpeta por diseño
docs/                    Estas guías y las capturas del README
LICENSE                  Licencia MIT
THIRD_PARTY_NOTICES.md   Créditos y licencias del material adaptado, los íconos y las fuentes
```

## Front matter de DESIGN.md

El esquema sigue `freedesignmd/v2`, de [freedesignmd](https://freedesignmd.com): `name`, `slug`, `description`, `aesthetic`, `industry`, `default_mode`, `fonts`, `colors.light|dark`, `chart`, `type`, `spacing`, `radius`, `shadow`, `motion`, `layout` y `extras`. La galería añade estas claves:

| Clave | Para qué sirve |
|---|---|
| `family`, `edition` | Agrupan variantes de una misma base, como Aurora Finance · Polar |
| `based_on`, `based_on_url` | Citan el sistema del que deriva un diseño |
| `tags` | Términos de búsqueda adicionales |
| `palette` | El reparto 60-30-10: una lista de `{ role, share, name, hex }` |
| `demo` | Una línea que describe el producto de la demo |
| `i18n.es.description`, `i18n.es.demo` | El texto en español que la galería muestra para `description` y `demo` |
| `created`, `order` | Orden: los más nuevos primero, luego `family`, luego `order` |
