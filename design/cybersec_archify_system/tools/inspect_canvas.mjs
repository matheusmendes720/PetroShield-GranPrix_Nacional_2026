import fs from 'node:fs';
import LZString from 'lz-string';

const FILE = 'G:\\Other computers\\My Laptop\\notas_estudo\\Excalidraw\\Drawing 2026-12-16 10.45.44.excalidraw.md';
const raw = fs.readFileSync(FILE, 'utf8');
const m = raw.match(/```compressed-json\r?\n([\s\S]*?)\r?\n```/);
if (!m) {
  console.error('No compressed-json block found');
  process.exit(1);
}
const b64 = m[1].replace(/\r?\n/g, '');
const jsonStr = LZString.decompressFromBase64(b64);
const data = JSON.parse(jsonStr);
const active = (data.elements || []).filter((e) => !e.isDeleted);

let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
for (const e of active) {
  const x1 = e.x;
  const y1 = e.y;
  const x2 = e.x + (e.width || 0);
  const y2 = e.y + (e.height || 0);
  if (x1 < minX) minX = x1;
  if (x2 > maxX) maxX = x2;
  if (y1 < minY) minY = y1;
  if (y2 > maxY) maxY = y2;
}

console.log('Total elements:', data.elements.length, '| Active:', active.length);
console.log('Overall BBox:', {
  minX: Math.round(minX),
  maxX: Math.round(maxX),
  minY: Math.round(minY),
  maxY: Math.round(maxY),
});
console.log('\nElements sorted by Y:');
for (const e of active.sort((a, b) => a.y - b.y)) {
  const label =
    e.type === 'text'
      ? JSON.stringify((e.text || '').replace(/\n/g, ' | ').slice(0, 70))
      : e.type === 'image'
        ? `IMG:${(e.fileId || '').slice(0, 8)}`
        : e.type;
  console.log(
    (e.id || '').slice(0, 20).padEnd(21),
    e.type.padEnd(10),
    `x:${String(Math.round(e.x)).padStart(6)}`,
    `y:${String(Math.round(e.y)).padStart(6)}`,
    `w:${String(Math.round(e.width || 0)).padStart(5)}`,
    `h:${String(Math.round(e.height || 0)).padStart(5)}`,
    label,
    e.customData ? JSON.stringify(e.customData) : ''
  );
}
