import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pindah-lokasi-usaha';
const title = "Mau Pindah Lokasi Usaha? Jangan Lupa Bereskan Ini agar Pelanggan Tidak Hilang";
const description =
  "Panduan pindah ruko atau lapak usaha: menghitung biaya pindah tersembunyi, mengabari pelanggan lama, serta memperbarui alamat di Google Maps dan website.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pindah lokasi usaha sering kali kabar baik: tempat baru lebih luas, sewa lebih ringan, atau akses parkir lebih lega. Namun tidak sedikit usaha yang omzetnya justru turun beberapa bulan pertama karena pelanggan lama mengira toko tersebut sudah tutup.",
      "Pindah yang rapi bukan cuma urusan angkut barang, tetapi juga memindahkan kebiasaan pelanggan ke alamat baru."
    ]
  },
  {
    "h": "Hitung biaya di luar uang sewa",
    "p": [
      "Uang sewa tempat baru biasanya hanya sebagian dari total biaya pindah. Masukkan juga deposit, renovasi ringan, pasang listrik atau air, papan nama baru, jasa angkut, sampai cadangan modal untuk menutup sepi di bulan pertama.",
      "Kalau tempat lama butuh dikembalikan dalam kondisi rapi atau dicat ulang, masukkan juga biayanya supaya hitungan kas tidak meleset."
    ],
    "example": "Selain sewa Rp 18 juta/tahun, catat biaya sekat & cat Rp 3,5 juta, papan nama Rp 1,2 juta, angkut barang Rp 800 ribu, dan cadangan 1 bulan sepi."
  },
  {
    "h": "Kabari pelanggan sejak jauh hari",
    "p": [
      "Mulai pasang pengumuman minimal dua sampai tiga minggu sebelum pindah. Tempel kertas yang jelas di meja kasir dan pintu tempat lama, berisi tanggal tutup di alamat lama, tanggal buka di alamat baru, serta kode QR menuju peta lokasi baru.",
      "Kalau masih punya akses sebentar setelah pindah, tinggalkan penanda sementara di tempat lama agar pelanggan yang telanjur datang tidak pulang dengan tangan hampa."
    ]
  },
  {
    "h": "Perbarui semua jejak digital sekaligus",
    "p": [
      "Ini langkah yang paling sering terlupa. Segera perbarui alamat, pin peta, dan foto bagian depan toko di Profil Bisnis Google agar pengunjung tidak diarahkan ke alamat lama.",
      "Ganti juga alamat di bio Instagram, TikTok, profil WhatsApp Business, marketplace, nota digital, dan website usaha Anda pada hari yang sama."
    ],
    "iklan": [
      "Satu halaman alamat yang selalu terbaru",
      "Website memudahkan pelanggan mengecek pin Google Maps, jam buka baru, dan nomor WhatsApp aktif Anda dari mana saja. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Rencanakan hari pindah saat jam tersepi",
    "p": [
      "Pilih hari yang biasanya paling sepi untuk memindahkan peralatan utama, lalu beri satu hari penuh untuk beres-beres dan uji coba listrik, kasir, serta jaringan internet sebelum benar-benar membuka layanan.",
      "Uji coba satu hari itu mencegah pelanggan pertama datang saat toko masih berantakan atau mesin pembayaran belum terhubung."
    ]
  },
  {
    "h": "Bikin alasan kecil untuk mampir",
    "p": [
      "Di minggu pertama buka di tempat baru, kirim kabar hangat ke pelanggan lama lewat status WhatsApp atau media sosial. Tidak harus diskon besar — cukup ajakan sederhana seperti foto suasana baru, jam buka, dan kemudahan parkir.",
      "Begitu beberapa pelanggan lama berhasil datang dan meninggalkan foto atau ulasan baru di Google Maps, tempat baru Anda akan lebih cepat dikenal."
    ],
    "baca": [
      "/artikel/daftar-usaha-di-google",
      "Cara mendaftarkan dan merawat Profil Bisnis Google"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-19"
      intro={"Pindah ke tempat yang lebih cocok bisa membuat usaha naik kelas, asalkan pelanggan lama tahu ke mana harus mengikuti."}
      cover={{ src: '/images/artikel/pindah-lokasi.webp', alt: "Interior toko kecil terang dengan tumpukan kardus pindahan di lantai kayu" }}
      credit="Foto oleh Skrewtape (CC BY-SA) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
