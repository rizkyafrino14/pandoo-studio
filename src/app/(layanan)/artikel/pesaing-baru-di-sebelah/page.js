import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pesaing-baru-di-sebelah';
const title = "Ada yang Buka Usaha Sama Persis di Sebelah Anda. Perlukah Banting Harga?";
const description =
  "Cara usaha kecil menghadapi pesaing baru tanpa perang harga: amati, perkuat kelebihan, dan jaga pelanggan lama.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Dorongan pertama hampir selalu sama: turunkan harga dua ribu. Minggu depan tetangga membalas, dan sebulan kemudian dua usaha bekerja lebih keras untuk hasil yang lebih kecil.",
      "Perang harga biasanya dimenangkan oleh siapa yang modalnya paling tebal. Kalau itu bukan Anda, pilih medan yang lain."
    ]
  },
  {
    "h": "Tunggu dan amati",
    "p": [
      "Usaha baru hampir selalu ramai pada minggu-minggu pertama karena orang penasaran. Jangan mengambil keputusan besar berdasarkan periode itu.",
      "Catat penjualan Anda seperti biasa selama enam sampai delapan minggu. Datanglah membeli ke sana, dengan sopan, dan perhatikan apa yang mereka kerjakan dengan baik serta apa yang membuat orang menunggu atau mengeluh."
    ]
  },
  {
    "h": "Perkuat satu kelebihan",
    "p": [
      "Tanyakan kepada lima pelanggan tetap kenapa mereka membeli di tempat Anda. Jawabannya mungkin sambalnya, buka lebih pagi, atau bisa pesan lewat WhatsApp.",
      "Ambil jawaban yang paling sering muncul, lalu buat lebih baik dan lebih kelihatan. Tulis di spanduk, di status, di Google."
    ],
    "example": "Buka dari jam 5.30, sebelum Anda berangkat kerja. Pesan malam ini, ambil besok tanpa antre.",
    "iklan": [
      "Tampil lebih dulu saat orang mencari",
      "Ketika dua usaha mirip, yang informasinya jelas di internet punya keunggulan. Pandoo Studio membantu usaha Anda mudah ditemukan."
    ]
  },
  {
    "h": "Jaga yang sudah ada",
    "p": [
      "Pelanggan lama lebih murah dipertahankan daripada dicari kembali. Sapa mereka, jaga takaran, dan jangan sampai pelayanan turun karena Anda sibuk memikirkan sebelah.",
      "Jangan menjelekkan pesaing di depan pembeli atau lewat ulasan palsu. Orang menilai Anda dari cara Anda membicarakan orang lain."
    ],
    "baca": [
      "/artikel/pelanggan-datang-kembali",
      "Cara membuat pelanggan datang kembali"
    ]
  },
  {
    "h": "Kadang tetangga justru membantu",
    "p": [
      "Deretan penjual yang mirip bisa mengubah satu jalan menjadi tujuan. Orang datang karena tahu di sana ada pilihan.",
      "Kalau hubungan memungkinkan, ada hal yang bisa dikerjakan bersama: kebersihan trotoar, parkir, atau lampu jalan. Persaingan tidak harus berarti permusuhan."
    ]
  },
  {
    "h": "Periksa bagaimana Anda terlihat dari jalan",
    "p": [
      "Kehadiran pesaing yang serba baru sering membuat kekurangan lama ikut kelihatan. Berdirilah di seberang dan lihat tempat usaha Anda seperti orang asing: apakah terbaca apa yang dijual, berapa harganya, dan apakah sedang buka?",
      "Lampu yang cukup terang, meja yang bersih, dan daftar harga yang terbaca adalah perbaikan murah. Lakukan yang itu sebelum memikirkan renovasi."
    ]
  },
  {
    "h": "Ukur sebelum mengubah banyak hal",
    "p": [
      "Godaan lainnya adalah mengubah semuanya sekaligus: menu baru, jam baru, harga baru, spanduk baru. Kalau penjualan naik atau turun sesudahnya, Anda tidak akan tahu karena apa.",
      "Ubah satu hal setiap dua atau tiga minggu. Catat hasilnya, pertahankan yang berhasil, dan kembalikan yang tidak. Cara ini lebih lambat, tetapi uang Anda tidak habis untuk tebakan."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-17"
      intro={"Spanduknya baru, catnya baru, harganya seribu lebih murah, dan jaraknya hanya tiga puluh langkah dari lapak Anda."}
      cover={{ src: '/images/artikel/pesaing-baru.webp', alt: "Orang-orang berdiri di dekat lapak makanan pada siang hari" }}
      credit="Foto oleh Damar Handyanjaya di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
