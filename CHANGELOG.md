# Changelog

All notable changes to **ASCII Studio** are documented in this file.

## [4.0.0] - 2026-12-30

### Added
- **Breathtaking Procedural 3D Scenes**: Engineered 4 high-contrast raymarched and volumetric procedural scenes—**Event Horizon 3D** (gravitational black hole accretion disk), **Cyber Visor 3D** (dual-rim cyberpunk helmet portrait), **Liquid Chrome 3D** (iridescent Fresnel torus knot), and **Bioluminescent** (luminous deep-sea jellyfish)—as showcase artwork across the Hero, Gallery, and Studio.
- **Live Interactive 60 FPS Hero + Instant Webcam Mirror CTA**: Transformed the homepage hero into a living, breathing showcase with a real-time interactive magnetic cursor field (`Magnet`, `Matrix`, `Liquid`, `Pulse` modes + `Pause/Play` with `prefers-reduced-motion` respect), live telemetry bezel, ambient aurora lighting, and a 1-click **Live Webcam Mirror** launch button straight from the homepage.
- **Living Motion Engine for Any Static Photo**: Added an in-studio `⚡ Motion` engine (`Liquid Wave`, `Matrix Rain`, `Cyber Pulse`, `Orbit Light`, `Cursor Magnet`) that turns any uploaded photo, selfie, or artwork into living animated ASCII across all 106 styles and exports directly into looping Animated GIF and MP4/WebM video.
- **Interactive Share Card Studio (5 Gallery Themes & 4 Aspect Ratios)**: Built a live-preview modal framing any creation into **macOS Terminal**, **1984 CRT Monitor**, **Cyberpunk HUD**, **Museum Gallery**, or **Holographic Foil** posters across `16:9`, `1:1`, `4:5`, and `9:16` sizes with custom title, creator `@handle`, 1-click PNG download, and clipboard image copy.
- **4-Style Viral Contact Sheet Exporter**: Added 1-click export of a `1600×1140` 2×2 gallery grid comparing your active style alongside 3 contrasting iconic styles from the same image.

## [3.4.0] - 2026-12-29

### Added
- **Terminal Showcase Share Cards (16:9 & 1:1 PNG)**: Export framed macOS/retro terminal poster cards with soft ambient lighting, window chrome, style metadata, and an optional site badge toggle—ready for X/Twitter, Reddit, Discord, and Instagram.
- **Categorized Studio Export Hub**: Replaced the flat export grid with a live output specs card (real pixel dimensions at 1×–4K), a live Discord 2,000-character fit detector with a 1-click **Fit Discord** column adjuster, segmented `1× / 2× / 3× / 4K` PNG scale picker, live GIF frame progress bar, and grouped raster/motion/developer code sections.
- **Effects Studio Search & One-Click Shader Combos**: Added instant search across all 28 shaders, `All` / `Active` filter pills, highlighted active shader cards, and 4 one-click shader stacks (`CRT Retro`, `Cyber Glow`, `35mm Film`, `VHS Glitch`).
- **Quick Terminal Color Palettes & Curated Recipe Search**: Added 8 iconic one-click color palettes (`Matrix`, `Amber P39`, `Cyber Cyan`, `Synth Pink`, `Game Boy`, `Paper Ink`, `Phosphor Ice`, `Crimson HUD`) in Tune, plus instant search across all 52 curated recipes in Presets.
- **Pro Canvas Ergonomics**: Added **Hold-to-Peek Original** (`Space` hold or `👁 Peek` button), `Ctrl`/`⌘` + mouse wheel zoom (`50%–250%`), clickable `100%` zoom reset pill, and keyboard-accessible compare slider (`ArrowLeft`/`ArrowRight`).
- **Interactive Hero Sample Switcher**: Homepage visitors can now switch both the live sample scene and ASCII render style right on the hero Before/After slider, or pick/drop photos and videos straight into Studio.

### Fixed
- **Landing Video Drop & Clipboard Paste**: Fixed dropping videos onto the landing page (now routes properly to `loadVideoFile` instead of `loadImageFile`) and enabled pasting images/videos from clipboard directly from the landing page.
- **Audio-Synced Video Recording**: Fixed a stale closure in `doRecordVideo` so live Web Audio streams capture reliably in exported video clips.
- **Modal & Toast Hygiene**: Added `Escape` close support for the Animated Library modal, cleared timeout races on Landing toasts, and added cross-browser slider `aria-valuetext`, `color-scheme: dark`, and brand `::selection` styling.

## [3.3.0] - 2026-12-12

### Added
- **Resilient Preset Engine (IndexedDB + LocalStorage + Cross-Tab Sync)**: Rebuilt user preset persistence on a dual-layer IndexedDB + `localStorage` mirror with explicit storage health reporting (zero silent quota failures), `BroadcastChannel` cross-tab sync, and debounced auto-draft recovery across accidental page reloads.
- **Quick-Save Preset Modal (`⌘S` / `Ctrl+S`)**: Save current Studio looks from anywhere via keyboard shortcut, the Stage Bar `Save Preset` button, or Command Palette (`⌘K`) with live visual preview thumbnails and settings pills.
- **Full Preset Lifecycle Controls**: Visual thumbnail cards, active preset & modified ("Unsaved tweaks") detection, one-click `Update` overwrite, inline rename, duplicate, per-preset compact share link copy, single-preset `.json` export, drag-and-drop `.json` preset import, and **Undo** restoration in delete/overwrite toasts.
- **Custom Character Ramp Persistence**: Saved custom ramps (`customRamp`) now persist inside user presets, workspace drafts, undo history, and shareable links.
- **Live Panel Tab Badges & Upgraded Studio Controls**: Live active counts on `Effects`, `Presets`, and `Layers` tabs, active 3D lighting dot, tactile progress-filled sliders with double-click / `↺` reset to default, and editable hex inputs on color pickers.

### Changed
- **Compact Sparse Share URLs (~90% Shorter)**: Share links now serialize only active differences from defaults, shrinking typical links from ~4,075 characters to ~160–400 characters while maintaining full backward compatibility with legacy full payloads and pasted `#s=` URLs.
- **Presets Tab & Canvas-First Mobile Studio**: Renamed the `Recipes` tab to `Presets` for instant discoverability, fixed mobile Studio CSS Grid horizontal overflow on `390px` screens, reordered mobile Studio to display the live canvas first, and expanded touch action targets to 44px on coarse-pointer devices.

### Fixed
- **Deep Sanitization on Preset & Recipe Load**: Deep-merging partial, older, or imported presets onto `DEFAULT_SETTINGS` prevents crashes when `fx`, `focusMask`, `audioReactive`, `lights`, or `layers` keys are missing.
- **Clean Recipe Switching**: Applying a curated recipe now resets cleanly from defaults so previous color modes and post-effects never bleed into the new recipe.
- **Toast Timer Race & Hash Navigation**: Fixed premature toast dismissal on rapid actions (with hover/focus pause and accessible dismiss/Undo controls), iOS Safari `.json` file picker filtering, and same-document `#studio` / `#s=` hash navigation.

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
