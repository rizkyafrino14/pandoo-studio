import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/pembeli-menawar-terus';
const title = "“Bisa Kurang Lagi, Kak?” Cara Menghadapi Pembeli yang Menawar Terlalu Jauh";
const description =
  "Cara menghadapi pembeli yang menawar terlalu rendah: tahu batas bawah, tawarkan paket, dan cara menolak dengan sopan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Menawar itu bagian dari berdagang dan tidak perlu dianggap penghinaan. Yang melelahkan adalah ketika setiap percakapan dimulai dari nol, dan pemilik usaha mengalah hanya karena tidak enak.",
      "Sedikit persiapan membuat percakapan itu jauh lebih ringan."
    ]
  },
  {
    "h": "Tentukan angka terendah sebelum ditanya",
    "p": [
      "Hitung modal, waktu, dan untung minimum yang masih Anda terima. Tulis angkanya. Di bawah itu, jawabannya tidak, siapa pun yang meminta.",
      "Keputusan yang dibuat saat tenang jauh lebih baik daripada keputusan yang dibuat ketika orangnya sedang menunggu balasan."
    ],
    "baca": [
      "/artikel/menentukan-harga-jual",
      "Cara menentukan harga jual"
    ]
  },
  {
    "h": "Kurangi isi, bukan harga",
    "p": [
      "Kalau anggaran pembeli memang terbatas, tawarkan versi yang lebih kecil. Kue dengan hiasan lebih sederhana, paket foto dengan jam lebih pendek, website dengan halaman lebih sedikit.",
      "Cara ini menjaga nilai pekerjaan Anda dan tetap memberi jalan kepada orang yang ingin membeli."
    ],
    "example": "Di anggaran Rp 300.000 kami bisa buatkan yang 20 cm dengan hiasan buah. Kalau mau yang dua tingkat seperti di foto, harganya tetap Rp 550.000 ya, Kak."
  },
  {
    "h": "Tampilkan harga sebelum mereka bertanya",
    "p": [
      "Harga yang tertulis terbuka lebih jarang ditawar ekstrem daripada harga yang hanya keluar lewat chat. Orang melihat bahwa angka itu berlaku untuk semua.",
      "Cantumkan juga apa saja yang termasuk, supaya perbandingan dengan penjual lain menjadi adil."
    ],
    "iklan": [
      "Daftar harga yang bicara untuk Anda",
      "Pandoo Studio membuat halaman paket dan harga yang rapi, sehingga Anda tidak perlu menjelaskan dari awal di setiap chat."
    ]
  },
  {
    "h": "Berani melepas",
    "p": [
      "Sebagian percakapan tidak akan menjadi transaksi, dan itu tidak apa-apa. Tutup dengan ramah: terima kasih sudah bertanya, semoga dapat yang cocok.",
      "Waktu yang tidak habis untuk tawar-menawar tanpa ujung bisa dipakai melayani orang yang sejak awal menghargai pekerjaan Anda."
    ]
  },
  {
    "h": "Aturan untuk janji promosi",
    "p": [
      "Kalimat seperti “nanti saya promosikan” atau “nanti order lagi yang banyak” sering dipakai untuk menekan harga hari ini. Mungkin tulus, tetapi tidak bisa dipakai membayar bahan.",
      "Jawabannya bisa dibalik dengan ramah: harga sekarang tetap, dan potongan diberikan pada pesanan berikutnya atau ketika jumlah yang dijanjikan benar-benar dipesan. Dengan begitu janji itu hanya berbiaya bila terbukti."
    ]
  },
  {
    "h": "Sepakati secara tertulis",
    "p": [
      "Kalau akhirnya cocok, tulis hasilnya: apa yang didapat, berapa harganya, kapan selesai, dan berapa kali boleh revisi. Pembeli yang berhasil menawar jauh kadang masih meminta tambahan di tengah jalan.",
      "Ringkasan di WhatsApp yang dijawab setuju sudah cukup untuk pekerjaan kecil. Ketika ada permintaan baru, Anda tinggal menunjuk pesan itu dan menyebut harga tambahannya."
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
      intro={"Harga sudah dihitung baik-baik. Lalu masuk pesan: jasa lima ratus ribu ditawar seratus, “sekalian buat portofolio Kakak.”"}
      cover={{ src: '/images/artikel/pembeli-menawar.webp', alt: "Dua orang berjabat tangan" }}
      credit="Foto oleh Cytonn Photography di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
