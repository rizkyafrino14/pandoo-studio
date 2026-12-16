import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mencatat-stok-barang';
const title = "Barang Habis Saat Dicari Pembeli? Begini Cara Mencatat Stok untuk Usaha Kecil";
const description =
  "Cara mencatat stok barang usaha kecil: daftar barang utama, batas pesan ulang, dan hitung fisik rutin.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kehabisan stok jarang terasa sebagai kerugian, karena tidak ada uang yang keluar dari laci. Padahal ada penjualan yang batal, dan sering kali ada pelanggan yang pindah ke toko sebelah lalu keterusan belanja di sana.",
      "Masalah sebaliknya juga mahal. Barang yang dibeli terlalu banyak membuat modal mengendap di rak, memakan tempat, dan bisa rusak atau kedaluwarsa sebelum laku. Mencatat stok pada dasarnya adalah cara berada di antara dua keadaan itu."
    ]
  },
  {
    "h": "Mulai dari dua puluh barang terpenting",
    "p": [
      "Banyak pemilik usaha menyerah karena mencoba mencatat semuanya sekaligus. Mulailah dari dua puluh barang yang paling sering laku atau paling besar nilainya. Untuk warung, itu mungkin beras, minyak, telur, gula, dan beberapa merek mi.",
      "Buat tabel dengan lima kolom saja: nama barang, jumlah sekarang, batas minimal, tempat beli, dan harga beli terakhir. Buku tulis boleh, lembar kerja di ponsel juga boleh. Yang menentukan adalah apakah catatan itu dibuka setiap hari."
    ]
  },
  {
    "h": "Tetapkan batas pesan ulang",
    "p": [
      "Batas minimal adalah jumlah yang membunyikan alarm. Cara menghitungnya sederhana: kalikan rata-rata penjualan per hari dengan lama barang datang, lalu tambahkan cadangan. Bila telur laku tiga kilogram sehari dan pemasok butuh dua hari, pesanlah ketika sisa sekitar delapan kilogram.",
      "Angka itu tidak perlu tepat sejak awal. Jalankan sebulan, lalu koreksi. Kalau masih sering kosong, naikkan. Kalau selalu menumpuk, turunkan."
    ],
    "example": "Telur: laku 3 kg/hari, datang 2 hari, cadangan 2 kg. Pesan ulang saat sisa 8 kg."
  },
  {
    "h": "Barang lama keluar lebih dulu",
    "p": [
      "Saat stok baru datang, geser yang lama ke depan dan taruh yang baru di belakang. Aturan ini penting untuk makanan, minuman, kosmetik, dan apa pun yang punya tanggal kedaluwarsa.",
      "Sekali seminggu, periksa barang yang tanggalnya mendekat. Lebih baik dijual dengan potongan harga sekarang daripada dibuang seluruhnya bulan depan."
    ]
  },
  {
    "h": "Hitung fisik, jangan hanya percaya catatan",
    "p": [
      "Catatan dan isi rak akan selalu sedikit berbeda. Ada barang pecah, salah kembalian, contoh yang diberikan ke pembeli, atau pengambilan untuk dapur rumah. Jadwalkan hitung fisik singkat setiap minggu pada jam paling sepi.",
      "Kalau selisihnya besar dan berulang pada barang yang sama, cari sebabnya tanpa langsung menuduh orang. Sering kali masalahnya ada pada alur: tidak ada yang tahu siapa yang seharusnya mencatat."
    ],
    "iklan": [
      "Stok rapi, etalase online juga perlu rapi",
      "Katalog produk di website membuat pembeli tahu apa yang tersedia sebelum datang. Pandoo Studio bisa membantu menyiapkannya."
    ]
  },
  {
    "h": "Kapan perlu aplikasi",
    "p": [
      "Aplikasi kasir atau inventori mulai masuk akal ketika jumlah barang sudah ratusan, ada lebih dari satu orang yang berjualan, atau Anda berjualan di toko dan online sekaligus. Sebelum itu, buku yang diisi dengan disiplin sering kali sudah cukup.",
      "Kalau memutuskan memakai aplikasi, pastikan datanya bisa diunduh. Suatu hari Anda mungkin ingin pindah, dan riwayat stok bertahun-tahun terlalu berharga untuk terkunci di satu tempat."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-16"
      intro={"Pembeli sudah berdiri di depan etalase, uang sudah di tangan, dan ternyata barangnya kosong sejak kemarin."}
      cover={{ src: '/images/artikel/stok-barang.webp', alt: "Kardus tersusun di rak gudang" }}
      credit="Foto oleh CHUTTERSNAP di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
