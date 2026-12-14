import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mengamankan-whatsapp-usaha';
const title = "WhatsApp Usaha Bisa Dibajak, Begini Cara Mengamankannya sebelum Terlambat";
const description =
  "Cara mengamankan WhatsApp usaha dengan verifikasi dua langkah, memeriksa perangkat tertaut, menjaga kode OTP, dan memulihkan akun yang dibajak.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Coba bayangkan suatu pagi Anda membuka ponsel dan WhatsApp meminta mendaftar ulang. Tidak lama kemudian, pelanggan menelepon karena menerima pesan dari nomor Anda yang meminta transfer. Padahal Anda tidak mengirim apa pun. Gambaran ini hanya ilustrasi, tetapi pengambilalihan akun seperti itu memang bisa terjadi.",
      "Untuk usaha kecil, akibatnya tidak berhenti di satu akun. Di dalamnya ada daftar pelanggan, percakapan pesanan, dan nama baik yang dibangun sedikit demi sedikit. Kabar baiknya, sebagian besar pencegahannya gratis dan bisa selesai dalam beberapa menit."
    ]
  },
  {
    "h": "Bagaimana akun bisa diambil alih",
    "p": [
      "Saat sebuah nomor didaftarkan di ponsel baru, WhatsApp mengirim kode enam angka lewat SMS atau panggilan. Siapa pun yang memegang kode itu dapat memindahkan akun ke perangkatnya. Karena itulah penipu jarang perlu keahlian teknis yang rumit. Mereka cukup membujuk pemilik nomor agar menyebutkan kodenya.",
      "Bujukannya beragam. Ada yang mengaku salah kirim kode dan meminta tolong diteruskan, ada yang berpura-pura menjadi kurir atau panitia undian, ada pula yang menyamar sebagai petugas layanan. Ceritanya berbeda, tetapi ujungnya selalu meminta kode."
    ]
  },
  {
    "h": "Jangan pernah berikan kode verifikasi",
    "p": [
      "Aturannya sederhana: kode enam angka itu hanya untuk Anda. Tidak perlu diteruskan kepada siapa pun, termasuk kepada orang yang mengaku dari WhatsApp. Kalau tiba-tiba menerima kode padahal tidak sedang mendaftar, anggap itu peringatan bahwa ada yang mencoba memakai nomor Anda, lalu abaikan permintaan apa pun yang menyusul.",
      "Sampaikan aturan yang sama kepada karyawan atau anggota keluarga yang ikut memegang ponsel usaha. Satu orang yang lengah sudah cukup untuk membuka pintu."
    ],
    "example": "Maaf, kode apa pun yang masuk ke nomor ini tidak kami teruskan."
  },
  {
    "h": "Aktifkan verifikasi dua langkah",
    "p": [
      "Ini pengaman yang paling berguna. Dengan verifikasi dua langkah, orang yang mendapatkan kode SMS masih harus memasukkan PIN enam angka buatan Anda sebelum bisa memakai akun.",
      "Caranya, buka Setelan, pilih Akun, lalu Verifikasi dua langkah, kemudian aktifkan dan buat PIN. Nama menu bisa sedikit berbeda antar versi aplikasi. Tambahkan juga alamat email pemulihan agar PIN bisa diatur ulang bila lupa.",
      "Pilih PIN yang tidak mudah ditebak. Hindari tanggal lahir, nomor rumah, atau angka berurutan. Jangan pula menyimpannya di catatan yang dikirim lewat chat."
    ],
    "iklan": [
      "Satu nomor hilang, pelanggan tetap bisa menemukan Anda",
      "Website usaha menyimpan alamat, daftar harga, dan kontak resmi di tempat milik Anda sendiri. Pandoo Studio siap membuatkannya, konsultasi awal gratis."
    ]
  },
  {
    "h": "Periksa perangkat tertaut",
    "p": [
      "WhatsApp bisa dibuka di komputer atau perangkat tambahan. Fitur ini memudahkan, tetapi juga berisiko bila pernah dipakai di komputer warnet, laptop pinjaman, atau ponsel karyawan yang sudah tidak bekerja.",
      "Buka menu Perangkat tertaut dan lihat daftarnya. Keluarkan semua perangkat yang tidak Anda kenali atau tidak lagi dipakai. Jadikan pemeriksaan ini kebiasaan, misalnya setiap awal bulan."
    ]
  },
  {
    "h": "Waspadai tautan dan berkas",
    "p": [
      "Penipu juga mengirim berkas aplikasi yang disamarkan sebagai undangan pernikahan, resi paket, atau tagihan. Sekali dipasang, aplikasi semacam itu bisa membaca SMS dan mencuri kode. Undangan dan resi yang wajar tidak meminta Anda memasang aplikasi.",
      "Pasang aplikasi hanya dari toko resmi, perbarui sistem ponsel secara berkala, dan kunci layar dengan PIN atau sidik jari. Ponsel usaha yang tergeletak tanpa kunci sama rawannya dengan laci kasir yang terbuka."
    ]
  },
  {
    "h": "Kalau akun sudah diambil alih",
    "p": [
      "Segera daftarkan ulang nomor Anda di WhatsApp dan masukkan kode yang dikirim lewat SMS. Langkah ini umumnya akan mengeluarkan perangkat lain. Bila diminta PIN verifikasi dua langkah yang tidak Anda buat, ikuti petunjuk di aplikasi dan hubungi dukungan resmi WhatsApp.",
      "Sambil menunggu, beri tahu pelanggan, keluarga, dan grup lewat jalur lain agar tidak ada yang mentransfer uang. Simpan bukti pesan penipu dan laporkan ke polisi. Bila ada rekening yang dipakai, laporkan juga lewat cekrekening.id."
    ],
    "baca": [
      "/artikel/mengenali-bukti-transfer-palsu",
      "Cara mengenali bukti transfer palsu"
    ]
  },
  {
    "h": "Siapkan cadangan sebelum ada masalah",
    "p": [
      "Keamanan bukan hanya mencegah, tetapi juga memastikan usaha tetap jalan bila hal buruk terjadi. Catat pesanan dan nomor pelanggan penting di tempat lain, aktifkan cadangan percakapan, dan cantumkan kontak resmi di lebih dari satu tempat.",
      "Luangkan sepuluh menit hari ini untuk mengaktifkan PIN dan memeriksa perangkat tertaut. Usaha kecil tidak membutuhkan sistem keamanan yang mahal. Yang dibutuhkan adalah beberapa kebiasaan yang benar-benar dijalankan."
    ],
    "baca": [
      "/artikel/waspada-penipuan-suara-ai",
      "Waspada penipuan dengan suara tiruan AI"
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
      intro={"Bagi banyak usaha kecil, satu nomor WhatsApp menyimpan pesanan, pelanggan, dan kepercayaan. Kehilangannya bisa menghentikan jualan."}
      cover={{ src: '/images/artikel/amankan-whatsapp.webp', alt: "Ponsel dengan logo WhatsApp di atas meja kayu" }}
      credit="Foto oleh appshunter.io di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
