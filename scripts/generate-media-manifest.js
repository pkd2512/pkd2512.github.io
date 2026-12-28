// Writes src/lib/data/media-manifest.json: a short content hash for every file
// in static/media. src/utils/media.js appends it to image URLs as ?v=<hash>, so
// a replaced image gets a new URL and no browser can serve the old copy, which
// is what lets /media be cached for a year (see vercel.json).
//
// Also writes src/lib/data/award-sizes.json, the pixel size of every award logo,
// so logos can carry width and height and hold their space while they load.
//
// Runs as part of `pnpm build`. The generated files are committed so that dev
// and a plain `vite build` work without it.
import { createHash } from 'crypto';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'fs';
import { dirname, join, relative, resolve } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MEDIA = join(ROOT, 'static', 'media');
const OUT = join(ROOT, 'src', 'lib', 'data', 'media-manifest.json');
const SIZES_OUT = join(ROOT, 'src', 'lib', 'data', 'award-sizes.json');

/** @param {string} dir @returns {string[]} */
function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

/** @type {Record<string, string>} */
const manifest = {};
for (const file of walk(MEDIA).sort()) {
  const key = relative(MEDIA, file).split('\\').join('/');
  manifest[key] = createHash('md5')
    .update(readFileSync(file))
    .digest('hex')
    .slice(0, 8);
}

/** @type {Record<string, [number, number]>} */
const sizes = {};
for (const key of Object.keys(manifest)) {
  if (!/^awards\/.+\.webp$/.test(key)) continue;
  const { width, height } = await sharp(join(MEDIA, key)).metadata();
  sizes[key] = [width, height];
}

/**
 * Leaves the file alone when nothing changed, so builds don't touch git.
 * @param {string} out @param {Record<string, unknown>} data @param {string} name
 */
function write(out, data, name) {
  const json = JSON.stringify(data, null, 0) + '\n';
  const count = Object.keys(data).length;
  mkdirSync(dirname(out), { recursive: true });
  if (!existsSync(out) || readFileSync(out, 'utf-8') !== json) {
    writeFileSync(out, json);
    console.log(`${name}: wrote ${count} files`);
  } else {
    console.log(`${name}: up to date (${count} files)`);
  }
}

write(OUT, manifest, 'media manifest');
write(SIZES_OUT, sizes, 'award sizes');
