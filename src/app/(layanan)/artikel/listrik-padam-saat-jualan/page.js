import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/listrik-padam-saat-jualan';
const title = "Listrik Padam Pas Toko Ramai: Rencana Cadangan yang Sebaiknya Sudah Ada";
const description =
  "Persiapan usaha kecil menghadapi listrik padam: penerangan, pembayaran manual, penyelamatan stok dingin, dan keselamatan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Padam listrik di musim hujan bukan kejadian langka. Untuk usaha yang memakai kulkas, mesin kasir, atau peralatan masak listrik, beberapa jam tanpa aliran bisa berarti stok rusak dan pendapatan sehari hilang.",
      "Rencana cadangannya tidak perlu mahal, dan sebagian besar muat dalam satu kotak di bawah meja kasir."
    ]
  },
  {
    "h": "Isi kotak darurat",
    "p": [
      "Simpan lampu emergency atau senter yang terisi, power bank, buku nota, pulpen, dan uang kembalian. Periksa isinya sebulan sekali.",
      "Utamakan lampu baterai daripada lilin. Api terbuka di ruangan yang penuh plastik, kardus, atau tabung gas mudah berubah menjadi kebakaran."
    ]
  },
  {
    "h": "Tetap bisa menerima pembayaran",
    "p": [
      "Siapkan daftar harga cetak supaya kasir tidak bergantung pada aplikasi. Catat penjualan di buku, lalu pindahkan ke sistem setelah listrik menyala.",
      "Kalau menerima QRIS dan sinyal terganggu, jangan menyerahkan barang sebelum pembayaran terlihat masuk di aplikasi Anda."
    ],
    "example": "Mohon maaf, listrik sedang padam. Kami tetap melayani menu tanpa blender, pembayaran tunai atau QRIS bila sinyal ada.",
    "iklan": [
      "Kabari pelanggan dari mana saja",
      "Jam buka dan tombol WhatsApp di website membuat pelanggan tetap bisa bertanya sebelum berangkat. Pandoo Studio bisa menyiapkannya."
    ]
  },
  {
    "h": "Selamatkan stok dingin",
    "p": [
      "Jangan buka tutup kulkas dan freezer. Pintu yang tetap tertutup menahan dingin jauh lebih lama. Bila padam berkepanjangan, pindahkan bahan yang paling mudah rusak ke boks berisi es.",
      "Makanan yang sudah tidak dingin selama berjam-jam, berubah bau, atau berlendir jangan dijual. Kerugian bahan lebih ringan daripada pembeli yang keracunan."
    ]
  },
  {
    "h": "Kalau memakai genset",
    "p": [
      "Genset hanya boleh dinyalakan di luar ruangan, jauh dari pintu dan jendela. Gas buangnya mengandung karbon monoksida yang tidak berbau dan dapat mematikan.",
      "Sambungan ke instalasi bangunan harus dipasang oleh teknisi. Setelah listrik kembali, nyalakan peralatan satu per satu untuk menghindari lonjakan beban."
    ],
    "baca": [
      "/artikel/jualan-di-musim-hujan",
      "Persiapan jualan di musim hujan"
    ]
  },
  {
    "h": "Siapkan peran untuk karyawan",
    "p": [
      "Dalam gelap, orang cenderung melakukan hal yang sama bersamaan atau tidak melakukan apa-apa. Sepakati dari sekarang: siapa menyalakan lampu darurat, siapa menenangkan pembeli, siapa mematikan peralatan masak, dan siapa menjaga uang.",
      "Kompor gas yang sedang menyala perlu mendapat perhatian pertama bila ruangan gelap dan ramai. Pastikan jalur ke pintu keluar tidak terhalang kursi atau kardus."
    ]
  },
  {
    "h": "Setelah lampu menyala lagi",
    "p": [
      "Periksa isi kulkas, cocokkan catatan penjualan manual dengan uang di laci dan notifikasi pembayaran, lalu lihat apakah ada pesanan yang tertinggal.",
      "Kalau padam sering terjadi di tempat Anda, catat tanggal dan lamanya. Catatan itu membantu memutuskan apakah UPS kecil untuk kasir, tambahan boks pendingin, atau perubahan jam produksi memang layak dibiayai."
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
      intro={"Antrean delapan orang, blender berhenti di tengah putaran, dan seluruh ruangan gelap. Lima menit berikutnya ditentukan oleh apa yang sudah Anda siapkan."}
      cover={{ src: '/images/artikel/listrik-padam.webp', alt: "Lilin menyala di tengah gelap" }}
      credit="Foto oleh Purwanto Widodo di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
