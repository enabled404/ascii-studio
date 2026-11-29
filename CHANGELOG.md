# Changelog

All notable changes to **ASCII Studio** are documented in this file.

## [3.2.0] - 2026-11-30

### Added
- **Universal Command Palette (`⌘K` / `Ctrl+K`)**: Fuzzy instant search across all 106+ render styles, 26+ recipes, saved user presets, and studio actions with full keyboard navigation.
- **Style Browser Category Filters & Favorites**: One-click `★` style pinning (persisted locally) and horizontal category filter pills.
- **Custom User Presets Manager**: Save full studio looks locally, apply in one click, and export/import portable `.json` preset packs.
- **Landing Drag-and-Drop**: Drop any image or video directly onto the homepage to open it straight into the Studio.
- **Open-Source Community & CI Suite**: Added `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, GitHub Issue Templates, and GitHub Actions CI workflow.

### Changed
- **Single-Row Studio Topbar & Landing Navbar**: Consolidated navigation into a crisp single-row command bar, reclaiming vertical canvas space and eliminating mobile wrapping.
- **Native `<dialog>` Top-Layer Modals**: Upgraded Command Palette, Disclaimers, MCP Setup, Shortcuts, and Procedural Synthesizer modals to native `<dialog>` with `showModal()`, pure CSS scroll containment (`overscroll-behavior: contain`), and progressive light-dismiss fallback.
- **Code Splitting & Rendering Performance**: Added Vite `manualChunks` and `React.lazy` splitting (reducing initial entry chunk by ~73%), memoized procedural sample canvases, deferred below-the-fold Landing canvas previews via `IntersectionObserver` + `content-visibility: auto`, and added `scheduler.yield()` frame yielding in GIF/ZIP exporters.

### Security
- **Remote MCP Endpoint Hardening**: Disabled local filesystem reads in remote serverless mode, added DNS-verified SSRF & redirect protection, PNG/BMP decompression bomb guards, path-traversal slug allowlisting, input bounds clamping, and per-IP rate limiting.
- **Strict Production Security Headers**: Added strict CSP (`script-src 'self'`), HSTS preload, COOP, CORP, and `Permissions-Policy` in `vercel.json`, removing inline script handlers from `index.html`.
- **Client Export Hardening**: Added prototype-pollution stripping on decoded share links / preset imports, CSS color sanitization in HTML/SVG/React exporters, and Zip-Slip filename sanitization.

## [3.1.0] - 2026-11-19

### Added
- **Visualize Studio Suite**: 12 photorealistic real-world mockups and 10 interactive audio/math scientific visualizers.
- **Model Context Protocol (MCP) Server**: Hosted remote HTTP/SSE endpoint (`/api/mcp`) and local stdio server (`asciipro mcp`) with 7 tools and 3 resources.
- **Developer CLI (`npx asciipro`)**: Terminal commands for `convert`, `banner`, `visual`, `mockup`, `play`, `list`, and `mcp`.
- **Direct Repository Navigation & 20s Demo Recording**: Embedded interactive showcase demo and direct GitHub links across the platform.

## [3.0.0] - 2026-11-18

### Added
- **750+ Animated ASCII Art Library**: Interactive 60 FPS player, timeline scrubber, Studio import pipeline, Animated WebP muxer, MP4/WebM capture, frame ZIP archive, and terminal `curl` scripts.
- **Media Management Toolbar**: Seamless Replace Media and Clear/Delete controls without page reload.
- **Multi-Layer Text Studio, 8×8 Pixel Glyph Editor & Selective Masking**: Draggable text overlays with blend modes, custom ramp builder, and stamp pencil.
- **3D Multi-Light Engine & Multi-Band Web Audio**: Up to 4 draggable normal-mapped specular lights and real-time FFT audio modulation.
- **SEO, Author Attribution & Legal Disclaimers**: Complete Schema.org JSON-LD graph, PWA icons, and 5-clause privacy & ownership modal.
