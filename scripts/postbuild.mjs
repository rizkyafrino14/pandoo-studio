// Build di Windows menulis payload prefetch Next.js sebagai folder bertingkat
// (`__next.x/__PAGE__.txt`), padahal browser meminta `__next.x.__PAGE__.txt`.
// Salin ke nama yang diminta. Tidak melakukan apa-apa jika folder tersebut tidak ada.
import { copyFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const entries = await readdir('out', { recursive: true, withFileTypes: true });

for (const entry of entries) {
  if (!entry.isFile() || !entry.name.endsWith('.txt')) continue;
  const parts = relative('out', join(entry.parentPath, entry.name)).split(sep);
  const start = parts.findIndex((p) => p.startsWith('__next.'));
  if (start === -1 || start === parts.length - 1) continue;
  await copyFile(join('out', ...parts), join('out', ...parts.slice(0, start), parts.slice(start).join('.')));
}
