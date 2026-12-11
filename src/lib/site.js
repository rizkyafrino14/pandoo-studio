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
  { href: '/#portofolio', label: 'Portofolio' },
  { href: '/#harga', label: 'Paket Harga' },
  { href: '/#pembayaran', label: 'Pembayaran' },
  { href: '/#faq', label: 'FAQ' },
];

// Urutan: terbaru di atas. Kartu pratinjau di menu header memakai artikel pertama.
export const articleLinks = [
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
