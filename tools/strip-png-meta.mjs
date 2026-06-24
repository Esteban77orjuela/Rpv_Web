import { readFileSync, writeFileSync } from 'fs';

const PNGSIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const KEEP = new Set(['IHDR', 'PLTE', 'IDAT', 'IEND', 'tRNS']);

function stripPngMetadata(inputPath) {
  const buf = readFileSync(inputPath);
  if (buf.subarray(0, 8).compare(PNGSIG) !== 0) {
    console.log(`  -> Not a PNG, skipping`);
    return false;
  }
  const result = [PNGSIG];
  let pos = 8;

  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    if (pos + 12 + len > buf.length) break;

    if (KEEP.has(type)) {
      const chunk = Buffer.alloc(12 + len);
      chunk.writeUInt32BE(len, 0);
      buf.copy(chunk, 4, pos + 4, pos + 12 + len);
      result.push(chunk);
    } else {
      console.log(`  Removed chunk: ${type} (${len} bytes)`);
    }
    pos += 12 + len;
  }

  writeFileSync(inputPath, Buffer.concat(result));
  console.log(`  Done: ${(buf.length / 1024).toFixed(0)}KB -> ${(result.reduce((a,c)=>a+c.length,0)/1024).toFixed(0)}KB`);
  return true;
}

const files = ['public/images/pastor-adan.png', 'public/images/esposa-ana.png'];
let ok = 0;
for (const f of files) {
  console.log(`\n${f}`);
  if (stripPngMetadata(f)) ok++;
}
console.log(`\n${ok}/${files.length} files processed`);
