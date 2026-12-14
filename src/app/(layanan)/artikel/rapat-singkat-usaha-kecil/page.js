import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/rapat-singkat-usaha-kecil';
const title = "Rapat Lama tapi Tak Ada Keputusan? Coba Cara Ini agar Selesai dalam 15 Menit";
const description =
  "Cara membuat rapat tim usaha kecil singkat dan menghasilkan: satu tujuan, agenda tertulis, batas waktu, dan daftar tugas.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Di banyak usaha kecil, rapat muncul setiap kali ada masalah. Stok habis, rapat. Pelanggan komplain, rapat. Penjualan turun, rapat lagi. Niatnya baik, yaitu agar semua orang tahu keadaan, tetapi sering kali obrolan melebar ke mana-mana dan keputusan justru tertunda.",
      "Waktu yang terpakai itu ada harganya. Empat orang yang duduk selama satu jam berarti empat jam kerja. Selama itu pesanan bisa tertahan, chat pelanggan belum dibalas, dan toko mungkin tidak ada yang menjaga."
    ]
  },
  {
    "h": "Kebiasaan yang membuat rapat molor",
    "p": [
      "Ada beberapa kebiasaan yang diam-diam memanjangkan pertemuan. Menunggu orang yang terlambat, misalnya, membuat yang datang tepat waktu merasa rugi dan lain kali ikut santai. Mulailah sesuai jam, lalu beri ringkasan singkat kepada yang menyusul setelah selesai.",
      "Kebiasaan lain adalah membuka obrolan dengan mencari siapa yang salah. Orang jadi sibuk membela diri dan masalahnya sendiri tidak tersentuh. Arahkan pembicaraan ke apa yang terjadi dan apa yang perlu diubah supaya tidak terulang. Ponsel juga sebaiknya disimpan, kecuali milik orang yang bertugas mencatat atau menjaga pesanan."
    ]
  },
  {
    "h": "Tanyakan dulu, perlukah rapat ini",
    "p": [
      "Tidak semua hal harus dibicarakan bersama. Kalau isinya hanya pemberitahuan, misalnya perubahan jam buka, satu pesan di grup kerja sudah cukup. Rapat lebih berguna ketika ada yang harus diputuskan dan keputusannya butuh pendapat lebih dari satu orang.",
      "Cara mengujinya sederhana: coba tulis hasil yang diharapkan dalam satu kalimat. Misalnya, menentukan menu yang akan dihentikan bulan depan. Kalau kalimat itu sulit ditulis, rapatnya kemungkinan belum siap."
    ]
  },
  {
    "h": "Contoh: warung dengan tiga karyawan",
    "p": [
      "Bayangkan sebuah warung makan yang sering kehabisan ayam goreng sebelum jam makan siang selesai. Tanpa arahan, pembahasannya bisa melebar ke harga bahan, seragam, sampai rencana membuka cabang. Dengan satu tujuan, pertanyaannya menjadi jelas: berapa potong yang harus disiapkan mulai besok.",
      "Karyawan dapur membawa catatan jumlah yang dimasak, penjaga kasir membawa perkiraan pembeli yang pulang karena kehabisan. Dalam sepuluh menit mereka sepakat menambah porsi pada hari ramai dan meninjau hasilnya Jumat. Tidak ada pidato panjang, tetapi ada sesuatu yang berubah keesokan harinya."
    ]
  },
  {
    "h": "Kirim agenda sebelum bertemu",
    "p": [
      "Agenda tidak perlu resmi. Cukup tiga baris di grup: apa yang akan diputuskan, data apa yang perlu dibawa, dan jam selesai. Orang yang datang sudah sempat berpikir, sehingga waktu bertemu tidak habis untuk mengingat-ingat kejadian."
    ],
    "example": "Rapat Senin 08.00 sampai 08.15. Putuskan: menu yang dihentikan. Bawa: catatan penjualan dua minggu terakhir."
  },
  {
    "h": "Batasi waktu dan jaga topik",
    "p": [
      "Lima belas menit cukup untuk satu atau dua keputusan kecil. Pasang pengatur waktu di ponsel agar semua orang merasa ikut menjaganya. Bila muncul topik lain yang penting, catat di kertas dan bahas di kesempatan berbeda.",
      "Berikan giliran bicara kepada orang yang paling dekat dengan masalahnya. Karyawan yang melayani pembeli setiap hari sering tahu hal yang tidak terlihat oleh pemilik. Tanyakan pendapat mereka sebelum Anda menyampaikan pendapat sendiri, supaya mereka tidak hanya mengiyakan."
    ],
    "iklan": [
      "Kurangi rapat soal hal yang itu-itu lagi",
      "Daftar menu, harga, dan jam buka yang tampil di website membuat tim dan pelanggan melihat informasi yang sama. Pandoo Studio siap membantu membuatkannya."
    ]
  },
  {
    "h": "Tutup dengan tugas, bukan kesimpulan umum",
    "p": [
      "Kalimat seperti \"kita tingkatkan pelayanan\" terdengar bagus tetapi tidak bisa dikerjakan. Ubah menjadi tugas dengan nama orang dan tenggat: Rina membalas chat yang belum terjawab sebelum pukul sepuluh, Dimas memperbarui daftar harga hari Rabu.",
      "Tulis daftar tugas itu di grup kerja segera setelah selesai. Pertemuan berikutnya dibuka dengan memeriksa daftar tersebut. Dari situ terlihat apakah rapat sebelumnya benar-benar menghasilkan sesuatu."
    ],
    "baca": [
      "/artikel/terima-pesanan-lewat-whatsapp",
      "Cara mengatur pesanan WhatsApp agar tidak terlewat"
    ]
  },
  {
    "h": "Mulai dari satu kebiasaan",
    "p": [
      "Tidak perlu mengubah semuanya sekaligus. Minggu ini coba satu hal saja, misalnya selalu menetapkan jam selesai. Setelah terbiasa, tambahkan agenda tertulis, lalu daftar tugas. Perubahan kecil yang dijalankan terus jauh lebih berguna daripada aturan panjang yang hanya bertahan dua hari."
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
      intro={"Sejam berlalu, kopi sudah habis, dan semua pulang tanpa tahu harus mengerjakan apa. Rapat seperti itu bisa dipangkas."}
      cover={{ src: '/images/artikel/rapat-singkat.webp', alt: "Empat orang berdiskusi di sekitar laptop di ruang kantor" }}
      credit="Foto oleh UX Indonesia di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
