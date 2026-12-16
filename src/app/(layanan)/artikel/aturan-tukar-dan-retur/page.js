import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/aturan-tukar-dan-retur';
const title = "Pembeli Minta Tukar atau Uang Kembali: Toko Kecil Pun Perlu Aturan Retur";
const description =
  "Cara menyusun aturan tukar dan retur untuk usaha kecil: kasus yang pasti diganti, batas waktu, bukti, dan cara menyampaikannya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Tanpa aturan tertulis, setiap permintaan retur diputuskan berdasarkan suasana hati dan seberapa keras orangnya bicara. Pelanggan yang sopan mendapat lebih sedikit daripada yang marah, dan itu tidak adil bagi siapa pun.",
      "Aturan yang baik muat di satu layar ponsel."
    ]
  },
  {
    "h": "Bedakan tiga keadaan",
    "p": [
      "Pertama, kesalahan di pihak toko: salah kirim, rusak, atau tidak sesuai keterangan. Ini diganti atau dikembalikan, dan ongkosnya Anda tanggung.",
      "Kedua, pembeli berubah pikiran atau salah ukuran. Ini boleh Anda atur, misalnya tukar saja tanpa uang kembali. Ketiga, kerusakan karena pemakaian, yang umumnya bukan tanggungan toko."
    ],
    "example": "Salah kirim atau cacat: ganti baru. Salah ukuran: tukar dalam 3 hari, label masih ada, ongkir dari pembeli. Sudah dicuci: tidak bisa ditukar."
  },
  {
    "h": "Jangan memakai aturan untuk menghindar",
    "p": [
      "Tulisan “barang yang sudah dibeli tidak dapat dikembalikan” tidak membebaskan penjual dari tanggung jawab atas barang cacat atau yang tidak sesuai. Undang-Undang Perlindungan Konsumen memberi pembeli hak atas ganti rugi.",
      "Jadi buat aturan yang membatasi retur yang tidak wajar, sambil tetap membereskan kesalahan Anda sendiri."
    ]
  },
  {
    "h": "Minta bukti yang masuk akal",
    "p": [
      "Foto barang, nota atau riwayat chat, dan untuk paket, video saat membuka bila memang sudah diberitahukan sebelumnya. Jangan membuat syaratnya begitu rumit sampai pembeli yang benar pun menyerah.",
      "Di pihak Anda, foto barang sebelum dikirim. Kebiasaan sepuluh detik itu menyelesaikan banyak perdebatan."
    ],
    "iklan": [
      "Aturan toko di tempat yang mudah dibaca",
      "Halaman kebijakan tukar dan retur di website bisa dikirim dengan satu tautan setiap kali ada yang bertanya. Pandoo Studio bisa membuatkannya."
    ]
  },
  {
    "h": "Cara menyampaikan keputusan",
    "p": [
      "Mulai dengan mengakui masalahnya, sebutkan aturannya, lalu tawarkan yang bisa Anda lakukan. Penolakan yang disertai pilihan lain jauh lebih mudah diterima.",
      "Kalau jawabannya ya, kerjakan cepat. Retur yang beres dalam dua hari sering menghasilkan pelanggan yang lebih setia daripada transaksi yang mulus."
    ]
  },
  {
    "h": "Belajar dari yang kembali",
    "p": [
      "Catat alasan setiap retur selama tiga bulan. Kalau separuhnya salah ukuran, masalahnya ada di tabel ukuran. Kalau banyak yang pecah, masalahnya di kemasan.",
      "Setiap penyebab yang dibereskan mengurangi retur berikutnya, dan itu lebih berharga daripada aturan yang semakin ketat."
    ],
    "baca": [
      "/artikel/menangani-komplain-pelanggan",
      "Cara menangani komplain pelanggan"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-18"
      intro={"Baju dibeli Sabtu, kembali hari Rabu dengan bau parfum dan permintaan uang kembali. Anda harus menjawab apa?"}
      cover={{ src: '/images/artikel/aturan-retur.webp', alt: "Pakaian tergantung di rak sebuah butik" }}
      credit="Foto oleh Polina Kuzovkova di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
