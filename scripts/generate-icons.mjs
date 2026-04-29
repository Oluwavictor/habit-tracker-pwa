import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { deflateSync } from "zlib";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

mkdirSync(join(root, "public/icons"), { recursive: true });

// CRC32 table
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[i] = c;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

//  PNG chunk builder 
function makeChunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);

  const crcInput = Buffer.concat([typeBytes, data]);
  const crcVal = crc32(crcInput);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crcVal, 0);

  return Buffer.concat([lenBuf, typeBytes, data, crcBuf]);
}

// PNG builder 
function buildPng(size, bgRgb, fgRgb) {
  // PNG signature
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(size, 0); // width
  ihdrData.writeUInt32BE(size, 4); // height
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 2; // color type: RGB
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdr = makeChunk("IHDR", ihdrData);

  // Build raw pixel rows
  // Draw a simple "H" shape in the center using fgRgb on bgRgb background
  const cx = size / 2;
  const cy = size / 2;
  const armW = Math.floor(size * 0.09);  // width of each vertical arm
  const armH = Math.floor(size * 0.30);  // half-height of arms
  const barH = Math.floor(size * 0.07);  // half-height of crossbar

  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = [0]; // filter byte: None

    for (let x = 0; x < size; x++) {
      const inLeftArm =
        x >= cx - armW * 2.8 &&
        x < cx - armW * 0.8 &&
        y >= cy - armH &&
        y <= cy + armH;

      const inRightArm =
        x >= cx + armW * 0.8 &&
        x < cx + armW * 2.8 &&
        y >= cy - armH &&
        y <= cy + armH;

      const inCrossbar =
        x >= cx - armW * 2.8 &&
        x < cx + armW * 2.8 &&
        y >= cy - barH &&
        y <= cy + barH;

      const isLetter = inLeftArm || inRightArm || inCrossbar;
      row.push(
        isLetter ? fgRgb[0] : bgRgb[0],
        isLetter ? fgRgb[1] : bgRgb[1],
        isLetter ? fgRgb[2] : bgRgb[2]
      );
    }

    rows.push(Buffer.from(row));
  }

  const rawPixels = Buffer.concat(rows);
  const compressed = deflateSync(rawPixels, { level: 9 });
  const idat = makeChunk("IDAT", compressed);
  const iend = makeChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([sig, ihdr, idat, iend]);
}

// Generate icons 
// Vermillion background (#bf3b14), paper foreground (#f5f0e8)
const BG = [0xbf, 0x3b, 0x14];
const FG = [0xf5, 0xf0, 0xe8];

const sizes = [192, 512];

for (const size of sizes) {
  const png = buildPng(size, BG, FG);
  const outPath = join(root, `public/icons/icon-${size}.png`);
  writeFileSync(outPath, png);
  console.log(` Generated public/icons/icon-${size}.png (${size}×${size})`);
}

console.log("\n All icons generated successfully.");