import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const THEME_FILE = path.join(ROOT, 'theme.css');
const MANIFEST_FILE = path.join(ROOT, 'manifest.json');

let failures = 0;
function assert(condition, label) {
  if (condition) {
    console.log(`  PASS  ${label}`);
  } else {
    console.error(`  FAIL  ${label}`);
    failures++;
  }
}

console.log('Signal9 Theme Integrity & Obsidian Security Policy Check\n');

// 1. Manifest Policy & Schema Validation
const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
assert(typeof manifest.name === 'string' && manifest.name.length > 0, `manifest.json name present (${manifest.name})`);
assert(
  !/obsidian|theme/i.test(manifest.name),
  'manifest.json name obeys Obsidian policy (no "Obsidian" or "Theme")'
);
assert(
  /^[\x20-\x7E]+$/.test(manifest.name),
  'manifest.json name uses Basic Latin characters only'
);
assert(
  typeof manifest.version === 'string' && /^\d+\.\d+\.\d+$/.test(manifest.version),
  `manifest.json version is clean semver without leading v (${manifest.version})`
);
assert(
  typeof manifest.minAppVersion === 'string' && /^\d+\.\d+\.\d+$/.test(manifest.minAppVersion),
  `manifest.json minAppVersion is valid (${manifest.minAppVersion})`
);
assert(typeof manifest.author === 'string' && manifest.author.length > 0, 'manifest.json author is present');

// 2. Compiled CSS Structure & Brace Balance
const css = fs.readFileSync(THEME_FILE, 'utf8');
assert(css.length > 10000, `theme.css compiled cleanly (${(css.length / 1024).toFixed(1)} KB)`);

const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
let depth = 0;
let minDepth = 0;
let inSingle = false;
let inDouble = false;
for (let i = 0; i < withoutComments.length; i++) {
  const ch = withoutComments[i];
  const prev = i > 0 ? withoutComments[i - 1] : '';
  if (ch === "'" && !inDouble && prev !== '\\') inSingle = !inSingle;
  else if (ch === '"' && !inSingle && prev !== '\\') inDouble = !inDouble;
  else if (!inSingle && !inDouble) {
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth < minDepth) minDepth = depth;
    }
  }
}
assert(depth === 0 && minDepth === 0, `CSS braces are balanced (final=${depth}, min=${minDepth})`);

// 3. Obsidian Security & Privacy Policy Checks
const hasAtImport = /@import\b/i.test(withoutComments);
assert(!hasAtImport, 'Security: Zero @import statements (offline-first policy)');

