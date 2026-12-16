import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/merawat-peralatan-usaha';
const title = "Mesin Rusak di Hari Paling Ramai: Jadwal Perawatan Sederhana untuk Usaha Kecil";
const description =
  "Cara merawat peralatan usaha kecil agar tidak rusak mendadak: daftar alat kritis, jadwal servis, suku cadang, dan dana perbaikan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kerusakan jarang benar-benar mendadak. Biasanya ada suara baru, getaran, bau, atau waktu kerja yang makin lama, dan semuanya diabaikan karena alatnya masih jalan.",
      "Perawatan terjadwal terdengar seperti urusan pabrik. Untuk usaha kecil, bentuknya cukup selembar kertas."
    ]
  },
  {
    "h": "Daftar alat yang menghentikan usaha",
    "p": [
      "Tanyakan untuk setiap alat: kalau ini mati besok, apakah saya masih bisa berjualan? Yang jawabannya tidak masuk daftar kritis. Biasanya hanya tiga sampai enam.",
      "Foto pelat merek dan tipenya, simpan nota pembelian, garansi, dan nomor teknisinya di satu album ponsel."
    ]
  },
  {
    "h": "Buat jadwal yang pendek",
    "p": [
      "Bagi menjadi harian, mingguan, dan beberapa bulanan. Harian untuk membersihkan, mingguan untuk memeriksa, bulanan untuk servis. Ikuti petunjuk pabrik bila ada.",
      "Tempel di dekat alatnya dan sediakan kolom paraf, supaya terlihat kapan terakhir dikerjakan."
    ],
    "example": "Freezer: lap karet pintu setiap hari, cek bunga es setiap Senin, bersihkan area kondensor oleh teknisi tiap 3 bulan."
  },
  {
    "h": "Simpan suku cadang murah",
    "p": [
      "Sekring, selang, karet, belt, atau mata pisau sering harganya kecil tetapi butuh berhari-hari untuk datang. Tanyakan kepada teknisi bagian mana yang paling sering aus.",
      "Cari tahu juga rencana cadangannya: teman yang bisa meminjamkan alat, atau tempat menyewa."
    ],
    "iklan": [
      "Jasa servis? Orang mencari Anda saat alatnya mati",
      "Kalau usaha Anda memperbaiki peralatan, halaman dengan daftar layanan dan tombol telepon bisa mendatangkan panggilan. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Sisihkan dana perbaikan",
    "p": [
      "Perkirakan biaya servis dan penggantian dalam setahun, bagi dua belas, lalu sisihkan setiap bulan di rekening usaha.",
      "Untuk alat yang sudah sering masuk bengkel, bandingkan total biaya perbaikan setahun dengan harga alat pengganti. Ada titik ketika membeli baru lebih murah."
    ]
  },
  {
    "h": "Utamakan keselamatan",
    "p": [
      "Matikan dan cabut listrik sebelum membersihkan bagian dalam alat. Kabel terkelupas, selang gas yang retak, dan pelindung mesin yang dilepas tidak boleh menunggu jadwal.",
      "Latih karyawan untuk berhenti dan melapor bila ada bau terbakar atau suara yang tidak biasa, dan pastikan mereka tahu tidak akan dimarahi karena menghentikan pekerjaan."
    ],
    "baca": [
      "/artikel/listrik-padam-saat-jualan",
      "Rencana cadangan saat listrik padam"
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
      intro={"Mesin cuci laundry itu sudah berbunyi aneh sejak November. Ia memilih berhenti total pada 23 Desember, dengan empat puluh kilo cucian di antrean."}
      cover={{ src: '/images/artikel/rawat-peralatan.webp', alt: "Dinding bengkel dengan perkakas dan meja kerja" }}
      credit="Foto oleh camera obscura di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
