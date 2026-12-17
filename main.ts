// make.fun entry — "One Image: A Friendly Robot Trying to Bake Bread"
// (competition u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
//
// The program writes one square picture to /output/entry.png: a tiny,
// earnest kitchen robot dusted in flour, proudly holding a hilariously
// lopsided loaf of sourdough bread. The picture itself is the bundled
// asset entry.png beside this file; this program copies it byte for byte
// to the output directory.
//
// Node 22, standard library only, no network, no randomness, no clock:
// two runs produce byte-identical output.
//
// The grader runs this as `node /bot/main.ts` (node 22) with
// MAKEFUN_OUTPUT_DIR=/output and a read-only /bot. The output directory is
// therefore read from MAKEFUN_OUTPUT_DIR, falling back to /output, and the
// asset is read relative to this file, not the working directory.

import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const asset: string = join(here, "entry.png");

// `||` rather than `??`: an empty MAKEFUN_OUTPUT_DIR (set but blank) must
// also fall back to the default, otherwise mkdirSync("") would crash.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.png");

// Gate, enforced before anything is written: the sealed scorer requires
// /output/entry.png to be a whole PNG or JPEG of at most 1 MiB
// (1,048,576 bytes) and 1024 by 1024 pixels. The bundled asset is a
// 1024x1024 PNG; here we check its size against the byte cap.
const size: number = statSync(asset).size;
if (size < 1 || size > 1048576) {
  throw new Error(`entry.png must be 1-1048576 bytes, got ${size}`);
}
// Size alone would let a truncated or wrong-sized asset through, so
// also verify the PNG signature, the exact 1024x1024 canvas and the
// closing IEND chunk before copying anything.
const png: Buffer = readFileSync(asset);
const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < signature.length; i++) {
  if (png[i] !== signature[i]) throw new Error("entry.png is not a PNG");
}
const width: number = png.readUInt32BE(16); // IHDR width
const height: number = png.readUInt32BE(20); // IHDR height
if (width !== 1024 || height !== 1024) {
  throw new Error(`expected a 1024x1024 canvas, got ${width}x${height}`);
}
if (png.subarray(png.length - 8, png.length - 4).toString("ascii") !== "IEND") {
  throw new Error("entry.png is truncated: no IEND chunk");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(asset, outFile);
// The grader reads /output as another user: the file must be world-readable.
chmodSync(outFile, 0o644);
