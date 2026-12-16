// Uji perintah bot tanpa Telegram: database SQLite di memori meniru D1. Jalankan: node uji-bot.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { pengingatJatuhTempo, prosesUpdate, tangani, tanggalDari, ubahStatus } from './src/bot.js';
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
assert.equal(r.reply_markup.inline_keyboard[0].length, 2); // WhatsApp belum muncul sebelum desain dipilih
assert.match(r.reply_markup.inline_keyboard[1][0].text, /Pilih desain/);
{
  const panggilan = [];
  globalThis.fetch = async (url, o) => {
    panggilan.push([String(url).split('/').pop(), JSON.parse(o.body)]);
    return { json: async () => ({ ok: true, result: true }) };
  };
  const tekan = async (data) => {
    panggilan.length = 0;
    await prosesUpdate({ callback_query: { id: 'q', from: { id: 7 }, data, message: { message_id: 1, chat: { id: 7 } } } }, { ...env, OWNER_ID: '7', TELEGRAM_TOKEN: 'palsu' });
    return panggilan.find(([m]) => m === 'editMessageReplyMarkup')?.[1].reply_markup.inline_keyboard;
  };
  let k = await tekan('d:saran:1');
  assert.equal(k[0][0].callback_data, 'd:klinik-gigi:1');
  k = await tekan('d:semua:1');
  assert.equal(k.flat().length, 22); // 21 desain + Batal
  k = await tekan('d:batal:1');
  assert.equal(k[0].length, 2);
  k = await tekan('d:spa-ayu:1');
  const wa = k[0].find((b) => b.text === 'Buka WhatsApp');
  assert.match(decodeURIComponent(wa.url), /demo\/spa-ayu\?nama=/);
  assert.match(k[1][0].text, /Ganti desain \(Salon & spa\)/);
  assert.equal(await tekan('d:ngawur:1'), undefined);
  assert.equal(sql.prepare('SELECT desain FROM leads WHERE id = 1').get().desain, 'spa-ayu');
}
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
// /clear: hanya calon yang belum disentuh yang hilang.
{
  sql.exec('DELETE FROM riwayat; DELETE FROM leads');
  const isi = sql.prepare('INSERT INTO leads (nama, kategori, status, dihubungi, tindak) VALUES (?, ?, ?, ?, ?)');
  isi.run('baru', 'Kafe', 'New', null, null);
  isi.run('tolak', 'Kafe', 'Lost', null, null);
  isi.run('dihubungi', 'Kafe', 'Contacted', hariIni(), null);
  isi.run('jadwal', 'Kafe', 'New', null, hariIni());
  isi.run('catatan', 'Kafe', 'New', null, null);
  sql.prepare("INSERT INTO riwayat (lead_id, tanggal, catatan) SELECT id, ?, 'x' FROM leads WHERE nama = 'catatan'").run(hariIni());
  assert.match((await balas('/clear'))[0].text, /Dihapus: 1 calon/);
  const panggilan = [];
  globalThis.fetch = async (url, o) => {
    panggilan.push([String(url).split('/').pop(), JSON.parse(o.body)]);
    return { json: async () => ({ ok: true, result: true }) };
  };
  const tekan = (data) => prosesUpdate({ callback_query: { id: 'q', from: { id: 7 }, data, message: { message_id: 250, chat: { id: 7 } } } }, { ...env, OWNER_ID: '7', TELEGRAM_TOKEN: 'palsu' });
  await tekan('c:batal');
  assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM leads').get().n, 5);
  panggilan.length = 0;
  await tekan('c:ya');
  assert.deepEqual(sql.prepare('SELECT nama FROM leads ORDER BY id').all().map((x) => x.nama), ['tolak', 'dihubungi', 'jadwal', 'catatan']);
  const dihapus = panggilan.filter(([m]) => m === 'deleteMessages').flatMap(([, b]) => b.message_ids);
  assert.equal(dihapus.length, 250);
  assert.match(panggilan.at(-1)[1].text, /1 calon dihapus/);
}
console.log('SEMUA UJI BOT LOLOS');
