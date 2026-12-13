// Bot Telegram pribadi untuk mencari dan mencatat calon klien Pandoo Studio.
// Bot hanya melayani pemiliknya. Bot tidak mengirim pesan apa pun ke calon klien:
// ia menyiapkan tautan WhatsApp, dan Anda sendiri yang menekan kirim.
// Jalankan: node bot/pencari-klien.mjs   (cara pasang: bot/README.md)

import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { promisify } from 'node:util';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BANTUAN_PESANAN, PERINTAH_PESANAN, pengingatJatuhTempo, perintahPesanan, tandaiTerkirim } from './pesanan.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const envFile = join(dir, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').replace(/^﻿/, '').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) process.env[m[1]] ??= m[2];
  }
}

const SITE = 'https://pandoo.web.id';
const BATAS_HARIAN = 5; // Lebih dari ini per hari berisiko membuat nomor WhatsApp dianggap spam.
const JEDA_FOLLOWUP = 3; // hari
const DATA = process.env.DATA_FILE || join(dir, 'data', 'prospek.json');

// jenis -> [filter OpenStreetMap, id demo]
export const JENIS = {
  klinik: [['amenity=dentist', 'amenity=clinic'], 'klinik-gigi'],
  kafe: [['amenity=cafe'], 'kopi-senja'],
  restoran: [['amenity=restaurant'], 'restoran-sagara'],
  salon: [['shop=beauty', 'leisure=spa'], 'spa-ayu'],
  properti: [['office=estate_agent'], 'properti-griya'],
  travel: [['shop=travel_agency'], 'travel-safar'],
  katering: [['craft=caterer', 'shop=caterer'], 'katering-bu-sari'],
  barbershop: [['shop=hairdresser'], 'barbershop-rapi'],
  bimbel: [['amenity=prep_school', 'amenity=language_school'], 'bimbel-cerdas'],
  kontraktor: [['office=construction_company', 'craft=builder'], 'karya-mandiri'],
  bengkel: [['shop=car_repair', 'shop=motorcycle_repair'], 'karya-mandiri'],
  toko: [['shop=clothes', 'shop=craft', 'shop=furniture'], 'batik-lestari'],
  lainnya: [[], 'karya-mandiri'],
};

// Instansi pemerintah dan lembaga besar bukan sasaran jasa ini.
const BUKAN_CALON = /posyandu|puskesmas|pustu|rumah sakit|\brs(ud|up)?\b|negeri|dinas|kelurahan/i;

const STATUS = { baru: 'Baru', dihubungi: 'Dihubungi', balas: 'Membalas', deal: 'Deal', tolak: 'Menolak' };

const load = () => (existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : { prospek: [] });
function save(db) {
  mkdirSync(dirname(DATA), { recursive: true });
  writeFileSync(DATA + '.tmp', JSON.stringify(db, null, 2));
  renameSync(DATA + '.tmp', DATA);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function nomor(nilai) {
  let angka = String(nilai || '').split(/[;,/]/)[0].replace(/\D/g, '');
  if (angka.startsWith('0')) angka = '62' + angka.slice(1);
  else if (angka.startsWith('8')) angka = '62' + angka;
  return angka.length >= 10 && angka.length <= 15 ? angka : '';
}
const bisaWa = (hp) => hp.startsWith('628');

// Demo dibuka dengan nama usaha calon klien (lihat public/demo/demo.js).
export function tautanDemo(p) {
  const demo = JENIS[p.jenis]?.[1] ?? JENIS.lainnya[1];
  return `${SITE}/demo/${demo}?${new URLSearchParams({ nama: p.nama.slice(0, 40) })}`;
}

export function pesanAwal(p) {
  const nama = process.env.NAMA_PENGIRIM || 'tim';
  return `Halo, saya ${nama} dari Pandoo Studio. Saya menemukan ${p.nama} dan sepertinya belum punya website. Saya coba buatkan contoh tampilannya dengan nama usaha Bapak/Ibu: ${tautanDemo(p)}\n\nIsi dan harganya masih contoh. Gratis dilihat dan tidak harus pesan. Kalau tidak berminat, abaikan saja, saya tidak akan menghubungi lagi.`;
}
// Foto demo (ukuran HP) dengan nama usaha calon klien, untuk dikirim sebagai gambar di WhatsApp.
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
export async function fotoDemo(p) {
  const file = join(tmpdir(), `pandoo-demo-${p.id}.png`);
  rmSync(file, { force: true });
  await promisify(execFile)(
    process.env.EDGE_PATH || EDGE,
    ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${join(tmpdir(), 'pandoo-edge')}`,
      '--window-size=540,960', '--force-device-scale-factor=2', '--virtual-time-budget=8000', `--screenshot=${file}`, tautanDemo(p)],
    { timeout: 60000 },
  );
  return readFileSync(file);
}

const pesanLanjut = (p) =>
  `Halo, saya menindaklanjuti pesan soal contoh website untuk ${p.nama}. Kalau belum perlu, tidak apa-apa, cukup abaikan. Terima kasih.`;

function kartu(p, teks = pesanAwal(p)) {
  const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.nama} ${p.kota}`)}`;
  const baris = [
    `<b>#${p.id} ${esc(p.nama)}</b>`,
    `${esc(p.jenis)} · ${esc(p.kota || '-')} · ${STATUS[p.status]}`,
    p.alamat && esc(p.alamat),
    p.hp ? `+${p.hp}${bisaWa(p.hp) ? '' : ' (telepon biasa, bukan WhatsApp)'}` : `Nomor belum ada, jadi tombol WhatsApp belum muncul. Tekan "Cek di Maps", salin nomornya, lalu kirim: <code>/nomor ${p.id} 08xxxx</code>`,
  ];
  const tombol = [[{ text: 'Cek di Maps', url: peta }, { text: 'Lihat demo', url: tautanDemo(p) }]];
  if (p.hp && bisaWa(p.hp) && p.status !== 'tolak') {
    tombol[0].push({ text: 'Buka WhatsApp', url: `https://wa.me/${p.hp}?text=${encodeURIComponent(teks)}` });
  }
  tombol.push([{ text: 'Gambar demo untuk dikirim', callback_data: `g:${p.id}` }]);
  tombol.push(['dihubungi', 'balas', 'deal', 'tolak'].map((s) => ({ text: STATUS[s], callback_data: `s:${s}:${p.id}` })));
  return { text: baris.filter(Boolean).join('\n'), reply_markup: { inline_keyboard: tombol } };
}

