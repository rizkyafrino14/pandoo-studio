import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ulasan-bintang-satu';
const title = "Dapat Ulasan Bintang Satu di Google? Jangan Balas Sebelum Baca Ini";
const description =
  "Cara menanggapi ulasan buruk di Google untuk usaha kecil: cek fakta, balas singkat, pindah ke jalur pribadi, dan laporkan yang palsu.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Balasan atas ulasan buruk sebenarnya tidak ditulis untuk si pengulas saja. Ia ditulis untuk ratusan orang yang akan membacanya nanti sambil memutuskan apakah mau datang.",
      "Dilihat dari situ, tujuannya berubah. Anda tidak perlu menang berdebat. Anda perlu terlihat sebagai orang yang enak diajak berurusan."
    ]
  },
  {
    "h": "Beri jeda, cek faktanya",
    "p": [
      "Jangan membalas pada jam pertama. Tanyakan kepada karyawan apa yang terjadi hari itu, buka catatan pesanan, lihat apakah keluhannya masuk akal.",
      "Sering kali ada bagian yang benar. Bagian itu adalah informasi gratis tentang kebocoran di usaha Anda."
    ]
  },
  {
    "h": "Balas tiga kalimat",
    "p": [
      "Ucapkan terima kasih atau maaf atas pengalamannya, sebutkan satu hal yang akan diperiksa atau sudah diperbaiki, lalu ajak melanjutkan lewat jalur pribadi.",
      "Jangan membuka data pribadi pelanggan, isi pesanannya, atau percakapan Anda dengannya, sekalipun itu membuktikan Anda benar."
    ],
    "example": "Terima kasih sudah memberi tahu, Kak, dan maaf sudah menunggu selama itu. Sabtu kemarin kami kurang orang di dapur dan jadwalnya sudah kami ubah. Boleh kabari kami di WhatsApp supaya bisa kami bereskan?"
  },
  {
    "h": "Kalau ulasannya palsu",
    "p": [
      "Bila orangnya tidak pernah menjadi pelanggan atau isinya menyerang di luar urusan usaha, gunakan menu laporkan ulasan di Google dan simpan tangkapan layarnya.",
      "Balas dengan tenang bahwa Anda tidak menemukan transaksi terkait dan terbuka untuk dihubungi. Jangan membalas dengan membeli ulasan bagus atau menyuruh teman menyerang balik."
    ],
    "iklan": [
      "Jangan biarkan satu ulasan menjadi seluruh cerita",
      "Website usaha memberi tempat untuk menampilkan produk, proses kerja, dan testimoni pelanggan Anda sendiri. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Tambah suara yang puas",
    "p": [
      "Sebagian besar pelanggan yang senang tidak pernah menulis apa pun karena tidak ada yang meminta. Ajak mereka dengan sopan setelah transaksi yang berjalan baik.",
      "Dua puluh ulasan jujur membuat satu bintang satu kembali ke ukuran aslinya."
    ],
    "baca": [
      "/artikel/minta-ulasan-pelanggan",
      "Cara meminta ulasan dari pelanggan"
    ]
  },
  {
    "h": "Selesaikan di dunia nyata",
    "p": [
      "Balasan yang baik tidak ada artinya kalau penyebabnya tetap ada. Kalau keluhannya soal antrean, lihat jam ramainya. Kalau soal chat yang tak dibalas, tentukan siapa yang memegang ponsel usaha.",
      "Kalau pelanggan itu menghubungi Anda dan masalahnya terselesaikan, jangan mendesaknya menghapus atau mengubah ulasan, apalagi menukarnya dengan hadiah. Sebagian akan memperbarui sendiri, dan itu jauh lebih dipercaya."
    ]
  },
  {
    "h": "Jadikan bahan rapat lima menit",
    "p": [
      "Sekali sebulan, baca semua ulasan baru bersama karyawan, yang baik maupun yang buruk. Bacakan pujian yang menyebut nama orang. Bahas keluhan sebagai masalah alur, tanpa mencari kambing hitam.",
      "Tim yang tahu bahwa suara pelanggan sampai ke mereka biasanya melayani dengan lebih sadar. Itu pencegah ulasan bintang satu yang paling murah."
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
      intro={"Bertahun-tahun membangun usaha, lalu satu kalimat pedas dari orang tak dikenal nangkring paling atas. Wajar kalau tangan Anda gatal ingin membalas."}
      cover={{ src: '/images/artikel/ulasan-bintang-satu.webp', alt: "Seseorang memegang ponsel sambil bersandar di meja putih" }}
      credit="Foto oleh Kev Costello di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
