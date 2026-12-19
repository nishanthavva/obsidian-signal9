import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FONTS_DIR = path.resolve(__dirname, '..', 'assets', 'fonts');

const FONTS = [
  {
    file: 'dm-sans-latin-wght-normal.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/dm-sans@latest/files/dm-sans-latin-wght-normal.woff2',
  },
  {
    file: 'dm-sans-latin-wght-italic.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/dm-sans@latest/files/dm-sans-latin-wght-italic.woff2',
  },
  {
    file: 'jetbrains-mono-latin-wght-normal.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/jetbrains-mono@latest/files/jetbrains-mono-latin-wght-normal.woff2',
  },
  {
    file: 'source-serif-4-latin-wght-normal.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/source-serif-4@latest/files/source-serif-4-latin-wght-normal.woff2',
  },
];

fs.mkdirSync(FONTS_DIR, { recursive: true });

for (const font of FONTS) {
  const res = await fetch(font.url);
  if (!res.ok) {
    throw new Error(`Failed to download ${font.file}: HTTP ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.subarray(0, 4).toString('ascii') !== 'wOF2') {
    throw new Error(`Invalid WOFF2 magic header for ${font.file}`);
  }
  const dest = path.join(FONTS_DIR, font.file);
  fs.writeFileSync(dest, buf);
  console.log(`  OK  ${font.file} (${(buf.length / 1024).toFixed(1)} KB)`);
}

console.log('\nDownloaded all Signal9 OFL variable WOFF2 fonts.');
