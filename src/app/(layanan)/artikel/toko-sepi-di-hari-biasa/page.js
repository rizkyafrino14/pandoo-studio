import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/toko-sepi-di-hari-biasa';
const title = "Ramai di Akhir Pekan tapi Sepi Selasa Siang? Manfaatkan Jam Kosong dengan Cara Ini";
const description =
  "Ide mengisi hari dan jam sepi untuk usaha kecil: paket jam tertentu, pesanan kantor, dan pekerjaan yang menyiapkan hari ramai.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Siapa pun yang pernah menjaga toko mengenal jam-jam itu. Kursi kosong, kipas berputar, dan karyawan mulai menggulir ponsel. Biaya listrik dan gaji tetap berjalan seolah-olah tempatnya penuh.",
      "Reaksi pertama biasanya memasang diskon besar. Kadang berhasil, tetapi sering kali yang terjadi adalah pelanggan akhir pekan pindah ke hari diskon dan pendapatan totalnya malah turun. Ada langkah yang sebaiknya dicoba lebih dulu."
    ]
  },
  {
    "h": "Cari tahu dulu kapan sepinya",
    "p": [
      "Perasaan sering menipu. Selama dua minggu, catat jumlah transaksi per jam. Anda mungkin menemukan bahwa masalahnya bukan hari Selasa, melainkan hanya pukul dua sampai empat sore.",
      "Perhatikan juga penyebab yang bisa dijelaskan: jam sekolah, hari pasar, perbaikan jalan, atau kantor di sekitar yang menerapkan kerja dari rumah. Jawaban yang berbeda memerlukan cara yang berbeda."
    ]
  },
  {
    "h": "Buat alasan untuk datang di jam itu",
    "p": [
      "Paket yang hanya ada di jam tertentu lebih aman daripada diskon umum. Kopi dan roti dengan harga gabungan pukul dua sampai empat, atau cuci motor plus cek rantai khusus Rabu pagi.",
      "Untuk usaha jasa, tawarkan hal yang membutuhkan waktu luang: konsultasi lebih lama, perawatan yang lebih teliti, atau sesi foto tanpa terburu-buru. Jam kosong berubah menjadi nilai tambah."
    ],
    "example": "Sore tenang di sini: kopi susu + roti bakar Rp 22.000, Senin sampai Kamis pukul 14.00–16.00."
  },
  {
    "h": "Datangi pembeli yang jadwalnya berbeda",
    "p": [
      "Kantor, sekolah, klinik, dan panitia acara memesan pada hari kerja. Siapkan satu lembar penawaran untuk pesanan dalam jumlah, lengkap dengan minimal pesanan, waktu persiapan, dan cara bayar.",
      "Antarkan sendiri ke tiga atau empat tempat di sekitar Anda. Satu pelanggan kantor yang memesan setiap Selasa dapat mengubah hari tersepi menjadi hari yang bisa diandalkan."
    ],
    "iklan": [
      "Orang mencari tempat juga di hari Selasa",
      "Banyak pembeli mengecek jam buka dan menu lewat ponsel sebelum berangkat. Pandoo Studio membantu usaha Anda tampil jelas saat dicari."
    ]
  },
  {
    "h": "Pakai jam sepi untuk menyiapkan jam ramai",
    "p": [
      "Tidak semua waktu kosong harus diisi pembeli. Jam tenang cocok untuk memotret produk, membalas ulasan, menghitung stok, membersihkan sudut yang terlewat, dan melatih karyawan.",
      "Buat daftar pekerjaan jam sepi dan tempel di dekat kasir. Karyawan tidak perlu menunggu disuruh, dan akhir pekan berikutnya berjalan lebih lancar."
    ]
  },
  {
    "h": "Uji satu hal, beri waktu",
    "p": [
      "Jalankan satu ide selama empat minggu sebelum menilai. Bandingkan bukan hanya jumlah pembeli di jam itu, tetapi juga total pendapatan seminggu, supaya Anda tahu apakah pembeli bertambah atau sekadar berpindah jam.",
      "Kalau tidak berhasil, hentikan tanpa merasa gagal. Anda baru saja mengetahui sesuatu tentang pelanggan Anda dengan biaya yang kecil."
    ],
    "baca": [
      "/artikel/daftar-usaha-di-google",
      "Cara mendaftarkan usaha di Google"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-16"
      intro={"Sewa berjalan tujuh hari seminggu. Sayangnya pembeli sering hanya datang dua."}
      cover={{ src: '/images/artikel/toko-sepi.webp', alt: "Ruang kafe yang lengang dengan meja dan kursi kayu" }}
      credit="Foto oleh JIRAN FAMILY di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
