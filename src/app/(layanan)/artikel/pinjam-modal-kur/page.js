import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pinjam-modal-kur';
const title = "Mau Pinjam Modal Usaha ke Bank? Hitung Ini Dulu Sebelum Tanda Tangan";
const description =
  "Yang perlu dihitung dan disiapkan sebelum mengajukan KUR atau pinjaman modal usaha kecil: kebutuhan, cicilan, dokumen, dan risiko.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pinjaman modal bisa menjadi alat yang baik. Oven kedua dapat menggandakan produksi, dan stok yang cukup menjelang musim ramai dapat mengubah satu tahun. Di sisi lain, pinjaman yang dipakai menutup usaha yang merugi hanya menunda masalah sambil memperbesarnya.",
      "Karena itu pertanyaan pertama bukan bank mana yang paling mudah, melainkan uang itu akan menghasilkan apa."
    ]
  },
  {
    "h": "Tulis kebutuhan sampai ke barangnya",
    "p": [
      "Hindari angka bulat seperti butuh lima puluh juta. Rinci: mesin apa, stok berapa, renovasi bagian mana, dan berapa harganya. Sering kali setelah dirinci, kebutuhan sebenarnya lebih kecil.",
      "Pisahkan yang harus ada sekarang dari yang enak kalau ada. Hanya kelompok pertama yang layak dibiayai dengan utang."
    ],
    "example": "Freezer bekas layak pakai Rp 3.500.000 + stok awal Rp 4.000.000 + kemasan Rp 800.000 = Rp 8.300.000."
  },
  {
    "h": "Hitung cicilan dari bulan terburuk",
    "p": [
      "Buka catatan penjualan dan cari bulan paling sepi tahun ini. Kurangi dengan semua biaya usaha dan kebutuhan rumah. Dari sisa itulah cicilan harus bisa dibayar.",
      "Kalau cicilan hanya aman di bulan ramai, pinjamannya terlalu besar. Kecilkan jumlahnya atau tunda sampai penjualan lebih stabil."
    ],
    "iklan": [
      "Usaha yang tercatat lebih mudah dipercaya",
      "Website dengan alamat, produk, dan kontak yang jelas membantu pihak lain melihat bahwa usaha Anda nyata dan berjalan. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Kenali KUR dan syaratnya",
    "p": [
      "Kredit Usaha Rakyat adalah program pembiayaan dengan subsidi bunga dari pemerintah yang disalurkan oleh bank dan lembaga yang ditunjuk. Umumnya diminta KTP, kartu keluarga, bukti usaha seperti NIB atau surat keterangan usaha, dan usaha yang sudah berjalan beberapa waktu.",
      "Bunga, plafon, dan syaratnya dapat berubah. Tanyakan langsung ke kantor bank penyalur dan minta rincian tertulis: angsuran per bulan, semua biaya, dan denda bila terlambat."
    ]
  },
  {
    "h": "Waspadai calo",
    "p": [
      "Orang yang menjanjikan pasti cair dengan imbalan di muka layak dicurigai. Pengajuan dilakukan langsung ke penyalur resmi.",
      "Jangan menyerahkan KTP, kode OTP, atau akses mobile banking kepada siapa pun yang mengaku bisa mempercepat proses. Cek legalitas lembaga keuangan yang tidak Anda kenal lewat OJK di 157."
    ]
  },
  {
    "h": "Setelah uangnya cair",
    "p": [
      "Masukkan ke rekening usaha dan belanjakan sesuai rincian awal. Godaan terbesar justru datang pada minggu pertama, ketika saldo terlihat besar.",
      "Pasang pengingat angsuran beberapa hari sebelum jatuh tempo, dan sisihkan cicilannya setiap minggu. Riwayat bayar yang bersih adalah modal Anda untuk pinjaman berikutnya."
    ],
    "baca": [
      "/artikel/pisahkan-uang-usaha-dan-pribadi",
      "Cara memisahkan uang usaha dan uang pribadi"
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
      intro={"Formulirnya hanya beberapa lembar dan tanda tangannya hanya beberapa detik. Cicilannya akan menemani Anda bertahun-tahun."}
      cover={{ src: '/images/artikel/modal-kur.webp', alt: "Seseorang menulis di atas kertas" }}
      credit="Foto oleh Scott Graham di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
