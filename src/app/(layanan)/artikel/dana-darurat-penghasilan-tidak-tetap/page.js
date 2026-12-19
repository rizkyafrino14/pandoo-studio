import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/dana-darurat-penghasilan-tidak-tetap';
const title = "Penghasilan Tidak Tetap? Begini Cara Mengumpulkan Dana Darurat tanpa Terasa Berat";
const description =
  "Panduan menyusun dana darurat untuk pedagang kecil, pekerja lepas, dan pemilik usaha: menentukan target realistis, aturan menyisihkan, dan tempat menyimpannya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Nasihat keuangan sering menyebut angka enam sampai dua belas kali pengeluaran bulanan. Bagi pedagang atau pekerja lepas yang pemasukannya naik-turun, angka sebesar itu sering membuat orang langsung menyerah sebelum mulai.",
      "Padahal dana darurat bukan lomba mencapai angka besar sekaligus, melainkan jaring pengaman agar satu musibah kecil tidak memaksa Anda berutang."
    ]
  },
  {
    "h": "Mulai dari target tahap pertama yang dekat",
    "p": [
      "Alih-alih langsung mengejar enam bulan pengeluaran, pasang target pertama cukup satu bulan biaya hidup wajib (makan, listrik, sewa, cicilan pokok). Begitu tercapai, baru naikkan ke tiga bulan, lalu enam bulan.",
      "Target yang dekat terasa masuk akal dan memberi rasa aman nyata sejak bulan-bulan pertama."
    ],
    "example": "Kalau biaya hidup wajib Rp 3.000.000 per bulan, target tahap pertama cukup Rp 3.000.000 — bukan langsung Rp 36.000.000."
  },
  {
    "h": "Pakai sistem persentase, bukan nominal kaku",
    "p": [
      "Karena pemasukan tidak sama tiap minggu, memaksa menabung angka tetap sering macet di minggu sepi. Gunakan persentase kecil dari setiap pemasukan bersih yang masuk — misalnya 5% atau 10%.",
      "Di minggu ramai, tabungan ikut terisi lebih banyak. Di minggu sepi, Anda tetap konsisten tanpa mengorbankan kebutuhan makan."
    ]
  },
  {
    "h": "Pisahkan dari rekening belanja dan modal usaha",
    "p": [
      "Dana darurat pribadi tidak boleh bercampur dengan uang putaran dagangan maupun saldo belanja harian. Taruh di rekening terpisah yang tidak terpasang di aplikasi belanja online dan tidak dibawa kartunya di dompet.",
      "Pilih tempat yang mudah dicairkan saat darurat (tabungan terpisah atau instrumen pasar uang yang cair cepat), bukan yang nilainya naik-turun tajam."
    ],
    "iklan": [
      "Pemasukan lebih stabil dengan saluran pesanan tetap",
      "Website membantu usaha kecil terus ditemukan pelanggan baru di luar lingkaran kenalan saja. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Tentukan sejak awal apa yang boleh memakai dana ini",
    "p": [
      "Dana darurat hanya untuk kejadian mendesak dan tidak terduga: sakit, motor rusak dipakai kerja, atap bocor parah, atau bulan dagangan benar-benar sepi.",
      "Diskon gadget, liburan, atau modal tambah stok saat ramai bukan termasuk darurat — keduanya perlu pos tabungan sendiri."
    ]
  },
  {
    "h": "Isi kembali setiap kali terpakai",
    "p": [
      "Saat musibah datang dan dana darurat terpakai, jangan merasa gagal. Justru itulah gunanya dana itu ada.",
      "Begitu keadaan kembali normal, alihkan lagi sebagian pemasukan sampai pos darurat terisi kembali ke batas aman."
    ],
    "baca": [
      "/artikel/gaji-habis-sebelum-akhir-bulan",
      "Cara mengatur pos uang bulanan agar tidak habis sebelum akhir bulan"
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
      intro={"Saat pemasukan naik-turun, dana darurat justru paling dibutuhkan — dan kuncinya adalah mulai dari target kecil yang bisa dicapai."}
      cover={{ src: '/images/artikel/dana-darurat.webp', alt: "Stoples berisi uang koin tabungan di atas meja" }}
      credit="Foto oleh Daderot (Public domain) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
