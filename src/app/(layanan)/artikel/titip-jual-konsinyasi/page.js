import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/titip-jual-konsinyasi';
const title = "Titip Jual ke Toko Orang: Cara Mulai agar Barang dan Uangnya Sama-Sama Kembali";
const description =
  "Panduan titip jual atau konsinyasi untuk produk UMKM: memilih toko, komisi, nota titip, dan jadwal penagihan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Titip jual adalah salah satu cara tertua bagi produsen rumahan untuk tumbuh. Anda meminjam rak dan pelanggan orang lain, toko mendapat barang dagangan tanpa keluar modal.",
      "Sistemnya berjalan baik selama dua pihak mengingat angka yang sama. Masalah hampir selalu dimulai dari kesepakatan yang hanya diucapkan."
    ]
  },
  {
    "h": "Pilih toko yang pembelinya cocok",
    "p": [
      "Camilan premium di warung dekat proyek mungkin tidak bergerak, sedangkan di toko oleh-oleh bisa habis dalam tiga hari. Berdirilah sebentar di calon toko dan lihat siapa yang berbelanja.",
      "Mulai dari tiga toko dengan jumlah kecil. Lebih baik kehabisan daripada melihat lima puluh bungkus kedaluwarsa bersamaan."
    ]
  },
  {
    "h": "Sepakati komisi dan risiko",
    "p": [
      "Ada dua cara umum: toko mengambil persentase dari harga jual, atau Anda menetapkan harga setor dan toko bebas menambah untungnya. Hitung dulu apakah Anda masih untung setelah potongan itu.",
      "Tentukan juga siapa yang menanggung barang rusak, hilang, atau kedaluwarsa, dan kapan barang yang tidak laku diambil kembali."
    ],
    "baca": [
      "/artikel/menentukan-harga-jual",
      "Cara menentukan harga jual"
    ]
  },
  {
    "h": "Selalu pakai nota titip",
    "p": [
      "Setiap kali menaruh barang, tulis tanggal, nama produk, jumlah, dan harga setor. Ditandatangani penerima, satu lembar untuk toko dan satu untuk Anda. Foto juga dengan ponsel.",
      "Saat berkunjung berikutnya, hitung sisa barang bersama-sama, terima uang untuk yang terjual, lalu buat nota baru."
    ],
    "example": "17 Des: titip 30 bungkus @ Rp 9.000. 24 Des: sisa 8, terjual 22, diterima Rp 198.000. Tambah titip 20.",
    "iklan": [
      "Calon toko akan mencari nama Anda",
      "Katalog produk di website memudahkan pemilik toko melihat produk, ukuran, dan harga setor Anda. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Tagih dengan jadwal",
    "p": [
      "Datang pada hari yang sama setiap minggu. Toko jadi terbiasa menyiapkan uangnya, dan Anda cepat tahu bila ada yang tidak beres.",
      "Kalau pembayaran tertunda dua kali berturut-turut, hentikan dulu penambahan barang sampai yang lama selesai."
    ]
  },
  {
    "h": "Kemasan harus bisa berjualan sendiri",
    "p": [
      "Di toko orang lain, Anda tidak ada di sana untuk menjelaskan. Kemasanlah yang bicara. Nama produk harus terbaca dari satu langkah, isinya terlihat, dan beratnya jelas.",
      "Cantumkan tanggal produksi atau baik digunakan sebelum, komposisi, serta nomor yang bisa dihubungi. Untuk pangan, pelajari izin yang berlaku bagi produk Anda seperti PIRT atau BPOM, karena sebagian toko akan menanyakannya."
    ]
  },
  {
    "h": "Baca data dari rak",
    "p": [
      "Setelah dua bulan, nota-nota titip itu menjadi peta. Anda bisa melihat rasa mana yang habis duluan, toko mana yang berputar cepat, dan minggu mana yang lesu.",
      "Pindahkan stok dari toko yang lambat ke toko yang cepat, dan berani menghentikan titipan yang tiga kali berturut-turut kembali utuh. Menarik diri dari satu toko dengan sopan tidak menutup kemungkinan kembali di lain waktu."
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
      intro={"Keripik buatan Anda enak, tetapi Anda tidak punya toko. Sementara di ujung jalan ada toko yang raknya dilewati ratusan orang setiap hari."}
      cover={{ src: '/images/artikel/titip-jual.webp', alt: "Aneka makanan kemasan tersusun di rak" }}
      credit="Foto oleh Estera di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
