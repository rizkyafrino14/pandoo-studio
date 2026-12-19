import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/bpjs-kesehatan-menunggak';
const title = "BPJS Kesehatan Menunggak atau Tidak Aktif? Ini Cara Cek dan Cicil lewat Program REHAB";
const description =
  "Panduan mengaktifkan kembali BPJS Kesehatan mandiri yang menunggak: cara cek status, syarat program cicilan REHAB di Mobile JKN, dan hal yang perlu diperhatikan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Banyak orang baru mengecek status BPJS Kesehatan saat anggota keluarga sudah di depan loket rumah sakit. Padahal kalau iuran menunggak berbulan-bulan, kartu tidak bisa langsung dipakai sebelum tunggakan diselesaikan.",
      "Jangan tunggu sakit untuk membereskannya — apalagi jika tunggakan sudah menumpuk, ada program cicilan resmi tanpa bunga yang bisa dipakai."
    ]
  },
  {
    "h": "Cek status kepesertaan lebih dulu",
    "p": [
      "Anda bisa mengecek apakah kartu aktif atau menunggak lewat aplikasi Mobile JKN, layanan WhatsApp resmi PANDAWA BPJS Kesehatan, atau menghubungi Care Center 165.",
      "Jika Anda peserta mandiri (PBPU/BP) dan total tunggakan sudah cukup besar, cek apakah memenuhi syarat program REHAB."
    ]
  },
  {
    "h": "Mengenal program cicilan REHAB",
    "p": [
      "REHAB (Rencana Pembayaran Bertahap) adalah program resmi BPJS Kesehatan untuk peserta mandiri yang memiliki tunggakan iuran antara 4 sampai 24 bulan agar bisa melunasinya secara bertahap tanpa bunga.",
      "Jangka waktu cicilannya maksimal 12 bulan dalam satu siklus, dan pendaftarannya berlaku untuk satu keluarga sekaligus."
    ],
    "example": "Jika tunggakan satu keluarga menumpuk 10 bulan, Anda bisa memilih skema cicilan per bulan lewat Mobile JKN agar tidak terasa berat sekaligus."
  },
  {
    "h": "Cara daftar lewat aplikasi Mobile JKN",
    "p": [
      "Buka aplikasi Mobile JKN, pilih menu Rencana Pembayaran Bertahap (REHAB), baca syarat dan ketentuannya, lalu pilih jangka waktu cicilan yang sesuai kemampuan. Konfirmasi pendaftaran dengan kode OTP yang dikirim ke nomor terdaftar.",
      "Perlu diingat, pendaftaran REHAB umumnya dibuka sampai tanggal 28 setiap bulan berjalan (tanggal 27 khusus Februari), dan kepesertaan akan aktif kembali setelah seluruh cicilan tunggakan serta iuran bulan berjalan lunas."
    ],
    "iklan": [
      "Urusan keluarga aman, usaha pun lebih fokus",
      "Pandoo Studio membantu pemilik usaha kecil memiliki website rapi agar informasi produk dan pemesanan tetap berjalan tanpa perlu dijaga terus."
    ]
  },
  {
    "h": "Waspadai denda rawat inap setelah aktif",
    "p": [
      "Ketentuan BPJS Kesehatan juga mengatur denda pelayanan bila peserta menjalani rawat inap dalam kurun waktu tertentu setelah kartu kembali aktif dari status menunggak.",
      "Karena detail aturan dan nominal bisa diperbarui, pastikan Anda mengecek informasi terkini langsung di aplikasi Mobile JKN atau Care Center 165."
    ]
  },
  {
    "h": "Pasang autodebit atau pengingat bulanan",
    "p": [
      "Begitu tunggakan beres dan kartu aktif lagi, aktifkan autodebit rekening atau pasang pengingat tetap setiap awal bulan sebelum tanggal 10.",
      "Iuran bulanan jauh lebih ringan daripada biaya pengobatan mendadak saat kartu sedang tidak aktif."
    ],
    "sumber": [
      ["https://www.bpjs-kesehatan.go.id", "Situs Resmi BPJS Kesehatan (bpjs-kesehatan.go.id)"]
    ],
    "baca": [
      "/artikel/dana-darurat-penghasilan-tidak-tetap",
      "Cara mengumpulkan dana darurat untuk penghasilan tidak tetap"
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
      intro={"Kartu BPJS yang menunggak jangan dibiarkan makin panjang. Ada jalur cicilan resmi lewat Mobile JKN sebelum mendadak dibutuhkan."}
      cover={{ src: '/images/artikel/bpjs-rehab.webp', alt: "Stetoskop dan perlengkapan medis di meja klinik" }}
      credit="Foto oleh ernstl (CC BY-SA 2.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
