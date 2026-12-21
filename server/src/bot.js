// Bot Telegram di server (webhook). Datanya sama dengan Mini App (D1).
// Bot hanya melayani ID di OWNER_ID dan tidak pernah mengirim pesan ke calon klien.
import { hariIni } from './waktu.js';

const SITE = 'https://pandoo.web.id';
export const APP_URL = 'https://pandoo-app.pandoo-server.workers.dev/';
const UA = { 'User-Agent': 'pencari-klien-bot/1.0' };
const RADIUS = 10000; // meter dari pusat kota

// kata perintah -> [kategori di aplikasi, filter OpenStreetMap, id demo]
const JENIS = {
  klinik: ['Klinik', ['amenity=dentist', 'amenity=clinic'], 'klinik-gigi'],
  kafe: ['Kafe', ['amenity=cafe'], 'kopi-senja'],
  restoran: ['Restoran', ['amenity=restaurant'], 'restoran-sagara'],
  salon: ['Salon', ['shop=beauty', 'leisure=spa'], 'spa-ayu'],
  properti: ['Properti', ['office=estate_agent'], 'properti-griya'],
  travel: ['Travel', ['shop=travel_agency'], 'travel-safar'],
  katering: ['Katering', ['craft=caterer', 'shop=caterer'], 'katering-bu-sari'],
  barbershop: ['Barbershop', ['shop=hairdresser'], 'barbershop-rapi'],
  bimbel: ['Bimbel', ['amenity=prep_school', 'amenity=language_school'], 'bimbel-cerdas'],
  kontraktor: ['Kontraktor', ['office=construction_company', 'craft=builder'], 'karya-mandiri'],
  bengkel: ['Bengkel', ['shop=car_repair', 'shop=motorcycle_repair'], 'bengkel-maju'],
  toko: ['Toko', ['shop=clothes', 'shop=craft', 'shop=furniture'], 'batik-lestari'],
  laundry: ['Laundry', ['shop=laundry'], 'laundry-wangi'],
  kue: ['Kue', ['shop=bakery', 'shop=pastry'], 'kue-melati'],
  studio: ['Studio', ['shop=photo', 'craft=photographer'], 'studio-cahaya'],
  skincare: ['Skincare', ['shop=cosmetics'], 'skincare-embun'],
  bungatoko: ['Toko bunga', ['shop=florist'], 'bunga-pagi'],
  furnitur: ['Furnitur', ['shop=furniture'], 'kayu-ruang'],
  fashion: ['Fashion', ['shop=clothes', 'shop=boutique'], 'sora-linen'],
  logistik: ['Logistik', ['office=logistics', 'office=courier'], 'lintas-kargo'],
  interior: ['Interior', ['office=architect', 'craft=interior_decorator'], 'sela-interior'],
  konsultan: ['Konsultan', ['office=consulting', 'office=accountant'], 'konsultan-arah'],
};
const jenisDari = (kata) => JENIS[String(kata || '').toLowerCase()];
const demoDari = (kategori) => jenisDari(kategori)?.[2] ?? 'karya-mandiri';
// Semua demo di pandoo.web.id/portofolio. Tambahkan di sini kalau ada demo baru.
const DESAIN = {
  'klinik-gigi': 'Klinik gigi', 'kopi-senja': 'Kedai kopi', 'restoran-sagara': 'Restoran', 'katering-bu-sari': 'Katering',
  'kue-melati': 'Toko kue', 'barbershop-rapi': 'Barbershop', 'spa-ayu': 'Salon & spa', 'skincare-embun': 'Skincare',
  'laundry-wangi': 'Laundry', 'bengkel-maju': 'Bengkel', 'karya-mandiri': 'Kontraktor', 'properti-griya': 'Properti',
  'travel-safar': 'Travel umrah', 'konsultan-arah': 'Konsultan', 'bimbel-cerdas': 'Bimbel', 'sekolah-cendana': 'Sekolah',
  'studio-cahaya': 'Studio foto', 'kreator-dimas': 'Freelancer', 'acara-temu': 'Acara', 'anyam-rumah': 'Toko kerajinan',
  'batik-lestari': 'Toko batik',
  'bunga-pagi': 'Toko bunga', 'kayu-ruang': 'Furnitur', 'sora-linen': 'Fashion', 'lintas-kargo': 'Logistik', 'sela-interior': 'Desain interior',
  'sahabat-baca': 'Lembaga nirlaba', 'kriya-nusantara': 'Kriya daerah',
};
// Desain lain yang juga masuk akal untuk kategori itu, ditawarkan setelah desain utamanya.
const MIRIP = {
  klinik: ['spa-ayu', 'konsultan-arah'], kafe: ['kue-melati', 'restoran-sagara'], restoran: ['katering-bu-sari', 'kopi-senja'],
  salon: ['skincare-embun', 'barbershop-rapi'], properti: ['sela-interior', 'karya-mandiri'], travel: ['acara-temu', 'properti-griya'],
  katering: ['kue-melati', 'restoran-sagara'], barbershop: ['spa-ayu', 'studio-cahaya'], bimbel: ['sekolah-cendana', 'acara-temu'],
  kontraktor: ['sela-interior', 'properti-griya'], bengkel: ['karya-mandiri', 'laundry-wangi'], toko: ['kayu-ruang', 'sora-linen'],
  laundry: ['bengkel-maju', 'katering-bu-sari'], kue: ['katering-bu-sari', 'kopi-senja'], studio: ['kreator-dimas', 'acara-temu'],
  skincare: ['spa-ayu', 'sora-linen'], konsultan: ['lintas-kargo', 'karya-mandiri'], bungatoko: ['kue-melati', 'anyam-rumah'],
  furnitur: ['anyam-rumah', 'sela-interior'], fashion: ['batik-lestari', 'skincare-embun'], logistik: ['karya-mandiri', 'konsultan-arah'],
  interior: ['properti-griya', 'kayu-ruang'],
};

