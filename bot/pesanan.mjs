// Catatan pesanan klien, pembayaran, dan pengingat perpanjangan domain/hosting.
// Pengingat hanya dikirim ke pemilik bot; tidak ada pesan ke klien.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
// Dibaca saat dipakai, supaya pengujian bisa mengarahkan ke file lain.
const berkas = () => process.env.PESANAN_FILE || join(dir, 'data', 'pesanan.json');
const load = () => (existsSync(berkas()) ? JSON.parse(readFileSync(berkas(), 'utf8')) : { pesanan: [] });
function save(db) {
  mkdirSync(dirname(berkas()), { recursive: true });
  writeFileSync(berkas() + '.tmp', JSON.stringify(db, null, 2));
  renameSync(berkas() + '.tmp', berkas());
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
const dp = (p) => Math.round(p.harga / 2);
const sisa = (p) => (p.lunasPada ? 0 : p.dpPada ? p.harga - dp(p) : p.harga);

// Tanggal disimpan sebagai YYYY-MM-DD.
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function tanggal(teks) {
  const t = String(teks || '').trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const [y, b, h] = m ? [m[1], m[2], m[3]] : (m = t.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/)) ? [m[3], m[2], m[1]] : [];
  if (!y) return '';
  const d = new Date(+y, b - 1, +h);
  return d.getMonth() === b - 1 && d.getDate() === +h ? iso(d) : '';
}
const tampil = (s) => new Date(`${s}T00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
// Selisih hari kalender dari "sekarang" ke tanggal s (negatif = sudah lewat).
const hariLagi = (s, sekarang) => Math.round((new Date(`${s}T00:00`) - new Date(`${iso(sekarang)}T00:00`)) / 86400000);

function ringkas(p) {
  const bayar = p.lunasPada ? 'Lunas' : p.dpPada ? `DP masuk, sisa ${rupiah(sisa(p))}` : `Belum DP (${rupiah(dp(p))})`;
  return [
    `<b>P${p.id} ${esc(p.nama)}</b>`,
    `${esc(p.paket)} · ${rupiah(p.harga)} · ${bayar}`,
    p.selesaiPada ? 'Website selesai' : `Tenggat ${tampil(p.tenggat)}`,
    ...Object.entries(p.perpanjang).map(([jenis, x]) => `${jenis} habis ${tampil(x.tanggal)}`),
  ].join('\n');
}

export const BANTUAN_PESANAN = `<b>Pesanan klien</b>
/pesanan nama | paket | harga | tenggat — catat pesanan
   contoh: <code>/pesanan Dapur Bu Sari | Landing Page | 675000 | 18-12-2026</code>
/pesanan — daftar pesanan
/dp 1 — DP sudah masuk
/selesai 1 — website sudah jadi
/lunas 1 — sudah lunas
/perpanjang 1 | domain | 11-12-2027 — tanggal habis domain atau hosting`;

export const PERINTAH_PESANAN = ['/pesanan', '/dp', '/selesai', '/lunas', '/perpanjang'];

// Mengembalikan teks balasan untuk satu perintah.
export function perintahPesanan(perintah, arg, sekarang = new Date()) {
  const db = load();
  const bagian = arg.split('|').map((s) => s.trim());
  const cari = (v) => db.pesanan.find((p) => p.id === Number(String(v).replace(/^[#pP]/, '')));

  if (perintah === '/pesanan') {
    if (!arg) {
      if (!db.pesanan.length) return `Belum ada pesanan.\n\n${BANTUAN_PESANAN}`;
      const piutang = db.pesanan.reduce((n, p) => n + sisa(p), 0);
      return [...db.pesanan.map(ringkas), `Belum dibayar: ${rupiah(piutang)}`].join('\n\n');
    }
    const [nama, paket, hargaTeks, tenggatTeks] = bagian;
    const angka = String(hargaTeks || '').replace(/^rp/i, '').replace(/[.\s]/g, '');
    const tenggat = tanggal(tenggatTeks);
    if (!nama || !paket || !/^\d{4,}$/.test(angka) || !tenggat) return BANTUAN_PESANAN;
    const p = {
      id: db.pesanan.length + 1, nama, paket, harga: Number(angka), tenggat,
      dibuat: iso(sekarang), dpPada: null, selesaiPada: null, lunasPada: null, perpanjang: {}, diingatkan: [],
    };
    db.pesanan.push(p);
    save(db);
    return `Tercatat.\n\n${ringkas(p)}`;
  }

  const p = cari(bagian[0]);
  if (perintah === '/perpanjang') {
    const jenis = (bagian[1] || '').toLowerCase();
    const habis = tanggal(bagian[2]);
    if (!p || !['domain', 'hosting'].includes(jenis) || !habis) {
      return 'Format: <code>/perpanjang 1 | domain | 11-12-2027</code>';
    }
    p.perpanjang[jenis] = { tanggal: habis };
    // Tanggal baru: pengingat untuk jenis ini mulai dari awal.
    p.diingatkan = p.diingatkan.filter((k) => !k.startsWith(`${jenis}:`));
  } else {
    if (!p) return 'Nomor pesanan tidak ditemukan. Lihat /pesanan';
    const kolom = { '/dp': 'dpPada', '/selesai': 'selesaiPada', '/lunas': 'lunasPada' }[perintah];
    p[kolom] ??= iso(sekarang);
  }
  save(db);
  return ringkas(p);
}

// Pengingat yang sudah waktunya dan belum pernah dikirim: [{ id, kunci: [...], teks }].
export function pengingatJatuhTempo(sekarang = new Date()) {
  const hasil = [];
  for (const p of load().pesanan) {
    const kirim = (kunci, teks) => {
      if (!p.diingatkan.includes(kunci[0])) hasil.push({ id: p.id, kunci, teks: `⏰ ${teks}\n\n${ringkas(p)}` });
    };
    if (!p.dpPada && !p.lunasPada && !p.selesaiPada && hariLagi(p.dibuat, sekarang) <= -3) {
      kirim(['dp'], 'DP belum masuk sejak 3 hari lalu.');
    }
    if (!p.selesaiPada) {
      const n = hariLagi(p.tenggat, sekarang);
      if (n <= 1) kirim(['tenggat'], n < 0 ? 'Tenggat pengerjaan sudah lewat.' : n ? 'Tenggat pengerjaan besok.' : 'Tenggat pengerjaan hari ini.');
    } else if (!p.lunasPada && hariLagi(p.selesaiPada, sekarang) <= -3) {
      kirim(['pelunasan'], 'Website sudah selesai, pelunasan belum masuk.');
    }
    for (const [jenis, x] of Object.entries(p.perpanjang)) {
      const n = hariLagi(x.tanggal, sekarang);
      if (n > 30) continue;
      const teks = n < 0 ? `${jenis} sudah lewat tanggal habis.` : `${jenis} habis ${n} hari lagi.`;
      // Sudah dekat (7 hari): tandai juga pengingat 30 hari supaya tidak menyusul.
      kirim(n <= 7 ? [`${jenis}:7`, `${jenis}:30`] : [`${jenis}:30`], `Perpanjang: ${teks}`);
    }
  }
  return hasil;
}

export function tandaiTerkirim(id, kunci) {
  const db = load();
  const p = db.pesanan.find((x) => x.id === id);
  if (!p) return;
  p.diingatkan.push(...kunci);
  save(db);
}
