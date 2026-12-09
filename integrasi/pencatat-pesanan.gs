// Pencatat pesanan Pandoo Studio.
// Tempel seluruh isi file ini di Google Sheet Anda: menu Ekstensi > Apps Script.
// Cara memasangnya ada di README.md, bagian "Pencatatan pesanan otomatis".

const NAMA_SHEET = 'Pesanan';
const EMAIL_NOTIFIKASI = 'pandoo.studio@gmail.com,rizkyafrino14@gmail.com'; // Pisahkan dengan koma. Kosongkan ('') untuk mematikan.
const BATAS_BERUNTUN = 20; // Rem spam: kiriman beruntun dengan jeda di bawah 10 menit.
const KOLOM = ['Waktu', 'Status', 'Nama', 'Usaha', 'WhatsApp', 'Chat', 'Desain', 'Paket', 'Harga', 'Domain', 'Email', 'Catatan'];

// Hanya menerima kiriman. Tidak ada fungsi untuk membaca data dari luar.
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
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(KOLOM);
      sheet.setFrozenRows(1);
    }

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
    ]);

    // Pesanan sudah tersimpan; gagal mengirim email tidak boleh membatalkannya.
    if (EMAIL_NOTIFIKASI) {
      try {
        MailApp.sendEmail(
          EMAIL_NOTIFIKASI,
          'Pesanan website baru',
          ['Nama: ' + nama, 'Usaha: ' + usaha, 'Desain: ' + desain, 'Paket: ' + paket, 'Chat: https://wa.me/' + wa, '', buku.getUrl()].join('\n'),
        );
      } catch (galat) {
        console.error(galat);
      }
    }
    return jawab(true);
  } catch (galat) {
    console.error(galat);
    return jawab(false);
  } finally {
    kunci.releaseLock();
  }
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

function jawab(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
