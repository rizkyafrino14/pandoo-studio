import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mengelola-reseller-dan-dropshipper';
const title = "Mau Buka Reseller atau Dropshipper? Atur Lima Hal Ini agar Tidak Perang Harga";
const description =
  "Panduan mengelola reseller dan dropshipper untuk usaha kecil: selisih harga grosir, aturan jualan, bahan promosi, dan cara menjaga nama baik merek.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Mengajak reseller dan dropshipper bisa memperluas jangkauan jualan tanpa membuka cabang baru. Produk Anda ikut ditawarkan oleh orang-orang yang sudah punya lingkaran pembeli sendiri.",
      "Namun tanpa aturan tertulis sejak awal, yang sering terjadi justru sebaliknya: reseller saling banting harga, stok bentrok, dan pelanggan bingung harus percaya yang mana."
    ]
  },
  {
    "h": "Hitung margin sebelum menawarkan komisi",
    "p": [
      "Pastikan harga jual eceran Anda masih memberi ruang untung untuk dua pihak: Anda sebagai pemilik produk dan reseller sebagai penjual. Kalau margin awal tipis, lebih baik perbaiki struktur biaya dulu sebelum membuka kemitraan.",
      "Bedakan harga berdasarkan komitmen: dropshipper yang tanpa stok biasanya mendapat potongan lebih kecil dibanding reseller yang membeli putus dalam jumlah tertentu."
    ],
    "example": "Harga eceran Rp 80.000. Modal produksi Rp 42.000. Reseller beli minimal 10 buah seharga Rp 64.000 (margin Rp 16.000 untuk reseller, Rp 22.000 untuk Anda)."
  },
  {
    "h": "Tetapkan batas harga jual wajar",
    "p": [
      "Tanpa panduan harga eceran, beberapa penjual akan memotong keuntungan sendiri demi cepat laku. Ujungnya, toko Anda sendiri malah terlihat mahal dan reseller lain berhenti menjual.",
      "Tulis batas harga jual yang disarankan serta aturan promo bersama supaya persaingan tetap sehat."
    ]
  },
  {
    "h": "Bedakan urusan stok dan retur dengan jelas",
    "p": [
      "Untuk dropshipper, jelaskan sejak awal jam potong pengiriman (cut-off), cara cek stok harian, dan bagaimana proses pengemasan atas nama mereka.",
      "Tuliskan pula aturan retur barang cacat atau salah kirim: siapa yang menanggung ongkos kirim pengganti dan berapa lama batas pelaporannya."
    ],
    "iklan": [
      "Satu katalog resmi memudahkan mitra menjual",
      "Reseller dan pembeli bisa mengecek foto asli, spesifikasi, dan harga eceran resmi di website Anda kapan saja. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Siapkan paket foto dan deskripsi siap pakai",
    "p": [
      "Kualitas promosi reseller ikut membawa nama usaha Anda. Sediakan folder foto produk asli yang terang, daftar ukuran/varian yang tepat, serta contoh kalimat penjelasan produk tanpa klaim berlebihan.",
      "Dengan begitu, mereka tidak perlu mengambil foto buram atau mengarang manfaat produk yang justru berisiko menimbulkan komplain."
    ]
  },
  {
    "h": "Mulai dari kelompok kecil dulu",
    "p": [
      "Tidak perlu langsung merekrut puluhan reseller dalam sebulan. Coba dulu bersama lima sampai sepuluh orang yang sudah mengenal produk Anda agar alur stok, pesan, dan pengiriman mudah diperbaiki.",
      "Kemitraan yang bertahan lama biasanya tumbuh dari komunikasi yang jelas, bukan dari janji komisi besar yang sulit dipertahankan."
    ],
    "baca": [
      "/artikel/titip-jual-konsinyasi",
      "Cara memulai titip jual (konsinyasi) ke toko orang lain"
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
      intro={"Reseller bisa membantu barang cepat habis, tetapi tanpa aturan main yang jelas justru merek Anda sendiri yang kena dampaknya."}
      cover={{ src: '/images/artikel/reseller-usaha.webp', alt: "Tangan sedang mengemas pakaian dan paket kardus rapi di meja gudang rumah" }}
      credit="Foto oleh thisisbossi (CC BY-SA) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
