import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/website-lambat-saat-ramai';
const title = "Website Lemot atau Tumbang Saat Ramai Pengunjung? Ini Penyebab yang Sering Terjadi";
const description =
  "Penyebab website usaha lambat atau tidak bisa diakses, ukuran kecepatan yang perlu diperhatikan, dan langkah memperbaikinya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Calon pembeli jarang mau menunggu. Ketika halaman tidak segera tampil, mereka kembali ke pencarian atau ke toko lain. Pemilik usaha sering tidak menyadarinya karena di ponsel sendiri halaman itu sudah tersimpan sehingga terasa cepat."
    ]
  },
  {
    "h": "Kenali dulu gejalanya",
    "p": [
      "Lambat tidak selalu berarti hal yang sama. Kalau halaman lama muncul setiap saat, penyebabnya cenderung ada pada isi halaman yang terlalu berat. Kalau cepat di pagi hari tetapi macet saat promosi berjalan, kemungkinan server tidak sanggup melayani banyak permintaan sekaligus.",
      "Catat kapan masalah muncul, halaman mana yang terkena, pesan yang tampil, dan dari jaringan apa dibuka. Keterangan seperti itu jauh lebih membantu orang yang memperbaiki daripada sekadar kabar bahwa situsnya rusak."
    ]
  },
  {
    "h": "Gambar yang terlalu besar",
    "p": [
      "Ini penyebab yang paling sering ditemui. Foto langsung dari kamera ponsel bisa berukuran beberapa megabita, padahal di layar hanya tampil selebar telapak tangan. Perkecil ukurannya, simpan dalam format yang hemat seperti WebP, dan muat gambar di bagian bawah hanya ketika pengunjung menggulir ke sana."
    ]
  },
  {
    "h": "Siapkan diri sebelum promosi besar",
    "p": [
      "Beberapa hari sebelum iklan atau acara diskon, buka halaman tujuan dari beberapa ponsel, coba alur pemesanan sampai selesai, dan pastikan tautannya benar. Tunda perubahan besar pada situs menjelang hari ramai, karena kesalahan kecil bisa baru ketahuan ketika pengunjung sudah berdatangan.",
      "Tentukan juga siapa yang memantau dan siapa yang dihubungi bila ada gangguan. Simpan data akses domain dan hosting di tempat yang aman tetapi bisa dijangkau, supaya Anda tidak kelabakan mencari kata sandi ketika waktunya sempit."
    ]
  },
  {
    "h": "Terlalu banyak tempelan",
    "p": [
      "Animasi, video yang berputar otomatis, jendela promosi, dan berbagai skrip dari pihak lain semuanya harus diunduh dan dijalankan. Tanyakan untuk tiap tambahan: apakah ini membantu pengunjung memesan? Kalau tidak, pertimbangkan untuk melepasnya."
    ]
  },
  {
    "h": "Hosting yang kewalahan",
    "p": [
      "Situs yang menyusun halaman dan membaca basis data setiap kali dibuka memerlukan tenaga server lebih besar. Saat pengunjung datang serentak, antreannya memanjang lalu muncul pesan galat. Halaman yang isinya jarang berubah bisa dibuat statis dan disebarkan lewat jaringan pengantar konten, sehingga lebih tahan menghadapi lonjakan.",
      "Periksa juga batas paket hosting Anda, misalnya kuota lalu lintas dan sumber daya, sebelum memasang iklan besar."
    ],
    "baca": [
      "/artikel/domain-dan-hosting",
      "Beda domain dan hosting"
    ],
    "iklan": [
      "Ingin website yang ringan sejak awal?",
      "Pandoo Studio membangun website usaha yang mengutamakan kecepatan dan nyaman dibuka dari ponsel."
    ]
  },
  {
    "h": "Cara mengukurnya",
    "p": [
      "Google memakai tiga ukuran yang disebut Core Web Vitals. Konten utama sebaiknya tampil dalam 2,5 detik atau kurang, tanggapan setelah disentuh 200 milidetik atau kurang, dan pergeseran tata letak bernilai 0,1 atau kurang. Penilaiannya dilihat pada tiga perempat kunjungan.",
      "Anda dapat memeriksa halaman lewat PageSpeed Insights. Ujilah juga dengan data seluler, bukan hanya Wi-Fi kantor, dari ponsel yang belum pernah membuka situs tersebut."
    ]
  },
  {
    "h": "Siapkan rencana saat situs tidak bisa dibuka",
    "p": [
      "Pasang layanan pemantau yang mengabari bila situs mati, simpan cadangan secara teratur, dan sediakan jalur pemesanan lain seperti nomor WhatsApp yang tertera di profil media sosial. Dengan begitu penjualan tidak berhenti total selagi masalahnya diperbaiki."
    ],
    "sumber": [
      [
        "https://web.dev/articles/defining-core-web-vitals-thresholds",
        "web.dev: ambang Core Web Vitals"
      ],
      [
        "https://pagespeed.web.dev/",
        "PageSpeed Insights"
      ]
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-14"
      intro={"Promosi berhasil, orang berbondong-bondong membuka tautan, lalu halaman hanya berputar. Masalah ini bisa disiapkan sejak awal."}
      cover={{ src: '/images/artikel/website-lambat.webp', alt: "Tulisan loading dengan batang proses di dinding hitam" }}
      credit="Foto oleh Mike van den Bos di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
