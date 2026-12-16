import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pemilik-usaha-kelelahan';
const title = "Buka Tujuh Hari, Balas Chat sampai Tengah Malam: Kapan Pemilik Usaha Boleh Libur?";
const description =
  "Cara pemilik usaha kecil mengatur waktu istirahat: jam balas chat, hari tutup, pekerjaan yang bisa dilepas, dan persiapan libur.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pemilik usaha kecil adalah kasir, juru masak, admin, dan petugas kebersihan sekaligus. Pada tahun pertama itu sering tidak terhindarkan. Masalahnya ketika keadaan darurat itu menjadi cara hidup.",
      "Orang yang lelah terus-menerus membuat keputusan yang lebih buruk, lebih mudah salah hitung, dan lebih pendek sabarnya kepada pelanggan."
    ]
  },
  {
    "h": "Tetapkan jam balas chat",
    "p": [
      "Tentukan jam mulai dan jam berhenti, lalu pasang pesan otomatis di WhatsApp Business untuk di luar jam itu. Kebanyakan pembeli tidak keberatan menunggu sampai pagi bila tahu kapan akan dijawab."
    ],
    "example": "Terima kasih sudah chat. Kami membalas pukul 08.00–20.00. Daftar harga dan cara pesan bisa dilihat di website kami."
  },
  {
    "h": "Pilih satu hari yang lebih ringan",
    "p": [
      "Lihat catatan penjualan dan cari hari dengan pemasukan paling kecil. Coba tutup setengah hari pada hari itu selama sebulan.",
      "Umumkan sebagai jadwal tetap, termasuk di Google. Banyak usaha mendapati sebagian besar pembeli hari itu hanya pindah ke hari lain."
    ]
  },
  {
    "h": "Lepaskan satu pekerjaan",
    "p": [
      "Tulis semua yang Anda kerjakan selama seminggu, lalu lingkari yang tidak harus Anda sendiri lakukan. Belanja kemasan, antar pesanan, atau bersih-bersih mungkin bisa dibayar per jam.",
      "Lepaskan satu saja dulu, lengkap dengan cara kerjanya secara tertulis. Terima bahwa pada awalnya hasilnya tidak persis seperti buatan Anda."
    ],
    "iklan": [
      "Biarkan website menjawab sebagian chat",
      "Harga, jam buka, lokasi, dan cara pesan yang tertulis di website mengurangi pertanyaan berulang. Pandoo Studio bisa menyiapkannya."
    ]
  },
  {
    "h": "Siapkan libur seperti menyiapkan pesanan",
    "p": [
      "Libur tiga hari bisa terjadi kalau direncanakan sebulan sebelumnya: umumkan tanggalnya, selesaikan pesanan, cukupkan stok, dan tentukan satu orang yang boleh menghubungi Anda untuk hal darurat.",
      "Sisihkan juga uang libur sedikit demi sedikit, supaya hari tanpa pemasukan tidak terasa sebagai ancaman."
    ]
  },
  {
    "h": "Dengarkan tandanya",
    "p": [
      "Sulit tidur berminggu-minggu, sering sakit, mudah meledak, atau tidak lagi merasakan apa pun terhadap usaha yang dulu Anda cintai adalah tanda yang patut diperhatikan.",
      "Bicaralah dengan keluarga, dan jangan ragu ke dokter atau psikolog. Usaha itu dibangun untuk menopang hidup Anda, sehingga Anda pun perlu dijaga."
    ],
    "baca": [
      "/artikel/karyawan-keluar-mendadak",
      "Cara menyiapkan usaha bila karyawan keluar"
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
      intro={"Dulu berhenti bekerja kantoran supaya punya waktu. Sekarang waktu makan pun dipakai membalas “Kak, ready?”"}
      cover={{ src: '/images/artikel/pemilik-lelah.webp', alt: "Seorang pria duduk di meja kerja sambil memegangi kepala" }}
      credit="Foto oleh Vitaly Gariev di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