function tambah(db, data) {
  const kunci = (x) => x.hp || `${x.nama}|${x.kota}`.toLowerCase();
  const ada = db.prospek.find((p) => kunci(p) === kunci(data));
  if (ada) return { p: ada, baru: false };
  const p = { id: db.prospek.length + 1, status: 'baru', dihubungi: null, ...data };
  db.prospek.push(p);
  return { p, baru: true };
}

const UA = { 'User-Agent': 'pencari-klien-bot/1.0' };
const RADIUS = 10000; // meter dari pusat kota

// Titik pusat kota. Mencari radius jauh lebih ringan daripada mencari seluruh wilayah administrasi.
async function titikKota(kota) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&q=${encodeURIComponent(kota)}`;
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`server peta menjawab ${res.status}`);
  const [titik] = await res.json();
  if (!titik) throw new Error('kota tidak ditemukan');
  return `${Number(titik.lat)},${Number(titik.lon)}`;
}

async function overpass(query) {
  let galat;
  for (let coba = 0; coba < 3; coba++) {
    if (coba) await new Promise((r) => setTimeout(r, 8000));
    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: { ...UA, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(45000),
      });
      if (!res.ok) throw new Error(`server peta menjawab ${res.status}`);
      return await res.json();
    } catch (e) {
      galat = e;
    }
  }
  throw galat;
}

export async function cariOsm(jenis, kota) {
  const titik = await titikKota(kota);
  const filter = JENIS[jenis][0].map((f) => {
    const [k, v] = f.split('=');
    return `nwr["${k}"="${v}"](around:${RADIUS},${titik});`;
  });
  const { elements } = await overpass(`[out:json][timeout:30];(${filter.join('')});out tags 400;`);
  return elements
    .map((e) => e.tags || {})
    .filter((t) => t.name && !BUKAN_CALON.test(t.name) && !t.website && !t['contact:website'] && !t.url)
    .map((t) => ({
      nama: t.name,
      jenis,
      kota,
      hp: nomor(t['contact:whatsapp'] || t.phone || t['contact:phone'] || t['contact:mobile']),
      alamat: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' '),
    }))
    .sort((a, b) => Number(bisaWa(b.hp)) - Number(bisaWa(a.hp)) || Number(!!b.hp) - Number(!!a.hp));
}
const hariIni = (t) => t && new Date(t).toDateString() === new Date().toDateString();

const BANTUAN = `<b>Pencari klien Pandoo</b>

/cari jenis kota — cari usaha tanpa website
   contoh: <code>/cari klinik Semarang</code>
/tambah nama | nomor | jenis | kota — catat temuan Anda sendiri
/nomor 3 0812xxxx — isi nomor yang Anda lihat di Maps
/daftar — ringkasan dan calon yang belum dihubungi
/followup — yang perlu ditindaklanjuti
/lihat nomor — buka satu calon

