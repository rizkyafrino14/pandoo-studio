import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/salah-transfer-uang';
const title = "Salah Transfer ke Rekening Orang Lain, Apakah Uangnya Bisa Kembali?";
const description =
  "Yang perlu dilakukan saat salah transfer: simpan bukti, hubungi bank lewat kanal resmi, dan waspadai penipuan yang mengikutinya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Uang yang salah kirim sering masih bisa kembali, tetapi bank umumnya tidak dapat menariknya begitu saja tanpa proses dan persetujuan. Karena itu kecepatan dan kelengkapan bukti sangat membantu."
    ]
  },
  {
    "h": "Simpan bukti dan hubungi bank",
    "p": [
      "Tangkap layar bukti transfer lengkap dengan tanggal, jam, jumlah, nomor tujuan, dan nomor referensi. Jangan menghapus notifikasinya.",
      "Segera hubungi bank Anda melalui telepon resmi yang tercetak di kartu atau datang ke cabang dengan KTP. Minta laporan salah transfer dibuat dan catat nomor laporannya."
    ],
    "example": "Saya salah transfer Rp 750.000 pada 17 Desember pukul 09.12 ke rekening berakhiran 4821. Nomor referensinya ini. Mohon dibuatkan laporan."
  },
  {
    "h": "Ikuti prosesnya",
    "p": [
      "Bank akan menghubungi bank atau nasabah penerima. Tanyakan dokumen apa yang dibutuhkan, berapa lama biasanya, dan ke mana Anda bisa mengecek perkembangannya.",
      "Kalau penanganannya macet, pengaduan konsumen jasa keuangan dapat disampaikan ke OJK di 157. Untuk penerima yang tahu lalu menolak mengembalikan, ada jalur hukum dan laporan polisi."
    ]
  },
  {
    "h": "Waspadai serangan kedua",
    "p": [
      "Orang yang mengeluh salah transfer di media sosial sering langsung didatangi akun yang mengaku layanan pelanggan bank. Mereka meminta OTP, PIN, atau menyuruh memasang aplikasi.",
      "Bank tidak membutuhkan PIN dan OTP Anda untuk memproses pengembalian. Jangan berikan kepada siapa pun."
    ],
    "iklan": [
      "Pelanggan Anda juga bisa salah kirim",
      "Nomor rekening dan QRIS resmi yang tercantum di website usaha mengurangi risiko pembeli mengirim ke tujuan yang keliru. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Kalau Anda yang menerima",
    "p": [
      "Uang yang nyasar ke rekening Anda bukan rezeki, dan memakainya dapat berakibat pidana. Jangan dipakai, dan laporkan ke bank Anda.",
      "Jangan mengirim balik ke nomor yang diberikan lewat chat oleh orang yang mengaku pengirim, karena itu juga modus penipuan. Biarkan bank yang memproses pengembaliannya."
    ],
    "baca": [
      "/artikel/mengenali-bukti-transfer-palsu",
      "Cara mengenali bukti transfer palsu"
    ]
  },
  {
    "h": "Kebiasaan sepuluh detik sebelum menekan kirim",
    "p": [
      "Baca nama penerima yang muncul di layar konfirmasi, lalu cocokkan tiga angka terakhir nomor rekening dengan sumber aslinya. Untuk jumlah besar ke tujuan baru, kirim dulu nominal kecil dan pastikan sampai.",
      "Simpan rekening yang sering Anda tuju sebagai daftar penerima dengan nama yang jelas. Mengetik ulang nomor setiap kali adalah sumber kesalahan yang paling mudah dihapus."
    ]
  },
  {
    "h": "Untuk usaha",
    "p": [
      "Kalau karyawan ikut membayar pemasok, buat aturan dua mata: satu orang menyiapkan transfer, satu orang memeriksa sebelum dikirim.",
      "Waspadai juga pesan yang mengabarkan rekening pemasok telah berubah. Jangan percaya pada email atau chat itu saja. Telepon pemasok di nomor yang sudah lama Anda simpan dan tanyakan langsung."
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
      intro={"Satu angka tertukar. Layar menampilkan centang hijau bertuliskan berhasil, dan nama penerimanya bukan nama yang Anda kenal."}
      cover={{ src: '/images/artikel/salah-transfer.webp', alt: "Seseorang memakai mesin ATM" }}
      credit="Foto oleh Ali Mkumbwa di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
