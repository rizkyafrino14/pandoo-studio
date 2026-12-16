import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pisahkan-uang-usaha-dan-pribadi';
const title = "Uang Dagangan Terpakai Belanja Rumah Terus? Begini Cara Memisahkannya";
const description =
  "Cara memisahkan uang usaha dan uang pribadi: rekening terpisah, gaji untuk pemilik, dan catatan pengambilan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Ketika uang usaha dan uang rumah berada di satu dompet, dua hal terjadi sekaligus. Usaha yang sebenarnya untung terasa selalu kekurangan, dan usaha yang sebenarnya rugi terasa baik-baik saja selama laci masih berisi.",
      "Memisahkannya tidak butuh ilmu akuntansi. Butuh dua tempat dan satu kebiasaan."
    ]
  },
  {
    "h": "Buka dua tempat uang",
    "p": [
      "Pakai satu rekening atau dompet digital hanya untuk usaha. Semua pembayaran pembeli masuk ke sana, semua belanja stok keluar dari sana.",
      "Untuk uang tunai, sediakan kotak usaha yang berbeda dari dompet pribadi. Setiap malam, hitung dan setorkan ke rekening usaha, sisakan hanya uang kembalian."
    ]
  },
  {
    "h": "Gaji diri sendiri",
    "p": [
      "Tentukan satu angka yang Anda ambil setiap minggu atau bulan untuk kebutuhan rumah. Itu gaji Anda. Di luar angka itu, uang usaha tidak disentuh.",
      "Mulai dari angka yang rendah tetapi realistis, lalu tinjau setiap tiga bulan. Kalau usaha tidak sanggup membayar gaji itu, Anda baru saja mengetahui sesuatu yang penting."
    ],
    "example": "Gaji pemilik Rp 2.500.000, diambil tanggal 1 dan 15, masing-masing Rp 1.250.000. Sisanya tetap di rekening usaha."
  },
  {
    "h": "Kalau terpaksa mengambil",
    "p": [
      "Akan ada keadaan darurat. Boleh mengambil, asalkan dicatat sebagai pinjaman pemilik lengkap dengan tanggal dan jumlahnya, lalu dikembalikan bertahap.",
      "Berlaku juga untuk barang. Beras dari rak yang dibawa ke dapur rumah adalah pengeluaran, walaupun tidak ada uang yang berpindah tangan."
    ],
    "iklan": [
      "Pembayaran rapi sejak dari halaman pesan",
      "Cantumkan rekening atau QRIS khusus usaha di website Anda, sehingga uang pembeli masuk ke tempat yang benar. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Periksa sebulan sekali",
    "p": [
      "Pada akhir bulan, lihat saldo rekening usaha, nilai stok, dan utang yang belum dibayar. Tiga angka itu sudah cukup untuk menjawab apakah usaha Anda tumbuh atau menyusut.",
      "Kebiasaan ini terasa kaku pada bulan pertama. Pada bulan ketiga, biasanya justru sulit membayangkan bekerja tanpa itu."
    ],
    "baca": [
      "/artikel/qris-untuk-usaha-kecil",
      "Memakai QRIS untuk usaha kecil"
    ]
  },
  {
    "h": "Libatkan orang rumah",
    "p": [
      "Aturan ini sulit berjalan kalau hanya Anda yang tahu. Pasangan atau orang tua yang biasa mengambil dari laci perlu mengerti kenapa sekarang ada dua tempat uang, dan berapa jatah rumah setiap bulan.",
      "Ajak mereka ikut menentukan angkanya. Anggaran yang disepakati bersama jauh lebih jarang dilanggar, dan Anda tidak perlu menjadi satu-satunya orang yang selalu berkata tidak."
    ]
  },
  {
    "h": "Sisihkan untuk yang pasti datang",
    "p": [
      "Ada pengeluaran usaha yang tidak bulanan tetapi pasti: perpanjangan sewa, servis peralatan, THR karyawan, dan pajak. Kalau tidak disiapkan, semuanya akan terasa sebagai musibah dan ditutup dengan uang rumah.",
      "Bagi perkiraan setahunnya dengan dua belas, lalu pindahkan jumlah itu setiap bulan ke pos cadangan. Ketika tanggalnya tiba, uangnya sudah menunggu."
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
      intro={"Pagi ambil dari laci untuk bensin, siang untuk jajan anak, sore untuk token listrik. Malamnya tidak ada yang tahu hari ini untung atau tidak."}
      cover={{ src: '/images/artikel/uang-usaha-pribadi.webp', alt: "Seseorang memegang dompet kulit cokelat" }}
      credit="Foto oleh Emil Kalibradov di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