Jenis: ${Object.keys(JENIS).filter((j) => j !== 'lainnya').join(', ')}

${BANTUAN_PESANAN}`;

// kirim(isi) = satu pesan balasan. Dipisah agar bisa diuji tanpa Telegram.
export async function tangani(teks, kirim) {
  const [perintah, ...sisa] = teks.trim().split(/\s+/);
  const arg = sisa.join(' ');
  const db = load();
  const nama = perintah.toLowerCase().replace(/@\w+$/, '');
  if (PERINTAH_PESANAN.includes(nama)) return kirim({ text: perintahPesanan(nama, arg) });

  switch (nama) {
    case '/cari': {
      const jenis = (sisa[0] || '').toLowerCase();
      const kota = sisa.slice(1).join(' ').replace(/[^\p{L} .-]/gu, '').replace(/\./g, '').trim();
      if (!JENIS[jenis]?.[0].length || !kota) return kirim({ text: BANTUAN });
      await kirim({ text: `Mencari ${esc(jenis)} di ${esc(kota)}…` });
      let hasil;
      try {
        hasil = await cariOsm(jenis, kota);
      } catch (galat) {
        return kirim({ text: `Pencarian gagal: ${esc(galat.message)}. Coba lagi beberapa menit lagi.` });
      }
      // Muat ulang: data bisa berubah selama menunggu server peta.
      const terkini = load();
      const baru = [];
      for (const data of hasil) {
        if (baru.length === 8) break;
        const r = tambah(terkini, data);
        if (r.baru) baru.push(r.p);
      }
      save(terkini);
      if (!baru.length) {
        return kirim({
          text: `Tidak ada calon baru. Data peta terbuka belum lengkap, jadi cari juga di Google Maps lalu catat dengan /tambah.`,
        });
      }
      await kirim({ text: `${baru.length} calon baru. Cek dulu di Maps: bisa saja mereka sudah punya website atau sudah tutup.` });
      for (const p of baru) await kirim(kartu(p));
      return;
    }
    case '/tambah': {
      const [nama, hp, jenis = 'lainnya', kota = ''] = arg.split('|').map((s) => s.trim());
      if (!nama || !nomor(hp)) return kirim({ text: 'Format: <code>/tambah Klinik Sehat | 0812xxxx | klinik | Semarang</code>' });
      const j = JENIS[jenis.toLowerCase()] ? jenis.toLowerCase() : 'lainnya';
      const r = tambah(db, { nama, hp: nomor(hp), jenis: j, kota, alamat: '' });
      save(db);
      if (!r.baru) await kirim({ text: 'Nomor ini sudah tercatat.' });
      return kirim(kartu(r.p));
    }
    case '/daftar': {
      const hitung = Object.entries(STATUS).map(([k, v]) => `${v}: ${db.prospek.filter((p) => p.status === k).length}`);
      const antre = db.prospek.filter((p) => p.status === 'baru').slice(0, 15);
      return kirim({
        text: [
          `<b>Total ${db.prospek.length} calon</b>`,
          ...hitung,
          '',
          `Dihubungi hari ini: ${db.prospek.filter((p) => hariIni(p.dihubungi)).length}/${BATAS_HARIAN}`,
          ...(antre.length ? ['', 'Belum dihubungi:', ...antre.map((p) => `#${p.id} ${esc(p.nama)}`), '', 'Buka dengan /lihat nomor'] : []),
        ].join('\n'),
      });
    }
    case '/followup': {
      const batas = Date.now() - JEDA_FOLLOWUP * 86400000;
      const perlu = db.prospek.filter((p) => p.status === 'dihubungi' && !p.followup && Date.parse(p.dihubungi) <= batas);
      if (!perlu.length) return kirim({ text: 'Belum ada yang perlu ditindaklanjuti.' });
      await kirim({ text: `${perlu.length} calon belum membalas. Tindak lanjuti sekali saja.` });
      for (const p of perlu.slice(0, 8)) {
        await kirim(kartu(p, pesanLanjut(p)));
        p.followup = true;
      }
      save(db);
      return;
    }
    case '/nomor': {
      const p = db.prospek.find((x) => x.id === Number((sisa[0] || '').replace('#', '')));
      const hp = nomor(sisa.slice(1).join(''));
      if (!p || !hp) return kirim({ text: 'Format: <code>/nomor 3 0812xxxx</code>' });
      p.hp = hp;
      save(db);
      return kirim(kartu(p));
    }
    case '/lihat': {
      const p = db.prospek.find((x) => x.id === Number(arg.replace('#', '')));
      return kirim(p ? kartu(p) : { text: 'Nomor calon tidak ditemukan.' });
    }
    default:
      return kirim({ text: BANTUAN });
  }
}

