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
  },
];

// Menu header. Item dengan `children` tampil sebagai menu turun di desktop dan sebagai daftar di HP.
export const navMenu = navLinks.map((l) =>
  l.label === 'Tentang Kami'
    ? {
        ...l,
        children: [
          { href: '/#tentang', label: 'Tentang Pandoo', desc: 'Siapa kami dan cara kami bekerja' },
          { href: '/artikel', label: 'Artikel', desc: 'Panduan website untuk UMKM dan bisnis lokal' },
        ],
      }
    : l,
);

export const serviceLinks = [
  { href: '/jasa-website-umkm', label: 'Jasa Website UMKM' },
  { href: '/jasa-company-profile', label: 'Jasa Company Profile' },
  { href: '/jasa-landing-page', label: 'Jasa Landing Page' },
];
