import Link from 'next/link';
import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/minta-ulasan-pelanggan';
const title = 'Cara Minta Ulasan Pelanggan tanpa Membuat Mereka Risih';
const description =
  'Waktu yang tepat meminta ulasan, contoh kalimatnya, cara membalas ulasan buruk, dan hal yang sebaiknya dihindari.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    h: 'Pilih waktu yang tepat',
    p: ['Minta ulasan setelah pembeli merasakan hasilnya: setelah makanan dinikmati, barang diterima dengan baik, atau layanan selesai dan mereka terlihat puas.'],
  },
  {
    h: 'Buat mudah',
    p: ['Kirim tautan langsung. Profil Bisnis Google menyediakan tautan khusus untuk meminta ulasan, sehingga pembeli tidak perlu mencari usaha Anda dulu. Anda juga bisa menjadikannya kode QR di meja kasir.'],
    example: 'Terima kasih sudah mampir, Kak. Kalau berkenan, ceritakan pengalamannya di sini: [tautan]. Masukan Kakak sangat membantu kami.',
  },
  {
    h: 'Membalas ulasan yang kurang baik',
    list: ['Tunggu sampai tenang sebelum membalas', 'Ucapkan terima kasih dan akui keluhannya', 'Jelaskan perbaikan yang dilakukan, tanpa menyalahkan pembeli', 'Ajak melanjutkan lewat pesan pribadi'],
    example: 'Maaf atas pesanan yang terlambat, Kak. Kami sudah menambah tenaga antar di jam ramai. Boleh kami hubungi lewat pesan?',
  },
  {
    h: 'Yang sebaiknya dihindari',
    list: ['Menulis ulasan sendiri atau menyuruh kerabat yang tidak pernah membeli', 'Memberi hadiah atau potongan sebagai imbalan ulasan di Google, karena melanggar aturannya', 'Hanya meminta kepada pembeli yang Anda yakin akan memuji', 'Mengirim permintaan berulang kali'],
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-11"
      intro="Banyak pembeli puas tidak menulis ulasan hanya karena tidak terpikir. Permintaan yang sopan dan mudah biasanya sudah cukup."
      cover={{ src: '/images/artikel/minta-ulasan.webp', alt: 'Dua perajin mengerjakan kain batik' }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
      <p className="mt-10 max-w-2xl leading-relaxed text-muted">
        Belum punya profil di Google? Mulai dari <Link href="/artikel/daftar-usaha-di-google" className="text-link">cara mendaftarkan usaha di Google</Link>.
      </p>
    </ArticleLayout>
  );
}
