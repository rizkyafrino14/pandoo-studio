import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/penipuan-lowongan-dan-tugas-like';
const title = "Ditawari Kerja Paruh Waktu Like Video dan Follow Akun? Waspada Pola Penipuannya";
const description =
  "Pola penipuan lowongan kerja paruh waktu dan tugas like/subscribe berbayar: cara kerja jebakan transfer di awal dan cara mengecek keaslian lowongan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Tawarannya terdengar masuk akal untuk yang sedang mencari tambahan penghasilan: kerja dari rumah, cukup modal HP, tugasnya hanya memberi tanda suka video atau mengikuti akun tertentu, dan bayarannya langsung masuk.",
      "Yang membuat banyak orang terjebak adalah pada dua atau tiga tugas pertama, uang kecilnya benar-benar ditransfer."
    ]
  },
  {
    "h": "Mengapa di awal benar-benar dibayar",
    "p": [
      "Pembayaran Rp 15.000 sampai Rp 50.000 di awal adalah umpan untuk membuang rasa curiga. Korban diajak masuk ke grup Telegram berisi puluhan akun lain yang kompak mengirim bukti transfer masuk (padahal sebagian besar akun komplotan).",
      "Setelah korban percaya, barulah muncul “tugas peningkatan” atau “misi pesanan”: korban diminta menyetor uang lebih dulu dengan janji akan dikembalikan beserta komisi 20% hingga 30%."
    ],
    "example": "Setor awal Rp 200.000 lalu kembali Rp 250.000. Begitu setor naik ke Rp 3.000.000, akun penarik dana langsung terkunci dengan alasan salah langkah atau kurang misi berikutnya."
  },
  {
    "h": "Tanda pasti bahwa itu penipuan",
    "p": [
      "Pekerjaan nyata membayar tenaga atau hasil kerja Anda — bukan menyuruh Anda mentransfer uang untuk membuka komisi.",
      "Jika ada syarat deposit, beli paket tugas, atau top up saldo ke rekening pribadi atas nama perorangan, hampir dapat dipastikan itu penipuan."
    ],
    "list": [
      "Menghubungi tiba-tiba lewat WhatsApp atau Telegram tanpa Anda pernah melamar.",
      "Mencatut nama perusahaan besar atau marketplace terkenal tanpa email resmi perusahaan.",
      "Meminta pindah ke grup Telegram dan mendesak transfer dalam hitungan menit."
    ],
    "iklan": [
      "Kenali bisnis asli dari alamat resminya",
      "Perusahaan atau usaha tepercaya punya website, alamat, dan kontak yang konsisten untuk dicek kebenarannya. Pandoo Studio siap membantu usaha Anda tampil jelas."
    ]
  },
  {
    "h": "Cara mengecek keaslian lowongan kerja",
    "p": [
      "Buka situs resmi perusahaan yang dicatut dan cek bagian karier atau kontak resminya. Jangan percaya hanya karena foto profilnya memakai logo perusahaan tersebut.",
      "Periksa juga nomor rekening tujuan di situs cekrekening.id atau layanan pengaduan bank bila ada permintaan transfer dalam bentuk apa pun."
    ]
  },
  {
    "h": "Kalau telanjur menyetor uang",
    "p": [
      "Berhenti mentransfer lagi — berapa pun janji bahwa setoran tambahan akan mencairkan uang sebelumnya, itu hanya cara memperdalam kerugian.",
      "Simpan semua bukti chat, nama akun, nomor telepon, dan bukti transfer, lalu segera laporkan ke pihak bank pengirim, bank tujuan, dan kepolisian setempat."
    ],
    "baca": [
      "/artikel/salah-transfer-uang",
      "Langkah saat salah transfer atau tertipu transaksi rekening"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-20"
      intro={"Lowongan kerja yang asli memberi Anda gaji, bukan menyuruh Anda menyetor uang jaminan supaya tugas berikutnya cair."}
      cover={{ src: '/images/artikel/penipuan-kerja.webp', alt: "Seseorang mengetik di laptop saat mencari informasi lowongan kerja" }}
      credit="Foto oleh André Karwath aka Aka (CC BY-SA 4.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
