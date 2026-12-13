// API Mini App Pandoo Studio. Setiap permintaan harus membawa initData Telegram yang sah
// dari pengguna yang ID-nya ada di OWNER_ID. Berkas statis (public/) tidak berisi data apa pun.

import { berkala, prosesUpdate, rahasiaWebhook } from './bot.js';
import { hariIni } from './waktu.js';

export { hariIni };

const KATEGORI = ['Klinik', 'Kafe', 'Restoran', 'Salon', 'Properti', 'Travel', 'Katering', 'Barbershop', 'Bimbel', 'Kontraktor', 'Bengkel', 'Toko', 'Lainnya'];
const STATUS = ['New', 'Contacted', 'Interested', 'Negotiation', 'Converted', 'Lost'];
const PAKET = ['Landing Page', 'Company Profile', 'Toko Online', 'Paket Template', 'Kartu Nama Digital', 'Landing Page Plus', 'Paket UMKM Lengkap', 'Toko Online Pro'];
const KAT_MASUK = ['DP', 'Pelunasan', 'Maintenance'];
const KAT_KELUAR = ['Operasional', 'Domain', 'Hosting', 'Maintenance'];
const UMUR_MAKS = 24 * 3600; // detik

class Salah extends Error {
  constructor(pesan, status = 400) {
    super(pesan);
    this.status = status;
  }
}

