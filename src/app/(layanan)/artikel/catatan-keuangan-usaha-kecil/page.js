import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/catatan-keuangan-usaha-kecil';
const title = "Usaha Ramai tapi Uang Tak Terlihat? Ini Cara Mencatat Keuangan yang Sederhana";
const description =
  "Memisahkan uang usaha, mencatat pemasukan dan pengeluaran harian, menghitung untung, dan memantau piutang.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "Ramai belum berarti untung",
    "p": [
      "Uang penjualan yang masuk ke laci sering langsung dipakai belanja, membayar tagihan rumah, atau jajan anak. Di akhir bulan, pemilik merasa sibuk sepanjang waktu tetapi tidak tahu hasilnya.",
      "Catatan keuangan tidak perlu rumit. Yang penting diisi rutin dan uang usaha tidak tercampur dengan uang pribadi."
    ]
  },
  {
    "h": "Pisahkan uang usaha",
    "p": [
      "Sediakan rekening, dompet digital, atau minimal kotak uang khusus usaha. Kalau mengambil untuk keperluan pribadi, catat sebagai pengambilan.",
      "Lebih baik lagi, tentukan \"gaji\" untuk diri sendiri dengan jumlah dan tanggal tetap. Dengan begitu modal tidak tergerus sedikit demi sedikit."
    ]
  },
  {
    "h": "Empat kolom sudah cukup",
    "p": [
      "Buku tulis biasa pun bisa dipakai. Siapkan empat kolom berikut:"
    ],
    "list": [
      "Tanggal",
      "Keterangan, misalnya \"beli beras 10 kg\" atau \"pesanan 20 kotak\"",
      "Uang masuk",
      "Uang keluar"
    ]
  },
  {
    "h": "Isi di hari yang sama",
    "p": [
      "Catatan yang ditunda seminggu biasanya tidak lengkap. Pilih satu waktu tetap, misalnya setelah tutup, lalu cocokkan saldo catatan dengan uang yang ada. Kalau selisih, telusuri saat itu juga."
    ]
  },
  {
    "h": "Bedakan omzet dan untung",
    "p": [
      "Omzet adalah seluruh uang dari penjualan. Untung adalah sisanya setelah dikurangi bahan, kemasan, ongkos kirim, sewa, listrik, upah, dan biaya lain."
    ],
    "example": "Contoh: omzet sebulan Rp 6.000.000, total biaya Rp 4.200.000, maka untungnya Rp 1.800.000."
  },
  {
    "h": "Hitung biaya yang sering terlupa",
    "list": [
      "Penyusutan atau perbaikan peralatan",
      "Kuota internet dan pulsa untuk melayani pembeli",
      "Biaya potongan aplikasi atau pembayaran digital",
      "Barang rusak, basi, atau tidak terjual",
      "Tenaga Anda sendiri"
    ],
    "baca": [
      "/artikel/daftar-harga-mudah-dibaca",
      "Cara membuat daftar harga yang mudah dibaca"
    ]
  },
  {
    "h": "Pantau yang belum dibayar",
    "p": [
      "Catat nama, jumlah, dan tanggal janji bayar. Ingatkan dengan sopan sehari sebelumnya.",
      "Untuk pesanan besar, minta uang muka agar modal bahan tidak seluruhnya Anda tanggung."
    ],
    "baca": [
      "/artikel/terima-pesanan-lewat-whatsapp",
      "Cara mengatur pesanan lewat WhatsApp"
    ]
  },
  {
    "h": "Luangkan waktu tiap akhir bulan",
    "p": [
      "Jumlahkan pemasukan dan pengeluaran, lalu jawab tiga pertanyaan: produk apa yang paling menghasilkan, biaya apa yang paling besar, dan berapa yang bisa disimpan untuk bulan depan. Jawabannya menjadi bahan keputusan, bukan sekadar arsip."
    ]
  },
  {
    "h": "Pertanyaan yang sering diajukan",
    "qa": [
      [
        "Lebih baik buku atau aplikasi?",
        "Pakai yang paling mungkin diisi setiap hari. Buku yang rutin diisi lebih berguna daripada aplikasi yang dibiarkan."
      ],
      [
        "Apakah usaha rumahan perlu mencatat?",
        "Ya. Justru usaha rumahan paling rawan mencampur uang dapur dengan uang jualan."
      ],
      [
        "Kapan butuh bantuan akuntan?",
        "Saat transaksi sudah banyak, mempekerjakan beberapa karyawan, mengajukan pinjaman, atau mengurus kewajiban pajak yang lebih rumit."
      ]
    ]
  },
  {
    "h": "Kesimpulan",
    "p": [
      "Mulai hari ini dengan empat kolom. Dalam sebulan, Anda sudah punya gambaran nyata tentang usaha sendiri, sesuatu yang tidak bisa didapat dari perkiraan."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-13"
      intro={"Jualan laris belum tentu untung. Tanpa catatan, pemilik usaha sulit tahu ke mana uangnya pergi."}
      cover={{ src: '/images/artikel/catatan-keuangan.webp', alt: "Toko kerajinan anyaman dengan rak berisi produk" }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
