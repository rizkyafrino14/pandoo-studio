// Pencatat pesanan dan kode diskon Pandoo Studio.
// Tempel seluruh isi file ini di Google Sheet Anda: menu Ekstensi > Apps Script.
// Cara memasangnya ada di README.md, bagian "Pencatatan pesanan otomatis" dan "Kode diskon".

const NAMA_SHEET = 'Pesanan';
const NAMA_SHEET_KODE = 'Kode';
const EMAIL_NOTIFIKASI = 'pandoo.studio@gmail.com,rizkyafrino14@gmail.com'; // Pisahkan dengan koma. Kosongkan ('') untuk mematikan.
const BATAS_BERUNTUN = 20; // Rem spam: kiriman beruntun dengan jeda di bawah 10 menit.
const BATAS_TEBAK = 40; // Rem tebak-tebakan kode: maksimal kode salah dalam 10 menit.
const KOLOM = ['Waktu', 'Status', 'Nama', 'Usaha', 'WhatsApp', 'Chat', 'Desain', 'Paket', 'Harga', 'Domain', 'Email', 'Catatan', 'Kode', 'Potongan', 'Total'];
const KOLOM_KODE = ['Kode', 'Jenis', 'Nilai', 'Maks potongan', 'Berlaku sampai', 'Kuota', 'Terpakai', 'Aktif', 'Catatan'];

// Hanya menjawab satu pertanyaan: apakah sebuah kode sah. Daftar kode tidak pernah dikirim keluar.
function doGet(e) {
  const kode = normalKode(e && e.parameter && e.parameter.kode);
  if (!kode) return jawab({ ok: false });
  const cache = CacheService.getScriptCache();
  const gagal = Number(cache.get('gagalKode') || 0);
  if (gagal >= BATAS_TEBAK) return jawab({ ok: true, sah: false, galat: 'sibuk' });
  const info = cariKode(kode);
  if (!info) {
    cache.put('gagalKode', String(gagal + 1), 600);
    return jawab({ ok: true, sah: false });
  }
  return jawab({ ok: true, sah: true, jenis: info.jenis, nilai: info.nilai, maks: info.maks });
}

function doPost(e) {
  const kunci = LockService.getScriptLock();
  try {
    kunci.waitLock(10000);
    const data = JSON.parse(e.postData.contents);
    const nama = teks(data.nama, 60);
    const usaha = teks(data.usaha, 80);
    const wa = nomorWa(data.wa);
    if (!nama || !usaha || !wa || data.setuju !== true) return jawab(false);

    const cache = CacheService.getScriptCache();
    const jumlah = Number(cache.get('jumlah') || 0);
    if (jumlah >= BATAS_BERUNTUN) return jawab(false);
    cache.put('jumlah', String(jumlah + 1), 600);

    const buku = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = buku.getSheetByName(NAMA_SHEET) || buku.insertSheet(NAMA_SHEET);
    siapkanKolom(sheet, KOLOM);

    // Potongan dihitung di sini dari daftar kode milik Anda, bukan dari angka kiriman pelanggan.
    const dasar = Math.max(0, Math.round(Number(data.hargaDasar) || 0));
    const kode = normalKode(data.kode);
    const info = kode && dasar ? cariKode(kode) : null;
    const potongan = info ? hitungPotongan(info, dasar) : 0;
    if (info) buku.getSheetByName(NAMA_SHEET_KODE).getRange(info.baris, 7).setValue(info.terpakai + 1);
    const total = dasar ? dasar - potongan : '';

    const desain = teks(data.desain, 80);
    const paket = teks(data.paket, 80);
    sheet.appendRow([
      new Date(),
      'Baru',
      aman(nama),
      aman(usaha),
      "'" + wa,
      'https://wa.me/' + wa,
      aman(desain),
      aman(paket),
      aman(teks(data.harga, 40)),
      aman(teks(data.domain, 63)),
      aman(teks(data.email, 80)),
      aman(teks(data.catatan, 600)),
      info ? kode : '',
      potongan || '',
      total,
    ]);

    // Pesanan sudah tersimpan; gagal mengirim email tidak boleh membatalkannya.
    if (EMAIL_NOTIFIKASI) {
      try {
        MailApp.sendEmail(
          EMAIL_NOTIFIKASI,
          'Pesanan website baru',
          [
            'Nama: ' + nama,
            'Usaha: ' + usaha,
            'Desain: ' + desain,
            'Paket: ' + paket,
            info ? 'Kode diskon: ' + kode + ' (potongan Rp ' + potongan + ')' : '',
            'Chat: https://wa.me/' + wa,
            '',
            buku.getUrl(),
          ].join('\n'),
        );
      } catch (galat) {
        console.error(galat);
      }
    }
    return jawab({ ok: true, kode: info ? kode : '', potongan: potongan, total: total });
  } catch (galat) {
    console.error(galat);
    return jawab(false);
  } finally {
    kunci.releaseLock();
  }
}