const enc = new TextEncoder();
const hmac = async (kunci, data) => {
  const k = await crypto.subtle.importKey('raw', kunci, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  return { kunci: k, hasil: await crypto.subtle.sign('HMAC', k, enc.encode(data)) };
};

// https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
export async function cekInitData(initData, token, pemilik, sekarang = Date.now() / 1000) {
  if (!token || !pemilik) throw new Salah('Server belum disetel.', 503);
  const isi = new URLSearchParams(initData);
  const hash = isi.get('hash') || '';
  isi.delete('hash');
  if (!/^[0-9a-f]{64}$/.test(hash)) throw new Salah('Buka lewat tombol di bot Telegram.', 401);
  const teks = [...isi].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  const rahasia = (await hmac(enc.encode('WebAppData'), token)).hasil;
  const { kunci } = await hmac(rahasia, teks);
  const tanda = Uint8Array.from(hash.match(/../g), (x) => parseInt(x, 16));
  if (!(await crypto.subtle.verify('HMAC', kunci, tanda, enc.encode(teks)))) throw new Salah('Data login tidak sah.', 401);
  if (!(sekarang - Number(isi.get('auth_date')) < UMUR_MAKS)) throw new Salah('Sesi kedaluwarsa. Tutup lalu buka lagi.', 401);
  const id = String(JSON.parse(isi.get('user') || '{}').id || '');
  if (!id || !pemilik.split(',').map((s) => s.trim()).includes(id)) throw new Salah('Akun ini tidak punya akses.', 403);
  return id;
}

/* ---------- Pemeriksaan isian ---------- */
const teks = (v, nama, maks = 120) => {
  const t = String(v ?? '').trim();
  if (!t || t.length > maks) throw new Salah(`${nama} wajib diisi (maksimal ${maks} huruf).`);
  return t;
};
const salahSatu = (v, daftar, nama) => {
  if (!daftar.includes(v)) throw new Salah(`${nama} tidak dikenal.`);
  return v;
};
const angka = (v, nama, min = 1, maks = 1e10) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > maks) throw new Salah(`${nama} tidak valid.`);
  return n;
};
const tanggal = (v, nama) => {
  const t = String(v ?? '');
  const d = new Date(`${t}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== t) throw new Salah(`${nama} tidak valid.`);
  return t;
};

async function ambil(db) {
  const [leads, riwayat, orders, bayar, ubah, trx, rawat] = (
    await db.batch(
      [
        'SELECT * FROM leads ORDER BY id DESC',
        'SELECT * FROM riwayat ORDER BY tanggal DESC, id DESC',
        'SELECT * FROM orders ORDER BY id DESC',
        'SELECT * FROM bayar ORDER BY tanggal, jenis',
        'SELECT * FROM ubah_tenggat ORDER BY id DESC',
        'SELECT * FROM trx ORDER BY tanggal DESC, id DESC',
        'SELECT * FROM rawat ORDER BY habis',
      ].map((q) => db.prepare(q)),
    )
  ).map((r) => r.results);
  return { hariIni: hariIni(), leads, riwayat, orders, bayar, ubah, trx, rawat };
}

const adaBaris = async (db, tabel, id) => {
  const baris = await db.prepare(`SELECT * FROM ${tabel} WHERE id = ?`).bind(angka(id, 'Nomor')).first();
  if (!baris) throw new Salah('Data tidak ditemukan.', 404);
  return baris;
};

// Satu rute per perubahan. `b` = isi permintaan, `id` = nomor pada alamat.
const RUTE = {
  'POST leads': (db, b) =>
    db.prepare('INSERT INTO leads (nama, kategori, kota, telp) VALUES (?, ?, ?, ?)')
      .bind(teks(b.nama, 'Nama'), salahSatu(b.kategori, KATEGORI, 'Kategori'), teks(b.kota, 'Kota', 60), teks(b.telp, 'Telepon', 25)).run(),
  'POST leads/status': async (db, b, id) => {
    await adaBaris(db, 'leads', id);
    const status = salahSatu(b.status, STATUS, 'Status');
    await db.prepare("UPDATE leads SET status = ?, dihubungi = CASE WHEN ? = 'Contacted' THEN COALESCE(dihubungi, ?) ELSE dihubungi END WHERE id = ?").bind(status, status, hariIni(), id).run();
  },
  'POST leads/tindak': async (db, b, id) => {
    const l = await adaBaris(db, 'leads', id);
    await db.batch([
      db.prepare('INSERT INTO riwayat (lead_id, tanggal, catatan) VALUES (?, ?, ?)').bind(l.id, hariIni(), teks(b.catatan, 'Catatan', 500)),
      db.prepare('UPDATE leads SET tindak = ?, status = ? WHERE id = ?')
        .bind(b.tindak ? tanggal(b.tindak, 'Tanggal follow-up') : null, l.status === 'New' ? 'Contacted' : l.status, l.id),
    ]);
  },
  'POST orders': (db, b) =>
    db.prepare('INSERT INTO orders (klien, proyek, paket, harga, tenggat, dibuat) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(teks(b.klien, 'Klien'), teks(b.proyek, 'Proyek'), salahSatu(b.paket, PAKET, 'Paket'), angka(b.harga, 'Harga'), tanggal(b.tenggat, 'Deadline'), hariIni()).run(),
  'POST orders/bayar': async (db, b, id) => {
    const o = await adaBaris(db, 'orders', id);
    const jenis = salahSatu(b.jenis, ['DP', 'Pelunasan'], 'Jenis pembayaran');
    const sudah = (await db.prepare('SELECT COALESCE(SUM(jumlah), 0) AS n FROM bayar WHERE order_id = ?').bind(o.id).first()).n;
    if (jenis === 'DP' && sudah) throw new Salah('DP sudah tercatat.', 409);
    const jumlah = jenis === 'DP' ? Math.round(o.harga / 2) : o.harga - sudah;
    if (jumlah <= 0) throw new Salah('Pesanan ini sudah lunas.', 409);
    await db.prepare('INSERT OR IGNORE INTO bayar (order_id, jenis, tanggal, jumlah) VALUES (?, ?, ?, ?)').bind(o.id, jenis, hariIni(), jumlah).run();
  },
  'POST orders/maju': async (db, b, id) => {
    await adaBaris(db, 'orders', id);
    const maju = angka(b.maju, 'Progres', 0, 100);
    await db.prepare('UPDATE orders SET maju = ?, selesai_pada = CASE WHEN ? >= 100 THEN COALESCE(selesai_pada, ?) END WHERE id = ?').bind(maju, maju, hariIni(), id).run();
  },
  'POST orders/tenggat': async (db, b, id) => {
    const o = await adaBaris(db, 'orders', id);
    const ke = tanggal(b.tenggat, 'Deadline');
    await db.batch([
      db.prepare('INSERT INTO ubah_tenggat (order_id, tanggal, dari, ke, alasan) VALUES (?, ?, ?, ?, ?)').bind(o.id, hariIni(), o.tenggat, ke, teks(b.alasan, 'Alasan', 200)),
      db.prepare('UPDATE orders SET tenggat = ? WHERE id = ?').bind(ke, o.id),
    ]);
  },
  'POST trx': (db, b) => {
    const masuk = b.arah === 'masuk';
    const jumlah = angka(b.jumlah, 'Jumlah');
    return db.prepare('INSERT INTO trx (tanggal, ket, kat, jumlah) VALUES (?, ?, ?, ?)')
      .bind(tanggal(b.tanggal, 'Tanggal'), teks(b.ket, 'Keterangan'), salahSatu(b.kat, masuk ? KAT_MASUK : KAT_KELUAR, 'Kategori'), masuk ? jumlah : -jumlah).run();
  },
  'POST rawat': (db, b) =>
    db.prepare('INSERT INTO rawat (klien, jenis, nama, habis) VALUES (?, ?, ?, ?)')
      .bind(teks(b.klien, 'Klien'), salahSatu(b.jenis, ['Domain', 'Hosting'], 'Jenis'), teks(b.nama, 'Nama'), tanggal(b.habis, 'Tanggal habis')).run(),
  'POST rawat/panjang': async (db, b, id) => {
    await adaBaris(db, 'rawat', id);
    await db.prepare('UPDATE rawat SET habis = ? WHERE id = ?').bind(tanggal(b.habis, 'Tanggal habis'), id).run();
  },
};

const json = (isi, status = 200) => Response.json(isi, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(berkala(env).catch((galat) => console.error(galat.message)));
  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // Webhook Telegram: hanya diterima kalau membawa rahasia yang dipasang lewat setWebhook.
    if (url.pathname === '/tg' && req.method === 'POST') {
      if (!env.TELEGRAM_TOKEN || req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== (await rahasiaWebhook(env.TELEGRAM_TOKEN))) {
        return new Response('Ditolak', { status: 401 });
      }
      const u = await req.json().catch(() => null);
      // Dijawab segera supaya Telegram tidak mengirim ulang; prosesnya berlanjut di belakang.
      if (u) ctx.waitUntil(prosesUpdate(u, env).catch((galat) => console.error(galat.message)));
      return new Response('ok');
    }
    if (!url.pathname.startsWith('/api/')) return env.ASSETS ? env.ASSETS.fetch(req) : new Response('Tidak ada', { status: 404 });
    try {
      const [skema, initData = ''] = (req.headers.get('Authorization') || '').split(' ');
      await cekInitData(skema === 'tma' ? initData : '', env.TELEGRAM_TOKEN, env.OWNER_ID);

      const [, , sumber, id, aksi] = url.pathname.split('/');
      if (req.method === 'GET' && sumber === 'data' && !id) return json(await ambil(env.DB));
      const rute = RUTE[`${req.method} ${[sumber, aksi].filter(Boolean).join('/')}`];
      // Rute tanpa nomor tidak boleh menerima nomor, dan sebaliknya.
      if (!rute || Boolean(id) !== Boolean(aksi)) throw new Salah('Alamat tidak dikenal.', 404);
      const badan = await req.json().catch(() => null);
      if (!badan || typeof badan !== 'object') throw new Salah('Isian tidak terbaca.');
      await rute(env.DB, badan, id);
      return json(await ambil(env.DB));
    } catch (galat) {
      if (galat instanceof Salah) return json({ galat: galat.message }, galat.status);
      console.error(galat);
      return json({ galat: 'Terjadi galat di server.' }, 500);
    }
  },
};
