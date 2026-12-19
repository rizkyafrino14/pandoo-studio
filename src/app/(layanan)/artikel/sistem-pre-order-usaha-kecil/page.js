import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/sistem-pre-order-usaha-kecil';
const title = "Sistem Pre-Order (PO) agar Tidak Keteteran dan Pembeli Tidak Kecewa";
const description =
  "Cara menjalankan sistem pre-order (PO) untuk usaha kecil: menentukan kuota dan tanggal tutup, menghitung estimasi kirim realistis, dan mengabari pembeli.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Sistem pre-order atau PO menyelamatkan banyak usaha kecil dari modal tertahan dan stok terbuang. Anda baru berbelanja bahan dan memproduksi setelah pesanan benar-benar masuk.",
      "Masalahnya baru muncul ketika pesanan membeludak, jadwal kirim meleset, lalu chat pembeli menanyakan paket yang belum juga dikirim."
    ]
  },
  {
    "h": "Tetapkan tanggal tutup dan kuota",
    "p": [
      "PO yang dibuka tanpa batas waktu dan tanpa batas jumlah membuat Anda sulit merencanakan belanja bahan maupun tenaga kerja. Beri batas tutup yang jelas, misalnya tiap Rabu malam.",
      "Tambahkan juga batas kuota sesuai kemampuan produksi nyata dalam satu putaran. Lebih baik cepat menulis “kuota penuh, buka kloter berikutnya” daripada menerima semua lalu kewalahan."
    ],
    "example": "PO Batch 4: tutup Rabu pukul 20.00 atau setelah 30 paket terisi. Pengiriman hari Sabtu."
  },
  {
    "h": "Beri jarak aman pada estimasi kirim",
    "p": [
      "Jangan menghitung estimasi dari skenario paling lancar. Sisipkan cadangan satu sampai dua hari untuk mengantisipasi bahan telat datang, kemasan kurang, atau cuaca buruk saat produksi.",
      "Pembeli jauh lebih senang menerima barang sehari lebih cepat daripada menunggu dua hari lebih lambat dari janji awal."
    ]
  },
  {
    "h": "Catat pembayaran dan varian di satu daftar",
    "p": [
      "Jangan mengandalkan riwayat chat untuk mengecek siapa yang sudah lunas dan siapa yang pesan ukuran berbeda. Pindahkan setiap pesanan terkonfirmasi ke satu tabel ringkas berisi nama, varian, jumlah, status DP/lunas, dan alamat.",
      "Minta DP atau pelunasan di awal sebelum pesanan masuk daftar produksi agar tidak terjadi batal sepihak ketika bahan sudah dibeli."
    ],
    "iklan": [
      "Aturan PO jelas sejak pembeli membuka halaman",
      "Website katalog bisa menampilkan jadwal kloter, harga, dan tombol pesan WhatsApp yang langsung terisi nama produk. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Berikan kabar sebelum pembeli bertanya",
    "p": [
      "Masa tunggu adalah titik paling rawan dalam sistem PO. Kirim satu pesan singkat saat produksi dimulai dan satu lagi saat pesanan siap dikirim beserta nomor resi atau jam antar.",
      "Kalau ada kendala dan jadwal terpaksa mundur, kabari lebih dulu sebelum hari pengiriman tiba sambil memberi kepastian tanggal baru."
    ]
  },
  {
    "h": "Evaluasi setelah satu batch selesai",
    "p": [
      "Setelah pengiriman selesai, luangkan sepuluh menit untuk mencatat berapa lama waktu pengerjaan sebenarnya, bahan mana yang kurang atau berlebih, dan keluhan apa yang muncul.",
      "Catatan kecil itu membuat kloter PO berikutnya berjalan lebih tenang dan semakin terpercaya."
    ],
    "baca": [
      "/artikel/pesanan-fiktif-dan-batal",
      "Cara mengurangi pesanan fiktif dan pembatalan sepihak"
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
      intro={"PO bisa jadi cara paling aman menjaga arus kas, asalkan tanggal tutup, kuota, dan jadwal kirimnya tidak dihitung dengan asal optimis."}
      cover={{ src: '/images/artikel/sistem-po.webp', alt: "Deretan kardus kemasan rapi di atas meja kerja bersama kalender meja dan lakban" }}
      credit="Foto oleh Fresh Materials (CC BY) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
