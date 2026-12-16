import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/gaji-habis-sebelum-akhir-bulan';
const title = "Gaji Selalu Habis di Tanggal 20? Coba Atur dengan Empat Amplop";
const description =
  "Cara sederhana mengatur gaji agar cukup sampai akhir bulan: bagi empat pos, jatah mingguan, dan cek pengeluaran kecil.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kadang jawabannya memang sederhana dan pahit: penghasilannya kurang untuk kebutuhan. Namun sering juga uang habis karena semua pos diambil dari satu saldo, sehingga tidak pernah jelas mana yang masih boleh dipakai.",
      "Cara amplop mengatasi yang kedua. Bisa dengan amplop sungguhan, bisa dengan fitur kantong di aplikasi bank."
    ]
  },
  {
    "h": "Bagi pada hari gajian",
    "p": [
      "Buat empat pos: tagihan tetap, kebutuhan harian, tabungan darurat, dan uang bebas. Isi semuanya pada hari gaji masuk, sebelum ada yang terpakai.",
      "Persentasenya menyesuaikan hidup Anda. Yang penting tagihan diamankan lebih dulu dan tabungan punya tempat, walaupun hanya lima puluh ribu."
    ],
    "example": "Gaji Rp 3.500.000: tagihan 1.400.000, harian 1.500.000, darurat 300.000, bebas 300.000."
  },
  {
    "h": "Pecah jatah harian menjadi mingguan",
    "p": [
      "Satu setengah juta untuk sebulan terasa banyak di minggu pertama. Tiga ratus lima puluh ribu untuk minggu ini terasa nyata.",
      "Ambil jatah setiap Senin. Kalau habis hari Jumat, Anda belajar sesuatu dengan kerugian tiga hari, bukan sepuluh."
    ]
  },
  {
    "h": "Cari kebocoran kecil",
    "p": [
      "Buka riwayat transaksi bulan lalu dan tandai pengeluaran di bawah lima puluh ribu: biaya antar, kopi, biaya admin, langganan yang lupa dimatikan. Jumlahkan.",
      "Tidak semuanya harus dihapus. Pilih dua yang paling tidak Anda rindukan."
    ],
    "iklan": [
      "Punya keahlian yang bisa jadi penghasilan tambahan?",
      "Banyak usaha sampingan dimulai dari satu halaman sederhana berisi jasa dan nomor WhatsApp. Pandoo Studio bisa membantu membuatkannya."
    ]
  },
  {
    "h": "Jangan menambal dengan utang cepat",
    "p": [
      "Ketika tanggal dua puluh terasa sempit, paylater dan pinjaman online tampak seperti jalan keluar. Biasanya itu memindahkan masalah ke bulan depan dengan tambahan bunga.",
      "Dana darurat kecil yang Anda isi sedikit demi sedikit adalah pengganti yang jauh lebih murah."
    ],
    "baca": [
      "/artikel/pisahkan-uang-usaha-dan-pribadi",
      "Cara memisahkan uang usaha dan uang pribadi"
    ]
  },
  {
    "h": "Kalau penghasilannya tidak tetap",
    "p": [
      "Bagi pedagang, pengemudi, atau pekerja lepas, tidak ada tanggal gajian yang rapi. Cara amplop tetap bisa dipakai dengan satu penyesuaian: tampung semua pemasukan di satu tempat, lalu gaji diri sendiri seminggu sekali dengan angka yang sama.",
      "Minggu yang ramai mengisi penampung, minggu yang sepi dibiayai darinya. Ambil angka gaji mingguan dari bulan yang biasa saja, bukan dari bulan terbaik Anda."
    ]
  },
  {
    "h": "Beri waktu tiga bulan",
    "p": [
      "Bulan pertama hampir pasti meleset. Akan ada pos yang terlalu kecil dan pengeluaran yang lupa dimasukkan. Itu bukan tanda caranya gagal.",
      "Sesuaikan angkanya di akhir bulan, lalu ulangi. Pada bulan ketiga, pembagiannya biasanya sudah mirip dengan hidup Anda yang sebenarnya, dan tanggal dua puluh mulai terasa seperti tanggal biasa."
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
      intro={"Tanggal satu terasa lega. Tanggal sepuluh masih aman. Tanggal dua puluh, Anda membuka aplikasi bank dan bertanya uangnya ke mana."}
      cover={{ src: '/images/artikel/gaji-habis.webp', alt: "Stoples kaca berisi koin dengan tanaman kecil" }}
      credit="Foto oleh Towfiqu barbhuiya di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
