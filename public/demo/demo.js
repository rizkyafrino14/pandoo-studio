// Saat demo ditampilkan sebagai pratinjau di dalam halaman utama, sembunyikan bilah Pandoo.
if (window.self !== window.top) document.documentElement.classList.add('embed');
// Tautan di dalam demo hanya contoh.
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});

// Tombol menu untuk layar kecil.
document.addEventListener('DOMContentLoaded', () => {
  const atas = document.querySelector('.top');
  if (!atas || !atas.querySelector('ul')) return;
  const tombol = document.createElement('button');
  tombol.className = 'menu-hp';
  tombol.type = 'button';
  tombol.textContent = '\u2630';
  tombol.setAttribute('aria-label', 'Buka menu');
  tombol.setAttribute('aria-expanded', 'false');
  tombol.addEventListener('click', () => tombol.setAttribute('aria-expanded', atas.classList.toggle('buka')));
  atas.append(tombol);
  atas.querySelector('ul').addEventListener('click', () => atas.classList.remove('buka'));
});

// ?nama=... mengganti nama usaha contoh dengan nama calon klien, mis. /demo/klinik-gigi?nama=Klinik+Sehat
// Nama yang lebih panjang ditulis lebih dulu.
const NAMA_CONTOH = {
  'anyam-rumah': ['Anyam Rumah'],
  'barbershop-rapi': ['Rapi Barbershop', 'RAPI'],
  'batik-lestari': ['BATIK LESTARI', 'Batik Lestari'],
  'bimbel-cerdas': ['Bimbel Cerdas Mandiri', 'Cerdas Mandiri'],
  'karya-mandiri': ['CV Karya Mandiri', 'Karya Mandiri', 'KARYA MANDIRI'],
  'katering-bu-sari': ['Katering Bu Sari'],
  'klinik-gigi': ['Klinik Gigi Senyum Sehat', 'Senyum Sehat'],
  'kopi-senja': ['Kopi Senja Nusantara', 'Kopi Senja', 'KOPI SENJA'],
  'restoran-sagara': ['Sagara Dining'],
  'spa-ayu': ['Ayu Beauty Care', 'Ayu Beauty'],
  'properti-griya': ['Griya Asri Properti', 'Griya Asri'],
  'travel-safar': ['Safar Berkah Tour', 'Safar Berkah'],
  'laundry-wangi': ['Laundry Wangi'],
  'bengkel-maju': ['Maju Motor'],
  'kue-melati': ['Dapur Kue Melati'],
  'studio-cahaya': ['Studio Cahaya'],
  'skincare-embun': ['Embun Skin'],
  'konsultan-arah': ['Arah Konsultan'],
  'acara-temu': ['Temu Usaha 2027'],
  'kreator-dimas': ['Dimas Arya'],
  'sekolah-cendana': ['SMP Tunas Cendana'],
  'bunga-pagi': ['Bunga Pagi Studio', 'Bunga Pagi'],
  'kayu-ruang': ['Ruang Kayu'],
  'sora-linen': ['Sora Linen'],
  'lintas-kargo': ['Lintas Kargo Nusantara', 'Lintas Kargo'],
  'sela-interior': ['Sela Interior Studio', 'Sela Interior'],
  'sahabat-baca': ['Yayasan Sahabat Baca', 'Sahabat Baca'],
  'kriya-nusantara': ['Rupa Loka Kriya', 'Rupa Loka'],
};

document.addEventListener('DOMContentLoaded', () => {
  const nama = (new URLSearchParams(location.search).get('nama') || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const contoh = NAMA_CONTOH[location.pathname.split('/').pop().replace('.html', '')];
  if (!nama || !contoh) return;

  // Hanya teks yang diubah (bukan HTML), sehingga isi tautan tidak bisa menyisipkan kode.
  const pola = new RegExp(contoh.join('|'), 'g');
  const ganti = (teks) => teks.replace(pola, () => nama);
  const jalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (jalan.nextNode()) {
    const simpul = jalan.currentNode;
    if (!simpul.parentElement.closest('script, style, .pd')) simpul.nodeValue = ganti(simpul.nodeValue);
  }
  document.title = ganti(document.title);
  const catatan = document.querySelector('.pd span');
  if (catatan) catatan.textContent = `· untuk ${nama}, isi dan harga masih contoh`;
});
