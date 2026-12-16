import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ongkos-kirim-terasa-mahal';
const title = "Pembeli Mundur Gara-Gara Ongkir? Ini Cara Menyiasatinya tanpa Tekor";
const description =
  "Cara mengatasi ongkos kirim yang membuat pembeli batal: ukuran paket, minimal belanja, zona antar, dan menampilkan biaya sejak awal.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bagi produk yang harganya kecil, ongkos kirim bisa hampir sama dengan harga barangnya. Menanggung semuanya akan menghabiskan laba, sedangkan membiarkannya membuat pembeli pergi.",
      "Di antara dua pilihan itu ada beberapa langkah yang bisa dicoba."
    ]
  },
  {
    "h": "Timbang dan ukur paket Anda",
    "p": [
      "Jasa kirim umumnya menghitung berdasarkan berat sebenarnya atau berat volume, mana yang lebih besar. Kardus yang terlalu longgar membuat Anda dan pembeli membayar udara.",
      "Coba tiga ukuran kemasan yang pas untuk produk terlaris. Perhatikan juga batas pembulatan berat di jasa kirim yang Anda pakai, karena seratus gram bisa memindahkan paket ke tarif berikutnya."
    ]
  },
  {
    "h": "Pakai minimal belanja",
    "p": [
      "Subsidi ongkir lebih masuk akal bila nilainya pesanan cukup besar. Hitung laba kotor pesanan rata-rata, lalu tentukan pada jumlah berapa Anda sanggup menanggung sebagian.",
      "Pembeli sering menambah satu barang untuk mencapai batas itu, sehingga nilai pesanan ikut naik."
    ],
    "example": "Belanja di atas Rp 100.000, ongkir kami potong Rp 10.000. Di bawah itu, ongkir normal."
  },
  {
    "h": "Buat zona antar sendiri",
    "p": [
      "Untuk pembeli dalam kota, antar sendiri atau bekerja sama dengan pengantar langganan bisa lebih murah. Buat dua atau tiga zona dengan tarif tetap dan hari antar tertentu.",
      "Masukkan bensin dan waktu ke hitungannya. Antaran yang terasa gratis tetap memakan jam kerja."
    ],
    "iklan": [
      "Biaya yang jelas sejak awal",
      "Halaman pemesanan bisa memuat zona antar dan tarifnya, sehingga pembeli tidak kaget di akhir chat. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Sebutkan ongkir lebih awal",
    "p": [
      "Banyak pembatalan terjadi karena biaya baru muncul setelah orang memutuskan membeli. Cantumkan kisaran ongkir di katalog, status, dan balasan pertama.",
      "Tawarkan juga ambil di tempat. Sebagian pelanggan dengan senang hati mampir sepulang kerja."
    ]
  },
  {
    "h": "Hati-hati dengan gratis ongkir",
    "p": [
      "Kalau ongkir dimasukkan seluruhnya ke harga produk, pembeli dekat ikut membayar jarak pembeli jauh, dan harga Anda tampak lebih mahal di mata mereka.",
      "Uji selama sebulan pada satu produk, lalu bandingkan laba bersihnya, bukan hanya jumlah pesanannya. Pesanan yang bertambah belum tentu uang yang bertambah."
    ],
    "baca": [
      "/artikel/promo-tanpa-bikin-rugi",
      "Cara membuat promo tanpa bikin rugi"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-18"
      intro={"“Harganya berapa?” Tiga puluh ribu. “Ongkirnya?” Dua puluh delapan ribu. Dan percakapan itu berakhir di sana."}
      cover={{ src: '/images/artikel/ongkos-kirim.webp', alt: "Seorang pria membawa kardus pada siang hari" }}
      credit="Foto oleh Handy Wicaksono di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
