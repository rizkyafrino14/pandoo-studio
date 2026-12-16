import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/kasir-selisih-terus';
const title = "Uang Kasir Kurang Terus Setiap Tutup Toko? Cari Dulu Bocornya di Mana";
const description =
  "Cara mencari penyebab selisih kas di toko kecil: modal awal, hitung per giliran, salah kembalian, dan aturan pembatalan transaksi.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Selisih kecil yang berulang membuat suasana toko tidak enak. Pemilik mulai curiga, karyawan merasa dituduh, dan penyebab sebenarnya tidak pernah dicari.",
      "Sebelum menyimpulkan ada yang mengambil, periksa alurnya. Banyak selisih lahir dari kebiasaan yang longgar."
    ]
  },
  {
    "h": "Mulai dari angka yang pasti",
    "p": [
      "Tetapkan modal kembalian yang sama setiap pagi dan hitung sebelum pintu dibuka. Tanpa angka awal yang pasti, angka akhir tidak berarti apa-apa.",
      "Saat tutup, rumusnya sederhana: modal awal, ditambah penjualan tunai, dikurangi pengeluaran dari laci, harus sama dengan uang di laci."
    ],
    "example": "Awal Rp 300.000 + tunai Rp 1.245.000 − beli es batu Rp 35.000 = seharusnya Rp 1.510.000."
  },
  {
    "h": "Catat setiap uang keluar",
    "p": [
      "Es batu, galon, parkir kurir, jajan darurat. Semua yang diambil dari laci ditulis saat itu juga dan notanya masuk ke laci yang sama.",
      "Satu kebiasaan ini saja sering menjelaskan sebagian besar selisih."
    ]
  },
  {
    "h": "Satu laci, satu penanggung jawab",
    "p": [
      "Kalau empat orang memegang kasir dalam sehari, tidak ada yang bisa menjelaskan selisihnya. Hitung uang setiap pergantian giliran, berdua, dan paraf hasilnya.",
      "Cara ini melindungi karyawan yang jujur sama banyaknya dengan melindungi toko."
    ],
    "iklan": [
      "Kurangi uang tunai yang berpindah",
      "Pesanan lewat website dengan pembayaran QRIS atau transfer mengurangi urusan kembalian. Pandoo Studio bisa membantu menyiapkan halamannya."
    ]
  },
  {
    "h": "Perhatikan titik rawan",
    "p": [
      "Salah kembalian pada jam ramai, transaksi QRIS yang tercatat sebagai tunai atau sebaliknya, pesanan yang dibatalkan setelah dibayar, dan potongan harga lisan yang tidak dicatat.",
      "Buat aturan: pembatalan dan diskon harus ditulis dengan alasan. Biasakan kasir menyebut uang yang diterima dan kembaliannya dengan suara jelas."
    ]
  },
  {
    "h": "Kalau polanya mengarah ke orang",
    "p": [
      "Bila setelah semua dirapikan selisih tetap muncul pada giliran tertentu, bicaralah empat mata, bawa catatannya, dan dengarkan penjelasannya dulu.",
      "Jangan mempermalukan di depan orang lain, menyebarkan foto, atau memotong upah sepihak. Untuk jumlah besar dengan bukti, tempuh jalur yang benar."
    ],
    "baca": [
      "/artikel/pisahkan-uang-usaha-dan-pribadi",
      "Cara memisahkan uang usaha dan uang pribadi"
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
      intro={"Kurang dua puluh tiga ribu. Kemarin kurang empat puluh. Tidak pernah besar, dan tidak pernah pas."}
      cover={{ src: '/images/artikel/kasir-selisih.webp', alt: "Seseorang memakai mesin kasir di toko" }}
      credit="Foto oleh Simon Kadula di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
