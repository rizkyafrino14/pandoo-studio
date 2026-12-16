// Satu-satunya tempat untuk mengubah identitas & kontak Pandoo Studio.
// Nomor WhatsApp bisnis (format internasional). Bisa ditimpa lewat NEXT_PUBLIC_WA_NUMBER.
const DEFAULT_WA = '6282326744030';
// URL Web app Google Apps Script (berakhiran /exec). Selama kosong, pesanan hanya lewat WhatsApp.
// Lihat README.md, bagian "Pencatatan pesanan otomatis".
const DEFAULT_ORDER_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbygt5-BLkUJrT8tApEzv9jAesbbW9MGBxcG7TpM1NUNNgmteoGxwNcu-feYOqXuclDb/exec';

export const site = {
  name: 'Pandoo Studio',
  shortName: 'Pandoo',
  longName: 'Panduan Desain & Optimasi Online',
  description:
    'Pandoo (Panduan Desain & Optimasi Online) adalah studio pengembangan website yang siap memandu UMKM dan bisnis lokal tampil profesional di internet.',
  url: 'https://pandoo.web.id',
  email: 'pandoo.studio@gmail.com',
  phoneDisplay: '0823-2674-4030',
  whatsapp: process.env.NEXT_PUBLIC_WA_NUMBER || DEFAULT_WA,
  orderEndpoint: process.env.NEXT_PUBLIC_ORDER_ENDPOINT || DEFAULT_ORDER_ENDPOINT,
};

export const socialLinks = [
  { href: 'https://www.instagram.com/PandooStudio', label: 'Instagram' },
  { href: 'https://www.tiktok.com/@PandooStudio', label: 'TikTok' },
  { href: 'https://www.youtube.com/@PandooStudio', label: 'YouTube' },
];

export function waLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  'Halo Pandoo Studio, saya ingin konsultasi tentang pembuatan website.';

export const navLinks = [
  { href: '/#tentang', label: 'Tentang Kami' },
  { href: '/#layanan', label: 'Layanan' },
  { href: '/portofolio', label: 'Portofolio' },
  { href: '/#harga', label: 'Paket Harga' },
  { href: '/#pembayaran', label: 'Pembayaran' },
  { href: '/#faq', label: 'FAQ' },
];

