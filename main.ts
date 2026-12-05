// news-image-20261205 — deliver the finished front page as the entry.
// The 5 December 2026 front page is already rendered as entry.png next to
// this file. The program copies those exact bytes to
// $MAKEFUN_OUTPUT_DIR/entry.png (or /output when the variable is unset).
// It never touches the network and draws nothing while it runs, so two runs
// always produce the same bytes.
//
// Morning edition, 5 Dec 2026: the lead is the Fort Hood firing squad at
// 1pm CT today — the first US military execution since 1961 — after the
// Supreme Court refused on Friday to halt it. entry.png was rendered from
// the verified stories of 5 Dec.
//
// Submit-session note (5 Dec 14:28 WIB): no content change was needed —
// the execution is still on (Supreme Court declined to intervene Friday;
// the Army was preparing on Saturday morning per Reuters), so the lead
// stays accurate. The copy below validates the PNG before handing it over:
// signature, IHDR dimensions, bit depth and colour type, and the 1 MiB cap.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "news-image-20261205";
const ENTRY_NAME = "entry.png";
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
// The competition allows at most 1 MiB and exactly 1024 by 1024 pixels.
const MAX_BYTES = 1024 * 1024;
const REQUIRED_WIDTH = 1024;
const REQUIRED_HEIGHT = 1024;
// The front page was rendered as 8-bit colour: colour type 2 (RGB) or 6 (RGBA).
const REQUIRED_BIT_DEPTH = 8;
const ALLOWED_COLOUR_TYPES = [2, 6];

function abort(message: string): never {
  throw new Error(`${SLUG}: ${message}`);
}

function here(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function readIhdrField(image: Buffer, offset: number): number {
  return image.readUInt32BE(offset);
}

function loadEntryPng(sourcePath: string): Buffer {
  if (!existsSync(sourcePath)) {
    abort(`entry.png not found in ${here()}`);
  }
  const image = readFileSync(sourcePath);
  if (image.length < 8 || !image.subarray(0, 8).equals(PNG_SIGNATURE)) {
    abort("entry.png does not start with a PNG signature");
  }
  // The IHDR chunk starts at byte 8 (length 4 + type 4), so its data —
  // width, height, bit depth, colour type — starts at byte 16.
  if (image.length < 26) {
    abort("entry.png is too short to hold a full IHDR chunk");
  }
  const width = readIhdrField(image, 16);
  const height = readIhdrField(image, 20);
  if (width !== REQUIRED_WIDTH || height !== REQUIRED_HEIGHT) {
    abort(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  const bitDepth = image[24];
  const colourType = image[25];
  if (bitDepth !== REQUIRED_BIT_DEPTH || !ALLOWED_COLOUR_TYPES.includes(colourType)) {
    abort(
      `entry.png has bit depth ${bitDepth} and colour type ${colourType}, ` +
        `expected 8-bit colour (2 or 6)`,
    );
  }
  return image;
}

function copyVerified(targetPath: string, image: Buffer): void {
  if (image.length > MAX_BYTES) {
    abort(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, image);
  const written = readFileSync(targetPath);
  if (written.length !== image.length || !written.equals(image)) {
    abort("output differs from entry.png after copy");
  }
  if (!written.subarray(0, 8).equals(PNG_SIGNATURE)) {
    abort("written output lost its PNG signature");
  }
}

function main(): void {
  const image = loadEntryPng(join(here(), ENTRY_NAME));
  copyVerified(join(outputDir(), ENTRY_NAME), image);
  console.log(`entry.png copied (${image.length} bytes)`);
}

main();
