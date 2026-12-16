import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pemasok-terlambat-kirim';
const title = "Pemasok Telat Kirim Padahal Pesanan Menumpuk? Ini yang Perlu Disiapkan";
const description =
  "Cara usaha kecil menghadapi pemasok yang terlambat: pemasok cadangan, stok pengaman, kesepakatan tertulis, dan kabar ke pelanggan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Usaha kecil sering bergantung pada satu pemasok tanpa menyadarinya. Selama kiriman lancar, itu terasa efisien. Begitu orangnya sakit, jalan banjir, atau harga di tempatnya bergejolak, seluruh jadwal ikut berhenti.",
      "Keterlambatan tidak bisa dihilangkan sama sekali. Yang bisa dilakukan adalah membuatnya tidak langsung berubah menjadi pesanan batal."
    ]
  },
  {
    "h": "Kenali barang yang menghentikan usaha",
    "p": [
      "Tidak semua bahan sama pentingnya. Kehabisan pita pembungkus itu merepotkan, sedangkan kehabisan tepung membuat toko kue tutup. Tulis tiga sampai lima barang yang tanpanya Anda tidak bisa berjualan.",
      "Untuk barang itu saja, simpan stok pengaman setara beberapa hari pemakaian dan cari satu pemasok kedua. Beli sedikit darinya sesekali supaya Anda sudah dikenal sebelum keadaan darurat."
    ],
    "example": "Tepung: pemakaian 10 kg/hari. Stok pengaman 30 kg. Pemasok kedua: toko grosir di pasar, sudah pernah dicoba."
  },
  {
    "h": "Tulis kesepakatannya",
    "p": [
      "Banyak pesanan hanya disepakati lewat telepon. Biasakan mengirim ringkasan lewat WhatsApp: barang, jumlah, harga, tanggal tiba, dan minta dijawab setuju.",
      "Tanyakan juga satu hal di awal: kalau tidak bisa memenuhi, paling lambat kapan mereka mengabari? Kabar dua hari sebelumnya jauh lebih berharga daripada permintaan maaf di hari kiriman."
    ],
    "iklan": [
      "Kabar jelas, pelanggan tenang",
      "Website usaha bisa memuat lama pengerjaan dan status pemesanan, sehingga harapan pembeli sudah tepat sejak awal. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Kalau sudah terlanjur telat",
    "p": [
      "Hubungi pelanggan sebelum mereka bertanya. Jelaskan keadaannya dengan singkat dan beri pilihan: menunggu sampai tanggal baru, mengganti dengan produk lain, atau uang kembali.",
      "Jangan menjanjikan tanggal yang Anda sendiri belum yakin. Janji kedua yang meleset merusak kepercayaan jauh lebih dalam daripada keterlambatan pertama."
    ],
    "baca": [
      "/artikel/mencatat-stok-barang",
      "Cara mencatat stok barang usaha kecil"
    ]
  },
  {
    "h": "Perhatikan polanya",
    "p": [
      "Satu kali terlambat bisa menimpa siapa saja. Tiga kali dalam dua bulan adalah informasi. Buat catatan kecil setiap kiriman: tanggal dijanjikan, tanggal tiba, dan apakah jumlah serta mutunya sesuai.",
      "Dengan catatan itu, percakapan dengan pemasok menjadi lebih mudah. Anda tidak perlu mengatakan bahwa mereka sering telat. Anda cukup menunjukkan bahwa empat dari enam kiriman terakhir mundur dua hari, lalu bertanya apa yang bisa diubah bersama."
    ]
  },
  {
    "h": "Jaga hubungan dari sisi Anda juga",
    "p": [
      "Pemasok pun punya daftar pelanggan yang mereka dahulukan ketika barang terbatas. Pelanggan yang memesan jauh hari, membayar tepat waktu, dan tidak mengubah pesanan di menit terakhir biasanya berada di urutan atas.",
      "Beri tahu mereka lebih awal bila Anda memperkirakan lonjakan, misalnya menjelang Natal atau Lebaran. Informasi sederhana itu membantu mereka menyiapkan barang, dan membuat nama Anda diingat ketika stok sedang diperebutkan."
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
      intro={"Janji ke pelanggan hari Jumat, bahan dijanjikan datang hari Rabu, dan sampai Kamis malam truknya belum juga kelihatan."}
      cover={{ src: '/images/artikel/pemasok-terlambat.webp', alt: "Kardus dan perlengkapan kemas di dalam gudang" }}
      credit="Foto oleh Guilherme Mendes di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
