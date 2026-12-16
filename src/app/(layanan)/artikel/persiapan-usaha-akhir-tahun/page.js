import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/persiapan-usaha-akhir-tahun';
const title = "Sebelum Ganti Tahun, Bereskan Dulu Tujuh Hal Ini di Usaha Anda";
const description =
  "Daftar pekerjaan akhir tahun untuk pemilik usaha kecil: tutup buku, tagih piutang, cek stok, jadwal libur, dan rencana Januari.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Desember membuat semua orang sibuk, sehingga urusan beres-beres usaha mudah tergeser ke bulan depan. Lalu Januari datang dengan kesibukannya sendiri, dan tahun baru dimulai dengan catatan tahun lama yang masih berantakan.",
      "Tidak perlu libur khusus untuk ini. Satu jam setiap malam selama seminggu biasanya cukup."
    ]
  },
  {
    "h": "Tutup buku dan tagih yang belum dibayar",
    "p": [
      "Jumlahkan pemasukan dan pengeluaran setahun, walau hanya kira-kira dari mutasi rekening dan nota. Anda ingin tahu tiga angka: berapa yang masuk, berapa yang keluar, dan berapa yang tersisa.",
      "Setelah itu buat daftar siapa yang masih berutang kepada usaha dan kepada siapa usaha berutang. Kirim pengingat yang sopan sekarang, sebelum penerima pesan ikut menghilang untuk liburan."
    ],
    "example": "Selamat siang, Pak. Kami sedang tutup buku tahun ini. Ada tagihan tanggal 3 November sebesar Rp 850.000, apakah bisa diselesaikan sebelum tanggal 23?"
  },
  {
    "h": "Hitung stok dan lepaskan yang tidak laku",
    "p": [
      "Lakukan hitung fisik. Barang yang tidak bergerak selama enam bulan adalah modal yang tertidur. Jual sebagai paket, beri harga akhir tahun, atau kembalikan ke pemasok bila perjanjiannya memungkinkan.",
      "Periksa juga tanggal kedaluwarsa dan kondisi peralatan. Servis kulkas lebih murah dilakukan sebelum rusak di tengah pesanan tahun baru."
    ]
  },
  {
    "h": "Umumkan jadwal libur",
    "p": [
      "Putuskan hari buka dan tutup sampai awal Januari, sepakati dengan karyawan, lalu umumkan di semua tempat pelanggan mencari Anda: pintu toko, status WhatsApp, media sosial, Google, dan website.",
      "Untuk usaha berbasis pesanan, sebutkan batas akhir terima order. Kalimat sesederhana itu mencegah banyak percakapan yang berakhir kecewa."
    ],
    "iklan": [
      "Mulai tahun baru dengan website sendiri",
      "Pandoo Studio menyediakan puluhan contoh desain yang bisa dicoba langsung di pandoo.web.id/portofolio, lalu disesuaikan dengan usaha Anda."
    ]
  },
  {
    "h": "Periksa yang punya tanggal jatuh tempo",
    "p": [
      "Domain, hosting, langganan aplikasi, sewa tempat, izin, dan cicilan punya tanggalnya masing-masing. Tulis semuanya dalam satu daftar beserta pengingat sebulan sebelumnya.",
      "Domain yang lupa diperpanjang dapat membuat website dan email usaha berhenti bekerja. Pastikan juga akun-akun itu terdaftar atas email yang masih Anda pegang."
    ],
    "baca": [
      "/artikel/domain-dan-hosting",
      "Apa itu domain dan hosting"
    ]
  },
  {
    "h": "Amankan akun dan data",
    "p": [
      "Ganti kata sandi yang pernah diketahui mantan karyawan, aktifkan verifikasi dua langkah, dan cabut akses yang tidak lagi diperlukan. Cadangkan daftar pelanggan, catatan keuangan, dan foto produk ke tempat kedua.",
      "Pekerjaan ini membosankan sampai suatu hari ponsel hilang. Pada hari itu, setengah jam yang Anda pakai di bulan Desember akan terasa sangat murah."
    ]
  },
  {
    "h": "Pilih satu target untuk Januari",
    "p": [
      "Resolusi yang panjang jarang bertahan. Lihat kembali tahun ini, pilih satu masalah yang paling sering mengganggu, lalu tetapkan satu perbaikan yang bisa diukur. Misalnya, semua chat terjawab dalam satu jam, atau catatan stok diisi setiap hari.",
      "Tulis, tempel di tempat yang terlihat, dan periksa pada akhir Januari. Satu kebiasaan yang jadi sudah cukup untuk disebut tahun yang dimulai dengan baik."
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
      intro={"Dua minggu lagi kalender berganti. Ada beberapa pekerjaan yang jauh lebih ringan kalau diselesaikan sekarang."}
      cover={{ src: '/images/artikel/akhir-tahun.webp', alt: "Buku agenda bulanan terbuka di atas meja kayu" }}
      credit="Foto oleh Eric Rothermel di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
