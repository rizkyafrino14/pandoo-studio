import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/modus-penipuan-file-apk';
const title = "Dapat Kiriman Undangan Nikah atau Resi Paket Bentuk APK? Jangan Diklik, Ini Bahayanya";
const description =
  "Cara mengenali modus penipuan file APK berkedok undangan, kurir, atau tagihan di WhatsApp, serta langkah darurat jika telanjur mengunduh dan memasangnya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Modusnya hampir selalu sama: pesan singkat dari nomor tidak dikenal mengaku kurir paket, panitia nikah, atau petugas bank, lalu melampirkan file yang harus dibuka untuk melihat foto atau rincian.",
      "Begitu diperhatikan, nama filenya berakhiran .apk — bukan .jpg atau .pdf. Itu bukan gambar atau dokumen, melainkan aplikasi Android yang bisa mengintip SMS dan kode OTP Anda."
    ]
  },
  {
    "h": "Kenali cirinya sebelum menyentuh file",
    "p": [
      "File foto atau undangan asli dikirim langsung sebagai gambar yang tampil pratinjaunya, atau berakhiran .pdf, .jpg, atau .png. Jika yang masuk berbentuk dokumen dengan akhiran .apk atau ukurannya mencurigakan dengan ikon aplikasi, jangan pernah diketuk.",
      "Pelaku sengaja memakai kalimat mendesak — misalnya “paket tertahan di gudang” atau “surat tilang elektronik” — agar korban panik dan langsung menginstal tanpa berpikir."
    ],
    "example": "Waspadai nama file seperti: Lihat_Foto_Paket.apk, Undangan_Resmi.pdf.apk, atau Surat_Tagihan.apk."
  },
  {
    "h": "Apa yang terjadi kalau telanjur diinstal",
    "p": [
      "Jika file APK dipasang dan diberi izin membaca SMS atau notifikasi, pelaku dapat meneruskan kode OTP m-banking, dompet digital, atau verifikasi WhatsApp ke perangkat mereka tanpa Anda sadari.",
      "Bukan hanya nomor asing: akun WhatsApp kenalan yang sudah diretas juga sering dipakai pelaku untuk menyebar file APK yang sama ke seluruh daftar kontaknya."
    ],
    "iklan": [
      "Bisnis lebih aman dengan saluran resmi yang jelas",
      "Website resmi membantu pelanggan memverifikasi nomor WhatsApp dan kanal transaksi usaha Anda yang asli. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Langkah darurat jika telanjur diklik dan terpasang",
    "p": [
      "Kalau baru sekadar terunduh tetapi belum diinstal (Anda belum menekan tombol Install/Pasang), cukup hapus filenya dari folder Download. Masalah baru muncul kalau aplikasi sudah terpasang."
    ],
    "list": [
      "Matikan data seluler dan WiFi di HP secepatnya agar aplikasi berhenti mengirim data keluar.",
      "Gunakan HP lain atau telepon resmi bank untuk memblokir sementara kartu debit/kredit dan akses mobile banking Anda.",
      "Hapus aplikasi mencurigakan tersebut lewat Pengaturan > Aplikasi (jika sulit dihapus, masuk ke Safe Mode atau bawa ke teknisi tepercaya).",
      "Ganti PIN m-banking, kata sandi email utama, dan aktifkan verifikasi dua langkah WhatsApp dari perangkat yang bersih."
    ]
  },
  {
    "h": "Biasakan cegah dari setelan HP",
    "p": [
      "Di Android, pastikan izin “Install unknown apps” (Pasang aplikasi dari sumber tidak dikenal) untuk WhatsApp dan browser dalam kondisi nonaktif.",
      "Ingatkan juga orang tua dan karyawan yang memegang HP kasir: kalau ada kerabat mengirim undangan atau resi aneh, telepon dulu orangnya sebelum membuka file apa pun."
    ],
    "baca": [
      "/artikel/mengamankan-whatsapp-usaha",
      "Cara mengamankan akun WhatsApp usaha sebelum diambil alih"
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
      intro={"Satu ketukan pada file APK palsu cukup untuk membuka pintu ke SMS OTP dan rekening Anda. Kenali tandanya sebelum terlambat."}
      cover={{ src: '/images/artikel/penipuan-apk.webp', alt: "Tangan memegang ponsel dengan pesan di layar" }}
      credit="Foto oleh Kskhh (CC BY-SA 4.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
