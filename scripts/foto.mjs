// Ubah foto asli di folder foto-asli/ (nama: <id-demo>.jpg) menjadi WebP ringan di public/demo/img/.
import { mkdir, readdir } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import sharp from 'sharp';

await mkdir('public/demo/img', { recursive: true });
for (const file of await readdir('foto-asli')) {
  const ext = extname(file).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const id = basename(file, ext);
  const info = await sharp(`foto-asli/${file}`)
    .rotate()
    .resize({ width: 1600, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(`public/demo/img/${id}.webp`);
  console.log(`${id}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
