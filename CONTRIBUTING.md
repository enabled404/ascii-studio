# Contributing to ASCII Studio

Thank you for your interest in contributing to **ASCII Studio**! Contributions of new render styles, animated ASCII pieces, export formats, performance improvements, accessibility fixes, and bug reports are welcome.

## Development Setup

Requirements: **Node.js 22+** and **npm 10+**.

```bash
git clone https://github.com/enabled404/ascii-studio.git
cd ascii-studio
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Useful Commands

```bash
# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview

# Run full Playwright verification suite (rendering, exports, CLI, security)
npm run selftest

# Run CLI locally
node bin/asciipro.js --help

# Run local stdio MCP server
node bin/mcp-server.js
```

## Architecture Overview

- `src/App.tsx` — Main Studio workspace, state management, keyboard shortcuts (`⌘K`), presets, and routing.
- `src/components/` — Modular UI suites (`Landing`, `CommandPalette`, `NativeDialog`, `AnimatedLibrary`, `VisualizerStudio`, `Tools`, `Banner`, `McpModal`, `DisclaimersModal`).
- `src/engine/` — Pure client-side graphics, sampling, 3D lighting, post-processing shaders, Web Audio FFT, exporters, mockups, and scientific visualizers.
- `packages/mcp-server/` & `api/mcp.js` — Zero-dependency MCP JSON-RPC 2.0 server (local stdio and Vercel serverless HTTP/SSE).
- `bin/` — `asciipro` CLI and `asciipro-mcp` entrypoints.
- `public/ascii-art/` — 750+ animated ASCII pieces, catalog index, and standalone terminal shell scripts.

## Pull Request Guidelines

1. Keep PRs focused and small where possible.
2. Follow conventional commit titles (`feat:`, `fix:`, `perf:`, `docs:`, `security:`).
3. Ensure `npm run build` succeeds with zero TypeScript errors and zero new warnings.
4. Keep the studio 100% client-side with zero telemetry, tracking scripts, or external media uploads.
5. Never commit secrets, `.env` files, or local build artifacts.
