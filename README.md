# Figma → MCP → Storybook → React

An agent-driven **design-to-code workflow**. Select a frame in Figma, and an AI coding agent (Claude Code) generates a typed React component plus its Storybook story, then checks the rendered result through Storybook. It reuses your real design-system components instead of hand-rolling markup.

![React](https://img.shields.io/badge/React-19-61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6) ![Storybook](https://img.shields.io/badge/Storybook-10-ff4785) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![MCP](https://img.shields.io/badge/Model_Context_Protocol-enabled-black)

![Storybook docs for a Button generated from a Figma component: variants, hover states and a typed props table](docs/storybook-button.png)

## Why

Design handoff is usually screenshots and redlines, and AI code generation usually ignores the components you already have. This project connects the two ends, so the agent works from **structured design data** (layout, tokens, variants) and **your own component library and story conventions**.

## Architecture

Hub-and-spoke, not a linear pipeline. MCP servers never talk to each other; the agent is the single client that orchestrates them.

```
                 Claude Code (agent = the hub)
                /             |             \
        Figma MCP       Storybook MCP        This repo
       (design in)   (conventions, preview,  (components +
                          story tests)        stories land here)
                \                            /
                 \------ Figma Code Connect -/
           (maps real components <-> Figma so
            future pulls reuse existing code)
```

| Piece | Role |
|---|---|
| **Figma MCP** (desktop server) | Supplies structured design context (layout, variables, design tokens, variants) plus `get_code_connect_map` |
| **Storybook MCP** (`@storybook/addon-mcp`) | Runs inside the Storybook dev server; exposes story conventions, story previews and story tests to the agent |
| **Figma Code Connect** | Maps real components (`Button`, `Header`) to their Figma counterparts so the agent reuses them instead of regenerating primitives |
| **`CLAUDE.md`** | Project memory: architecture, the working loop, and the rule to consult Storybook MCP before any UI work |

## The working loop

1. Select a frame in the Figma desktop app (or paste a layer URL).
2. The agent pulls structured design data from the Figma MCP server.
3. It asks the Storybook MCP server how stories are written in this repo.
4. It writes `Component.tsx` + `Component.stories.ts` into `src/`.
5. It checks the output across states with Storybook's preview and story-test tools (Vitest + Playwright, with a11y checks).
6. With Code Connect mappings published, existing design-system components are reused.

## Tech stack

- React 19, TypeScript 6, Vite 8
- Storybook 10 (`@storybook/react-vite`) with `addon-mcp`, `addon-a11y`, `addon-docs`, `addon-vitest`
- Vitest 4 browser mode + Playwright
- Figma Code Connect (`@figma/code-connect`)
- ESLint 10 with `typescript-eslint` and `eslint-plugin-storybook`

## Getting started

```bash
npm install
npx playwright install chromium   # one-time, for Storybook browser tests
npm run storybook                 # Storybook + MCP endpoint at http://localhost:6006/mcp
```

Then enable the Figma MCP server (Figma desktop → open a Design file → Dev Mode → enable MCP server) and start Claude Code in the project folder. `.mcp.json` registers both servers; confirm with `/mcp`.

Try:

> Use the Storybook MCP to fetch our story conventions, then build the Figma frame I have selected as a React component with a matching story.

Full setup, including publishing Code Connect mappings, is in [SETUP.md](SETUP.md).

## Scripts

| Command | What it does |
|---|---|
| `npm run storybook` | Storybook dev server on :6006 (the MCP endpoint only exists while this runs) |
| `npm run build-storybook` | Static Storybook build |
| `npm run dev` / `npm run build` | Vite app dev server / typecheck + build |
| `npm run figma:parse` | Validate Code Connect mappings locally |
| `npm run figma:publish` | Publish mappings to Figma (token from `.env`) |

## Project structure

```
.storybook/          Storybook config (addon-mcp registered)
src/stories/         Components, stories and *.figma.tsx Code Connect mappings
CLAUDE.md            Agent instructions and architecture notes
SETUP.md             Step-by-step setup
figma.config.json    Code Connect config
.mcp.json            MCP servers for Claude Code (Storybook + Figma)
```

## Notes

- Storybook MCP currently supports Vite-based React Storybook setups only.
- Replace the placeholder Figma URLs in `*.figma.tsx` with your own component links before publishing.

---

Built by [Michael Romanoff](https://github.com/mromanoff).
