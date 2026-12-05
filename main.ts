// news-image-20261205 — copy the finished front page into the output folder.
// The 5 December 2026 front page is already rendered as entry.png next to
// this file. This program only copies those exact bytes to
// $MAKEFUN_OUTPUT_DIR/entry.png (or /output when the variable is unset).
// It reads nothing from the network and draws nothing at run time, so two
// runs always write the same bytes.
// Morning edition 5 Dec 2026: lead is the Fort Hood firing squad scheduled
// for 1pm CT today, after the Supreme Court cleared it on Friday; entry.png
// was rendered from the verified stories of 5 Dec and the copy below checks
// the PNG is really 1024x1024.
// Revision 5 Dec 14:28 WIB (submit session): no content change — the
// execution is still on (Supreme Court declined to intervene Friday, Army
// preparing Saturday per Reuters ~06:30 UTC), so the lead stays accurate.
// This revision adds a real check of the IHDR bit depth and colour type so a
// corrupted or re-encoded entry.png is refused instead of copied.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "news-image-20261205";
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ENTRY_NAME = "entry.png";
// The competition caps the image at 1 MiB; refuse to hand over an oversize file.
const MAX_BYTES = 1024 * 1024;
// The competition requires exactly 1024 by 1024 pixels.
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  throw new Error(`${SLUG}: ${message}`);
}

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function loadEntryPng(sourcePath: string): Buffer {
  if (!existsSync(sourcePath)) {
    fail(`entry.png not found in ${scriptDir()}`);
  }
  const image = readFileSync(sourcePath);
  if (image.length < 8 || !image.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("entry.png does not start with a PNG signature");
  }
  // The IHDR chunk holds width (bytes 16-19) and height (bytes 20-23),
  // big-endian. Refuse anything that is not the required 1024x1024.
  if (image.length < 24) {
    fail("entry.png is too short to hold an IHDR chunk");
  }
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(`entry.png is ${width}x${height}, expected 1024x1024`);
  }
  // IHDR byte 24 is the bit depth and byte 25 the colour type. The front
  // page was rendered as 8-bit colour; refuse anything else so a re-encoded
  // or corrupted file cannot slip through as the entry.
  const bitDepth = image[24];
  const colorType = image[25];
  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
    fail(`entry.png has bit depth ${bitDepth} and colour type ${colorType}, expected 8-bit colour (2 or 6)`);
  }
  return image;
}

function resolveTargetPath(): string {
  return join(resolveOutputDir(), ENTRY_NAME);
}

function writeAndVerify(targetPath: string, image: Buffer): void {
  if (image.length > MAX_BYTES) {
    fail(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, image);
  const written = readFileSync(targetPath);
  if (written.length !== image.length || !written.equals(image)) {
    fail("output differs from entry.png after copy");
  }
  if (!written.subarray(0, 8).equals(PNG_MAGIC)) {
    fail("written output lost its PNG signature");
  }
}

function copyEntryPng(): void {
  const image = loadEntryPng(join(scriptDir(), ENTRY_NAME));
  const target = resolveTargetPath();
  writeAndVerify(target, image);
  console.log(`entry.png copied (${image.length} bytes)`);
}

copyEntryPng();
