import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mencari-karyawan-pertama';
const title = "Mau Rekrut Karyawan Pertama? Jangan Cuma Pasang Tulisan Lowongan";
const description =
  "Cara merekrut karyawan pertama untuk usaha kecil: menulis tugas, membuat lowongan yang jelas, wawancara, percobaan kerja, dan kesepakatan tertulis.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Merekrut orang pertama adalah langkah besar bagi usaha kecil. Ada gaji yang harus dibayar tiap bulan, ada kepercayaan yang diserahkan, dan ada waktu untuk mengajari. Karena itu, sebaiknya tidak dilakukan terburu-buru hanya karena sedang kewalahan seminggu."
    ]
  },
  {
    "h": "Hitung kemampuan membayar",
    "p": [
      "Sebelum membuka lowongan, lihat pemasukan beberapa bulan terakhir, bukan hanya minggu paling ramai. Selain upah, perhitungkan makan bila disediakan, iuran jaminan sosial, tunjangan hari raya, dan waktu Anda untuk melatih. Upah juga perlu mengikuti ketentuan yang berlaku di daerah Anda.",
      "Bila angkanya belum aman, pertimbangkan bantuan paruh waktu pada jam tersibuk atau rapikan dulu cara kerja. Kadang daftar harga yang jelas dan format pesanan yang baku sudah mengurangi banyak pekerjaan."
    ]
  },
  {
    "h": "Tulis dulu pekerjaannya",
    "p": [
      "Selama beberapa hari, catat apa saja yang Anda kerjakan. Tandai bagian yang bisa diserahkan. Dari situ terlihat apakah Anda membutuhkan penjaga toko, orang yang membalas chat, atau tenaga bantu hanya di akhir pekan."
    ]
  },
  {
    "h": "Saring lamaran dengan cara yang adil",
    "p": [
      "Ketika pesan masuk sangat banyak, tentukan dua atau tiga syarat utama lalu periksa semua lamaran dengan ukuran yang sama. Hindari menolak orang karena hal yang tidak berkaitan dengan pekerjaan. Kabari pelamar yang dipanggil beserta jam, tempat, dan apa yang perlu dibawa.",
      "Kalau ingin mengadakan percobaan kerja, jelaskan lamanya dan bayarannya sejak awal. Selama itu amati ketepatan waktu, cara berbicara dengan pembeli, dan kemauan bertanya ketika belum mengerti. Kemampuan teknis bisa diajarkan, sementara sikap biasanya lebih sulit diubah."
    ]
  },
  {
    "h": "Buat lowongan yang menjawab pertanyaan",
    "p": [
      "Cantumkan tugas harian, hari dan jam kerja, lokasi, kisaran upah, kemampuan yang benar-benar diperlukan, dan cara melamar. Lowongan yang lengkap mengurangi pesan berisi pertanyaan yang sama.",
      "Jangan memungut biaya apa pun dari pelamar, dan jangan meminta data yang belum diperlukan. Pelamar yang waspada akan curiga pada lowongan semacam itu."
    ],
    "example": "Dicari penjaga toko, Selasa sampai Minggu pukul 09.00 sampai 17.00. Tugas: melayani pembeli, membalas chat, mencatat penjualan. Kirim nama, domisili, dan pengalaman lewat WhatsApp.",
    "iklan": [
      "Pasang lowongan di rumah sendiri",
      "Halaman lowongan di website usaha membuat informasinya lengkap dan mudah dibagikan. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Wawancara dengan contoh kejadian",
    "p": [
      "Daripada bertanya apakah pelamar orangnya jujur dan rajin, berikan situasi nyata. Apa yang dilakukan bila pembeli marah karena pesanannya salah? Bagaimana bila uang di kasir selisih? Jawaban atas kejadian seperti ini lebih banyak bercerita daripada daftar sifat baik."
    ],
    "baca": [
      "/artikel/menangani-komplain-pelanggan",
      "Cara menangani komplain pelanggan"
    ]
  },
  {
    "h": "Sepakati secara tertulis",
    "p": [
      "Tuliskan tugas, jam kerja, upah dan tanggal pembayaran, hari libur, lama masa penilaian, serta cara mengakhiri kerja sama. Ketentuan ketenagakerjaan, termasuk kontrak dan jaminan sosial, punya aturan resmi. Tanyakan ke dinas tenaga kerja dan BPJS setempat agar tidak keliru."
    ]
  },
  {
    "h": "Dampingi di minggu pertama",
    "p": [
      "Siapkan daftar langkah membuka dan menutup toko, contoh balasan chat, serta daftar harga. Tunjukkan caranya, biarkan ia mencoba, lalu beri masukan. Beri akses akun seperlunya saja, dan ganti kata sandi bila kerja sama berakhir."
    ],
    "baca": [
      "/artikel/kata-sandi-akun-usaha",
      "Cara membagi akses akun dengan aman"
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
      intro={"Lowongan diunggah, pesan masuk ratusan, tetapi tidak ada yang cocok. Sering kali masalahnya dimulai dari isi lowongan itu sendiri."}
      cover={{ src: '/images/artikel/karyawan-pertama.webp', alt: "Dua perempuan berbincang di meja dengan laptop dan buku catatan" }}
      credit="Foto oleh UX Indonesia di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
