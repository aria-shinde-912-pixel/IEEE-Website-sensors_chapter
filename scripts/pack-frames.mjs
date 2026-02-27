/**
 * pack-frames.mjs
 *
 * Concatenates all /public/frames/frame_NNNNNN.webp files into a single
 * binary bundle at /public/frames.bin
 *
 * Binary format:
 *   [4 bytes] FRAME_COUNT  (uint32, little-endian)
 *   [FRAME_COUNT × 4 bytes] byte offsets of each frame  (uint32 LE)
 *                            offsets are relative to the END of the index
 *   [remaining bytes] raw WebP data, frames concatenated back-to-back
 *
 * Usage:
 *   node scripts/pack-frames.mjs
 *   node scripts/pack-frames.mjs --count 100   (pack first N frames only)
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT      = resolve(__dirname, '..');
const FRAMES_DIR = join(ROOT, 'public', 'frames');
const OUT_PATH   = join(ROOT, 'public', 'frames.bin');

// Parse optional --count flag
const countArg = process.argv.indexOf('--count');
const MAX = countArg !== -1 ? parseInt(process.argv[countArg + 1], 10) : Infinity;

// Collect all frame files in order
const frameFiles = [];
let i = 0;
while (frameFiles.length < MAX) {
  const name = `frame_${String(i).padStart(6, '0')}.webp`;
  const path = join(FRAMES_DIR, name);
  if (!existsSync(path)) break;
  frameFiles.push(path);
  i++;
}

if (frameFiles.length === 0) {
  console.error('❌  No frame files found in', FRAMES_DIR);
  process.exit(1);
}

console.log(`📦  Packing ${frameFiles.length} frames…`);

// Read all frame buffers
const buffers = frameFiles.map((f) => readFileSync(f));
const totalBytes = buffers.reduce((acc, b) => acc + b.byteLength, 0);

// Build index: [frameCount(4)] + [offset × frameCount(4 each)]
const N = frameFiles.length;
const headerSize = 4 + N * 4;           // 4 for count + 4 per offset
const output = Buffer.allocUnsafe(headerSize + totalBytes);

output.writeUInt32LE(N, 0);

let writePos = headerSize;
buffers.forEach((buf, idx) => {
  // offset is relative to end-of-header (i.e., start of data region)
  output.writeUInt32LE(writePos - headerSize, 4 + idx * 4);
  buf.copy(output, writePos);
  writePos += buf.byteLength;
});

writeFileSync(OUT_PATH, output);

const kb = (output.byteLength / 1024).toFixed(1);
console.log(`✅  Written ${OUT_PATH}  (${kb} KB, ${N} frames)`);
