import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const FONTS_DIR = path.join(ROOT, 'assets', 'fonts');
const OUT_FILE = path.join(ROOT, 'theme.css');
const MANIFEST_FILE = path.join(ROOT, 'manifest.json');

const args = process.argv.slice(2);
const isWatch = args.includes('--watch');
const vaultArg = args.find((a) => a.startsWith('--vault='));
const vaultPath = vaultArg ? vaultArg.slice('--vault='.length) : null;

const EMBEDDED_FONTS = [
  {
    family: 'Signal9 Sans',
    file: 'dm-sans-latin-wght-normal.woff2',
    weight: '100 1000',
    style: 'normal',
  },
  {
    family: 'Signal9 Sans',
    file: 'dm-sans-latin-wght-italic.woff2',
    weight: '100 1000',
    style: 'italic',
  },
  {
    family: 'Signal9 Mono',
    file: 'jetbrains-mono-latin-wght-normal.woff2',
    weight: '100 800',
    style: 'normal',
  },
  {
    family: 'Signal9 Serif',
    file: 'source-serif-4-latin-wght-normal.woff2',
    weight: '200 900',
    style: 'normal',
  },
];

function readManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
}

function getSourceFiles() {
  return fs
    .readdirSync(SRC_DIR)
    .filter((f) => f.endsWith('.css'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function buildEmbeddedFontsCss() {
  const blocks = [];
  for (const font of EMBEDDED_FONTS) {
    const fullPath = path.join(FONTS_DIR, font.file);
    if (!fs.existsSync(fullPath)) {
      throw new Error(
        `Missing font asset ${font.file}. Run \`node scripts/fetch-fonts.mjs\` first.`
      );
    }
    const b64 = fs.readFileSync(fullPath).toString('base64');
    blocks.push(
      [
        '@font-face {',
        `  font-family: '${font.family}';`,
        `  font-style: ${font.style};`,
        `  font-weight: ${font.weight};`,
        '  font-display: swap;',
        `  src: url('data:font/woff2;base64,${b64}') format('woff2');`,
        '}',
      ].join('\n')
    );
  }
  return [
    '/* ==========================================================================',
    '   Embedded Variable Fonts (SIL OFL 1.1 - 100% Offline, Zero Network Calls)',
    '   DM Sans (Signal9 Sans), JetBrains Mono (Signal9 Mono), Source Serif 4 (Signal9 Serif)',
    '   ========================================================================== */',
    '',
    blocks.join('\n\n'),
  ].join('\n');
}

function minifyCssPreservingSettings(source) {
  const preserved = [];
  const placeholderPrefix = '__S9_PRESERVED_BLOCK_';

  // Preserve /* @settings ... */ YAML blocks and quoted strings/data URIs verbatim
  let masked = source.replace(/\/\*\s*@settings[\s\S]*?\*\//g, (match) => {
    const id = preserved.length;
    preserved.push(`\n${match}\n`);
    return `${placeholderPrefix}${id}__`;
  });

  // Strip all remaining standard CSS comments
  masked = masked.replace(/\/\*[\s\S]*?\*\//g, '');

  // Mask quoted strings ('...' and "...") so their whitespace/chars are untouched
  masked = masked.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, (match) => {
    const id = preserved.length;
    preserved.push(match);
    return `${placeholderPrefix}${id}__`;
  });

  // Collapse whitespace safely without breaking calc(), media queries, or descendant :pseudo selectors
  let out = masked
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}>~;])\s*/g, '$1')
    .replace(/,\s+/g, ',')
    .replace(/;}/g, '}')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/([a-z0-9-])\s*:\s+/gi, '$1:')
    .trim();

  // Restore masked strings and @settings blocks in reverse order
  for (let i = preserved.length - 1; i >= 0; i--) {
    out = out.replace(`${placeholderPrefix}${i}__`, () => preserved[i]);
  }
  return out.trim();
}

function build() {
  const manifest = readManifest();
  const files = getSourceFiles();

  const header = `/* ${manifest.name} v${manifest.version} - Obsidian Theme | MIT License | Generated via scripts/build.mjs */`;

  const bodyChunks = [buildEmbeddedFontsCss()];

  for (const file of files) {
    const fullPath = path.join(SRC_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n').trim();
    if (raw.length > 0) {
      bodyChunks.push(raw);
    }
  }

  const minifiedBody = minifyCssPreservingSettings(bodyChunks.join('\n\n'));
  const output = `${header}\n${minifiedBody}\n`;
  fs.writeFileSync(OUT_FILE, output, 'utf8');

  const kb = (Buffer.byteLength(output, 'utf8') / 1024).toFixed(1);
  console.log(
    `[Signal9] Built theme.css (${kb} KB) from ${EMBEDDED_FONTS.length} embedded fonts + ${files.length} CSS modules.`
  );

  if (vaultPath) {
    const themeDir = path.join(vaultPath, '.obsidian', 'themes', manifest.name);
    fs.mkdirSync(themeDir, { recursive: true });
    fs.copyFileSync(OUT_FILE, path.join(themeDir, 'theme.css'));
    fs.copyFileSync(MANIFEST_FILE, path.join(themeDir, 'manifest.json'));
    console.log(`[Signal9] Synced to vault: ${themeDir}`);
  }
}

build();

if (isWatch) {
  console.log(`[Signal9] Watching ${SRC_DIR} for changes...`);
  let timer = null;
  fs.watch(SRC_DIR, { recursive: false }, (_event, filename) => {
    if (!filename || !filename.endsWith('.css')) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (err) {
        console.error('[Signal9] Build error:', err.message);
      }
    }, 80);
  });
}
