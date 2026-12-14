import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/qris-untuk-usaha-kecil';
const title = "Mau Terima Pembayaran QRIS? Ini yang Perlu Disiapkan Pemilik Usaha Kecil";
const description =
  "Penjelasan QRIS untuk usaha kecil: cara mendaftar, hal yang perlu ditanyakan ke penyedia, cara memeriksa pembayaran, dan keamanannya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pernah ada pembeli yang batal jajan karena tidak membawa uang pas? Situasi seperti itu makin sering terjadi ketika banyak orang hanya membawa ponsel. Bagi penjual, menyediakan cara bayar digital bukan lagi soal gaya, melainkan soal tidak kehilangan pembeli.",
      "QRIS adalah standar kode QR pembayaran di Indonesia. Satu kode dapat dipindai dari berbagai aplikasi bank dan dompet digital, sehingga penjual tidak perlu memajang banyak kode sekaligus."
    ]
  },
  {
    "h": "Mengapa banyak penjual memakainya",
    "p": [
      "Keuntungan yang langsung terasa adalah tidak perlu menyiapkan uang kembalian. Risiko menerima uang palsu berkurang, dan setiap pembayaran tercatat sehingga lebih mudah dicocokkan di akhir hari.",
      "Meski begitu, uang tunai sebaiknya tetap diterima. Tidak semua pembeli punya aplikasi pembayaran, dan jaringan internet tidak selalu lancar."
    ]
  },
  {
    "h": "Cara mendaftar",
    "p": [
      "Pendaftaran dilakukan melalui penyedia jasa pembayaran, yaitu bank atau dompet digital yang resmi. Umumnya penjual diminta mengisi data diri, data usaha, foto identitas, dan nomor rekening penampung. Persyaratan tiap penyedia bisa berbeda.",
      "Daftarlah hanya lewat aplikasi atau kantor resmi. Hindari jasa perantara yang meminta kata sandi, PIN, atau kode OTP Anda dengan alasan membantu mengurus."
    ]
  },
  {
    "h": "Tanyakan biaya dan waktu pencairan",
    "p": [
      "Sebelum memilih, tanyakan berapa potongan untuk tiap transaksi, apakah ada batas nominal tertentu, dan kapan uang masuk ke rekening. Ketentuan biaya dapat berubah, jadi pastikan informasinya terbaru.",
      "Perhitungkan potongan itu saat menentukan harga. Selisih kecil pada ratusan transaksi tetap berarti bagi usaha dengan keuntungan tipis."
    ],
    "baca": [
      "/artikel/daftar-harga-mudah-dibaca",
      "Cara membuat daftar harga yang mudah dibaca"
    ],
    "iklan": [
      "Cantumkan cara bayar di website Anda",
      "Pembeli bisa tahu sejak awal bahwa Anda menerima pembayaran digital. Pandoo Studio siap membuatkan website usaha Anda."
    ]
  },
  {
    "h": "Selalu periksa notifikasi di ponsel sendiri",
    "p": [
      "Layar ponsel pembeli yang menunjukkan \"berhasil\" belum cukup menjadi bukti. Periksa notifikasi atau riwayat transaksi di aplikasi merchant Anda sebelum barang diserahkan.",
      "Bila ada karyawan yang bertugas, beri mereka cara untuk melihat pembayaran masuk tanpa memegang akses ke seluruh rekening."
    ],
    "baca": [
      "/artikel/mengenali-bukti-transfer-palsu",
      "Cara mengenali bukti transfer palsu"
    ]
  },
  {
    "h": "Contoh: sore yang ramai di lapak minuman",
    "p": [
      "Bayangkan lapak minuman di depan sekolah saat jam pulang. Pembeli berdatangan bersamaan, uang kembalian menipis, dan penjual harus bolak-balik menukar ke warung sebelah. Dengan kode di meja, sebagian pembeli bisa membayar sendiri sementara penjual menyiapkan pesanan.",
      "Yang perlu dijaga adalah urutannya. Sebutkan total, tunggu pembayaran, periksa notifikasi, baru serahkan pesanan. Saat ramai, langkah memeriksa inilah yang paling sering terlewat."
    ]
  },
  {
    "h": "Cocokkan setiap hari",
    "p": [
      "Pembayaran digital tidak terlihat di laci, sehingga mudah terlupa saat menghitung hasil jualan. Setiap selesai berjualan, jumlahkan uang tunai dan transaksi digital secara terpisah, lalu cocokkan dengan catatan pesanan.",
      "Kalau ada selisih, telusuri hari itu juga lewat riwayat transaksi. Catatan yang rapi juga berguna saat suatu hari Anda membutuhkan gambaran pemasukan usaha, misalnya untuk merencanakan penambahan modal."
    ]
  },
  {
    "h": "Jaga kode yang dipajang",
    "p": [
      "Stiker kode di meja bisa saja ditempeli kode lain oleh orang yang berniat buruk. Periksa secara berkala, dan pastikan nama yang muncul saat dipindai adalah nama usaha Anda.",
      "Letakkan kode di tempat yang terlihat dari posisi kasir. Kebiasaan memeriksa sebentar setiap pagi jauh lebih murah daripada baru sadar setelah berhari-hari uang tidak masuk."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-14"
      intro={"Pembeli yang tidak membawa uang tunai kini hal biasa. Satu kode di meja bisa membuat transaksi tetap terjadi."}
      cover={{ src: '/images/artikel/qris-usaha.webp', alt: "Ponsel memindai kode QR" }}
      credit="Foto oleh Marielle Ursua di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
