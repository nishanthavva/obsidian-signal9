# Signal9 Release QA Playbook (A–Z)

Run this end-to-end verification suite before every release tag to prevent the regressions that most frequently break Obsidian community themes.

---

## Stage 1 — Automated Build, Policy & Anti-Pattern Gate (< 2 seconds)

```bash
node scripts/build.mjs
node scripts/check.mjs
```

`scripts/check.mjs` deterministically enforces:
- Clean `manifest.json` schema & Obsidian Community Theme naming policy
- Balanced CSS braces & zero `!important` escalations
- Zero `@import` statements and zero external network/file URLs (offline-first policy)
- All 4 self-contained Base64 WOFF2 variable fonts embedded
- **Style Settings `@settings` YAML parser safety** (zero nested `/*`, zero unquoted ` #` comments, unique setting IDs)
- **Known Obsidian Theme Anti-Patterns**: no bare `button {` leakage, no `width: max-content` table overflow, no `display: flex/grid` on CM6 `.HyperMD-codeblock-begin`, sidebar tab-header pseudo-element cleanup, 100% Dark/Light `--s9-*` token parity

---

## Stage 2 — Automated Browser A–Z Visual & DOM Audit

Open [`preview/qa-harness.html`](../preview/qa-harness.html) in any Chromium browser (or serve locally via `npx serve .` / `python -m http.server`) and run the built-in **A–Z Audit Bar** in:
1. **Dark Mode (Default Amber Gold)**
2. **Light Mode (Monochrome Ink)**
3. **Floating Workspace + Auto-Hide Ribbon + Floating Status Pill + Colored Folders**
4. **Each Accent Preset** (Terminal Sage, Ice Slate, Editorial Rose, Warm Terracotta, Muted Lavender)

Verify all **18 live DOM assertions** report `PASS` (0 failures), including:
- Zero horizontal scroll on 2-column prose tables
- Live Preview 3-dot code header visible & `.code-block-flair` centered within ±2px
- Heading collapse chevron `<svg>` hidden while `H1`–`H6` label remains clickable
- Sidebar tab-header hover/active renders ONE centered `30×30` pill (no double-box offset)
- Ribbon `.clickable-icon` SVGs dead-center with `0px` padding
- Properties stepper buttons completely borderless
- Inline code chips match Signal9 framed pill styling in both Reading View and Live Preview
- All 4 Tooltip arrow orientations, Command Palette, Context Menu, Hover Popover, Notice, Graph HUD, and Canvas render cleanly

---

## Stage 3 — Live Obsidian Desktop & Mobile Smoke Test (Demo Vault)

Sync the compiled theme into the standalone Demo Vault:

```bash
node scripts/build.mjs --vault="<path-to-your-demo-vault>"
```

Open `<path-to-your-demo-vault>` in Obsidian, reload (`Ctrl + R`), and verify the A–Z surfaces that only native Electron/WebGL renders:

### A. Workspace Chrome & Navigation
- [ ] Hover every **Left Ribbon** icon (Search, Quick Switcher, Graph, Canvas, Daily Note, Settings): crisp centered `30×30` hover box + crisp non-blinding tooltip.
- [ ] Click & hover **Sidebar Tab Headers** (Files, Search, Bookmarks, Outline, Backlinks, Tags): single crisp rounded highlight, zero offset/double rectangle.
- [ ] Check **Main Tabs** (active, inactive, hover, close button) and **Stacked Tabs** (vertical titles legible).
- [ ] Toggle **Style Settings → Signal9 → Workspace Chrome**: verify *Floating Card Workspace Layout*, *Auto-Hide Left Ribbon*, *Floating Status Bar Pill*, and *Color-Coded Top-Level Folders*.

