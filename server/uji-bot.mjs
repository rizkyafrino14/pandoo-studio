// Uji perintah bot tanpa Telegram: database SQLite di memori meniru D1. Jalankan: node uji-bot.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { pengingatJatuhTempo, tangani, tanggalDari, ubahStatus } from './src/bot.js';
import { hariIni } from './src/waktu.js';

const sql = new DatabaseSync(':memory:');
sql.exec(readFileSync(new URL('./schema.sql', import.meta.url), 'utf8'));
const susun = (q, a = []) => ({
  bind: (...b) => susun(q, b),
  first: async () => sql.prepare(q).get(...a) ?? null,
  all: async () => ({ results: sql.prepare(q).all(...a) }),
  run: async () => sql.prepare(q).run(...a),
});
const DB = { prepare: (q) => susun(q), batch: (s) => Promise.all(s.map((x) => x.all())) };
const env = { DB, NAMA_PENGIRIM: 'Uji' };
const balas = async (teks) => {
  const r = [];
  await tangani(teks, env, async (x) => r.push(x));
  return r;
};
const tambahHari = (n) => new Date(Date.parse(hariIni()) + n * 864e5).toISOString().slice(0, 10);

assert.equal(tanggalDari('31-02-2027'), '');
assert.match((await balas('/start'))[0].text, /Buka aplikasi/);

let [r] = await balas('/tambah Klinik <Uji> | 081234567890 | klinik | Solo');
assert.match(r.text, /#1 Klinik &lt;Uji&gt;/);
assert.equal(r.reply_markup.inline_keyboard[0].length, 3); // ada tombol WhatsApp
assert.match((await balas('/tambah Sama | 081234567890'))[0].text, /sudah tercatat/);
[r] = await balas('/tambah Tanpa | 0241234567 | kafe | Solo');
assert.match(r.text, /bukan WhatsApp/);
assert.match((await balas('/daftar'))[0].text, /Total 2 calon/);
assert.match(await ubahStatus(DB, 'dihubungi', 1), /Dihubungi/);
assert.match((await balas('/followup'))[0].text, /Belum ada/);
sql.prepare('UPDATE leads SET dihubungi = ? WHERE id = 1').run(tambahHari(-4));
assert.equal((await balas('/followup')).length, 2);
assert.match((await balas('/followup'))[0].text, /Belum ada/);
await balas('/nomor 2 0898765432100');
assert.match((await balas('/lihat 2'))[0].text, /\+62898765432100/);

const tenggat = tambahHari(1).split('-').reverse().join('-');
[r] = await balas(`/pesanan Dapur Uji | Landing Page | 675.000 | ${tenggat}`);
assert.match(r.text, /Belum DP/);
assert.match((await balas('/dp 1'))[0].text, /sisa Rp 337\.500/);
assert.match((await balas('/dp P1'))[0].text, /sisa Rp 337\.500/);
await balas(`/perpanjang 1 | domain | ${tambahHari(5)}`);
let ingat = await pengingatJatuhTempo(DB);
assert.deepEqual(ingat.map((x) => x.kunci[0].split(':')[0]).sort(), ['rawat', 'tenggat']);
for (const x of ingat) for (const k of x.kunci) sql.prepare('INSERT OR IGNORE INTO ingat VALUES (?)').run(k);
assert.equal((await pengingatJatuhTempo(DB)).length, 0);
await balas('/selesai 1');
assert.match((await pengingatJatuhTempo(DB, tambahHari(3))).map((x) => x.teks).join(), /pelunasan Rp 337\.500/);
assert.match((await balas('/lunas 1'))[0].text, /Lunas/);
assert.equal(sql.prepare('SELECT SUM(jumlah) AS n FROM bayar').get().n, 675000);
console.log('SEMUA UJI BOT LOLOS');
