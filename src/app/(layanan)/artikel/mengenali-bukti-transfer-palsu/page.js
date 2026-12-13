import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/mengenali-bukti-transfer-palsu';
const title = "Waspada Bukti Transfer Palsu, Pedagang Perlu Cek Ini sebelum Kirim Barang";
const description =
  "Cara memastikan pembayaran benar-benar masuk, tanda yang patut dicurigai, dan langkah kalau sudah terlanjur tertipu.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "Modus yang menyasar pedagang",
    "p": [
      "Penipu memanfaatkan kesibukan penjual. Mereka memesan, mengirim gambar bukti transfer, lalu mendesak agar barang segera dikirim. Penjual yang percaya pada gambar baru sadar ketika saldo diperiksa belakangan.",
      "Usaha kecil yang menerima pesanan lewat pesan singkat rentan karena pemeriksaan sering dilakukan sambil melayani pembeli lain."
    ]
  },
  {
    "h": "Satu aturan utama",
    "p": [
      "Jangan mengirim barang atau memulai pesanan hanya berdasarkan foto. Buka sendiri aplikasi bank atau dompet digital Anda, lalu periksa mutasi: apakah dananya sudah masuk dengan jumlah yang tepat. Pemberitahuan lewat pesan atau email juga bisa dipalsukan, jadi tetap cek dari aplikasi."
    ]
  },
  {
    "h": "Tanda yang patut dicurigai",
    "list": [
      "Pembeli terburu-buru dan marah saat diminta menunggu",
      "Jenis huruf, ukuran, atau jarak angka di gambar tidak rata",
      "Tanggal, jam, atau nama penerima tidak cocok",
      "Alasan \"transfer sedang diproses\" tetapi dana tidak kunjung masuk",
      "Mengaku kelebihan transfer dan meminta selisihnya dikembalikan",
      "Mengirim tautan atau berkas aplikasi dengan alasan bukti bayar atau resi"
    ]
  },
  {
    "h": "Jangan buka berkas sembarangan",
    "p": [
      "Ada penipu yang mengirim berkas aplikasi berkedok \"bukti transfer\" atau \"undangan\". Jangan dipasang. Bukti bayar yang wajar berupa gambar, bukan aplikasi."
    ]
  },
  {
    "h": "Jaga kode rahasia",
    "p": [
      "Penipu juga bisa mengaku sebagai petugas bank dan meminta OTP, PIN, atau kata sandi dengan alasan membuka dana yang tertahan. Jangan berikan kepada siapa pun lewat pesan atau telepon."
    ]
  },
  {
    "h": "Jawab dengan sopan tetapi tegas",
    "p": [
      "Pembeli yang jujur biasanya tidak keberatan menunggu pengecekan."
    ],
    "example": "Terima kasih, Kak. Pesanan kami proses setelah dana tercatat masuk di rekening kami ya."
  },
  {
    "h": "Kalau sudah terlanjur tertipu",
    "list": [
      "Simpan seluruh percakapan, nomor, dan gambar yang dikirim",
      "Segera hubungi bank atau penyedia dompet digital lewat kontak resmi",
      "Laporkan ke kepolisian dengan membawa bukti",
      "Laporkan rekening penipu melalui cekrekening.id",
      "Ceritakan kepada rekan sesama pedagang agar mereka waspada"
    ]
  },
  {
    "h": "Biasakan di seluruh usaha",
    "p": [
      "Kalau Anda punya karyawan, sepakati satu orang yang berhak menyatakan pembayaran sudah masuk. Catat setiap pembayaran di hari yang sama agar selisih cepat ketahuan."
    ],
    "baca": [
      "/artikel/catatan-keuangan-usaha-kecil",
      "Cara mencatat keuangan usaha kecil"
    ]
  },
  {
    "h": "Pertanyaan yang sering diajukan",
    "qa": [
      [
        "Apakah pembayaran QRIS juga perlu dicek?",
        "Perlu. Periksa notifikasi atau riwayat transaksi di aplikasi merchant Anda, bukan layar ponsel pembeli."
      ],
      [
        "Bagaimana kalau bank sedang gangguan?",
        "Tunda pengiriman sampai dana terlihat, atau minta pembayaran dengan cara lain yang bisa Anda verifikasi."
      ],
      [
        "Apakah uang yang tertipu bisa kembali?",
        "Tidak pasti. Melapor secepatnya memberi peluang lebih baik, tetapi hasilnya tergantung kasus."
      ]
    ]
  },
  {
    "h": "Kesimpulan",
    "p": [
      "Kebiasaan memeriksa mutasi hanya butuh sebentar, sedangkan barang yang sudah terlanjur dikirim sulit ditarik kembali. Jadikan itu aturan tetap, termasuk untuk pembeli yang terlihat meyakinkan."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-13"
      intro={"Gambar bukti transfer bisa dibuat atau diubah. Sebelum barang berpindah tangan, pastikan uangnya benar-benar masuk."}
      cover={{ src: '/images/artikel/bukti-transfer.webp', alt: "Sanggar batik tempat perajin bekerja" }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
