import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/foto-produk-dengan-hp';
const title = 'Cara Foto Produk dengan HP agar Terlihat Menarik';
const description =
  'Panduan memotret produk usaha dengan ponsel: memanfaatkan cahaya jendela, memilih latar, mengatur sudut, dan menyunting seperlunya.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    h: 'Mulai dari cahaya',
    p: ['Cahaya dari jendela pada pagi atau sore hari memberi hasil yang lembut. Matikan lampu kilat, dan hindari sinar matahari langsung yang membuat bayangan keras.'],
    example: 'Taruh produk di meja dekat jendela, dengan cahaya datang dari samping. Letakkan karton putih di sisi seberang untuk menerangi bagian yang gelap.',
  },
  {
    h: 'Latar yang sederhana',
    p: ['Latar polos membuat mata langsung tertuju ke produk. Meja kayu, kain tanpa motif, atau kertas putih sudah cukup. Singkirkan barang yang tidak ada hubungannya.'],
  },
  {
    h: 'Ambil beberapa sudut',
    list: ['Dari depan, sejajar dengan produk', 'Dari atas, cocok untuk makanan dalam piring', 'Dari samping miring, untuk menunjukkan bentuk', 'Jarak dekat, untuk menunjukkan tekstur', 'Sedang dipegang atau dipakai, agar ukurannya terbayang'],
  },
  {
    h: 'Sebelum memotret dan sesudahnya',
    list: [
      'Lap lensa ponsel, karena sidik jari membuat foto buram',
      'Ketuk layar pada produk agar fokus',
      'Dekati produk, jangan mengandalkan zoom',
      'Atur terang dan warna seperlunya saja, supaya warna di foto sama dengan aslinya',
    ],
    p: ['Pakai foto produk Anda sendiri. Pembeli yang menerima barang berbeda dari fotonya cenderung kecewa.'],
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-11"
      intro="Tidak perlu kamera mahal. Cahaya yang baik, latar yang bersih, dan sedikit kesabaran sudah membuat bedanya terasa."
      cover={{ src: '/images/artikel/foto-produk.webp', alt: 'Hidangan nasi dengan lauk di atas daun pisang' }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
