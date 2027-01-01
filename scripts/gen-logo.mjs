// Generate every file of the logo from scripts/logo.mjs: the two SVG files of the header and footer,
// the square pictures (structured data, checkout) and the icon of the browser tab.
// Run: node scripts/gen-logo.mjs
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { mark, smallMark, svg, MARK_BOX, SMALL_BOX } from './logo.mjs';

mkdirSync('public/images', { recursive: true });
writeFileSync('public/images/logo-mark.svg', svg(mark('light'), MARK_BOX));
writeFileSync('public/images/logo-mark-on-dark.svg', svg(mark('dark'), MARK_BOX));

// Square, on white, with room around it: it may be cut round.
const square = Buffer.from(
  svg(`<rect x="-90" y="-90" width="1204" height="1204" fill="#fff"/><g transform="translate(19 0)">${mark('light')}</g>`, '-90 -90 1204 1204', ' width="1204" height="1204"')
);
await sharp(square).resize(512).png().toFile('public/images/logo-512.png');
await sharp(square).resize(120).webp({ quality: 92 }).toFile('public/images/logo-120.webp');
await sharp(square).resize(100).flatten({ background: '#fff' }).jpeg({ quality: 92 }).toFile('public/100-100.jpg');

// favicon.ico: PNG pictures in one file.
const small = Buffer.from(svg(smallMark, SMALL_BOX, ' width="920" height="920"'));
const sizes = [16, 24, 32, 48, 64];
const pngs = await Promise.all(sizes.map((s) => sharp(small).resize(s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let at = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e);
  head.writeUInt8(s, e + 1);
  head.writeUInt16LE(1, e + 4);
  head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(pngs[i].length, e + 8);
  head.writeUInt32LE(at, e + 12);
  at += pngs[i].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([head, ...pngs]));
console.log('✓ logo-mark.svg, logo-mark-on-dark.svg, logo-512.png, logo-120.webp, 100-100.jpg and favicon.ico generated');