// Instansi pemerintah dan lembaga besar bukan sasaran jasa ini.
const BUKAN_CALON = /posyandu|puskesmas|pustu|rumah sakit|\brs(ud|up)?\b|negeri|dinas|kelurahan/i;

// tombol -> status di aplikasi
// Calon yang boleh dihapus /clear: belum disentuh sama sekali. Yang menolak sengaja tetap ada agar tidak ditemukan lagi.
const BISA_DIHAPUS = "status = 'New' AND dihubungi IS NULL AND tindak IS NULL AND id NOT IN (SELECT lead_id FROM riwayat)";

const TOMBOL_STATUS = { dihubungi: ['Dihubungi', 'Contacted'], balas: ['Membalas', 'Interested'], deal: ['Deal', 'Converted'], tolak: ['Menolak', 'Lost'] };
const LABEL = { New: 'Baru', Contacted: 'Dihubungi', Interested: 'Membalas', Negotiation: 'Negosiasi', Converted: 'Deal', Lost: 'Menolak' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rupiah = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
const tampil = (s) => new Date(`${s}T00:00:00Z`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const hariLagi = (s, dari = hariIni()) => Math.round((Date.parse(`${s}T00:00:00Z`) - Date.parse(`${dari}T00:00:00Z`)) / 864e5);

export function nomor(nilai) {
  let angka = String(nilai || '').split(/[;,/]/)[0].replace(/\D/g, '');
  if (angka.startsWith('0')) angka = '62' + angka.slice(1);
  else if (angka.startsWith('8')) angka = '62' + angka;
  return angka.length >= 10 && angka.length <= 15 ? angka : '';
}

export function tanggalDari(teks) {
  const t = String(teks || '').trim();
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const [y, b, h] = m ? [m[1], m[2], m[3]] : (m = t.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/)) ? [m[3], m[2], m[1]] : [];
  if (!y) return '';
  const d = new Date(Date.UTC(+y, b - 1, +h));
  return d.getUTCMonth() === b - 1 && d.getUTCDate() === +h ? d.toISOString().slice(0, 10) : '';
}

export async function telegram(env, metode, isi) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/${metode}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(isi),
    signal: AbortSignal.timeout(20000),
  });
  const hasil = await res.json();
  if (!hasil.ok) throw new Error(`${metode}: ${hasil.description}`);
  return hasil.result;
}

/* ---------- Calon klien ---------- */
const tautanDemo = (p) => `${SITE}/demo/${DESAIN[p.desain] ? p.desain : demoDari(p.kategori)}?${new URLSearchParams({ nama: p.nama.slice(0, 40) })}`;

