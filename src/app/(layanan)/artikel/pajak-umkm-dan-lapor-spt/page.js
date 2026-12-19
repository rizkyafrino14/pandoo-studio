import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pajak-umkm-dan-lapor-spt';
const title = "Usaha Kecil Kena Pajak Berapa? Ini Aturan Omzet, Catatan, dan Lapor SPT";
const description =
  "Panduan sederhana pajak UMKM orang pribadi: batas omzet bebas pajak Rp 500 juta, tarif PPh Final 0,5%, catatan yang perlu disimpan, dan lapor SPT tahunan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Banyak pemilik usaha kecil menunda urusan pajak karena mengira setiap rupiah jualan langsung dipotong. Padahal bagi usaha perorangan, ada batas omzet bebas pajak yang cukup lega sebelum kewajiban bayar muncul.",
      "Yang lebih sering bikin repot bukan besarnya pajak, melainkan catatan omzet bulanan yang hilang saat musim lapor SPT tiba."
    ]
  },
  {
    "h": "Omzet Rp 500 juta pertama bebas pajak",
    "p": [
      "Untuk Wajib Pajak Orang Pribadi UMKM, omzet kumulatif sampai Rp 500 juta dalam satu tahun pajak tidak dikenai PPh Final alias 0%. Angkanya dihitung dari gabungan penjualan sejak Januari sampai Desember.",
      "Baru pada bulan ketika total omzet tahun berjalan melewati Rp 500 juta, kelebihannya dikenai PPh Final 0,5%. Batas skema ini berlaku sampai omzet Rp 4,8 miliar setahun."
    ],
    "example": "Kalau total omzet setahun Rp 620 juta, yang dihitung pajak hanya selisihnya: Rp 120 juta × 0,5% = Rp 600.000."
  },
  {
    "h": "Status usaha menentukan aturannya",
    "p": [
      "Ketentuan pajak bisa berbeda antara usaha perorangan, PT Perorangan, koperasi, serta badan usaha seperti CV atau PT biasa. Setelah terbitnya PP 20/2026, skema PPh Final 0,5% tetap berlaku bagi orang pribadi, PT Perorangan, dan koperasi, sedangkan CV, firma, dan PT biasa beralih ke skema pajak umum berdasarkan pembukuan.",
      "Karena aturan perpajakan dapat berubah, selalu cek ketentuan terbaru di situs resmi Direktorat Jenderal Pajak atau tanyakan langsung ke Kantor Pelayanan Pajak terdaftar."
    ],
    "iklan": [
      "Usaha rapi lebih tenang menghadapi pemeriksaan",
      "Website yang mencantumkan nama usaha, katalog, dan kontak resmi ikut memperkuat identitas bisnis Anda di internet. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Cukup catat omzet tiap bulan",
    "p": [
      "Selama masih memakai skema peredaran bruto (omzet), Anda tidak wajib menyusun laporan keuangan serumit perusahaan besar. Cukup rekap total penjualan kotor setiap bulan secara konsisten, dari kasir, transfer bank, maupun QRIS.",
      "Simpan rekap itu dalam satu buku atau lembar hitung khusus agar saat mengisi SPT tahunan Anda tidak perlu membongkar ratusan tangkapan layar."
    ]
  },
  {
    "h": "Bedakan kewajiban bayar dan kewajiban lapor",
    "p": [
      "Omzet di bawah Rp 500 juta berarti pajak yang dibayar nol, bukan berarti tidak perlu melapor. Selama Anda memiliki NPWP aktif, SPT Tahunan tetap wajib dilaporkan setiap tahun sebelum batas waktunya.",
      "Untuk wajib pajak orang pribadi, batas lapor SPT Tahunan biasanya akhir Maret. Pasang pengingat di kalender sejak Februari agar tidak terburu-buru di minggu terakhir."
    ]
  },
  {
    "h": "Mulai sebelum akhir tahun",
    "p": [
      "Kalau tahun ini catatan sempat berantakan, kumpulkan saja mutasi rekening usaha dan rekap nota sejak Januari. Hitung ulang per bulan, lalu mulai kebiasaan baru mencatat omzet di akhir setiap bulan.",
      "Kepatuhan pajak bukan soal menjadi ahli akuntansi, melainkan disiplin menyimpan satu baris angka per bulan."
    ],
    "sumber": [
      ["https://www.pajak.go.id", "Direktorat Jenderal Pajak (pajak.go.id)"]
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan sederhana untuk usaha kecil"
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
      intro={"Pajak sering terdengar menakutkan, padahal bagi banyak usaha kecil persoalannya cuma satu: catatan omzet belum rapi."}
      cover={{ src: '/images/artikel/pajak-umkm.webp', alt: "Meja kayu dengan kalkulator, nota, buku catatan, dan pulpen" }}
      credit="Foto oleh Bharath Kishore (CC BY-SA) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
