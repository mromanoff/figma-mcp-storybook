# Setup — opening this in Claude Code

This project was scaffolded with React 19 + Vite + TypeScript + Storybook 10
(react-vite builder) and `@storybook/addon-mcp` already registered.

## 1. Install dependencies

```bash
npm install
npx playwright install chromium   # one-time; for Storybook's browser-based tests
```

(`node_modules` and `storybook-static` are not included in this archive — npm
install rebuilds them.)

## 2. Open in Claude Code

```bash
cd figma-mcp-storybook
claude
```

Claude Code reads `CLAUDE.md` automatically, so the architecture context and the
"always call Storybook MCP first" rule are loaded from the start.

## 3. MCP servers

`.mcp.json` is already in the repo with two servers configured:

- **storybook** — `http://localhost:6006/mcp`
  Live ONLY while the Storybook dev server is running. Start it in a separate
  terminal:
  ```bash
  npm run storybook
  ```
- **figma** — `http://127.0.0.1:3845/mcp` (desktop server)
  In the Figma desktop app: open a Design file → toggle Dev Mode (Shift+D) →
  enable the MCP server in the inspect panel. If you prefer Figma's remote
  server instead of the desktop one, swap the url accordingly.

When you launch `claude` in this folder it will pick up `.mcp.json`. Approve the
servers when prompted, then confirm with `/mcp` that both are connected.

> Alternative to editing .mcp.json by hand:
> `claude mcp add storybook --transport http http://localhost:6006/mcp --scope project`

## 4. Code Connect (component reuse)

`figma.config.json` plus two mappings — `src/stories/Button.figma.tsx` and
`src/stories/Header.figma.tsx` — are already set up. To activate them:

1. Open each `*.figma.tsx` and replace the placeholder Figma URL with the
   "Copy link to selection" URL of the matching component in Figma.
2. Validate locally (no token needed):
   ```bash
   npm run figma:parse
   ```
3. Add your token and publish so the MCP server can see the mappings:
   ```bash
   cp .env.example .env        # then paste your token into .env
   npm run figma:publish
   ```

`Button.figma.tsx` shows plain string/boolean/enum mapping; `Header.figma.tsx`
shows how to stub handler props (onLogin, etc.) and use figma.boolean's
value-mapping form. Copy whichever pattern fits when adding a new component.

## 5. First test

With Storybook running and Figma's MCP server enabled, try:

> "Use the Storybook MCP to fetch our story conventions, then build the Figma
> frame I have selected as a React component with a matching story."

## Verifying it works

- Visit `http://localhost:6006/mcp` in a browser — you'll see the available
  Storybook MCP tools listed.
- In Claude Code, `/mcp` should list `storybook` and `figma` as connected.
