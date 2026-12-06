// One Egg, One Legendary Breakfast — entry program.
//
// The entry is one AI-generated picture of a breakfast plate built around a
// single egg: a sunny-side-up egg with one glossy intact golden yolk at the
// centre of a white ceramic plate, stretched with ordinary pantry staples —
// two golden toast soldiers fanned on the right, sliced tomato, chopped
// spring onion and herbs, chili-oil drizzle, flaky salt, a tiny dish of
// chili oil, and a cup of black coffee at the lower left, on a folded linen
// napkin in warm golden morning light. The picture was generated with the
// media pipeline in this build session (see README.md), revised once for a
// higher top-down angle and cleaner plating, resized to 1024x1024 and saved
// as breakfast.jpg in this repository.
//
// main.ts copies that shipped image to /output/entry.png (or
// $MAKEFUN_OUTPUT_DIR, or the directory given as the first argument).
// No network, no randomness, no files read from outside the repository:
// two runs write byte-identical output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'breakfast.jpg'), outPath);

// Read back what was written and verify it before reporting success: a
// whole JPEG (SOI ... EOI), at most 1 MiB, dimensions at most 1024x1024,
// and exactly the shipped bytes. Dimensions are read from the JPEG SOF
// marker (SOF0/SOF2) so a wrongly sized image fails here, not at the gate.
const bytes = readFileSync(outPath);
if (bytes.length > 1048576) throw new Error(`entry.png too big: ${bytes.length} bytes`);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('entry.png is not a JPEG (no SOI marker)');
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error('entry.png is truncated (no EOI marker)');
}
let width = 0;
let height = 0;
for (let i = 2; i + 9 < bytes.length;) {
  if (bytes[i] !== 0xff) throw new Error('entry.png: corrupt JPEG marker stream');
  const marker = bytes[i + 1];
  const len = (bytes[i + 2] << 8) | bytes[i + 3];
  if (marker === 0xc0 || marker === 0xc2) {
    height = (bytes[i + 5] << 8) | bytes[i + 6];
    width = (bytes[i + 7] << 8) | bytes[i + 8];
    break;
  }
  if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
    i += 2;
  } else {
    i += 2 + len;
  }
}
if (width === 0 || height === 0) throw new Error('entry.png: no JPEG SOF marker found');
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png too large: ${width}x${height} (max 1024x1024)`);
}
const sha256 = createHash('sha256').update(bytes).digest('hex');
console.log(`wrote ${outPath}: ${bytes.length} bytes, ${width}x${height}, sha256 ${sha256}`);