### B. Live Preview vs. Reading View Parity
- [ ] Open `01 Guides/Local-First Sync Engine.md` (or `showcase/Screenshot-Demo.md`) in **both** Live Preview (`Ctrl + E`) and Reading View:
  - [ ] 3-dot header bar visible on fenced code blocks in **both** modes; `JavaScript` / `bash` flair vertically centered; 3 dots step aside cleanly when cursor enters opening ` ``` ` line.
  - [ ] Inline code (`fetch(url)`, `response.json()`, `sync.toml`) clearly framed with elevated fill and `1px` border in **both** modes.
  - [ ] 2-column Promise States table wraps cleanly with **zero horizontal scrollbar** in **both** modes.
- [ ] Open `04 Theme Test Suite/Complete Component Test Suite.md`:
  - [ ] Hover H1–H6 headings: colored vertical bar + `H1`–`H6` label fades in, **no collapse arrow chevron** appears; clicking `H1`–`H6` folds/unfolds and highlights label in focal accent when folded.
  - [ ] All 8 semantic callout colors render distinctly in Dark & Light modes.
  - [ ] All 9 alternate checkboxes (` `, `x`, `/`, `>`, `<`, `!`, `?`, `*`, `-`) render crisp icons in both modes.
  - [ ] Properties card at top: borderless inputs, aligned icons, semantic gold tag pills vs neutral list pills, borderless plugin stepper buttons.

### C. Editorial Extensions (`Editorial Extensions Showcase.md`)
- [ ] Semantic status tags (`#status/done`, `#status/in-progress`, `#priority/high`, `#type/rfc`, `#type/idea`, `#priority/low`) render tinted pills with dots in Reading View & Live Preview.
- [ ] `[!multi-column]` renders balanced side-by-side columns and collapses cleanly when pane narrows.
- [ ] `[!sidenote]` floats cleanly into outer margin on wide single pane (`≥ 1320px`) and tucks safely inside split panes without clipping.
- [ ] `[!timeline]` renders connected vertical rail with accent node on latest milestone.
- [ ] `[!tabs]` + `[!tab]+` / `[!tab]-` renders horizontal monospace tab strip; clicking tab titles toggles panels smoothly.
- [ ] `[!gallery]` arranges SVG figures side-by-side with monospace captions; click-and-hold zooms cleanly.
- [ ] `[!infobox]` floats key-value spec card cleanly beside prose.
- [ ] `[!board]` renders 3 horizontal Kanban swimlanes from plain Markdown lists.
- [ ] `[!note|clean no-icon compact]` strips tint/icon and tightens padding.
- [ ] Outliner 3-level nested lists show `● → ○ → ▪` bullets and highlight parent branch guide on hover.

### D. Overlays, Modals & Spatial Views
- [ ] **Command Palette** (`Ctrl + P`) & **Quick Switcher** (`Ctrl + O`): selected row clearly legible in both Dark and Light modes.
- [ ] **In-Note Find & Replace** (`Ctrl + F` / `Ctrl + H`): inputs, match counter, and action buttons aligned cleanly.
- [ ] **Settings Modal** (`Ctrl + ,`) & **Style Settings → Signal9**: every toggle, slider, dropdown, and color swatch parses and responds cleanly.
- [ ] **Context Menu** (right-click a file) & **Hover Page Preview** (`Ctrl + hover` a wikilink): clean `1px` frame, zero clipping.
- [ ] **Graph View** (`Ctrl + G`) & **Local Graph**: subtle dot-grid visible, directional arrows legible, floating HUD collapses/expands smoothly, color groups & sliders clean in both Dark and Light modes.
- [ ] **Canvas** (`Architecture Map.canvas`): dot field, cards, colored cards, selected ring, dashed group, edge labels, and bottom-right controls all crisp.

### E. Light Mode, Print/PDF & Mobile
- [ ] Switch to **Light Mode**: re-check contrast on active sidebar pills, Command Palette selection, inline code, links, Graph View nodes, and all 6 Accent Presets.
- [ ] **Export to PDF** on `Signal9 Handbook Home.md`: verify clean white background, dark ink, and no hidden interactive buttons.
- [ ] **Mobile / Narrow Window** (`< 640px`): verify multi-column, kanban, infobox, sidenotes, and properties stack cleanly with comfortable touch targets.
