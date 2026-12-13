// Uji pencarian nyata ke Nominatim dengan database sementara. Jalankan seperlunya saja: node uji-cari.mjs
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { tangani } from './src/bot.js';

const sql = new DatabaseSync(':memory:');
sql.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
const susun = (q, a = []) => ({ bind: (...b) => susun(q, b), first: async () => sql.prepare(q).get(...a) ?? null, run: async () => sql.prepare(q).run(...a) });
const pesan = [];
await tangani('/cari klinik Semarang', { DB: { prepare: (q) => susun(q) } }, async (x) => pesan.push(x.text));
console.log(pesan.map((t) => t.split('\n').slice(0, 2).join(' | ')).join('\n'));