// Urutan: terbaru di atas. Kartu pratinjau di menu header memakai artikel pertama.
export const articleLinks = [
  {
    href: '/artikel/mencatat-stok-barang',
    label: "Catat Stok Barang",
    title: "Barang Habis Saat Dicari Pembeli? Begini Cara Mencatat Stok untuk Usaha Kecil",
    desc: "Daftar barang, batas pesan ulang, dan hitung rutin.",
    date: '2026-12-16',
    image: { src: '/images/artikel/stok-barang.webp', alt: "Kardus tersusun di rak gudang" },
  },
  {
    href: '/artikel/menentukan-harga-jual',
    label: "Menentukan Harga Jual",
    title: "Laris tapi Tak Kelihatan Untungnya? Cek Lagi Cara Anda Menentukan Harga Jual",
    desc: "Biaya yang sering terlupa saat menetapkan harga.",
    date: '2026-12-16',
    image: { src: '/images/artikel/harga-jual.webp', alt: "Tangan memegang kertas di dekat kalkulator dan pulpen" },
  },
  {
    href: '/artikel/pelanggan-datang-kembali',
    label: "Pelanggan Kembali",
    title: "Pembeli Datang Sekali lalu Hilang? Ini Cara Membuat Mereka Kembali Lagi",
    desc: "Konsisten, ingat namanya, dan tepati janji kecil.",
    date: '2026-12-16',
    image: { src: '/images/artikel/pelanggan-kembali.webp', alt: "Pelayan menyajikan kopi dan kue di konter" },
  },
  {
    href: '/artikel/toko-sepi-di-hari-biasa',
    label: "Toko Sepi",
    title: "Ramai di Akhir Pekan tapi Sepi Selasa Siang? Manfaatkan Jam Kosong dengan Cara Ini",
    desc: "Mengisi jam kosong tanpa membakar uang promosi.",
    date: '2026-12-16',
    image: { src: '/images/artikel/toko-sepi.webp', alt: "Ruang kafe yang lengang dengan meja dan kursi kayu" },
  },
  {
    href: '/artikel/jualan-di-musim-hujan',
    label: "Jualan Musim Hujan",
    title: "Musim Hujan Datang, Pembeli Malas Keluar: Ini yang Bisa Dilakukan Pemilik Usaha",
    desc: "Lindungi stok, buka jalur antar, dan beri kabar.",
    date: '2026-12-16',
    image: { src: '/images/artikel/musim-hujan.webp', alt: "Orang-orang berpayung di depan lapak saat hujan" },
  },
  {
    href: '/artikel/persiapan-usaha-akhir-tahun',
    label: "Akhir Tahun",
    title: "Sebelum Ganti Tahun, Bereskan Dulu Tujuh Hal Ini di Usaha Anda",
    desc: "Tutup buku, tagih piutang, dan siapkan Januari.",
    date: '2026-12-16',
    image: { src: '/images/artikel/akhir-tahun.webp', alt: "Buku agenda bulanan terbuka di atas meja kayu" },
  },
  {
    href: '/artikel/mengelola-bon-pelanggan',
    label: "Bon Pelanggan",
    title: "Pelanggan Minta Ngebon Dulu? Begini Cara Mengaturnya agar Usaha Tak Macet",
    desc: "Batas yang jelas, catatan rapi, menagih tanpa ribut.",
    date: '2026-12-16',
    image: { src: '/images/artikel/bon-pelanggan.webp', alt: "Pulpen di atas buku catatan hitam" },
  },
  {
    href: '/artikel/menulis-deskripsi-produk',
    label: "Deskripsi Produk",
    title: "Produk Bagus tapi Jarang Ditanyakan? Coba Perbaiki Cara Menulis Deskripsinya",
    desc: "Detail konkret mengalahkan kata “berkualitas”.",
    date: '2026-12-16',
    image: { src: '/images/artikel/deskripsi-produk.webp', alt: "Tangan mengetik di laptop di atas meja" },
  },
  {
    href: '/artikel/rapat-singkat-usaha-kecil',
    label: 'Rapat Singkat',
    title: 'Rapat Lama tapi Tak Ada Keputusan? Coba Cara Ini agar Selesai dalam 15 Menit',
    desc: 'Satu tujuan, batas waktu, dan tugas yang jelas pemiliknya.',
    date: '2026-12-14',
    image: { src: '/images/artikel/rapat-singkat.webp', alt: 'Empat orang berdiskusi di sekitar laptop di ruang kantor' },
  },
  {
    href: '/artikel/giveaway-usaha-aman',
    label: 'Giveaway Usaha',
    title: 'Mau Bikin Giveaway untuk Usaha? Pahami Dulu Izin, Pajak, dan Risiko Penipuannya',
    desc: 'Syarat jelas, izin, pajak hadiah, dan waspada akun tiruan.',
    date: '2026-12-14',
    image: { src: '/images/artikel/giveaway.webp', alt: 'Kotak hadiah berbungkus kertas cokelat dengan pita merah muda' },
  },
  {
    href: '/artikel/layanan-pesan-antar-makanan',
    label: 'Pesan Antar Makanan',
    title: 'Mau Buka Layanan Pesan Antar Sendiri? Jangan Sampai Makanan Basi di Jalan',
    desc: 'Area antar, ongkos kirim, kemasan, dan keamanan makanan.',
    date: '2026-12-14',
    image: { src: '/images/artikel/pesan-antar.webp', alt: 'Pengendara motor membawa keranjang barang di jalan kota' },
  },
  {
    href: '/artikel/website-lambat-saat-ramai',
    label: 'Website Lambat',
    title: 'Website Lemot atau Tumbang Saat Ramai Pengunjung? Ini Penyebab yang Sering Terjadi',
    desc: 'Gambar terlalu besar, hosting kewalahan, dan cara memeriksanya.',
    date: '2026-12-14',
    image: { src: '/images/artikel/website-lambat.webp', alt: 'Tulisan loading dengan batang proses di dinding hitam' },
  },
  {
    href: '/artikel/mencari-karyawan-pertama',
    label: 'Karyawan Pertama',
    title: 'Mau Rekrut Karyawan Pertama? Jangan Cuma Pasang Tulisan Lowongan',
    desc: 'Tulis tugasnya, wawancara dengan contoh kasus, sepakati tertulis.',
    date: '2026-12-14',
    image: { src: '/images/artikel/karyawan-pertama.webp', alt: 'Dua perempuan berbincang di meja dengan laptop dan buku catatan' },
  },
  {
    href: '/artikel/promo-tanpa-bikin-rugi',
    label: 'Promo Tanpa Rugi',
    title: 'Promo Ramai tapi Untung Menipis? Begini Cara Membuat Diskon yang Tidak Bikin Rugi',
    desc: 'Hitung modal, pilih bentuk promo, dan beri batas yang jelas.',
    date: '2026-12-14',
    image: { src: '/images/artikel/promo-usaha.webp', alt: 'Pemilik toko berdiri di dalam tokonya' },
  },
  {
    href: '/artikel/qris-untuk-usaha-kecil',
    label: 'QRIS untuk Usaha',
    title: 'Mau Terima Pembayaran QRIS? Ini yang Perlu Disiapkan Pemilik Usaha Kecil',
    desc: 'Cara mendaftar, memeriksa pembayaran, dan menghindari kecurangan.',
    date: '2026-12-14',
    image: { src: '/images/artikel/qris-usaha.webp', alt: 'Ponsel memindai kode QR' },
  },
  {
    href: '/artikel/kata-sandi-akun-usaha',
    label: 'Kata Sandi Akun Usaha',
    title: 'Satu Kata Sandi untuk Semua Akun? Kebiasaan Ini Bisa Membahayakan Usaha Anda',
    desc: 'Kata sandi berbeda, verifikasi dua langkah, dan pembagian akses.',
    date: '2026-12-14',
    image: { src: '/images/artikel/sandi-usaha.webp', alt: 'Tangan mengetik di laptop' },
  },
  {
    href: '/artikel/menangani-komplain-pelanggan',
    label: 'Menangani Komplain',
    title: 'Pelanggan Komplain Jangan Langsung Membela Diri, Coba Lakukan Ini Lebih Dulu',
    desc: 'Dengarkan, akui masalahnya, tawarkan jalan keluar, lalu perbaiki.',
    date: '2026-12-14',
    image: { src: '/images/artikel/komplain.webp', alt: 'Pelanggan berbicara dengan kasir di meja layanan' },
  },
  {
    href: '/artikel/kemasan-produk-umkm',
    label: 'Kemasan Produk',
    title: 'Produk Enak tapi Kemasannya Biasa Saja? Ini Cara Membuatnya Lebih Meyakinkan',
    desc: 'Utamakan perlindungan, label yang jelas, dan biaya yang wajar.',
    date: '2026-12-14',
    image: { src: '/images/artikel/kemasan.webp', alt: 'Penjual memeriksa paket pesanan dengan ponsel' },
  },
  {
    href: '/artikel/mengamankan-whatsapp-usaha',
    label: 'Amankan WhatsApp Usaha',
    title: 'WhatsApp Usaha Bisa Dibajak, Begini Cara Mengamankannya sebelum Terlambat',
    desc: 'Verifikasi dua langkah, perangkat tertaut, dan langkah kalau akun diambil alih.',
    date: '2026-12-14',
    image: { src: '/images/artikel/amankan-whatsapp.webp', alt: 'Ponsel dengan logo WhatsApp di atas meja kayu' },
  },
  {
    href: '/artikel/apa-itu-ai-dan-contohnya',
    label: 'Apa Itu AI',
    title: 'Apa Itu AI yang Lagi Ramai Dibicarakan? Ini Contoh dan Manfaatnya',
    desc: 'Pengertian AI, contoh yang banyak dipakai, manfaat, dan batasannya.',
    date: '2026-12-13',
    image: { src: '/images/artikel/apa-itu-ai.webp', alt: 'Ponsel menampilkan halaman aplikasi ChatGPT' },
  },
  {
    href: '/artikel/negara-berhasil-kembangkan-teknologi',
    label: 'Teknologi Dunia',
    title: 'Robot China, Pembayaran Digital India, hingga Layanan Online Estonia: Ini yang Bisa Dipelajari',
    desc: 'Tiga contoh negara yang berhasil menerapkan teknologi dalam skala besar.',
    date: '2026-12-13',
    image: { src: '/images/artikel/teknologi-dunia.webp', alt: 'Robot humanoid berwarna putih' },
  },
  {
    href: '/artikel/manfaat-ai-untuk-usaha-kecil',
    label: 'AI untuk Usaha Kecil',
    title: 'AI Bukan Cuma untuk Perusahaan Besar, Ini 6 Cara UMKM Bisa Memanfaatkannya',
    desc: 'Contoh perintah AI untuk promosi, balasan chat, dan perencanaan.',
    date: '2026-12-13',
    image: { src: '/images/artikel/ai-usaha.webp', alt: 'Ilustrasi grafik batang yang menanjak' },
  },
  {
    href: '/artikel/waspada-penipuan-suara-ai',
    label: 'Penipuan Suara AI',
    title: 'Suara Mirip Keluarga Minta Uang? Waspada Penipuan Tiruan AI, Ini Cara Mengeceknya',
    desc: 'Modus suara dan video tiruan serta langkah memeriksanya.',
    date: '2026-12-13',
    image: { src: '/images/artikel/suara-ai.webp', alt: 'Seseorang berkacamata sedang menerima telepon' },
  },
  {
    href: '/artikel/website-atau-instagram',
    label: 'Website atau Instagram',
    title: 'Website atau Instagram, Mana yang Lebih Penting untuk Usaha Kecil? Ini Penjelasannya',
    desc: 'Beda fungsi keduanya, kapan cukup Instagram, dan cara memadukannya.',
    date: '2026-12-13',
    image: { src: '/images/artikel/website-instagram.webp', alt: 'Sudut kedai kopi dengan meja di dekat jendela' },
  },
  {
    href: '/artikel/daftar-harga-mudah-dibaca',
    label: 'Membuat Daftar Harga',
    title: 'Cara Membuat Daftar Harga yang Mudah Dibaca, Pelanggan Tak Perlu Bertanya Berulang',
    desc: 'Pengelompokan, penulisan harga, pilihan andalan, dan pembaruan.',
    date: '2026-12-13',
    image: { src: '/images/artikel/daftar-harga.webp', alt: 'Ruang kafe dengan deretan meja dan kursi' },
  },
  {
    href: '/artikel/terima-pesanan-lewat-whatsapp',
    label: 'Pesanan lewat WhatsApp',
    title: 'Pesanan WhatsApp Sering Terlewat? Begini Cara Mengaturnya untuk Usaha Kecil',
    desc: 'Format pesanan, konfirmasi, pencatatan, dan fitur yang membantu.',
    date: '2026-12-13',
    image: { src: '/images/artikel/pesanan-whatsapp.webp', alt: 'Seporsi nasi dengan lauk di atas piring' },
  },
  {
    href: '/artikel/catatan-keuangan-usaha-kecil',
    label: 'Catatan Keuangan Usaha',
    title: 'Usaha Ramai tapi Uang Tak Terlihat? Ini Cara Mencatat Keuangan yang Sederhana',
    desc: 'Pisahkan uang, catat harian, hitung untung, dan pantau piutang.',
    date: '2026-12-13',
    image: { src: '/images/artikel/catatan-keuangan.webp', alt: 'Toko kerajinan anyaman dengan rak berisi produk' },
  },
  {
    href: '/artikel/mengenali-bukti-transfer-palsu',
    label: 'Bukti Transfer Palsu',
    title: 'Waspada Bukti Transfer Palsu, Pedagang Perlu Cek Ini sebelum Kirim Barang',
    desc: 'Cek mutasi, kenali tandanya, dan tahu langkah kalau tertipu.',
    date: '2026-12-13',
    image: { src: '/images/artikel/bukti-transfer.webp', alt: 'Sanggar batik tempat perajin bekerja' },
  },
  {
    href: '/artikel/harga-9900',
    label: 'Kenapa Harga 9.900 Terasa Murah',
    title: 'Kenapa Harga 9.900 Terasa Lebih Murah dari 10.000',
    desc: 'Efek angka kiri, kapan harga ganjil cocok, dan kapan harga bulat lebih baik.',
    date: '2026-12-11',
    image: { src: '/images/artikel/harga-9900.webp', alt: 'Deretan kain batik berwarna yang dipajang' },
  },
  {
    href: '/artikel/menata-warung',
    label: 'Cara Menata Warung',
    title: 'Cara Menata Warung agar Pembeli Melihat Lebih Banyak Barang',
    desc: 'Area kasir, posisi barang yang paling dicari, dan jalan yang tetap lega.',
    date: '2026-12-11',
    image: { src: '/images/artikel/menata-warung.webp', alt: 'Rak dan meja layanan di sebuah kedai' },
  },
  {
    href: '/artikel/foto-produk-dengan-hp',
    label: 'Foto Produk dengan HP',
    title: 'Cara Foto Produk dengan HP agar Terlihat Menarik',
    desc: 'Cahaya jendela, latar sederhana, sudut ambil, dan suntingan seperlunya.',
    date: '2026-12-11',
    image: { src: '/images/artikel/foto-produk.webp', alt: 'Hidangan nasi dengan lauk di atas daun pisang' },
  },
  {
    href: '/artikel/balas-chat-pelanggan',
    label: 'Contoh Balasan Chat Pelanggan',
    title: 'Contoh Balasan Chat Pelanggan di WhatsApp yang Cepat dan Ramah',
    desc: 'Salam pembuka, jawaban harga, pesan di luar jam buka, dan konfirmasi pesanan.',
    date: '2026-12-11',
    image: { src: '/images/artikel/balas-chat.webp', alt: 'Barista menuang minuman di meja kerja' },
  },
  {
    href: '/artikel/minta-ulasan-pelanggan',
    label: 'Cara Minta Ulasan Pelanggan',
    title: 'Cara Minta Ulasan Pelanggan tanpa Membuat Mereka Risih',
    desc: 'Waktu yang tepat, contoh kalimat, dan cara membalas ulasan buruk.',
    date: '2026-12-11',
    image: { src: '/images/artikel/minta-ulasan.webp', alt: 'Dua perajin mengerjakan kain batik' },
  },
  {
    href: '/artikel/info-wajib-website-usaha',
    label: '5 Info Wajib di Website Usaha',
    title: '5 Info Wajib di Website Usaha agar Pembeli Tidak Ragu',
    desc: 'Harga, jam buka, lokasi, foto dan ulasan, serta cara memesan, lengkap dengan contohnya.',
    date: '2026-12-10',
    image: { src: '/images/artikel/info-wajib.webp', alt: 'Ruang duduk sebuah kedai kopi' },
  },
  {
    href: '/artikel/daftar-usaha-di-google',
    label: 'Daftarkan Usaha di Google',
    title: 'Cara Mendaftarkan Usaha di Google agar Muncul di Maps',
    desc: 'Langkah mendaftar Profil Bisnis Google secara gratis dan cara merawatnya.',
    date: '2026-12-10',
    image: { src: '/images/artikel/daftar-google.webp', alt: 'Pintu masuk sebuah kedai' },
  },
  {
    href: '/artikel/domain-dan-hosting',
    label: 'Domain dan Hosting',
    title: 'Domain dan Hosting: Apa Bedanya dan Apa yang Perlu Dicek',
    desc: 'Bedanya apa, cara memilih nama domain, dan yang perlu dipastikan sebelum membayar.',
    date: '2026-12-10',
    image: { src: '/images/artikel/domain-hosting.webp', alt: 'Toko kerajinan anyaman dengan produk di rak' },
  },
  {
    href: '/artikel/biaya-membuat-website-umkm',
    label: 'Biaya Membuat Website untuk UMKM',
    title: 'Berapa Biaya Membuat Website untuk UMKM? Ini Rinciannya',
    desc: 'Komponen biaya, hal yang membuat harga naik atau turun, dan pertanyaan yang perlu diajukan sebelum memesan.',
    date: '2026-12-10',
    image: { src: '/images/artikel/biaya-website.webp', alt: 'Daftar rincian biaya website: domain, hosting, SSL, desain, konten, SEO dasar, dan perawatan' },
  },
  {
    href: '/artikel/kenapa-umkm-perlu-website',
    label: 'Kenapa UMKM Perlu Website',
    title: 'Kenapa UMKM Perlu Website, Bukan Hanya Instagram',
    desc: 'Instagram bagus untuk promosi, tetapi bukan milik Anda. Ini alasan usaha tetap perlu website sendiri.',
    date: '2026-12-09',
    image: { src: '/images/artikel/sampul-google.webp', alt: 'Seseorang mengetik di laptop dengan halaman pencarian Google terbuka' },
  },
];