export function ubahStatus(status, id) {
  const db = load();
  const p = db.prospek.find((x) => x.id === Number(id));
  if (!p || !STATUS[status]) return 'Calon tidak ditemukan.';
  p.status = status;
  if (status === 'dihubungi') p.dihubungi ??= new Date().toISOString();
  save(db);
  const hari = db.prospek.filter((x) => hariIni(x.dihubungi)).length;
  if (status === 'dihubungi' && hari >= BATAS_HARIAN) return `${hari} hari ini. Cukup dulu, lanjutkan besok.`;
  return `#${p.id}: ${STATUS[status]}`;
}

async function jalankan() {
  const token = process.env.TELEGRAM_TOKEN;
  const pemilik = process.env.OWNER_ID;
  if (!token) {
    console.error('TELEGRAM_TOKEN belum diisi di bot/.env (lihat bot/README.md).');
    process.exit(1);
  }
  const api = async (metode, isi) => {
    const res = await fetch(`https://api.telegram.org/bot${token}/${metode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(isi),
      signal: AbortSignal.timeout(60000),
    });
    const hasil = await res.json();
    if (!hasil.ok) throw new Error(`${metode}: ${hasil.description}`);
    return hasil.result;
  };

  console.log('Bot berjalan. Tekan Ctrl+C untuk berhenti.');
  // Tombol di samping kolom ketik: Mini App di server (lihat folder server/).
  await api('setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'Buka aplikasi', web_app: { url: 'https://pandoo-app.pandoo-server.workers.dev/' } },
  }).catch((galat) => console.error(galat.message));
  let offset = 0;
  for (;;) {
    let updates;
    // Diperiksa tiap putaran (sekitar 30 detik). Yang terlewat saat komputer mati terkirim begitu bot hidup.
    try {
      for (const r of pemilik ? pengingatJatuhTempo() : []) {
        await api('sendMessage', { chat_id: pemilik, parse_mode: 'HTML', text: r.teks });
        tandaiTerkirim(r.id, r.kunci);
      }
    } catch (galat) {
      console.error(galat.message);
    }
    try {
      updates = await api('getUpdates', { offset, timeout: 30 });
    } catch (galat) {
      console.error(galat.message);
      await new Promise((r) => setTimeout(r, 5000));
      continue;
    }
    for (const u of updates) {
      offset = u.update_id + 1;
      const dari = u.message?.from.id ?? u.callback_query?.from.id;
      const chat = u.message?.chat;
      try {
        if (!pemilik || String(dari) !== pemilik) {
          // Orang lain tidak mendapat akses data; ID hanya diberitahukan agar pemilik bisa mendaftarkan diri.
          if (!pemilik && chat?.type === 'private') {
            await api('sendMessage', { chat_id: chat.id, text: `ID Anda: ${dari}\nIsi OWNER_ID di bot/.env, lalu jalankan ulang bot.` });
          }
          continue;
        }
        if (u.callback_query) {
          const [jenisTombol, status, id] = u.callback_query.data.split(':');
          if (jenisTombol === 'g') {
            await api('answerCallbackQuery', { callback_query_id: u.callback_query.id, text: 'Membuat gambar…' });
            const p = load().prospek.find((x) => x.id === Number(status));
            const chatId = u.callback_query.message.chat.id;
            try {
              const isi = new FormData();
              isi.set('chat_id', String(chatId));
              isi.set('caption', `Contoh untuk ${p.nama}. Simpan atau bagikan ke WhatsApp.`);
              isi.set('photo', new Blob([await fotoDemo(p)], { type: 'image/png' }), 'demo.png');
              const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: 'POST', body: isi, signal: AbortSignal.timeout(60000) });
              if (!res.ok) throw new Error(`sendPhoto: ${res.status}`);
            } catch (galat) {
              console.error(galat.message);
              await api('sendMessage', { chat_id: chatId, text: 'Gambar gagal dibuat. Buka "Lihat demo" lalu ambil tangkapan layar sendiri.' });
            }
            continue;
          }
          await api('answerCallbackQuery', { callback_query_id: u.callback_query.id, text: ubahStatus(status, id) });
        } else if (u.message.text && chat.type === 'private') {
          await tangani(u.message.text, (isi) =>
            api('sendMessage', { chat_id: chat.id, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...isi }),
          );
        }
      } catch (galat) {
        console.error(galat.message);
      }
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) jalankan();
