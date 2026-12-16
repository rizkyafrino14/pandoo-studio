import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/hp-hilang-apa-yang-dilakukan';
const title = "HP Hilang atau Dicopet? Lakukan Ini Berurutan pada Satu Jam Pertama";
const description =
  "Langkah berurutan saat ponsel hilang: lacak dan kunci, blokir kartu SIM, amankan bank dan WhatsApp, lalu lapor polisi.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Harga ponselnya sering bukan kerugian terbesar. Nomor telepon adalah tempat kode OTP masuk, sehingga orang yang menguasainya bisa mencoba masuk ke rekening dan akun Anda.",
      "Karena itu urutan tindakannya penting. Pinjam ponsel orang yang Anda percaya, dan kerjakan dari atas."
    ]
  },
  {
    "h": "Kunci dari jauh",
    "p": [
      "Untuk Android, buka layanan Find My Device dari Google. Untuk iPhone, buka Find My di iCloud. Tandai sebagai hilang dan kunci perangkatnya.",
      "Kalau lokasinya terlihat, jangan mendatangi sendiri. Berikan informasi itu kepada polisi."
    ]
  },
  {
    "h": "Blokir kartu SIM",
    "p": [
      "Telepon layanan pelanggan operator atau datang ke gerainya, minta nomor diblokir. Setelah itu urus kartu pengganti dengan nomor yang sama, biasanya perlu KTP.",
      "Langkah ini menutup jalan bagi orang lain untuk menerima OTP atas nama Anda."
    ]
  },
  {
    "h": "Amankan uang dan akun",
    "p": [
      "Hubungi bank dan penyedia dompet digital melalui nomor resmi mereka, minta akses ponsel dan transaksi dibekukan sementara. Ganti kata sandi email utama, karena email adalah kunci untuk mereset akun lain.",
      "Beri tahu keluarga dan pelanggan bahwa ponsel Anda hilang, supaya mereka tidak menuruti pesan minta uang dari nomor Anda."
    ],
    "example": "Teman-teman, HP saya hilang sore ini. Kalau ada pesan minta uang atau kode dari nomor saya, itu bukan saya.",
    "iklan": [
      "Usaha tidak boleh hilang bersama satu ponsel",
      "Website dengan kontak resmi memberi pelanggan tempat untuk mengecek kabar yang benar ketika nomor Anda bermasalah. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Lapor dan bersiap untuk lain waktu",
    "p": [
      "Buat laporan kehilangan di kantor polisi dan simpan suratnya. Waspadai orang yang menghubungi mengaku menemukan ponsel lalu meminta kata sandi atau kode apa pun.",
      "Untuk ponsel berikutnya: aktifkan kunci layar, PIN kartu SIM, pencadangan otomatis, dan verifikasi dua langkah di WhatsApp. Semuanya selesai dalam sepuluh menit."
    ],
    "baca": [
      "/artikel/mengamankan-whatsapp-usaha",
      "Cara mengamankan WhatsApp usaha"
    ]
  },
  {
    "h": "Kalau ponsel itu juga ponsel usaha",
    "p": [
      "Kabari pelanggan yang pesanannya sedang berjalan lewat nomor sementara atau media sosial usaha. Sebutkan bahwa nomor lama sedang tidak aman dan tegaskan rekening resmi Anda tidak berubah.",
      "Cek juga akun marketplace, aplikasi kasir, dan dashboard pembayaran dari perangkat lain. Keluarkan sesi yang masih aktif di ponsel yang hilang, dan periksa apakah ada rekening pencairan yang diubah."
    ]
  },
  {
    "h": "Daftar yang sebaiknya dibuat hari ini",
    "p": [
      "Saat panik, orang sulit mengingat nomor apa pun, apalagi bila semua kontak ada di ponsel yang hilang. Tulis di kertas dan simpan di rumah: dua nomor keluarga, nomor resmi bank, dan nama operator kartu SIM Anda.",
      "Simpan pula nomor IMEI ponsel, yang biasanya tercetak di kotaknya. Angka itu akan diminta ketika membuat laporan."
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
      intro={"Saku kosong, dan dalam sedetik Anda ingat apa saja yang ada di dalam ponsel itu: rekening, WhatsApp, email, foto keluarga."}
      cover={{ src: '/images/artikel/hp-hilang.webp', alt: "Ponsel hitam di atas permukaan kayu terang" }}
      credit="Foto oleh Vojtech Bruzek di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
