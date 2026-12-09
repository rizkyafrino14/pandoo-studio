// Server pratinjau lokal untuk hasil ekspor statis (folder out/), meniru clean URL Vercel.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const root = resolve('out');
const security = Object.fromEntries(
  JSON.parse(await readFile('vercel.json', 'utf8')).headers[0].headers.map((h) => [h.key, h.value]),
);
const port = Number(process.env.PORT) || 4173;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

async function find(pathname) {
  const base = join(root, normalize(pathname));
  if (base !== root && !base.startsWith(root + sep)) return null;
  for (const file of [base, `${base}.html`, join(base, 'index.html')]) {
    if ((await stat(file).catch(() => null))?.isFile()) return file;
  }
  return null;
}

createServer(async (req, res) => {
  const found = await find(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  const file = found ?? join(root, '404.html');
  const body = await readFile(file).catch(() => 'Not found');
  res.writeHead(found ? 200 : 404, { ...security, 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(body);
}).listen(port, () => console.log(`Pratinjau: http://localhost:${port}`));
