import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/menentukan-harga-jual';
const title = "Laris tapi Tak Kelihatan Untungnya? Cek Lagi Cara Anda Menentukan Harga Jual";
const description =
  "Cara menghitung harga jual untuk usaha kecil: biaya langsung, biaya bulanan, upah pemilik, dan potongan platform.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Cara paling umum menetapkan harga adalah melihat tetangga, lalu memasang angka sedikit lebih murah. Cara ini cepat, tetapi mengandung satu anggapan berbahaya: bahwa tetangga itu sudah menghitung dengan benar.",
      "Harga yang sehat dimulai dari biaya Anda sendiri. Harga pesaing tetap berguna, tetapi sebagai pembanding setelah Anda tahu batas bawah yang tidak boleh dilewati."
    ]
  },
  {
    "h": "Hitung biaya per satu produk",
    "p": [
      "Ambil satu produk terlaris dan tulis semua yang habis untuk membuatnya: bahan, bumbu, kemasan, stiker, sendok plastik, kantong. Barang yang terlihat remeh sering kali diam-diam memakan seribu atau dua ribu rupiah per pesanan.",
      "Masukkan juga yang terbuang. Kalau dari sepuluh kilogram sayur hanya delapan yang layak dimasak, harga bahan Anda sebenarnya lebih tinggi dari yang tertera di nota pasar."
    ]
  },
  {
    "h": "Masukkan biaya bulanan",
    "p": [
      "Sewa, listrik, air, gas, kuota internet, dan gaji karyawan tidak menempel pada satu produk, tetapi tetap harus dibayar oleh produk. Jumlahkan semuanya, lalu bagi dengan perkiraan jumlah produk yang terjual dalam sebulan.",
      "Gunakan perkiraan yang hati-hati. Kalau Anda menghitung dengan angka bulan paling ramai, biaya per produk akan tampak kecil dan bulan-bulan biasa menjadi rugi."
    ],
    "example": "Bahan dan kemasan Rp 11.000 + biaya bulanan per porsi Rp 4.000 = modal Rp 15.000. Dengan laba Rp 6.000, harga jual Rp 21.000."
  },
  {
    "h": "Jangan lupa upah Anda sendiri",
    "p": [
      "Banyak pemilik usaha menganggap tenaganya gratis. Akibatnya usaha tampak untung selama ia bekerja dua belas jam sehari, dan langsung rugi begitu harus membayar orang lain untuk pekerjaan yang sama.",
      "Tetapkan upah yang wajar untuk diri sendiri dan masukkan ke biaya bulanan. Laba adalah yang tersisa setelah itu, dan laba itulah yang dipakai untuk tumbuh."
    ],
    "iklan": [
      "Harga yang jelas mengurangi tawar-menawar",
      "Daftar harga yang tertata di website membuat calon pembeli datang dengan perkiraan yang benar. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Perhatikan potongan platform",
    "p": [
      "Berjualan lewat aplikasi pesan antar atau marketplace berarti ada komisi, biaya layanan, dan kadang biaya promosi. Cek rinciannya di akun penjual Anda karena besarnya berbeda dan dapat berubah.",
      "Banyak usaha memakai dua harga: satu untuk pembelian langsung dan satu untuk aplikasi. Itu wajar, selama harga di masing-masing tempat ditampilkan dengan jelas kepada pembeli."
    ]
  },
  {
    "h": "Kalau harus naik",
    "p": [
      "Menaikkan harga memang tidak enak, tetapi menjual rugi lebih lama jauh lebih tidak enak. Naikkan bertahap, mulai dari produk yang marginnya paling tipis, dan beri tahu pelanggan tetap beberapa hari sebelumnya.",
      "Tinjau hitungan ini setiap tiga bulan atau setiap kali harga bahan utama berubah cukup besar. Sepuluh menit dengan kalkulator bisa menyelamatkan kerja keras sebulan."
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
      published="2026-12-16"
      intro={"Pesanan ramai dari pagi sampai malam, tetapi akhir bulan uangnya entah ke mana. Sering kali jawabannya ada di label harga."}
      cover={{ src: '/images/artikel/harga-jual.webp', alt: "Tangan memegang kertas di dekat kalkulator dan pulpen" }}
      credit="Foto oleh Kelly Sikkema di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
