import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pesanan-fiktif-dan-batal';
const title = "Sudah Dimasak, Pembelinya Hilang: Cara Mengurangi Pesanan Fiktif dan Batal Sepihak";
const description =
  "Cara usaha kecil mengurangi pesanan fiktif dan batal sepihak: uang muka, konfirmasi ulang, dan aturan pembatalan yang jelas.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bagi usaha makanan, kue, dan cetak, pesanan fiktif adalah kerugian yang sangat nyata. Bahan sudah terpakai, waktu sudah habis, dan barangnya sering tidak bisa dijual ke orang lain.",
      "Sebagian pelakunya iseng, sebagian lagi hanya berubah pikiran dan merasa tidak perlu mengabari. Keduanya bisa dikurangi dengan alur pemesanan yang sedikit lebih tegas."
    ]
  },
  {
    "h": "Minta uang muka",
    "p": [
      "Untuk pesanan yang dibuat khusus atau jumlahnya besar, uang muka adalah penyaring terbaik. Orang yang serius jarang keberatan membayar 30 sampai 50 persen, dan orang yang iseng biasanya berhenti di situ.",
      "Cek uang masuk di mutasi rekening atau aplikasi Anda sendiri. Tangkapan layar bukti transfer mudah dipalsukan, jadi jangan mulai bekerja hanya berdasarkan gambar."
    ],
    "baca": [
      "/artikel/mengenali-bukti-transfer-palsu",
      "Cara mengenali bukti transfer palsu"
    ]
  },
  {
    "h": "Tulis aturan batalnya",
    "p": [
      "Aturan pembatalan sebaiknya terbaca sebelum orang membayar. Cukup tiga baris: sampai kapan boleh batal penuh, kapan uang muka hangus, dan apa yang terjadi kalau Anda yang membatalkan.",
      "Aturan yang adil ke dua arah lebih mudah diterima. Kalau Anda tidak sanggup memenuhi pesanan, uang pelanggan kembali seluruhnya."
    ],
    "example": "Batal sampai H-3: DP kembali. Batal setelah bahan dibeli: DP hangus. Kalau kami yang batal: DP kembali penuh.",
    "iklan": [
      "Aturan pesan di satu halaman",
      "Pandoo Studio bisa membuatkan halaman pemesanan yang memuat harga, uang muka, dan aturan batal sebelum pembeli menghubungi Anda."
    ]
  },
  {
    "h": "Konfirmasi sehari sebelumnya",
    "p": [
      "Kirim pesan singkat sehari sebelum produksi: pesanan, jumlah, jam ambil, dan alamat. Balasan mereka memberi tahu Anda bahwa orangnya ada dan detailnya benar.",
      "Kalau tidak ada jawaban, telepon sekali. Untuk pesanan tanpa uang muka, tidak ada jawaban adalah alasan yang cukup untuk menunda belanja bahan."
    ]
  },
  {
    "h": "Simpan catatan, tahan emosi",
    "p": [
      "Catat nomor yang pernah membatalkan sepihak dan terapkan bayar penuh di muka bila mereka memesan lagi.",
      "Hindari menyebarkan nama, foto, atau nomor orang itu di media sosial. Bisa saja nomornya dipakai orang lain untuk mengerjai keduanya, dan unggahan seperti itu dapat berbalik menjadi masalah hukum bagi Anda."
    ]
  },
  {
    "h": "Kenali tanda-tandanya",
    "p": [
      "Tidak ada ciri yang pasti, tetapi beberapa hal layak membuat Anda lebih teliti: jumlah sangat besar dari nomor baru, waktu yang amat mendesak, alamat yang kabur, dan penolakan keras ketika diminta uang muka.",
      "Waspadai pula pemesan yang meminta Anda membelikan barang tambahan dari pihak lain dengan janji diganti nanti. Pola seperti itu dikenal sebagai modus penipuan terhadap usaha katering dan toko."
    ]
  },
  {
    "h": "Kalau barang sudah terlanjur jadi",
    "p": [
      "Jangan langsung menganggapnya hilang. Tawarkan kepada pelanggan tetap, kantor terdekat, atau pasang di status WhatsApp dengan harga khusus hari itu. Katakan apa adanya bahwa ada pesanan yang batal.",
      "Untuk makanan yang tidak mungkin terjual, menyalurkannya kepada tetangga atau panti selagi masih layak sering menjadi akhir yang lebih baik daripada tempat sampah. Setelah itu, perbaiki satu langkah di alur pesanan yang membuat kejadian tadi mungkin terjadi."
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
      intro={"Lima puluh boks nasi sudah tersusun rapi. Nomor yang memesannya kemarin sore kini tidak bisa dihubungi."}
      cover={{ src: '/images/artikel/pesanan-fiktif.webp', alt: "Seseorang melihat toko online di layar ponsel" }}
      credit="Foto oleh V H di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
