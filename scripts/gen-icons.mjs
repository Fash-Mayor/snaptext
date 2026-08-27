// One-off script that generates SnapText's PWA/app icons from a hand-authored
// SVG mark (there's no logo asset in this repo to derive them from). Not
// wired into the build — run manually with `node scripts/gen-icons.mjs` if
// the mark needs to change.
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_ICONS = path.join(__dirname, '..', 'public', 'icons');
const APP = path.join(__dirname, '..', 'app');

// A "< >" bracket mark on the app's own dark background (#121212) and amber
// accent (#fbbf24, Tailwind's amber-400 — the color already used for focus
// rings and selection states throughout the UI). Built from plain stroked
// polylines rather than text, so it rasterizes identically everywhere.
const SVG = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#121212" />
  <polyline points="204,176 132,256 204,336" fill="none" stroke="#fbbf24"
    stroke-width="30" stroke-linecap="round" stroke-linejoin="round" />
  <polyline points="308,176 380,256 308,336" fill="none" stroke="#fbbf24"
    stroke-width="30" stroke-linecap="round" stroke-linejoin="round" />
  <circle cx="256" cy="256" r="16" fill="#fbbf24" />
</svg>
`;

async function main() {
  const svgBuffer = Buffer.from(SVG);

  const targets = [
    { file: path.join(PUBLIC_ICONS, 'icon-192.png'), size: 192 },
    { file: path.join(PUBLIC_ICONS, 'icon-512.png'), size: 512 },
    { file: path.join(PUBLIC_ICONS, 'icon-maskable-512.png'), size: 512 },
    { file: path.join(APP, 'icon.png'), size: 512 },
    { file: path.join(APP, 'apple-icon.png'), size: 180 },
  ];

  for (const t of targets) {
    await sharp(svgBuffer).resize(t.size, t.size).png().toFile(t.file);
    console.log('wrote', t.file);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
