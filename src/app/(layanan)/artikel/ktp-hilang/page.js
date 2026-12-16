import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ktp-hilang';
const title = "Dompet dan KTP Hilang: Urutan Mengurusnya Supaya Tidak Bolak-Balik";
const description =
  "Langkah saat dompet dan KTP hilang: blokir kartu bank, buat surat kehilangan, cetak ulang KTP-el di Dukcapil, dan waspadai penyalahgunaan data.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Mengurus dokumen hilang terasa panjang karena setiap tempat meminta sesuatu dari tempat lain. Kalau urutannya benar, perjalanannya bisa jauh lebih pendek."
    ]
  },
  {
    "h": "Sepuluh menit pertama: kartu bank",
    "p": [
      "Blokir kartu debit dan kredit lewat aplikasi atau nomor resmi bank. Ini didahulukan karena kerugiannya bisa terjadi dalam hitungan menit.",
      "Periksa mutasi terakhir. Kalau ada transaksi yang bukan milik Anda, laporkan saat itu juga dan minta nomor laporan."
    ]
  },
  {
    "h": "Buat surat keterangan kehilangan",
    "p": [
      "Datang ke kantor polisi dan sebutkan semua yang hilang dalam satu laporan. Bawa identitas lain yang masih ada, kartu keluarga, atau fotokopi dokumen bila punya.",
      "Setelah surat jadi, fotokopi beberapa lembar. Surat itu akan diminta berkali-kali."
    ],
    "example": "Tulis dulu di ponsel sebelum berangkat: KTP, SIM C, STNK motor plat ..., ATM bank ..., hilang 18 Desember sekitar pukul 16.00 di Pasar ..."
  },
  {
    "h": "Cetak ulang KTP-el",
    "p": [
      "Bawa surat kehilangan dan kartu keluarga ke Dinas Dukcapil, atau kecamatan yang melayani. Umumnya tidak perlu rekam data ulang bila data Anda tidak berubah, dan layanannya gratis.",
      "Persyaratan teknis bisa berbeda antar daerah. Cek akun atau nomor resmi Dukcapil setempat sebelum berangkat. Tanyakan juga soal Identitas Kependudukan Digital di ponsel."
    ],
    "iklan": [
      "Jam buka dan syarat layanan, di satu halaman",
      "Usaha jasa dan kantor kecil yang menulis syarat layanannya di website menghemat banyak perjalanan pelanggan. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Lalu dokumen lain",
    "p": [
      "SIM diurus di Satpas, STNK di Samsat dengan membawa BPKB atau keterangan dari leasing, kartu BPJS dapat dipakai dari aplikasinya, dan kartu bank di cabang dengan KTP atau dokumen pengganti.",
      "Buat daftar centang. Kerjakan satu kantor per hari bila waktu Anda terbatas."
    ]
  },
  {
    "h": "Waspada setelahnya",
    "p": [
      "Data di KTP bisa dicoba dipakai untuk mengajukan pinjaman. Riwayat kredit atas nama Anda dapat dicek melalui layanan SLIK dari OJK. Curigai tagihan atau telepon penagihan untuk utang yang tidak Anda buat.",
      "Hati-hati pula dengan orang yang mengaku menemukan dompet lalu meminta uang tebusan, OTP, atau foto selfie. Janjikan bertemu di kantor polisi."
    ],
    "baca": [
      "/artikel/hp-hilang-apa-yang-dilakukan",
      "Langkah saat HP hilang"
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
      intro={"KTP, SIM, STNK, dua kartu ATM, dan foto kecil anak Anda. Semuanya tinggal di satu dompet, dan dompet itu tidak ada."}
      cover={{ src: '/images/artikel/ktp-hilang.webp', alt: "Dompet berwarna cokelat" }}
      credit="Foto oleh Stephen Phillips di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