// Menu header. Item dengan `children` tampil sebagai menu besar di desktop dan sebagai daftar di HP.
// Tiap child: kartu di kolom kiri; `links` mengisi kolom tengah; `preview` kartu di kolom kanan.
const aboutMenu = [
  {
    href: '/#tentang',
    label: 'Tentang Pandoo',
    desc: 'Siapa kami dan cara kami bekerja',
    heading: 'Tentang Pandoo',
    links: [
      { href: '/#tentang', label: 'Siapa Kami', desc: 'Studio website untuk UMKM dan bisnis lokal', icon: 'users' },
      { href: '/#pembayaran', label: 'Cara Pembayaran', desc: 'DP 50% sebelum desain, pelunasan setelah jadi', icon: 'wallet' },
      { href: '/#faq', label: 'Pertanyaan Umum', desc: 'Jawaban singkat sebelum Anda memesan', icon: 'help' },
    ],
    preview: {
      kind: 'alur',
      title: 'Dari memilih desain sampai online',
      text: 'Pilih contoh desain, kami hubungi untuk membahas arahnya, lalu website Anda dikerjakan.',
    },
  },
  {
    href: '/artikel',
    label: 'Artikel',
    desc: 'Panduan website untuk UMKM dan bisnis lokal',
    heading: 'Artikel terbaru',
    links: [
      ...articleLinks.slice(0, 3).map((a) => ({ href: a.href, label: a.label, desc: a.desc, icon: 'file' })),
      { href: '/artikel', label: 'Lihat semua artikel', desc: 'Panduan singkat tanpa istilah rumit', icon: 'book' },
    ],
    preview: {
      kind: 'artikel',
      title: 'Panduan tanpa istilah rumit',
      text: 'Alasan, biaya, dan langkah awal membuat website untuk usaha Anda.',
    },
  },
];

