# Usar un diseño con agentes de código

[English](coding-agents.md) · **Español** · [Volver al README](../README.es.md)

Cada página de diseño de la galería tiene una sección **Agentes de código** con dos formas de usar un diseño, y un botón **Descargar .zip** que lleva ambas.

| Opción | Cuándo usarla | Qué cambia en tu proyecto |
|---|---|---|
| [Instalar](#instalar-en-un-proyecto) | El diseño debe ser las reglas de un proyecto | Añade `design/`, un skill e instrucciones para agentes |
| [Contexto](#prestarlo-como-contexto) | Un agente debe cambiar el estilo de una app existente | Nada |
| [Descargar](#descargar-un-paquete) | Lo quieres todo sin conexión, o instalar sin la librería | Nada hasta que ejecutes su instalador |

## Instalar en un proyecto

```bash
npm --prefix <ruta-a-esta-libreria> run design -- install ivory-fluid --to <tu-app>
```

| Opción | Efecto |
|---|---|
| `--agents opencode,claude,copilot,cursor,codex` | Elige los agentes (por defecto, todos) |
| `--dry-run` | Muestra los cambios sin escribir nada |
| `--force` | Sobrescribe archivos que editaste o que no creó el instalador |
| `--replace` | Cambia un proyecto que ya tiene otro diseño |

Más adelante, ejecuta `update` o `uninstall` con el mismo `--to` para actualizar o quitar el diseño. Las rutas relativas se resuelven desde la carpeta donde ejecutas el comando.

### Qué escribe

| Ruta en tu proyecto | Para |
|---|---|
| `design/DESIGN.md`, `design/tokens.css`, `design/components.css` | Todos los agentes |
| `design/LICENSE`, `design/THIRD_PARTY_NOTICES.md` | La licencia MIT y los créditos del material adaptado; consérvalos junto a los archivos del diseño |
| `design/design.lock.json` | Qué se instaló, con hashes, para que actualizar y desinstalar sea seguro |
| `AGENTS.md` (bloque entre `<!-- design-library:start/end -->`) | OpenCode, Codex, GitHub Copilot, Cursor |
| `.agents/skills/design-<slug>/SKILL.md` | OpenCode, Codex, GitHub Copilot, Cursor |
| `.claude/skills/design-<slug>/SKILL.md` y `CLAUDE.md` (`@AGENTS.md`) | Claude Code |
| `.github/instructions/design.instructions.md` | GitHub Copilot, limitado a archivos de UI |
| `.cursor/rules/design.mdc` | Cursor, limitado a archivos de UI |

OpenCode, Copilot y Cursor también leen `.claude/skills`, así que `.agents/skills` solo se escribe si eliges Codex o si no eliges Claude Code.

### Seguridad

- Los archivos que edites después de instalar se conservan al actualizar y al desinstalar, salvo que uses `--force`.
- Los archivos existentes que no creó el instalador nunca se sobrescriben sin `--force`.
- Con `--replace`, todas las comprobaciones se hacen antes de escribir nada.
- Tu propio texto en `AGENTS.md` y `CLAUDE.md`, fuera del bloque gestionado, nunca se modifica.
- El instalador nunca edita el código de la app. Carga `design/tokens.css` y luego `design/components.css` en tu punto de entrada, o pídeselo a tu agente.

## Prestarlo como contexto

El **paquete de contexto** es un único archivo Markdown autosuficiente para un agente que cambia el estilo de una app existente. Contiene:

- una guía de refactor;
- las secciones 1-6, 8 y 9 de `DESIGN.md`;
- un índice de componentes construido a partir de `components.css`;
- los nombres de los tokens.

| Dónde | Cómo |
|---|---|
| Galería | **Copiar contexto**, **Copiar URL** o **context.md**, más un prompt inicial |
| HTTP | `/context/<slug>.md` para un diseño, `/llms.txt` para la lista de todos |
| Terminal | `npm run design -- context <slug>`, o añade `--out <archivo>` |

El paquete de contexto está en inglés.

## Descargar un paquete

**Descargar .zip** en la página de un diseño, o `npm run design -- pack <slug>`, genera:

```text
<slug>/
  DESIGN.md  tokens.css  components.css  demo.html
  context.md  design.json  README.md
  agent/           Skill y fragmentos de instrucciones
  install.mjs      Instalador, Node 18+, sin dependencias
```

La demo funciona sin conexión y el paquete se instala solo:

```bash
node install.mjs install --to <tu-app>
```

**Descargar librería (.zip)** en la portada, o `npm run design -- pack all`, empaqueta todos los diseños más `llms.txt`.
