---
title: Signal9 Theme Showcase
status: active
year: 2026
published: true
category:
  - engineering
  - handbook
tags:
  - signal9-theme
  - editorial-ui
  - typography
updated: 2026-12-18
---

# Signal9 Theme Showcase

###### Design System · Editorial Technical Handbook

Welcome to **Signal9**, an Obsidian theme crafted around warm obsidian tonal elevation, crisp `1px` hairlines, restrained amber-gold focal accents, and a deliberate three-font hierarchy (**DM Sans**, **JetBrains Mono**, and **Source Serif 4**).

Drop this note into your vault to verify every component in both **Dark** and **Light** modes. Press <kbd>Ctrl</kbd> + <kbd>P</kbd> to inspect the Command Palette.

---

## 1. Typography, Links & Inline Code

Signal9 pairs tightly tracked headings with spacious `1.68` line-height prose. Inline code chips like `config.toml`, `sync-worker.sh`, and `theme.css` sit on subtle bordered surfaces without breaking reading rhythm.

Internal links like [[Architecture Notes]] and external references like [Obsidian Documentation](https://help.obsidian.md/) adapt per mode: clean amber-gold in Dark Mode and crisp underlined ink in Light Mode. Unresolved links like [[Future Roadmap]] stay subtly dotted until created.

You can also use ==highlighted text==, **strong emphasis**, *italics*, and ~~deprecated phrasing~~ alongside command-style tags: #signal9-theme #code-review #spec-driven.

> "Good typography is invisible until it fails. Clear tonal hierarchy, generous line height, and disciplined contrast let dense technical writing breathe across long reading sessions."
>
> Multi-paragraph blockquotes stay legible in Source Serif 4, and nested quotes stay balanced without recursive font growth:
>
> > Nested quote block with subtle hairline accent.
>
> <footer>— Editorial pull-quote in Source Serif 4 with a 2px accent rule</footer>

---

## 2. Create Your `sync-worker.sh` Script

Notice how inline code inside `H2` inherits bold heading weight cleanly. Below is a syntax-highlighted shell block featuring the signature 3-dot monochrome header bar and floating copy button:

```bash
#!/bin/bash
set -euo pipefail

# Run a single deterministic backup and verification pass
SNAPSHOT_DIR="./snapshots/$(date +%Y-%m-%d)"
mkdir -p "$SNAPSHOT_DIR"
sqlite3 vault.db ".backup '$SNAPSHOT_DIR/vault.sqlite'"
echo "Snapshot written to $SNAPSHOT_DIR"
```

And a TypeScript snippet to verify keyword, string, operator, and identifier contrast:

```ts
export interface ThemeToken {
  readonly id: string;
  surface: '#0b0b0b' | '#fbfbfc';
  accent: string;
}

export function resolveAccent(darkMode: boolean): string {
  return darkMode ? '#f5c451' : '#14161a';
}
```

---

## 3. Rounded Card Tables & Math

| Layer | Surface Role | Contrast Goal |
| --- | --- | --- |
| Canvas (`#0b0b0b`) | Long-form reading & editing | Comfortable sustained focus |
| Elevated Card (`#100f0e`) | Tables, callouts & code blocks | Subtle separation via `1px` border |
| Focal Accent (`#f5c451`) | Links, active pills & CTAs | High scannability without glare |

Display math card:

$$
\text{Contrast Ratio} = \frac{L_1 + 0.05}{L_2 + 0.05}
$$

---

## 4. Mermaid Architecture Flow

```mermaid
flowchart LR
  Tokens["Design Tokens"] --> Modules["CSS Modules"]
  Modules --> Build["Build Pipeline"]
  Build --> Theme["theme.css"]
```

---

## 5. Callouts & Alternate Checkboxes

> [!note] Signal9 Editorial Callout
> Framed with `1px` tinted hairlines and a soft wash: clean, scannable, and free of heavy visual chrome.

> [!tip] Per-Note `cssclasses`
> Try adding `cssclasses: [wide]`, `cssclasses: [readable-wide]`, `cssclasses: [cards]`, or `cssclasses: [no-title]` to your note frontmatter.

> [!warning] Keep Surfaces Restrained
> Reserve high-saturation accents for active selection, links, and key milestones so body prose stays effortless to read.

> [!danger] Avoid Remote Asset Dependencies
> Never load external `@import` fonts or remote images inside a community theme stylesheet.

### Task & Alternate Checkbox Matrix
- [x] Done: Dark & Light palettes verified
- [ ] Open: Capture 16:9 screenshot for Community Themes directory
- [/] In Progress: Writing project architecture specs
- [>] Forwarded: Review next milestone
- [<] Scheduled: Export PDF via `@media print`
- [!] Important: Zero external network calls in `theme.css`
- [?] Question: Enable Light Mode gold accent in Style Settings?
- [*] Starred: Pin handbook index note
- [-] Cancelled: Remote font `@import` (replaced with embedded Base64 WOFF2)[^1]

<progress value="78" max="100"></progress>

[^1]: All Style Settings controls are defined directly inside `theme.css` under the `Signal9` section.
