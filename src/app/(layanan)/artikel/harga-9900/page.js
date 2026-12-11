import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/harga-9900';
const title = 'Kenapa Harga 9.900 Terasa Lebih Murah dari 10.000';
const description =
  'Penjelasan sederhana tentang efek angka kiri pada harga, kapan harga ganjil cocok dipakai di warung atau toko, dan kapan harga bulat lebih baik.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    h: 'Mata membaca dari kiri',
    p: [
      'Saat melihat harga, angka paling kiri yang tertangkap lebih dulu. Pada 9.900 angka itu 9, sedangkan pada 10.000 angkanya 1 diikuti nol yang lebih banyak. Selisihnya hanya seratus rupiah, tetapi kesannya bisa terasa lebih jauh.',
      'Dalam kajian perilaku konsumen, kecenderungan ini dikenal sebagai efek angka kiri (left-digit effect). Pengaruhnya berbeda pada tiap orang dan tiap jenis barang, jadi anggap sebagai hal yang layak dicoba, bukan jaminan penjualan naik.',
    ],
  },
  {
    h: 'Kapan cocok dipakai',
    list: ['Barang promo atau diskon', 'Barang yang sering dibandingkan harganya', 'Barang kecil yang dibeli tanpa banyak pertimbangan'],
    example: 'Es teh Rp 4.900 saat promo pembukaan, lalu kembali ke Rp 5.000 setelah masa promo selesai.',
  },
  {
    h: 'Kapan harga bulat lebih baik',
    p: [
      'Kalau Anda menjual jasa atau produk yang menonjolkan mutu, harga bulat sering terasa lebih rapi dan mudah dipercaya. Harga bulat juga mempercepat pembayaran tunai, terutama saat warung sedang ramai.',
    ],
  },
  {
    h: 'Yang perlu disiapkan',
    list: [
      'Uang kembalian yang cukup, atau pilihan bayar nontunai',
      'Harga yang sama di papan, kemasan, dan kasir',
      'Hitungan untung: potongan seratus rupiah dikalikan jumlah terjual tetap mengurangi pendapatan',
    ],
    p: ['Coba pada beberapa barang selama dua minggu, catat jumlah terjualnya, lalu bandingkan dengan sebelumnya. Data warung Anda sendiri lebih berguna daripada teori.'],
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-11"
      intro="Selisihnya cuma seratus rupiah, tetapi kesannya bisa berbeda. Begini penjelasannya, dan cara memakainya dengan wajar."
      cover={{ src: '/images/artikel/harga-9900.webp', alt: 'Deretan kain batik berwarna yang dipajang untuk dijual' }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
