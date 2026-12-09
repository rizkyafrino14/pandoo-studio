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
  { href: 'https://www.facebook.com/PandooStudio', label: 'Facebook' },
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

export const articleLinks = [
  {
    href: '/artikel/kenapa-umkm-perlu-website',
    label: 'Kenapa UMKM Perlu Website',
    desc: 'Instagram bagus untuk promosi, tetapi bukan milik Anda. Ini alasan usaha tetap perlu website sendiri.',
    date: '2026-12-09',
    image: { src: '/images/artikel/sampul-google.webp', alt: 'Seseorang mengetik di laptop dengan halaman pencarian Google terbuka' },
  },
];

// Menu header. Item dengan `children` tampil sebagai menu turun di desktop dan sebagai daftar di HP.
export const navMenu = navLinks.map((l) =>
  l.label === 'Tentang Kami'
    ? {
        ...l,
        // Tiap child: kartu di kolom kiri; `links` mengisi kolom tengah; `preview` kartu di kolom kanan.
        children: [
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
              ...articleLinks.map((a) => ({ href: a.href, label: a.label, desc: a.desc, icon: 'file' })),
              { href: '/artikel', label: 'Lihat semua artikel', desc: 'Panduan singkat tanpa istilah rumit', icon: 'book' },
            ],
            preview: {
              kind: 'artikel',
              title: 'Panduan tanpa istilah rumit',
              text: 'Alasan, biaya, dan langkah awal membuat website untuk usaha Anda.',
            },
          },
        ],
      }
    : l,
);

export const serviceLinks = [
  { href: '/jasa-website-umkm', label: 'Jasa Website UMKM' },
  { href: '/jasa-company-profile', label: 'Jasa Company Profile' },
  { href: '/jasa-landing-page', label: 'Jasa Landing Page' },
];
