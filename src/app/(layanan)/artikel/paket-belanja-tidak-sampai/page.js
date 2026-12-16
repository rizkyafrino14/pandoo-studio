import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/paket-belanja-tidak-sampai';
const title = "Status Paket “Terkirim” tapi Barang Tidak Ada di Rumah. Harus Bagaimana?";
const description =
  "Langkah bila paket belanja online berstatus terkirim tetapi tidak diterima: jangan selesaikan pesanan, kumpulkan bukti, dan ajukan komplain.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Sebagian kasus selesai dalam sepuluh menit karena paket dititipkan. Sebagian lagi perlu komplain resmi, dan di situ urutan langkah menentukan apakah uang Anda bisa kembali."
    ]
  },
  {
    "h": "Jangan klik pesanan selesai",
    "p": [
      "Ini yang pertama. Di banyak marketplace, menandai pesanan selesai berarti dana diteruskan ke penjual dan ruang untuk komplain menyempit.",
      "Abaikan juga permintaan siapa pun lewat chat untuk menyelesaikan pesanan dulu agar masalahnya diproses. Lihat tenggat perlindungan di halaman pesanan Anda."
    ]
  },
  {
    "h": "Cari di sekitar dulu",
    "p": [
      "Tanya orang serumah, tetangga kiri kanan, satpam, atau warung terdekat. Periksa foto bukti antar di aplikasi bila ada, karena sering terlihat pintu atau pagar mana yang difoto.",
      "Cocokkan alamat di pesanan. Nomor rumah yang tertukar satu angka lebih umum daripada yang dikira."
    ]
  },
  {
    "h": "Kumpulkan bukti dan ajukan",
    "p": [
      "Tangkap layar status pengiriman, nomor resi, detail pesanan, dan percakapan. Ajukan komplain lewat menu resmi di aplikasi, lalu hubungi penjual dan jasa kirim.",
      "Tulis kronologi yang pendek dan berurutan. Petugas yang membaca ratusan laporan akan lebih cepat membantu."
    ],
    "example": "18 Des 14.05 status terkirim. Saya di rumah, tidak ada kurir datang. Foto bukti antar menunjukkan pagar hijau, pagar saya hitam. Resi terlampir.",
    "iklan": [
      "Anda penjual? Jawab sebelum ditanya",
      "Halaman informasi pengiriman dan cara komplain di website toko membuat pembeli tidak panik saat paket bermasalah. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Waspadai pesan dari kurir palsu",
    "p": [
      "Penipu memanfaatkan orang yang sedang menunggu paket dengan mengirim file APK berjudul foto paket atau resi. Jangan pernah memasangnya, karena dapat dipakai mengambil OTP dan menguras rekening.",
      "Cek status hanya dari aplikasi atau situs resmi. Jangan membayar biaya tambahan lewat tautan yang dikirim di chat."
    ]
  },
  {
    "h": "Kalau komplain macet",
    "p": [
      "Minta nomor tiket dan naikkan ke layanan pelanggan platform. Simpan semua jawaban. Untuk sengketa yang tidak selesai, konsumen dapat mengadu ke Kementerian Perdagangan atau lembaga perlindungan konsumen.",
      "Untuk berikutnya, cantumkan patokan alamat dan nama penerima cadangan. Untuk barang mahal, pilih pengiriman yang mewajibkan tanda terima."
    ],
    "baca": [
      "/artikel/salah-transfer-uang",
      "Yang perlu dilakukan saat salah transfer"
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
      intro={"Notifikasinya ceria: paket telah diterima. Anda melihat ke teras, ke pagar, ke bawah kursi. Tidak ada apa-apa."}
      cover={{ src: '/images/artikel/paket-hilang.webp', alt: "Kardus paket di lantai dekat tanaman" }}
      credit="Foto oleh Willo Team di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