// Mengembalikan data kode jika sah (aktif, belum kedaluwarsa, kuota masih ada), selain itu null.
function cariKode(kode) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NAMA_SHEET_KODE);
  if (!sheet || sheet.getLastRow() < 2) return null;
  const baris = sheet.getRange(2, 1, sheet.getLastRow() - 1, KOLOM_KODE.length).getValues();
  for (let i = 0; i < baris.length; i++) {
    const [nama, jenis, nilai, maks, sampai, kuota, terpakai, aktif] = baris[i];
    if (normalKode(nama) !== kode) continue;
    if (String(aktif).trim().toLowerCase() !== 'ya') return null;
    if (jenis !== 'persen' && jenis !== 'nominal') return null;
    if (!(Number(nilai) > 0)) return null;
    if (sampai instanceof Date && new Date() > new Date(sampai.getTime() + 24 * 3600 * 1000)) return null;
    const dipakai = Number(terpakai) || 0;
    if (kuota !== '' && dipakai >= Number(kuota)) return null;
    return { baris: i + 2, jenis: jenis, nilai: Number(nilai), maks: Number(maks) || 0, terpakai: dipakai };
  }
  return null;
}

function hitungPotongan(info, dasar) {
  let potongan = info.jenis === 'persen' ? Math.floor((dasar * Math.min(info.nilai, 100)) / 100) : info.nilai;
  if (info.maks > 0) potongan = Math.min(potongan, info.maks);
  return Math.max(0, Math.min(potongan, dasar));
}

// Tambahkan kolom yang belum ada, termasuk pada sheet lama yang dibuat sebelum fitur ini.
function siapkanKolom(sheet, kolom) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(kolom);
    sheet.setFrozenRows(1);
    return;
  }
  const ada = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  for (let i = ada.filter(String).length; i < kolom.length; i++) sheet.getRange(1, i + 1).setValue(kolom[i]);
}

// Jalankan sekali dari editor (pilih fungsi ini, klik Jalankan) untuk membuat tab "Kode" beserta contohnya.
function buatTabKode() {
  const buku = SpreadsheetApp.getActiveSpreadsheet();
  if (buku.getSheetByName(NAMA_SHEET_KODE)) return;
  const sheet = buku.insertSheet(NAMA_SHEET_KODE);
  sheet.appendRow(KOLOM_KODE);
  sheet.setFrozenRows(1);
  sheet.appendRow(['CONTOH10', 'persen', 10, 150000, '', 20, 0, 'Tidak', 'Ubah Aktif menjadi Ya agar berlaku']);
}

function normalKode(nilai) {
  return String(nilai || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 20);
}

function teks(nilai, maks) {
  return String(nilai || '').trim().slice(0, maks);
}

// Cegah isian pelanggan dijalankan sebagai rumus di spreadsheet.
function aman(nilai) {
  return /^[=+\-@\t\r]/.test(nilai) ? "'" + nilai : nilai;
}

function nomorWa(nilai) {
  let angka = String(nilai || '').replace(/\D/g, '');
  if (angka.startsWith('0')) angka = '62' + angka.slice(1);
  else if (angka.startsWith('8')) angka = '62' + angka;
  return angka.length >= 10 && angka.length <= 15 ? angka : '';
}

function jawab(isi) {
  const hasil = typeof isi === 'boolean' ? { ok: isi } : isi;
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}
