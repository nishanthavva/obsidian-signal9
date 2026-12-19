# Signal9

**Signal9** is an editorial technical-handbook theme for [Obsidian](https://obsidian.md/), crafted around refined typography, warm tonal elevation, and crisp visual restraint.

It ships with full **Dark** and **Light** modes, **zero external network calls**, and bundled open-source variable fonts so it renders identically on desktop and mobile with zero manual setup.

---

## Preview

### Dark Mode

![Signal9 Dark Mode](screenshots/dark.png)

### Light Mode

![Signal9 Light Mode](screenshots/light.png)

---

## Features

### Dual-Mode Color System

Signal9 replaces heavy drop shadows with subtle tonal layering and crisp `1px` hairlines.

| Surface | Dark Mode | Light Mode |
| --- | --- | --- |
| Outer Frame / Chrome | `#080808` | `#f1f2f5` |
| Sidebars & Popovers | `#0d0d0c` | `#f5f6f8` |
| Editor & Reading Canvas | `#0b0b0b` | `#fbfbfc` |
| Cards, Tables & Code Blocks | `#100f0e` | `#ffffff` |
| Primary Ink | `#f4f3f1` | `#14161a` |
| Primary Accent | `#f5c451` (Amber-Gold) | `#14161a` (Ink) + `#f5c451` CTAs |

### Zero-Setup Embedded Typography (100% Offline)

All three editorial fonts are bundled directly inside `theme.css` as Latin-subset Base64 variable `.woff2` files (SIL Open Font License 1.1). No external network requests are made and no manual font installation is required on Windows, macOS, Linux, iOS, or Android.

- **DM Sans** (`Signal9 Sans`, regular + italic): UI chrome, tightly tracked bold headings, and comfortable `1.68` prose.
- **JetBrains Mono** (`Signal9 Mono`): uppercase tracked `H6` eyebrows, status telemetry, `#tag` command badges, inline code chips, and fenced code blocks.
- **Source Serif 4** (`Signal9 Serif`): editorial blockquotes paired with a crisp `2px` accent rule.

User font overrides configured in **Obsidian > Settings > Appearance > Font** continue to take priority automatically.

### Editorial Reading & Writing Experience

- **3-Dot Code Blocks**: Bordered card container with a monochrome 3-dot window header bar, floating copy button, and a balanced syntax palette for both Reading View (Prism) and Live Preview (CodeMirror 6).
- **3-Column Handbook Navigation**: Warm amber-gold active file pills in Dark Mode, solid ink active file pills in Light Mode, active left-rail Outline indicators, and styled Stacked Tabs.
- **Structured Markdown**: Rounded bordered card tables, semantic `1px` callouts, framed YAML Properties cards, diagonal hatched `<hr>` dividers, `<kbd>` keycaps, `<progress>` bars, Mermaid diagrams, and MathJax display cards.
- **Print & Accessibility**: Dedicated `@media print` PDF export styles, keyboard `:focus-visible` focus rings, and `@media (prefers-reduced-motion: reduce)` support.

---

## Installation

### 1. Community Themes (After Registry Listing)

1. Open **Settings > Appearance > Themes > Manage**.
2. Search for **Signal9**.
3. Click **Install and use**.

### 2. Beta / Pre-Release Tracking via BRAT

If you want to track pre-release updates directly from GitHub:

1. Install and enable the **BRAT** community plugin.
2. Open the Command Palette (`Ctrl/Cmd + P`) and run **BRAT: Add a beta theme for testing**.
3. Enter this repository path (`nishanthavva/obsidian-signal9`).

### 3. Manual Installation

1. Download `theme.css` and `manifest.json` from the latest GitHub Release (or clone this repository).
2. Copy both files into:
   ```text
   <YourVault>/.obsidian/themes/Signal9/
   ```
3. Open **Settings > Appearance > Themes** and select **Signal9**.
4. *(Optional)* Copy [`showcase/Signal9-Showcase.md`](showcase/Signal9-Showcase.md) into your vault to inspect every component live.

### 4. Direct Vault Sync (Local Development)

Build and sync straight into a local Obsidian vault in one command:

```bash
node scripts/build.mjs --vault="C:\path\to\your\vault"
```

Add `--watch` to rebuild and sync automatically when editing `src/*.css`:

```bash
node scripts/build.mjs --watch --vault="C:\path\to\your\vault"
```

---

## Customization (Style Settings Plugin)

Install the **Style Settings** community plugin to unlock Signal9's customization panel under **Settings > Style Settings > Signal9**.

| Setting | Default | Description |
| --- | --- | --- |
| Minimal Code Blocks (Hide 3-Dot Header) | Off | Removes the monochrome 3-dot top bar from fenced code blocks |
| Minimal Hairline Dividers | Off | Replaces diagonal hatched horizontal rules with a plain `1px` hairline |
| Sans-Serif Blockquotes | Off | Renders blockquotes in DM Sans instead of Source Serif 4 |
| Underline Links in Dark Mode | Off | Adds subtle gold underlines to internal and external links in Dark Mode |
| Amber-Gold Accent in Light Mode | Off | Uses warm amber-gold for Light Mode links, active pills, and outline indicators |
| Disable Alternate Checkboxes | Off | Turns off custom icons for extended task markers |
| Compact Heading Scale | Off | Tightens heading sizes for dense technical reference notes |
| Readable Line Width | `720px` | Adjusts maximum reading/editing column measure (`560px` to `1100px`) |
| Prose Line Height | `1.68` | Controls vertical rhythm for body text and lists (`1.35` to `1.95`) |
| Dark Mode Surface Preset | Obsidian (`#0b0b0b`) | Switch between Obsidian Default, True Black OLED (`#000000`), and Elevated Charcoal (`#141413`) |
| Primary CTA Accent Fill | `#f5c451` | Overrides the fill color for primary buttons and toggle switches |
| Primary Accent Color | `#f5c451` / `#14161a` | Overrides links, blockquote bar, and active outline indicators per mode |

---

## Alternate Task Checkboxes

Signal9 includes built-in styling for common extended checkbox states (can be disabled in Style Settings):

| Syntax | State | Visual Style |
| --- | --- | --- |
| `- [ ]` | Open | Crisp rounded bordered box |
| `- [x]` | Completed | Accent fill with checkmark and muted text |
| `- [/]` | In Progress | Half-filled accent indicator |
| `- [>]` | Forwarded / Deferred | Blue forward arrow |
| `- [<]` | Scheduled | Cyan return arrow |
| `- [!]` | Important | Red exclamation mark |
| `- [?]` | Question | Purple question mark |
| `- [*]` | Starred | Amber-gold star |
| `- [-]` | Cancelled | Muted dash with strikethrough text |

---

## Per-Note Helper Classes (`cssclasses`)

Add any of the following classes to a note's YAML frontmatter:

```yaml
---
cssclasses:
  - cards
  - readable-wide
---
```

| Class | Effect |
| --- | --- |
| `wide` or `full-width` | Expands the note canvas to 100% of the pane width |
| `readable-wide` | Sets the column width to `960px` for specs and wide tables |
| `cards` | Turns Markdown and Dataview tables into a responsive bordered card grid |
| `img-grid` | Arranges adjacent images in a paragraph into a responsive side-by-side grid |
| `kanban` | Turns top-level 2-tier Markdown lists into horizontal Kanban swimlanes |
| `row-alt` | Adds subtle alternating zebra striping to table rows |
| `table-lines` | Adds crisp vertical `1px` hairlines between table columns |
| `table-compact` | Switches tables to dense technical padding and compact font sizing |
| `table-sticky` | Keeps table `thead` column headers pinned while scrolling |
| `no-title` | Hides the inline note title for clean dashboards and index pages |

---

## Built-In Editorial Extensions

Signal9 includes native zero-plugin styling for the most popular Obsidian workflow layouts:

| Feature | Markdown Syntax | Notes |
| --- | --- | --- |
| **Multi-Column Callouts** | `> [!multi-column]` (optional `\|2`, `\|3`, `\|4`, `\|no-wrap`, `\|center-fixed`) | MCL-compatible; supports borderless `> [!blank]` child columns |
| **Tufte Margin Sidenotes** | `> [!sidenote]` or `> [!margin]` (optional `\|left`, `\|inline`) | Floats into the outer margin on wide single panes; stays inline on narrow/split panes |
| **Vertical Timelines** | `> [!timeline]` | Connected milestone rail for bullet lists or nested callouts |
| **Interactive Tabbed Callouts** | `> [!tabs]` with nested `> [!tab]+ Title` / `> [!tab]- Title` | Zero-JS tab strip powered by Obsidian's native collapsible callouts |
| **Image Grids, Captions & Zoom** | `> [!gallery]`, `#grid`, `cssclasses: [img-grid]`, `![[img.png\|Caption]]` | Responsive grids, monospace captions from alt text, click-and-hold lightbox zoom |
| **Outliner Depth Bullets** | Standard nested `-` lists | Distinct `● → ○ → ▪` shapes by nesting level + active branch guide highlight |
| **Semantic Status Tags** | `#status/done`, `#status/wip`, `#priority/high`, `#type/rfc`, `#type/idea` | Restrained tinted badges with semantic dots in Reading View & Live Preview |
| **Wikipedia Spec Infobox** | `> [!infobox] Title` (optional `\|left`, `\|inline`) | Floating key-value summary card beside article prose |
| **Pure-CSS Kanban Board** | `> [!board]` (or `cssclasses: [kanban]`) | Turns 2-level Markdown bullet lists into horizontal swimlane cards |
| **Callout Micro-Modifiers** | `> [!note\|clean no-icon compact no-title]` | Composable pipe flags to strip tint, icons, padding, or title from any callout |

---

## Supported Plugins & Core Views

- **Core**: Graph View, Local Graph, Canvas, Properties, Bases, Stacked Tabs, PDF Viewer, Audio Player, Mermaid, MathJax.
- **Community Plugins**: Style Settings, Dataview, Kanban, Calendar, Omnisearch.

---

## Development & Verification

No external `npm` dependencies are required (Node.js 18+ only):

```bash
node scripts/build.mjs        # Compile assets/fonts/*.woff2 + src/*.css -> theme.css
node scripts/check.mjs        # Run integrity, token parity & Obsidian security policy checks
node scripts/fetch-fonts.mjs  # Re-fetch official SIL OFL variable .woff2 font binaries
```

### Project Structure

```text
.
├── manifest.json                 # Obsidian theme manifest
├── theme.css                     # Compiled production theme (zero network calls)
├── screenshot.png                # 1280x720 (16:9) Dark/Light split thumbnail for Obsidian directory
├── screenshots/
│   ├── dark.png                  # Full-resolution Dark Mode preview
│   └── light.png                 # Full-resolution Light Mode preview
├── .github/workflows/
│   ├── ci.yml                    # Build sync + security & policy verification on push/PR
│   └── release.yml               # Automated GitHub Release publishing on semver tags
├── assets/fonts/                 # Bundled SIL OFL 1.1 variable .woff2 fonts + licenses
├── src/                          # Modular CSS source files (01-tokens through 13-style-settings)
├── scripts/                      # Zero-dependency build, font fetch, and policy check scripts
├── docs/
│   └── RELEASE-QA.md             # End-to-end release QA playbook
├── showcase/
│   ├── showcase.md               # Frame-by-frame screenshot storyboard for store & README captures
│   ├── Screenshot-Demo.md        # Generic note designed for clean Dark/Light screenshots
│   └── Signal9-Showcase.md       # Vault test note exercising all components
└── preview/
    ├── screenshot.html           # Clean screenshot-ready browser workspace (press H to hide controls)
    ├── index.html                # Standalone offline browser preview loading ../theme.css
    └── qa-harness.html           # Automated browser A–Z DOM & visual audit harness
```

### Submitting to `obsidianmd/obsidian-releases`

1. Verify `author` and `authorUrl` in `manifest.json`.
2. Add a **16:9** preview thumbnail (`screenshot.png`, recommended `512x288` or `1024x576`) to the repository root.
3. Run `node scripts/build.mjs` and `node scripts/check.mjs` to verify zero external URLs, zero `!important` rules, balanced CSS, and manifest compliance.
4. Tag and push a clean semantic version **without a leading `v`** (for example, `git tag 1.0.0 && git push origin 1.0.0`). `.github/workflows/release.yml` will automatically attach `theme.css` and `manifest.json` to the GitHub Release.
5. Append your entry to the end of `community-css-themes.json` in [`obsidianmd/obsidian-releases`](https://github.com/obsidianmd/obsidian-releases):
   ```json
   {
     "name": "Signal9",
     "author": "Nishanth Avva",
     "repo": "nishanthavva/obsidian-signal9",
     "screenshot": "screenshot.png",
     "modes": ["dark", "light"]
   }
   ```

---

## Credits & License

- Bundled fonts licensed under **SIL Open Font License 1.1** (see [`assets/fonts/OFL-LICENSES.md`](assets/fonts/OFL-LICENSES.md)): DM Sans, JetBrains Mono, and Source Serif 4.
- Theme code licensed under the **MIT License** (see [`LICENSE`](LICENSE)).