function kartu(env, p, teks) {
  const pengirim = env.NAMA_PENGIRIM || 'tim';
  const pesan = teks ?? `Halo, saya ${pengirim} dari Pandoo Studio. Saya menemukan ${p.nama} dan sepertinya belum punya website. Saya coba buatkan contoh tampilannya dengan nama usaha Bapak/Ibu: ${tautanDemo(p)}\n\nIsi dan harganya masih contoh. Gratis dilihat dan tidak harus pesan. Kalau tidak berminat, abaikan saja, saya tidak akan menghubungi lagi.`;
  const hp = nomor(p.telp);
  const bisaWa = hp.startsWith('628');
  const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.nama} ${p.kota}`)}`;
  const tombol = [[{ text: 'Cek di Maps', url: peta }, { text: 'Lihat demo', url: tautanDemo(p) }]];
  // Pesan pertama baru bisa dikirim setelah desainnya dipilih. Pesan tindak lanjut (teks) tidak perlu.
  const perluPilih = !teks && !DESAIN[p.desain] && p.status === 'New';
  if (bisaWa && p.status !== 'Lost' && !perluPilih) tombol[0].push({ text: 'Buka WhatsApp', url: `https://wa.me/${hp}?text=${encodeURIComponent(pesan)}` });
  if (!teks && p.status !== 'Lost') tombol.push([{ text: DESAIN[p.desain] ? `Ganti desain (${DESAIN[p.desain]})` : '🎨 Pilih desain dulu', callback_data: `d:saran:${p.id}` }]);
  tombol.push(Object.entries(TOMBOL_STATUS).map(([k, [nama]]) => ({ text: nama, callback_data: `s:${k}:${p.id}` })));
  const baris = [
    `<b>#${p.id} ${esc(p.nama)}</b>`,
    `${esc(p.kategori)} · ${esc(p.kota || '-')} · ${LABEL[p.status] || esc(p.status)}`,
    p.alamat && esc(p.alamat),
    hp ? `+${hp}${bisaWa ? '' : ' (telepon biasa, bukan WhatsApp)'}` : `Nomor belum ada, jadi tombol WhatsApp belum muncul. Tekan "Cek di Maps", lalu kirim: <code>/nomor ${p.id} 08xxxx</code>`,
  ];
  return { text: baris.filter(Boolean).join('\n'), reply_markup: { inline_keyboard: tombol } };
}

function tombolDesain(p, semua) {
  const kata = String(p.kategori).toLowerCase();
  const saran = [demoDari(p.kategori), ...(MIRIP[kata] || ['konsultan-arah', 'kreator-dimas'])];
  const ids = semua ? Object.keys(DESAIN) : saran;
  const satu = (id) => ({ text: (id === saran[0] && !semua ? '⭐ ' : '') + DESAIN[id], callback_data: `d:${id}:${p.id}` });
  const baris = [];
  for (let i = 0; i < ids.length; i += semua ? 2 : 1) baris.push(ids.slice(i, i + (semua ? 2 : 1)).map(satu));
  if (!semua) baris.push([{ text: 'Semua desain…', callback_data: `d:semua:${p.id}` }]);
  baris.push([{ text: '← Batal', callback_data: `d:batal:${p.id}` }]);
  return { inline_keyboard: baris };
}

async function pilihDesain(env, q, pilihan, id) {
  const p = await env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(Number(id) || 0).first();
  let teks = 'Calon tidak ditemukan.';
  if (p && q.message) {
    const di = { chat_id: q.message.chat.id, message_id: q.message.message_id };
    let isi;
    if (pilihan === 'saran' || pilihan === 'semua') {
      teks = 'Pilih desain yang paling cocok';
      isi = { reply_markup: tombolDesain(p, pilihan === 'semua') };
    } else if (pilihan === 'batal') {
      teks = 'Batal';
      isi = { reply_markup: kartu(env, p).reply_markup };
    } else if (DESAIN[pilihan]) {
      await env.DB.prepare('UPDATE leads SET desain = ? WHERE id = ?').bind(pilihan, p.id).run();
      teks = `Desain: ${DESAIN[pilihan]}`;
      isi = { reply_markup: kartu(env, { ...p, desain: pilihan }).reply_markup };
    } else teks = 'Desain tidak dikenal.';
    // Ketukan ganda membuat Telegram menjawab "message is not modified"; itu bukan masalah.
    if (isi) await telegram(env, 'editMessageReplyMarkup', { ...di, ...isi }).catch((e) => { if (!/not modified/.test(e.message)) throw e; });
  }
  await telegram(env, 'answerCallbackQuery', { callback_query_id: q.id, text: teks });
}

