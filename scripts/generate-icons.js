/**
 * generate-icons.js
 *
 * Generates valid PNG icons for the PWA manifest.
 * Uses only Node.js built-ins - no external dependencies.
 *
 * Run:  node scripts/generate-icons.js
 */

"use strict";

const fs   = require("fs");
const path = require("path");
const zlib = require("zlib");

// Output directory 

const ICONS_DIR = path.join(process.cwd(), "public", "icons");

if (!fs.existsSync(ICONS_DIR)) {
  fs.mkdirSync(ICONS_DIR, { recursive: true });
}

const CRC_TABLE = (function buildTable() {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    t[n] = c;
  }
  return t;
}());

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

//  PNG helpers 

function u32(n) {
  const b = Buffer.allocUnsafe(4);
  b.writeUInt32BE(n, 0);
  return b;
}

/**
 * Build one PNG chunk: length(4) | type(4) | data(n) | crc(4)
 */
function chunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii");
  const crcInput  = Buffer.concat([typeBytes, data]);
  return Buffer.concat([
    u32(data.length),
    typeBytes,
    data,
    u32(crc32(crcInput)),
  ]);
}

// PNG encoder 

/**
 * Encode a solid-colour PNG image.
 *
 * @param {number} width   pixels
 * @param {number} height  pixels
 * @param {number} r       0-255
 * @param {number} g       0-255
 * @param {number} b       0-255
 * @returns {Buffer}  complete PNG file
 */
function encodePNG(width, height, r, g, b) {
  // 1. PNG signature
  const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // 2. IHDR
  // width(4) height(4) bitDepth(1) colorType(1=grey,2=RGB,3=idx,4=greyA,6=RGBA)
  // compression(1) filter(1) interlace(1)
  const ihdrData = Buffer.concat([
    u32(width),
    u32(height),
    Buffer.from([
      8, // bit depth
      2, // color type: RGB truecolor
      0, // compression: deflate
      0, // filter method: adaptive
      0, // interlace: none
    ]),
  ]);

  // 3. Build raw image data
  //    Each scanline: filterByte(0=None) + width×3 bytes (R G B)
  //    We must build a fresh Buffer for each row — never reuse references.
  const scanlines = [];
  for (let row = 0; row < height; row++) {
    const line = Buffer.allocUnsafe(1 + width * 3);
    line[0] = 0; // filter type: None
    for (let col = 0; col < width; col++) {
      const px = 1 + col * 3;
      line[px + 0] = r;
      line[px + 1] = g;
      line[px + 2] = b;
    }
    scanlines.push(line);
  }
  const rawData    = Buffer.concat(scanlines);
  const compressed = zlib.deflateSync(rawData, { level: 9 });

  // 4. IEND has no payload
  return Buffer.concat([
    SIG,
    chunk("IHDR", ihdrData),
    chunk("IDAT", compressed),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

//Generate icons 

// Brand colour #0284c7 - RGB(2, 132, 199)
const R = 2, G = 132, B = 199;

const ICONS = [
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
];

ICONS.forEach(({ name, size }) => {
  const png      = encodePNG(size, size, R, G, B);
  const filePath = path.join(ICONS_DIR, name);
  fs.writeFileSync(filePath, png);
  console.log(`  ${filePath}  (${png.length} bytes)`);
});

console.log("\n  PWA icons written to public/icons/");