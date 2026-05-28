# CLAUDE.md

Project memory for Claude Code. This file carries over the context from the
chat session where this project was scaffolded.

## What we're building

A design-to-code workflow: pull a design from **Figma**, generate a **React**
component plus its **Storybook** story, write it into this repo, then verify the
rendered result back through Storybook. The goal is design-informed code
generation that reuses our real components instead of hand-rolling markup.

## Architecture — read this before reasoning about the pipeline

The mental model is **hub-and-spoke, NOT a linear pipeline.** MCP servers never
talk to each other. They both connect to a single MCP *client* — you, Claude
Code — which orchestrates everything.

```
                    Claude Code (the agent = the hub)
                   /            |            \
            Figma MCP     Storybook MCP    This repo
          (design in)   (stories/preview)  (filesystem;
               \         /tests)            you write here)
                \                              /
                 \------- Code Connect --------/
              (maps real components <-> Figma so
               future pulls reuse our code)
```

- **Figma MCP** feeds structured design context (layout, variables, design
  tokens, variants) — not screenshots. The desktop server also exposes
  `get_code_connect_map`, which reuses our actual components.
- **Storybook MCP** (`@storybook/addon-mcp`) runs *inside* the Storybook dev
  server and exposes tools to learn our story conventions, preview stories, and
  run story tests.
- **This repo** is just your filesystem access. Component + story files land in
  `src/`.

## Stack (verified at scaffold time)

- React 19.2.x (latest)
- Vite 8 + `@vitejs/plugin-react`
- TypeScript 6
- Storybook 10.4.x on the **`@storybook/react-vite`** builder (the Vite builder
  is required by addon-mcp)
- `@storybook/addon-mcp` ^0.6 — already registered in `.storybook/main.ts`

## MANDATORY rule for UI work

Before doing ANY UI, frontend, or React development, ALWAYS call the Storybook
MCP server first to get further instructions and our story conventions. Do not
free-hand components. After writing a component, generate/link its story and
verify it via the Storybook MCP preview/test tools.

## The working loop

1. User selects a frame in the Figma desktop app (or pastes a Figma layer URL).
2. Pull structured design data via the Figma MCP server.
3. Call the Storybook MCP `get-storybook-story-instructions` tool to learn how
   stories are written here.
4. Write `Component.tsx` + `Component.stories.ts` into `src/`.
5. Use the Storybook MCP `preview-stories` / `run-story-tests` tools to verify
   the rendered output across states.
6. With Figma Code Connect configured, reuse existing design-system components
   rather than regenerating primitives.

## Commands

- `npm run dev` — Vite app dev server
- `npm run storybook` — Storybook dev server on :6006. **The Storybook MCP
  endpoint at http://localhost:6006/mcp only exists while this is running.**
- `npm run build` — typecheck + build the app
- `npm run build-storybook` — build static Storybook
- `npx playwright install chromium` — run once locally; needed for Storybook's
  Vitest/a11y browser tests (the sandbox couldn't fetch the browser binaries)

## Code Connect (closes the loop)

`figma.config.json` + `src/stories/Button.figma.tsx` map our real Button to its
Figma component. This is the single most important piece for component reuse —
without it the agent regenerates primitives from scratch every time; with it,
`get_code_connect_map` tells the agent that `Button` already exists and how its
props map. Mappings live in `*.figma.tsx` files next to each component.

- Validate a mapping (no network):  `npm run figma:parse`
- Publish to Figma (reads token from `.env`):  `npm run figma:publish`
- Un-publish:  `npm run figma:unpublish`
- The `figma.*` prop names must match the Figma component's property names
  exactly (case-sensitive). Replace the placeholder URL in each `*.figma.tsx`
  with the real "Copy link to selection" URL.

Two mappings ship as patterns: `Button.figma.tsx` (plain string/boolean/enum)
and `Header.figma.tsx` (handler props stubbed, plus figma.boolean's
value-mapping form). Copy whichever fits when adding a new component.

## Caveats

- Storybook MCP currently supports only **Vite-based, React** Storybook setups.
- The Storybook MCP endpoint is live only while `npm run storybook` is running.
- Figma MCP: open a Design file, toggle Dev Mode, enable the MCP server. The
  feature is free during Figma's beta period.