// Menambah calon kalau nomor (atau nama + kota) belum ada.
async function tambah(db, d) {
  const ada = d.telp
    ? await db.prepare('SELECT * FROM leads WHERE telp = ?').bind(d.telp).first()
    : await db.prepare('SELECT * FROM leads WHERE lower(nama) = lower(?) AND lower(kota) = lower(?)').bind(d.nama, d.kota).first();
  if (ada) return { p: ada, baru: false };
  const p = await db.prepare('INSERT INTO leads (nama, kategori, kota, telp, alamat) VALUES (?, ?, ?, ?, ?) RETURNING *')
    .bind(d.nama.slice(0, 120), d.kategori, d.kota.slice(0, 60), d.telp, d.alamat || '').first();
  return { p, baru: true };
}

// Pencarian memakai Nominatim (OpenStreetMap). Server Overpass menolak permintaan dari Cloudflare.
// Aturan pemakaiannya: paling banyak satu permintaan per detik, dengan nama klien yang jelas.
async function nominatim(param) {
  const res = await fetch(`https://nominatim.openstreetmap.org/search?${new URLSearchParams({ countrycodes: 'id', ...param })}`, { headers: UA, signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`server peta menjawab ${res.status}`);
  return res.json();
}

async function cariOsm(jenis, kota) {
  const [titik] = await nominatim({ format: 'json', limit: '1', q: kota });
  if (!titik) throw new Error('kota tidak ditemukan');
  const lat = Number(titik.lat);
  const lon = Number(titik.lon);
  const d = RADIUS / 111000; // meter -> derajat (cukup teliti di dekat khatulistiwa)
  const temuan = [];
  for (const f of jenis[1]) {
    await new Promise((r) => setTimeout(r, 1100));
    temuan.push(...(await nominatim({ format: 'jsonv2', q: `[${f}]`, limit: '40', bounded: '1', viewbox: [lon - d, lat + d, lon + d, lat - d].join(','), extratags: '1', addressdetails: '1' })));
  }
  return temuan
    .map((t) => ({ nama: t.name, tag: t.extratags || {}, alamat: t.address?.road || '' }))
    .filter((t) => t.nama && !BUKAN_CALON.test(t.nama) && !t.tag.website && !t.tag['contact:website'] && !t.tag.url)
    .map((t) => ({
      nama: t.nama,
      kategori: jenis[0],
      kota,
      telp: nomor(t.tag['contact:whatsapp'] || t.tag.phone || t.tag['contact:phone'] || t.tag['contact:mobile']),
      alamat: t.alamat,
    }))
    .sort((a, b) => Number(b.telp.startsWith('628')) - Number(a.telp.startsWith('628')) || Number(!!b.telp) - Number(!!a.telp));
}

/* ---------- Pesanan ---------- */
async function ringkas(db, o) {
  const bayar = (await db.prepare('SELECT COALESCE(SUM(jumlah), 0) AS n FROM bayar WHERE order_id = ?').bind(o.id).first()).n;
  const status = bayar >= o.harga ? 'Lunas' : bayar ? `DP masuk, sisa ${rupiah(o.harga - bayar)}` : `Belum DP (${rupiah(Math.round(o.harga / 2))})`;
  return [`<b>P${o.id} ${esc(o.klien)}</b>`, `${esc(o.paket)} · ${rupiah(o.harga)} · ${status}`, o.maju >= 100 ? 'Website selesai' : `Tenggat ${tampil(o.tenggat)}`].join('\n');
}

export const BANTUAN = `<b>Pandoo Studio</b>
Tombol <b>Buka aplikasi</b> membuka tampilan lengkapnya.

<b>Calon klien</b>
/cari jenis kota — contoh: <code>/cari klinik Semarang</code>
/tambah nama | nomor | jenis | kota
/nomor 3 0812xxxx — isi nomor calon
/daftar — ringkasan dan yang belum dihubungi
/followup — yang perlu ditindaklanjuti
/lihat 3 — buka satu calon
/clear — kosongkan daftar yang belum dihubungi dan bersihkan chat

<b>Pesanan</b>
/pesanan nama | paket | harga | tenggat
/pesanan — daftar pesanan
/dp 1 — /selesai 1 — /lunas 1
/perpanjang 1 | domain | 11-12-2027

Jenis: ${Object.keys(JENIS).join(', ')}`;

// kirim(isi) = satu pesan balasan.
export async function tangani(teks, env, kirim) {
  const db = env.DB;
  const [perintah, ...sisa] = teks.trim().split(/\s+/);
  const arg = sisa.join(' ');
  const bagian = arg.split('|').map((s) => s.trim());
  const nama = perintah.toLowerCase().replace(/@\w+$/, '');
  const cari = (tabel, v) => db.prepare(`SELECT * FROM ${tabel} WHERE id = ?`).bind(Number(String(v ?? '').replace(/^[#pP]/, '')) || 0).first();

  switch (nama) {
    case '/cari': {
      const jenis = jenisDari(sisa[0]);
      const kota = sisa.slice(1).join(' ').replace(/[^\p{L} -]/gu, '').trim();
      if (!jenis || !kota) return kirim({ text: BANTUAN });
      await kirim({ text: `Mencari ${esc(sisa[0])} di ${esc(kota)}…` });
      let hasil;
      try {
        hasil = await cariOsm(jenis, kota);
      } catch (galat) {
        return kirim({ text: `Pencarian gagal: ${esc(galat.message)}. Coba lagi beberapa menit lagi.` });
      }
      const baru = [];
      for (const data of hasil.slice(0, 40)) {
        if (baru.length === 8) break;
        const r = await tambah(db, data);
        if (r.baru) baru.push(r.p);
      }
      if (!baru.length) return kirim({ text: 'Tidak ada calon baru. Data peta terbuka belum lengkap, jadi cari juga di Google Maps lalu catat dengan /tambah.' });
      await kirim({ text: `${baru.length} calon baru. Cek dulu di Maps: bisa saja mereka sudah punya website atau sudah tutup.` });
      for (const p of baru) await kirim(kartu(env, p));
      return;
    }
    case '/tambah': {
      const [usaha, hp, jenis = '', kota = ''] = bagian;
      if (!usaha || !nomor(hp)) return kirim({ text: 'Format: <code>/tambah Klinik Sehat | 0812xxxx | klinik | Semarang</code>' });
      const r = await tambah(db, { nama: usaha, telp: nomor(hp), kategori: jenisDari(jenis)?.[0] || 'Lainnya', kota });
      if (!r.baru) await kirim({ text: 'Nomor ini sudah tercatat.' });
      return kirim(kartu(env, r.p));
    }
    case '/nomor': {
      const p = await cari('leads', sisa[0]);
      const hp = nomor(sisa.slice(1).join(''));
      if (!p || !hp) return kirim({ text: 'Format: <code>/nomor 3 0812xxxx</code>' });
      await db.prepare('UPDATE leads SET telp = ? WHERE id = ?').bind(hp, p.id).run();
      return kirim(kartu(env, { ...p, telp: hp }));
    }
    case '/lihat': {
      const p = await cari('leads', arg);
      return kirim(p ? kartu(env, p) : { text: 'Nomor calon tidak ditemukan.' });
    }
    case '/daftar': {
      const { results: hitung } = await db.prepare('SELECT status, COUNT(*) AS n FROM leads GROUP BY status').all();
      const { results: antre } = await db.prepare("SELECT id, nama FROM leads WHERE status = 'New' ORDER BY id LIMIT 15").all();
      const hari = (await db.prepare('SELECT COUNT(*) AS n FROM leads WHERE dihubungi = ?').bind(hariIni()).first()).n;
      return kirim({
        text: [
          `<b>Total ${hitung.reduce((n, x) => n + x.n, 0)} calon</b>`,
          ...Object.entries(LABEL).map(([k, v]) => `${v}: ${hitung.find((x) => x.status === k)?.n || 0}`),
          '',
          `Dihubungi hari ini: ${hari}/5`,
          ...(antre.length ? ['', 'Belum dihubungi:', ...antre.map((p) => `#${p.id} ${esc(p.nama)}`), '', 'Buka dengan /lihat nomor'] : []),
        ].join('\n'),
      });
    }
    case '/followup': {
      const { results } = await db.prepare("SELECT * FROM leads WHERE status = 'Contacted' AND followup = 0 AND dihubungi IS NOT NULL ORDER BY dihubungi").all();
      const perlu = results.filter((p) => hariLagi(p.dihubungi) <= -3).slice(0, 8);
      if (!perlu.length) return kirim({ text: 'Belum ada yang perlu ditindaklanjuti.' });
      await kirim({ text: `${perlu.length} calon belum membalas. Tindak lanjuti sekali saja.` });
      for (const p of perlu) {
        await kirim(kartu(env, p, `Halo, saya menindaklanjuti pesan soal contoh website untuk ${p.nama}. Kalau belum perlu, tidak apa-apa, cukup abaikan. Terima kasih.`));
        await db.prepare('UPDATE leads SET followup = 1 WHERE id = ?').bind(p.id).run();
      }
      return;
    }
    case '/clear': {
      const n = (await db.prepare(`SELECT COUNT(*) AS n FROM leads WHERE ${BISA_DIHAPUS}`).first()).n;
      return kirim({
        text: [
          '<b>Bersihkan bot?</b>',
          '',
          `Dihapus: ${n} calon yang belum dihubungi, dan pesan di chat ini (Telegram hanya mengizinkan yang umurnya di bawah 48 jam).`,
          'Calon yang dihapus bisa muncul lagi saat /cari.',
          '',
          'Tetap disimpan: yang menolak (tidak akan muncul lagi), yang sudah dihubungi, yang punya catatan atau jadwal follow-up, dan semua pesanan.',
        ].join('\n'),
        reply_markup: { inline_keyboard: [[{ text: 'Ya, bersihkan', callback_data: 'c:ya' }, { text: 'Batal', callback_data: 'c:batal' }]] },
      });
    }
    case '/pesanan': {
      if (!arg) {
        const { results } = await db.prepare('SELECT * FROM orders ORDER BY id').all();
        if (!results.length) return kirim({ text: `Belum ada pesanan.\n\n${BANTUAN}` });
        const teksPesanan = [];
        for (const o of results.slice(-15)) teksPesanan.push(await ringkas(db, o));
        return kirim({ text: teksPesanan.join('\n\n') });
      }
      const [klien, paket, hargaTeks, tenggatTeks] = bagian;
      const angka = String(hargaTeks || '').replace(/^rp/i, '').replace(/[.\s]/g, '');
      const tenggat = tanggalDari(tenggatTeks);
      if (!klien || !paket || !/^\d{4,10}$/.test(angka) || !tenggat) {
        return kirim({ text: 'Contoh: <code>/pesanan Dapur Bu Sari | Landing Page | 675000 | 18-12-2026</code>' });
      }
      const o = await db.prepare('INSERT INTO orders (klien, proyek, paket, harga, tenggat, dibuat) VALUES (?, ?, ?, ?, ?, ?) RETURNING *')
        .bind(klien.slice(0, 120), `Website ${klien}`.slice(0, 120), paket.slice(0, 120), Number(angka), tenggat, hariIni()).first();
      return kirim({ text: `Tercatat.\n\n${await ringkas(db, o)}` });
    }
    case '/dp':
    case '/lunas':
    case '/selesai': {
      const o = await cari('orders', arg);
      if (!o) return kirim({ text: 'Nomor pesanan tidak ditemukan. Lihat /pesanan' });
      if (nama === '/selesai') {
        await db.prepare('UPDATE orders SET maju = 100, selesai_pada = COALESCE(selesai_pada, ?) WHERE id = ?').bind(hariIni(), o.id).run();
      } else {
        const sudah = (await db.prepare('SELECT COALESCE(SUM(jumlah), 0) AS n FROM bayar WHERE order_id = ?').bind(o.id).first()).n;
        const jumlah = nama === '/dp' ? (sudah ? 0 : Math.round(o.harga / 2)) : o.harga - sudah;
        if (jumlah > 0) {
          await db.prepare('INSERT OR IGNORE INTO bayar (order_id, jenis, tanggal, jumlah) VALUES (?, ?, ?, ?)')
            .bind(o.id, nama === '/dp' ? 'DP' : 'Pelunasan', hariIni(), jumlah).run();
        }
      }
      return kirim({ text: await ringkas(db, await cari('orders', o.id)) });
    }
    case '/perpanjang': {
      const o = await cari('orders', bagian[0]);
      const jenis = { domain: 'Domain', hosting: 'Hosting' }[(bagian[1] || '').toLowerCase()];
      const habis = tanggalDari(bagian[2]);
      if (!o || !jenis || !habis) return kirim({ text: 'Format: <code>/perpanjang 1 | domain | 11-12-2027</code>' });
      const ada = await db.prepare('SELECT id FROM rawat WHERE klien = ? AND jenis = ?').bind(o.klien, jenis).first();
      await (ada
        ? db.prepare('UPDATE rawat SET habis = ? WHERE id = ?').bind(habis, ada.id)
        : db.prepare('INSERT INTO rawat (klien, jenis, nama, habis) VALUES (?, ?, ?, ?)').bind(o.klien, jenis, `${jenis} ${o.klien}`, habis)
      ).run();
      return kirim({ text: `Tercatat: ${jenis.toLowerCase()} ${esc(o.klien)} habis ${tampil(habis)}.` });
    }
    default:
      return kirim({ text: BANTUAN });
  }
}

async function bersihkan(env, q, pilihan) {
  const chat_id = q.message?.chat.id;
  if (pilihan !== 'ya' || !chat_id) {
    if (chat_id) await telegram(env, 'deleteMessage', { chat_id, message_id: q.message.message_id }).catch(() => {});
    return telegram(env, 'answerCallbackQuery', { callback_query_id: q.id, text: 'Batal, tidak ada yang dihapus.' });
  }
  const { results } = await env.DB.prepare(`DELETE FROM leads WHERE ${BISA_DIHAPUS} RETURNING id`).all();
  await telegram(env, 'answerCallbackQuery', { callback_query_id: q.id, text: 'Membersihkan…' });
  // Di chat pribadi nomor pesan berurutan. Telegram melewati yang tidak ada atau sudah terlalu lama.
  for (let atas = q.message.message_id; atas > 0 && atas > q.message.message_id - 1000; atas -= 100) {
    const message_ids = Array.from({ length: Math.min(100, atas) }, (_, i) => atas - i);
    await telegram(env, 'deleteMessages', { chat_id, message_ids }).catch(() => {});
  }
  await telegram(env, 'sendMessage', { chat_id, text: `Bersih. ${results.length} calon dihapus dari daftar.` });
}

export async function ubahStatus(db, tombol, id) {
  const pilihan = TOMBOL_STATUS[tombol];
  const p = await db.prepare('SELECT * FROM leads WHERE id = ?').bind(Number(id) || 0).first();
  if (!p || !pilihan) return 'Calon tidak ditemukan.';
  const dihubungi = tombol === 'dihubungi' ? p.dihubungi || hariIni() : p.dihubungi;
  await db.prepare('UPDATE leads SET status = ?, dihubungi = ? WHERE id = ?').bind(pilihan[1], dihubungi, p.id).run();
  return `#${p.id}: ${pilihan[0]}`;
}

const pemilik = (env) => String(env.OWNER_ID || '').split(',').map((s) => s.trim()).filter(Boolean);

export async function prosesUpdate(u, env) {
  const dari = String(u.message?.from?.id ?? u.callback_query?.from?.id ?? '');
  if (!pemilik(env).includes(dari)) return;
  if (u.callback_query) {
    const [jenis, tombol, id] = String(u.callback_query.data).split(':');
    if (jenis === 'c') return bersihkan(env, u.callback_query, tombol);
    if (jenis === 'd') return pilihDesain(env, u.callback_query, tombol, id);
    const teks = jenis === 's' ? await ubahStatus(env.DB, tombol, id) : 'Tombol lama. Buka lagi dengan /lihat.';
    await telegram(env, 'answerCallbackQuery', { callback_query_id: u.callback_query.id, text: teks });
    return;
  }
  const chat = u.message?.chat;
  if (!u.message?.text || chat?.type !== 'private') return;
  await tangani(u.message.text, env, (isi) =>
    telegram(env, 'sendMessage', { chat_id: chat.id, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...isi }));
}

/* ---------- Pengingat ---------- */
// [{ kunci: [...], teks }] yang sudah waktunya. Yang sudah terkirim disaring lewat tabel `ingat`.
export async function pengingatJatuhTempo(db, hari = hariIni()) {
  const [orders, rawat, leads, sudah] = (
    await db.batch([
      db.prepare('SELECT o.*, (SELECT COALESCE(SUM(jumlah), 0) FROM bayar b WHERE b.order_id = o.id) AS dibayar FROM orders o'),
      db.prepare('SELECT * FROM rawat'),
      db.prepare("SELECT * FROM leads WHERE tindak IS NOT NULL AND status NOT IN ('Converted', 'Lost')"),
      db.prepare('SELECT kunci FROM ingat'),
    ])
  ).map((r) => r.results);
  const terkirim = new Set(sudah.map((x) => x.kunci));
  const hasil = [];
  const ingat = (kunci, teks) => {
    if (!terkirim.has(kunci[0])) hasil.push({ kunci, teks: `⏰ ${teks}` });
  };
  for (const o of orders) {
    const label = `P${o.id} ${esc(o.klien)}`;
    const selesai = o.maju >= 100;
    if (!o.dibayar && !selesai && o.dibuat && hariLagi(o.dibuat, hari) <= -3) ingat([`dp:${o.id}`], `${label}: DP belum masuk sejak 3 hari lalu.`);
    if (!selesai) {
      const n = hariLagi(o.tenggat, hari);
      // Kunci memuat tanggal tenggat: kalau tenggat diubah, diingatkan lagi.
      if (n <= 1) ingat([`tenggat:${o.id}:${o.tenggat}`], `${label}: ${n < 0 ? 'tenggat sudah lewat' : n ? 'tenggat besok' : 'tenggat hari ini'}.`);
    } else if (o.dibayar < o.harga && o.selesai_pada && hariLagi(o.selesai_pada, hari) <= -3) {
      ingat([`pelunasan:${o.id}`], `${label}: website selesai, pelunasan ${rupiah(o.harga - o.dibayar)} belum masuk.`);
    }
  }
  for (const r of rawat) {
    const n = hariLagi(r.habis, hari);
    if (n > 30) continue;
    const dasar = `rawat:${r.id}:${r.habis}`;
    ingat(n <= 7 ? [`${dasar}:7`, `${dasar}:30`] : [`${dasar}:30`], `Perpanjang ${esc(r.nama)} (${esc(r.klien)}): ${n < 0 ? 'sudah lewat tanggal habis' : `habis ${n} hari lagi`}.`);
  }
  for (const l of leads) {
    if (hariLagi(l.tindak, hari) <= 0) ingat([`tindak:${l.id}:${l.tindak}`], `Follow-up #${l.id} ${esc(l.nama)} hari ini. Buka: /lihat ${l.id}`);
  }
  return hasil;
}

// Dijalankan cron: pastikan webhook terpasang, lalu kirim pengingat (08.00–20.59 WIB).
export async function berkala(env) {
  const url = `${APP_URL}tg`;
  const info = await telegram(env, 'getWebhookInfo', {});
  if (info.url !== url) {
    await telegram(env, 'setWebhook', { url, secret_token: await rahasiaWebhook(env.TELEGRAM_TOKEN), allowed_updates: ['message', 'callback_query'] });
    await telegram(env, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Buka aplikasi', web_app: { url: APP_URL } } });
  }
  const jam = new Date(Date.now() + 7 * 3600e3).getUTCHours();
  if (jam < 8 || jam > 20) return;
  for (const r of await pengingatJatuhTempo(env.DB)) {
    for (const id of pemilik(env)) await telegram(env, 'sendMessage', { chat_id: id, parse_mode: 'HTML', text: r.teks });
    await env.DB.batch(r.kunci.map((k) => env.DB.prepare('INSERT OR IGNORE INTO ingat (kunci) VALUES (?)').bind(k)));
  }
}

export async function rahasiaWebhook(token) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${token}:webhook`));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
