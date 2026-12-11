import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/menata-warung';
const title = 'Cara Menata Warung agar Pembeli Melihat Lebih Banyak Barang';
const description =
  'Tips tata letak warung dan toko kecil: apa yang ditaruh dekat kasir, di mana menaruh barang paling dicari, dan cara menjaga jalan tetap lega.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    h: 'Manfaatkan area kasir',
    p: ['Orang yang menunggu giliran membayar punya waktu untuk melihat-lihat. Barang kecil dan murah mudah diambil tanpa perlu berpikir lama.'],
    list: ['Permen, cokelat, dan camilan kecil', 'Tisu, korek, dan barang yang sering terlupa', 'Satu produk baru yang ingin diperkenalkan'],
  },
  {
    h: 'Barang paling dicari agak ke dalam',
    p: [
      'Beras, telur, dan kebutuhan pokok biasanya dicari dengan sengaja. Kalau ditaruh agak ke dalam, pembeli melewati rak lain dan bisa teringat kebutuhan tambahan.',
      'Jangan sampai berlebihan. Pembeli yang merasa dipersulit bisa pindah ke toko sebelah. Untuk warung yang sangat kecil, cukup letakkan di sisi yang membuat orang melihat satu atau dua rak.',
    ],
  },
  {
    h: 'Setinggi mata',
    p: ['Barang yang sejajar dengan pandangan paling mudah terlihat. Tempatkan barang yang ingin Anda dorong di sana, dan barang berat di rak bawah agar aman diambil.'],
  },
  {
    h: 'Jalan lega dan harga jelas',
    list: [
      'Sisakan ruang agar dua orang bisa berpapasan',
      'Beri label harga pada tiap barang atau rak',
      'Kelompokkan barang sejenis supaya mudah dicari',
      'Letakkan barang yang lebih lama di depan agar terjual lebih dulu',
    ],
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-11"
      intro="Susunan barang memengaruhi apa yang dilihat pembeli. Beberapa perubahan kecil bisa dicoba tanpa biaya."
      cover={{ src: '/images/artikel/menata-warung.webp', alt: 'Rak dan meja layanan di sebuah kedai' }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
