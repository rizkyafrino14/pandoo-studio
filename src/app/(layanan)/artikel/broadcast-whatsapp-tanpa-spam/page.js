import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/broadcast-whatsapp-tanpa-spam';
const title = "Mau Promosi lewat Broadcast WhatsApp tanpa Diblokir Pelanggan? Ini Caranya";
const description =
  "Etika dan cara mengirim broadcast WhatsApp untuk usaha kecil: memilih penerima yang tepat, frekuensi yang wajar, dan contoh pesan singkat yang nyaman dibaca.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pelanggan yang sudah pernah membeli sebenarnya paling mudah diajak kembali. Nomor mereka sudah tersimpan, dan mereka sudah mengenal kualitas produk Anda.",
      "Sayangnya, terlalu banyak pemilik usaha mengirim pesan promosi hampir setiap hari ke semua kontak tanpa pandang bulu. Bukannya laku, nomor usaha justru dibisukan atau bahkan dilaporkan sebagai spam."
    ]
  },
  {
    "h": "Kirim hanya kepada yang pernah setuju atau bertransaksi",
    "p": [
      "Daftar penerima terbaik adalah pelanggan lama yang memang pernah memesan atau meminta dikabari saat ada produk baru. Jangan membeli daftar nomor acak dari internet karena selain mengganggu, risiko nomor diblokir WhatsApp sangat tinggi.",
      "Beri label sederhana di WhatsApp Business, misalnya “Pelanggan Katering” atau “Pembeli Kue”, supaya Anda hanya mengirim info yang relevan ke orang yang tepat."
    ]
  },
  {
    "h": "Jaga frekuensi agar tidak terasa mengganggu",
    "p": [
      "Untuk kebanyakan usaha kecil, mengirim broadcast satu kali seminggu atau dua kali sebulan sudah lebih dari cukup — terutama saat ada stok baru, menu musiman, atau jadwal PO dibuka.",
      "Kalau ada informasi harian yang sifatnya sekadar pengingat, gunakan fitur Status WhatsApp. Pelanggan yang berminat akan melihat sendiri tanpa merasa ruang chat pribadinya dipenuhi promosi."
    ]
  },
  {
    "h": "Tulis singkat dan langsung ke intinya",
    "p": [
      "Pesan panjang penuh huruf kapital dan puluhan tanda seru hampir pasti langsung dilewati. Tulis seperti Anda mengabari kenalan lama: sebutkan apa yang tersedia, harga atau penawarannya, batas waktunya, dan cara membalas.",
      "Tambahkan satu kalimat sopan di bawah bila pelanggan tidak ingin dikirimi info lagi. Justru rasa hormat seperti itu membuat mereka lebih nyaman menyimpan nomor Anda."
    ],
    "example": "“Halo Kak, PO bolu kukus gulung minggu ini sudah dibuka sampai Kamis jam 19.00. Harga Rp 45.000/loyang, kirim Sabtu pagi. Balas ‘MAU’ kalau ingin saya sisihkan ya. Jika sedang tidak berkenan menerima info PO, cukup balas ‘STOP’.”",
    "iklan": [
      "Tautkan katalog resmi di pesan broadcast",
      "Daripada mengirim sepuluh foto sekaligus yang memenuhi memori HP pelanggan, cukup kirim satu tautan website katalog Anda. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Pilih jam kirim yang sopan",
    "p": [
      "Hindari mengirim pesan promosi terlalu pagi atau larut malam. Waktu paling aman biasanya pagi menjelang jam istirahat (sekitar pukul 09.00–11.00) atau sore hari sebelum jam pulang (16.00–18.00).",
      "Setelah mengirim, pastikan Anda siap membalas dengan cepat. Tidak ada yang lebih mengecewakan daripada pelanggan membalas broadcast lalu baru dijawab keesokan harinya."
    ]
  },
  {
    "h": "Ukur dari balasan, bukan banyaknya nomor",
    "p": [
      "Mengirim ke 40 pelanggan tepat sasaran yang menghasilkan 6 pesanan jauh lebih baik daripada mengirim ke 400 nomor yang berujung blokir.",
      "Rawat daftar kontak pelanggan seperti aset usaha yang berharga: semakin jarang Anda menyalahgunakannya, semakin tinggi peluang pesan Anda dibaca."
    ],
    "baca": [
      "/artikel/pelanggan-datang-kembali",
      "Cara membuat pembeli pertama mau kembali memesan lagi"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-19"
      intro={"Broadcast WhatsApp bisa menjadi cara promosi termurah yang efektif — selama pelanggan merasa dikabari, bukan diganggu."}
      cover={{ src: '/images/artikel/broadcast-wa.webp', alt: "Tangan memegang ponsel di atas meja kedai kayu dengan cangkir kopi di sampingnya" }}
      credit="Foto oleh Shixart1985 (CC BY 2.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
