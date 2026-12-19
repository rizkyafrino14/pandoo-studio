// Membuat gambar pratinjau media sosial: `npm run images`.
// PNG dipakai (bukan WebP) agar pratinjau tampil di semua aplikasi chat dan media sosial.
import sharp from 'sharp';

const text = (x, y, size, content, fill, weight = 600) =>
  `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans, Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${weight}" letter-spacing="-1" fill="${fill}">${content}</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#070B16"/>
  ${[300, 600, 900].map((x) => `<rect x="${x}" width="1" height="630" fill="#ffffff" opacity=".1"/>`).join('')}
  <g transform="translate(80 72) scale(2)">
    <rect width="32" height="32" rx="8" fill="#3D5AFE"/>
    <path d="M9 27V13a8 8 0 1 1 8 8h-4" fill="none" stroke="#fff" stroke-width="3.4"/>
    <circle cx="17" cy="13" r="2.4" fill="#fff"/>
  </g>
  ${text(166, 118, 36, 'pandoo studio', '#ffffff', 700)}
  ${text(78, 330, 78, 'Jasa pembuatan website', '#ffffff')}
  ${text(78, 424, 78, 'profesional', '#ffffff')}
  ${text(80, 548, 28, 'Panduan Desain &amp; Optimasi Online', '#9DADFF', 500)}
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/images/og-pandoo.png');
console.log('public/images/og-pandoo.png dibuat');

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#3D5AFE"/>
  <path d="M9 27V13a8 8 0 1 1 8 8h-4" fill="none" stroke="#fff" stroke-width="3.4"/>
  <circle cx="17" cy="13" r="2.4" fill="#fff"/>
</svg>`;

await sharp(Buffer.from(logoSvg)).png({ compressionLevel: 9 }).toFile('public/images/logo-pandoo.png');
console.log('public/images/logo-pandoo.png dibuat');
