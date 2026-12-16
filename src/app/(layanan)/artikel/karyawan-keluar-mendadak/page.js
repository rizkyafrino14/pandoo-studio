import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/karyawan-keluar-mendadak';
const title = "Karyawan Andalan Tiba-Tiba Keluar, Bagaimana Usaha Bisa Tetap Buka?";
const description =
  "Cara usaha kecil bersiap bila karyawan keluar mendadak: tulis cara kerja, latih silang, dan pegang akses sendiri.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Orang boleh pindah kerja, pulang kampung, atau berhenti karena urusan keluarga. Yang membuatnya menjadi krisis adalah ketika pengetahuan penting tentang usaha ikut pergi bersamanya.",
      "Persiapannya bisa dimulai justru saat semua orang masih lengkap."
    ]
  },
  {
    "h": "Tulis cara kerja yang ada di kepala",
    "p": [
      "Minta setiap orang menuliskan atau merekam cara mereka mengerjakan tugas utamanya. Resep dengan takaran, urutan buka toko, cara tutup kasir, nomor pemasok yang biasa dihubungi.",
      "Satu halaman per tugas sudah cukup. Ujinya sederhana: bisakah orang baru menjalankannya hanya dengan membaca halaman itu?"
    ],
    "example": "Buka toko: nyalakan kulkas display, hitung uang kembalian Rp 300.000, cek stok susu, balas chat semalam, pasang papan buka."
  },
  {
    "h": "Latih silang",
    "p": [
      "Pastikan setiap pekerjaan penting bisa dilakukan paling tidak oleh dua orang. Sebulan sekali, tukar posisi selama satu giliran pada hari yang tidak terlalu ramai.",
      "Manfaatnya terasa jauh sebelum ada yang keluar, misalnya ketika seseorang sakit atau harus menghadiri pemakaman."
    ],
    "iklan": [
      "Sebagian pertanyaan tidak perlu dijawab karyawan",
      "Harga, jam buka, dan cara pesan yang tertulis di website mengurangi beban orang di toko. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Pegang akses usaha sendiri",
    "p": [
      "Akun WhatsApp usaha, Instagram, Google, marketplace, dan QRIS harus terdaftar atas nomor dan email yang Anda kuasai. Jangan biarkan semuanya menempel pada ponsel pribadi karyawan.",
      "Ketika seseorang keluar, ganti kata sandi yang pernah ia ketahui dan cabut aksesnya pada hari yang sama. Ini bukan tuduhan, hanya kebiasaan yang sehat."
    ],
    "baca": [
      "/artikel/kata-sandi-akun-usaha",
      "Cara mengatur kata sandi akun usaha"
    ]
  },
  {
    "h": "Berpisah dengan baik",
    "p": [
      "Bayarkan upah dan hak yang memang menjadi miliknya, ucapkan terima kasih, dan tanyakan dengan tulus apa yang membuatnya pergi. Jawaban itu sering menyelamatkan karyawan berikutnya.",
      "Banyak bekas karyawan menjadi pelanggan, perekomendasi, atau orang yang mau membantu di musim ramai. Cara Anda melepas mereka menentukan kemungkinan itu."
    ]
  },
  {
    "h": "Hari pertama tanpa dia",
    "p": [
      "Jangan mencoba menjalankan usaha seolah tidak ada yang berubah. Pangkas dulu yang bisa dipangkas: kurangi menu, tutup satu jam lebih awal, atau hentikan sementara pesanan khusus. Layanan yang lebih sempit tetapi beres lebih baik daripada semuanya setengah jadi.",
      "Bicaralah dengan karyawan yang tersisa. Sampaikan bahwa beban akan bertambah untuk sementara, sebutkan sampai kapan, dan bayar tambahan jamnya. Kehilangan satu orang sering diikuti kehilangan orang kedua yang kelelahan."
    ]
  },
  {
    "h": "Jangan terburu-buru mencari pengganti",
    "p": [
      "Merekrut dalam keadaan panik membuat standar turun. Tulis dulu pekerjaan yang benar-benar perlu diisi, karena bisa jadi sebagian tugasnya dapat dibagi dan yang Anda butuhkan hanya orang paruh waktu.",
      "Untuk calon yang menjanjikan, berikan masa coba dengan upah dan tugas yang jelas. Pakai halaman cara kerja yang sudah Anda tulis sebagai bahan latihannya, lalu perbaiki halaman itu setiap kali ia bertanya sesuatu yang belum tercantum."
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
      intro={"Pesannya masuk pukul sepuluh malam: “Maaf Kak, mulai besok saya tidak masuk lagi.” Dan hanya dia yang tahu cara membuat sambalnya."}
      cover={{ src: '/images/artikel/karyawan-keluar.webp', alt: "Barista menuang susu ke cangkir kopi" }}
      credit="Foto oleh Brent Gorwin di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