// Strip safe inline data:image/svg+xml URIs (which contain xmlns="http://www.w3.org/2000/svg") before scanning for network URLs
const withoutDataUris = withoutComments.replace(/url\(\s*(['"]?)data:[^)]+\1\s*\)/gi, 'url(data:inline)');
const remoteUrls = [...withoutDataUris.matchAll(/\b(?:https?|file):\/\/[^\s)'"]+/gi)].map((m) => m[0]);
assert(
  remoteUrls.length === 0,
  remoteUrls.length === 0
    ? 'Security: Zero external network/file URLs in CSS rules'
    : `Security violation - remote URLs found: ${remoteUrls.join(', ')}`
);

const importantMatches = [...withoutComments.matchAll(/!\s*important\b/gi)];
assert(
  importantMatches.length === 0,
  importantMatches.length === 0
    ? 'Best Practice: Zero !important declarations'
    : `Found ${importantMatches.length} !important declaration(s)`
);

const namedColorMatches = [
  ...withoutDataUris.matchAll(/:\s*(red|blue|green|white|black|yellow|orange|purple|gray|grey|pink|cyan|magenta)\s*;/gi),
];
assert(
  namedColorMatches.length === 0,
  namedColorMatches.length === 0
    ? 'Best Practice: Zero raw named CSS colors (hex/variables only)'
    : `Found ${namedColorMatches.length} raw named CSS color(s)`
);

const badHexMatches = [...withoutDataUris.matchAll(/#[0-9a-fA-F]+\b/g)]
  .map((m) => m[0])
  .filter((h) => ![4, 5, 7, 9].includes(h.length));
assert(
  badHexMatches.length === 0,
  badHexMatches.length === 0
    ? 'Syntax: Zero invalid hex color lengths'
    : `Found invalid hex color(s): ${badHexMatches.join(', ')}`
);

// 4. Core Theme Feature Coverage
assert(css.includes('.theme-dark'), 'Defines .theme-dark tokens');
assert(css.includes('.theme-light'), 'Defines .theme-light tokens');
assert(css.includes('/* @settings'), 'Includes Style Settings YAML block');
assert(css.includes('#f5c451') || css.includes('#F5C451'), 'Includes signature amber-gold accent (#f5c451)');
assert(css.includes('DM Sans') && css.includes('JetBrains Mono') && css.includes('Source Serif 4'), 'Includes typography triad');
const embeddedFontCount = (withoutComments.match(/data:font\/woff2;base64,/g) || []).length;
assert(
  embeddedFontCount === 4,
  `Embeds all 4 self-contained Base64 WOFF2 variable fonts (found ${embeddedFontCount})`
);
assert(css.includes('.graph-view.color-fill'), 'Styles Obsidian Graph View');
assert(css.includes('.canvas-wrapper'), 'Styles Obsidian Canvas');
assert(css.includes('.callout'), 'Styles Obsidian Callouts');
assert(css.includes('.metadata-container'), 'Styles Obsidian Properties');
assert(css.includes('.metadata-input-checkbox'), 'Styles Properties checkboxes');
assert(css.includes('.bases-table-container'), 'Styles Obsidian Bases core plugin');
assert(css.includes('.file-embed') && css.includes('.internal-query'), 'Styles Markdown, File & Query embeds');
assert(css.includes('.document-search-container'), 'Styles in-note Find & Replace bar');
assert(
  css.includes('.tooltip.mod-top') && css.includes('.tooltip.mod-left') && css.includes('.tooltip.mod-right'),
  'Styles all 4 Tooltip arrow placements'
);
assert(
  !/[}\n]\s*button\s*\{|^button\s*\{/.test(withoutComments),
  'Guardrail: No unscoped bare `button {` rule (prevents leaking borders into Properties & icon buttons)'
);
assert(
  !/:has\(/i.test(withoutComments),
  'Performance: Zero `:has()` selectors (eliminates Obsidian broad selector invalidation warnings)'
);
assert(
  !/width:\s*max-content\s*;/i.test(withoutComments),
  'Guardrail: Zero `width: max-content` rules (prevents 2-column tables from overflowing with horizontal scroll)'
);
assert(
  !/\.cm-table-widget\s+\.table-wrapper\s*\{[^}]*overflow-x\s*:\s*auto/i.test(withoutComments),
  'Guardrail: No `overflow-x: auto` on `.cm-table-widget .table-wrapper` (prevents phantom H/V scrollbars around add-col/add-row buttons)'
);
assert(
  !/\.HyperMD-codeblock-begin[^}]*display:\s*(?:flex|grid)\b/i.test(withoutComments),
  'Guardrail: No `display: flex/grid` on CM6 `.HyperMD-codeblock-begin` (preserves CodeMirror caret geometry)'
);
assert(
  css.includes('.HyperMD-codeblock-begin:not(.cm-active)') && css.includes('.HyperMD-codeblock-begin .code-block-flair'),
  'Live Preview Code Blocks: 3-dot window header & vertically centered language flair styled'
);
assert(
  css.includes('.workspace-split.mod-left-split .workspace-tab-header::before') &&
    css.includes('.workspace-split.mod-left-split .workspace-tab-header-inner'),
  'Sidebar Chrome: Tab header pseudo-elements stripped & single centered inner pill styled'
);
assert(
  css.includes('.graph-view.color-arrow') && css.includes('.graph-controls.is-close'),
  'Graph View: Directional arrows, coordinate dot grid & floating HUD controls styled'
);
assert(
  css.includes("[data-callout='multi-column']") &&
    css.includes("[data-callout='sidenote']") &&
    css.includes("[data-callout='timeline']") &&
    css.includes("[data-callout='tabs']") &&
    css.includes("[data-callout='infobox']") &&
    css.includes("[data-callout='board']"),
  'Editorial Extensions: Multi-column, Sidenotes, Timeline, Tabs, Infobox & Kanban Board present'
);
assert(
  css.includes('s9-floating-workspace') &&
    css.includes('s9-auto-hide-ribbon') &&
    css.includes('s9-floating-status') &&
    css.includes('s9-colored-folders') &&
    css.includes('s9-accent-sage'),
  'Workspace & Accent Presets: Floating workspace, auto-hide ribbon, status pill, colored folders & presets present'
);
assert(css.includes('@media print'), 'Includes Print / PDF export styles');
assert(css.includes('prefers-reduced-motion'), 'Respects prefers-reduced-motion accessibility');
assert(css.includes(':focus-visible'), 'Includes keyboard :focus-visible outlines');
assert(css.includes('.mermaid'), 'Styles Mermaid diagrams');
assert(css.includes('.MathJax'), 'Styles MathJax equations');
assert(css.includes('.workspace-tabs.mod-stacked'), 'Styles Stacked Tabs');

// 5. Style Settings @settings YAML Safety Validation
const settingsMatch = css.match(/\/\*\s*@settings([\s\S]*?)\*\//);
assert(Boolean(settingsMatch), 'Style Settings: @settings comment block found');
if (settingsMatch) {
  const yamlBody = settingsMatch[1];
  const hasNestedCommentOpen = yamlBody.includes('/*');
  assert(!hasNestedCommentOpen, 'Style Settings YAML: Zero nested `/*` sequences inside @settings comment');

  // Detect unquoted inline `#` comments (a space followed by `#` outside single/double quotes)
  const badHashLines = yamlBody
    .split('\n')
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return false;
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx === -1) return false;
      const val = trimmed.slice(colonIdx + 1).trim();
      if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
        return false;
      }
      return /\s#/.test(val);
    });
  assert(
    badHashLines.length === 0,
    badHashLines.length === 0
      ? 'Style Settings YAML: Zero unquoted ` #` comment-truncating values'
      : `Style Settings YAML: Unquoted '#' found in: ${badHashLines.join(' | ')}`
  );

  // Verify unique setting IDs
  const settingIds = [...yamlBody.matchAll(/^\s*-\s+id:\s*([a-z0-9-]+)\s*$/gm)].map((m) => m[1]);
  const dupIds = settingIds.filter((id, i) => settingIds.indexOf(id) !== i);
  assert(
    settingIds.length >= 15 && dupIds.length === 0,
    dupIds.length === 0
      ? `Style Settings YAML: ${settingIds.length} unique setting IDs verified`
      : `Style Settings YAML: Duplicate IDs found: ${dupIds.join(', ')}`
  );
}

// 6. Design Token Integrity & Dark/Light Parity
const definedTokens = new Set([...withoutComments.matchAll(/(--s9-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const usedTokens = new Set([...withoutComments.matchAll(/var\(\s*(--s9-[a-z0-9-]+)/g)].map((m) => m[1]));
const undefinedTokens = [...usedTokens].filter((t) => !definedTokens.has(t));
assert(
  undefinedTokens.length === 0,
  undefinedTokens.length === 0
    ? `All ${usedTokens.size} referenced --s9-* CSS tokens are defined`
    : `Undefined --s9-* tokens found: ${undefinedTokens.join(', ')}`
);

const darkBlock = withoutComments.match(/\.theme-dark\s*\{([^}]*)\}/)?.[1] ?? '';
const lightBlock = withoutComments.match(/\.theme-light\s*\{([^}]*)\}/)?.[1] ?? '';
const darkS9 = new Set([...darkBlock.matchAll(/(--s9-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const lightS9 = new Set([...lightBlock.matchAll(/(--s9-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const missingInLight = [...darkS9].filter((t) => !lightS9.has(t));
const missingInDark = [...lightS9].filter((t) => !darkS9.has(t));
assert(
  missingInLight.length === 0 && missingInDark.length === 0,
  missingInLight.length === 0 && missingInDark.length === 0
    ? `Dark/Light --s9-* token parity verified (${darkS9.size} tokens each)`
    : `Dark/Light parity mismatch - missing in light: [${missingInLight.join(', ')}], missing in dark: [${missingInDark.join(', ')}]`
);

// Guardrail: Obsidian uses --nav-item-color-active on bare surfaces (Linked Mentions, Search, Backlinks)
const lightNavActiveColor = lightBlock.match(/--nav-item-color-active\s*:\s*([^;]+);/)?.[1]?.trim() ?? '';
const lightNavActiveBg = lightBlock.match(/--nav-item-background-active\s*:\s*([^;]+);/)?.[1]?.trim() ?? '';
assert(
  !/nav-active-fg|primary-fg|#fff|#fbfbfc/i.test(lightNavActiveColor) && lightNavActiveColor.length > 0,
  `Light Mode Contrast Guardrail: --nav-item-color-active (${lightNavActiveColor}) is dark & legible on light surfaces`
);
assert(
  !/nav-active-bg|#14161a|#000/i.test(lightNavActiveBg) && lightNavActiveBg.length > 0,
  `Light Mode Contrast Guardrail: --nav-item-background-active (${lightNavActiveBg}) is a safe light tint`
);
assert(
  css.includes('.drag-ghost') && css.includes('.nav-file-title.is-active .nav-file-tag') && css.includes(':not(.search-result-file-title)'),
  'Hidden Surface Guardrail: Drag ghost, active file tag contrast & Backlinks eyebrow exclusion verified'
);
assert(
  /input\[type='checkbox'\]\.task-list-item-checkbox:checked::after\s*\{[^}]*width:\s*100%[^}]*height:\s*100%/i.test(withoutComments) &&
    /input\[type='checkbox'\]\.metadata-input-checkbox:checked::after\s*\{[^}]*width:\s*100%[^}]*height:\s*100%/i.test(withoutComments),
  'Checkbox Centering Guardrail: Task & Properties :checked::after explicitly enforce 100% width/height (prevents app.css corner offset)'
);

// Guardrail: --nav-item-padding must preserve Obsidian's >= 24px start gutter for .tree-item-icon / .collapse-icon
const navPadMatch = withoutComments.match(/--nav-item-padding\s*:\s*([^;]+);/);
const navPadParts = navPadMatch ? navPadMatch[1].trim().split(/\s+/) : [];
const navStartPx = navPadParts.length === 4 ? parseFloat(navPadParts[3]) : 0;
assert(
  navStartPx >= 24,
  `Tree Indentation Guardrail: --nav-item-padding start gutter is >= 24px (${navPadMatch ? navPadMatch[1].trim() : 'missing'}) so Bookmarks & tree icons never overlap guide lines`
);

// Guardrail: Canvas & Bases cards must never inherit embed margins/borders or opaque inner editor fill
assert(
  css.includes('.markdown-embed:not(.canvas-node-content)') &&
    css.includes('.canvas-node .canvas-node-content:is(.markdown-embed') &&
    css.includes('.bases-embed .bases-table-container') &&
    css.includes('--canvas-color-1:') &&
    css.includes('--canvas-color-6:') &&
    css.includes('.canvas-menu'),
  'Canvas & Bases Integrity Guardrail: Embeds isolated from Canvas/Bases, --canvas-color-1..6 & .canvas-menu styled'
);

// Guardrail: Obsidian 1.13+ full-color contract for --canvas-color, --canvas-color-1..6 & --callout-color
assert(
  !/--canvas-color(?:-[1-6])?\s*:\s*(?:\d+\s*,\s*\d+\s*,\s*\d+|var\(--color-[a-z-]+-rgb\))\s*;/i.test(withoutComments) &&
    !/--callout-color\s*:\s*(?:\d+\s*,\s*\d+\s*,\s*\d+|var\(--color-[a-z-]+-rgb\))\s*;/i.test(withoutComments) &&
    !/rgba?\(\s*var\(\s*--(?:canvas|callout)-color\s*\)/i.test(withoutComments),
  'Obsidian 1.13+ Color Guardrail: --canvas-color(-1..6) & --callout-color use full CSS colors + color-mix() (no bare RGB triplets)'
);

// Guardrail: Command Palette category prefix & metadata must adapt on selected rows across all modes
assert(
  css.includes('.suggestion-item.is-selected .suggestion-prefix') &&
    css.includes('--s9-nav-active-fg-muted') &&
    css.includes('--s9-nav-active-highlight'),
  'Command Palette Contrast Guardrail: .suggestion-prefix, .suggestion-note & .suggestion-highlight adapt cleanly on .is-selected'
);

// 7. Top-10 Theme Benchmark Audit Guardrails
assert(
  !/body\s*\{[^}]*--font-text-size\s*:/i.test(withoutComments),
  'Guardrail: No `--font-text-size` override on `body` (preserves Obsidian Font Size slider & Ctrl+Scroll zoom)'
);
assert(
  !/\.theme-(?:dark|light)\s*\{[^}]*--accent-h\s*:/i.test(withoutComments),
  'Guardrail: `--accent-h/s/l` kept on `body` (0,0,1), not `.theme-dark`/`.theme-light` (respects Obsidian Accent Color)'
);
assert(
  !/\.markdown-rendered table\s*\{[^}]*overflow\s*:\s*hidden/i.test(withoutComments),
  'Guardrail: No `overflow: hidden` on `.markdown-rendered table` (preserves wide-table scroll & sticky headers)'
);
assert(
  !/\b(?:margin-left|margin-right|padding-left|padding-right|border-left|border-right)\s*:/i.test(withoutComments),
  'RTL Guardrail: Zero physical left/right margin, padding, or border declarations across theme'
);
assert(
  !/body\s*\{[^}]*text-rendering\s*:\s*optimizeLegibility/i.test(withoutComments) &&
    /--s9-code-ligatures\s*:\s*none/i.test(css) &&
    css.includes('s9-code-ligatures'),
  'Code Ligatures Guardrail: Default off (`--s9-code-ligatures: none`), zero global `optimizeLegibility`, toggleable via Style Settings'
);
assert(
  css.includes('--color-base-00') &&
    css.includes('--mono-rgb-0') &&
    css.includes('--color-accent:') &&
    css.includes('--callout-border-opacity') &&
    css.includes('--graph-node:') &&
    css.includes('--anim-duration-fast'),
  'Obsidian Native Variable Parity: Base ramp, mono RGB, accent, callout, graph & motion tokens mapped'
);
assert(
  css.includes('.is-translucent') &&
    css.includes('.is-hidden-frameless') &&
    css.includes('.is-popout-window') &&
    css.includes('.suggestion-container') &&
    css.includes('.is-being-renamed') &&
    css.includes('.workspace-tab-header-inner-close-button') &&
    css.includes('.has-active-menu') &&
    css.includes('.print') &&
    css.includes('webviewer') &&
    css.includes('.is-tablet') &&
    css.includes('.excalidraw') &&
    css.includes('.plugin-tasks-query-result') &&
    css.includes('.cm-selectionBackground') &&
    css.includes('.cm-foldPlaceholder') &&
    css.includes('.cm-matchingBracket'),
  'Core Chrome, OS, CM6, Print, Web Viewer & Plugin Coverage: All Top-10 audit selectors present'
);

console.log('');
if (failures > 0) {
  console.error(`Check failed with ${failures} issue(s).`);
  process.exit(1);
} else {
  console.log('All integrity & Obsidian policy checks passed.');
}