// `package`: indeks di daftar paket (src/lib/content.js) yang ditampilkan di kartu pratinjau.
const serviceMenu = [
  {
    href: '/jasa-website-umkm',
    label: 'Jasa Website UMKM',
    desc: 'Website rapi untuk usaha kecil dan menengah',
    heading: 'Jasa Website UMKM',
    links: [
      { href: '/jasa-website-umkm', label: 'Tentang layanan ini', desc: 'Apa yang Anda dapatkan dan cocok untuk siapa', icon: 'layers' },
      { href: '/#harga', label: 'Paket dan harga', desc: 'Bandingkan semua paket', icon: 'wallet' },
      { href: '/pesan', label: 'Pilih desain dan pesan', desc: 'Lihat contoh, lalu kami hubungi Anda', icon: 'send' },
    ],
    preview: { kind: 'paket', package: 0 },
  },
  {
    href: '/jasa-company-profile',
    label: 'Jasa Company Profile',
    desc: 'Wajah resmi perusahaan di internet',
    heading: 'Jasa Company Profile',
    links: [
      { href: '/jasa-company-profile', label: 'Tentang layanan ini', desc: 'Apa yang Anda dapatkan dan cocok untuk siapa', icon: 'layers' },
      { href: '/#harga', label: 'Paket dan harga', desc: 'Bandingkan semua paket', icon: 'wallet' },
      { href: '/pesan?paket=company', label: 'Pesan paket ini', desc: 'Pilih desain, lalu kami hubungi Anda', icon: 'send' },
    ],
    preview: { kind: 'paket', package: 1 },
  },
  {
    href: '/jasa-landing-page',
    label: 'Jasa Landing Page',
    desc: 'Satu halaman untuk promosi dan iklan',
    heading: 'Jasa Landing Page',
    links: [
      { href: '/jasa-landing-page', label: 'Tentang layanan ini', desc: 'Apa yang Anda dapatkan dan cocok untuk siapa', icon: 'layers' },
      { href: '/#harga', label: 'Paket dan harga', desc: 'Bandingkan semua paket', icon: 'wallet' },
      { href: '/pesan?paket=landing', label: 'Pesan paket ini', desc: 'Pilih desain, lalu kami hubungi Anda', icon: 'send' },
    ],
    preview: { kind: 'paket', package: 0 },
  },
];

const menuChildren = { 'Tentang Kami': aboutMenu, Layanan: serviceMenu };
export const navMenu = navLinks.map((l) => (menuChildren[l.label] ? { ...l, children: menuChildren[l.label] } : l));
export const serviceLinks = [
  { href: '/jasa-website-umkm', label: 'Jasa Website UMKM' },
  { href: '/jasa-company-profile', label: 'Jasa Company Profile' },
  { href: '/jasa-landing-page', label: 'Jasa Landing Page' },
];
