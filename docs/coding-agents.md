# Use a design with coding agents

**English** · [Español](coding-agents.es.md) · [Back to README](../README.md)

Each design page in the gallery has a **Coding agents** section with two ways to use a design, and a **Download .zip** button that carries both.

| Option | Use it when | What changes in your project |
|---|---|---|
| [Install](#install-into-a-project) | The design should become the rules of a project | Adds `design/`, a skill and agent instructions |
| [Context](#lend-it-as-context) | An agent should restyle an existing app | Nothing |
| [Download](#download-a-bundle) | You want everything offline, or to install without the library | Nothing until you run its installer |

## Install into a project

```bash
npm --prefix <path-to-this-library> run design -- install ivory-fluid --to <your-app>
```

| Option | Effect |
|---|---|
| `--agents opencode,claude,copilot,cursor,codex` | Choose the agents (default: all) |
| `--dry-run` | Preview the changes without writing |
| `--force` | Overwrite files you edited, or files the installer did not create |
| `--replace` | Switch a project that already has another design |

Run `update` or `uninstall` with the same `--to` to refresh or remove the design later. Relative paths resolve from the folder where you run the command.

### What it writes

| Path in your project | For |
|---|---|
| `design/DESIGN.md`, `design/tokens.css`, `design/components.css` | Every agent |
| `design/LICENSE`, `design/THIRD_PARTY_NOTICES.md` | The MIT License and the credits of adapted material; keep them with the design files |
| `design/design.lock.json` | What was installed, with hashes, so update and uninstall are safe |
| `AGENTS.md` (block between `<!-- design-library:start/end -->`) | OpenCode, Codex, GitHub Copilot, Cursor |
| `.agents/skills/design-<slug>/SKILL.md` | OpenCode, Codex, GitHub Copilot, Cursor |
| `.claude/skills/design-<slug>/SKILL.md` and `CLAUDE.md` (`@AGENTS.md`) | Claude Code |
| `.github/instructions/design.instructions.md` | GitHub Copilot, scoped to UI files |
| `.cursor/rules/design.mdc` | Cursor, scoped to UI files |

OpenCode, Copilot and Cursor also read `.claude/skills`, so `.agents/skills` is only written when Codex is selected or Claude Code is not.

### Safety

- Files you edit after installing are kept on update and uninstall unless you pass `--force`.
- Existing files the installer did not create are never overwritten without `--force`.
- With `--replace`, every check runs before anything is written.
- Your own text in `AGENTS.md` and `CLAUDE.md`, outside the managed block, is never changed.
- The installer never edits app code. Load `design/tokens.css` and then `design/components.css` in your entry point, or ask your agent to.

## Lend it as context

The **context pack** is one self-contained Markdown file for an agent that restyles an existing app. It contains:

- a refactor brief;
- sections 1-6, 8 and 9 of `DESIGN.md`;
- a component index built from `components.css`;
- the token names.

| Where | How |
|---|---|
| Gallery | **Copy context**, **Copy URL** or **context.md**, plus a starter prompt |
| HTTP | `/context/<slug>.md` for one design, `/llms.txt` for the list of all of them |
| Terminal | `npm run design -- context <slug>`, or add `--out <file>` |

The context pack is in English.

## Download a bundle

**Download .zip** on a design page, or `npm run design -- pack <slug>`, produces:

```text
<slug>/
  DESIGN.md  tokens.css  components.css  demo.html
  context.md  design.json  README.md
  agent/           Skill and instruction snippets
  install.mjs      Installer, Node 18+, no dependencies
```

The demo opens offline, and the bundle installs itself:

```bash
node install.mjs install --to <your-app>
```

**Download library (.zip)** on the home page, or `npm run design -- pack all`, packs every design plus `llms.txt`.
