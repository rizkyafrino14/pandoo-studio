import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/iklan-berbayar-usaha-kecil';
const title = "Mau Coba Iklan Berbayar Kecil-Kecilan? Cek Ini Dulu agar Saldo Tidak Habis Sia-Sia";
const description =
  "Panduan mencoba iklan berbayar (Instagram, TikTok, Google Ads) untuk UMKM: kapan usaha siap beriklan, anggaran uji coba, dan kesalahan umum yang bikin boncos.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Tombol “promosikan postingan” terlihat begitu menggoda. Cukup isi saldo seratus ribu, iklan langsung jalan ke ribuan layar. Masalahnya, tidak jarang saldo habis dalam dua hari tetapi pesan yang masuk hampir nol.",
      "Iklan berbayar bekerja seperti pengeras suara: ia mempercepat sesuatu yang sudah jelas, bukan menyelamatkan penawaran yang masih membingungkan."
    ]
  },
  {
    "h": "Pastikan halaman tujuannya siap",
    "p": [
      "Sebelum keluar uang untuk iklan, tanyakan satu hal: kalau orang mengklik iklan ini sekarang, ke mana ia akan mendarat? Apakah harga, foto produk, area layanan, dan tombol pesannya sudah jelas?",
      "Kalau profil masih kosong, bio tidak menyebut lokasi, atau website belum merinci cara memesan, iklan hanya membayar orang untuk datang lalu pergi lagi."
    ],
    "iklan": [
      "Siapkan halaman mendarat sebelum pasang iklan",
      "Landing page yang fokus pada satu penawaran dan tombol WhatsApp membantu klik iklan lebih mudah berubah menjadi pesan masuk. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Tentukan satu tujuan saja",
    "p": [
      "Banyak pemula mengejar banyak hal dalam satu iklan: pengikut naik, komentar ramai, sekaligus transaksi besar. Pilih satu tujuan yang paling dibutuhkan sekarang, misalnya pesan WhatsApp masuk untuk produk andalan.",
      "Pilih juga produk yang memang sudah pernah terbukti laku secara organik. Iklan tidak cocok dipakai menebak-nebak produk yang belum pernah ada pembelinya."
    ]
  },
  {
    "h": "Mulai dengan anggaran uji coba kecil",
    "p": [
      "Tetapkan batas uang yang rela dipakai belajar pada percobaan pertama. Pecah menjadi beberapa hari agar Anda bisa melihat responsnya tanpa langsung menghabiskan seluruh anggaran dalam satu malam.",
      "Persempit juga lokasi target kalau usaha Anda hanya melayani satu kota atau radius tertentu. Menjangkau seluruh Indonesia untuk layanan lokal hanya membuang biaya."
    ],
    "example": "Untuk katering di Semarang, atur target lokasi hanya di Semarang dan sekitarnya dengan anggaran uji coba Rp 50.000 per hari selama 5 hari."
  },
  {
    "h": "Catat angka sederhana yang benar-benar penting",
    "p": [
      "Jangan terpaku pada jumlah tayangan atau tanda suka. Hitung tiga angka saja: berapa biaya iklan yang keluar, berapa chat calon pembeli yang masuk, dan berapa pesanan yang benar-benar jadi.",
      "Dari sana Anda bisa menilai apakah biaya per pesanan masih masuk akal dibanding keuntungan produk."
    ]
  },
  {
    "h": "Tiga kesalahan yang paling sering terjadi",
    "p": [
      "Jika iklan pertama belum berhasil, biasanya penyebabnya ada pada hal mendasar yang mudah diperbaiki pada percobaan berikutnya."
    ],
    "list": [
      "Mengubah gambar dan target terlalu cepat sebelum iklan sempat berjalan beberapa hari.",
      "Telat membalas chat yang masuk dari iklan — calon pembeli keburu pindah ke penjual lain.",
      "Menaruh teks terlalu penuh di gambar promosi sehingga tidak terbaca di layar HP."
    ],
    "baca": [
      "/artikel/promo-tanpa-bikin-rugi",
      "Cara membuat diskon dan promo tanpa menggerus keuntungan"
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
      intro={"Iklan berbayar memang bisa mendatangkan pembeli baru, tetapi hanya bekerja baik kalau halaman tujuan dan balas chat-nya sudah siap."}
      cover={{ src: '/images/artikel/iklan-berbayar.webp', alt: "Pemilik usaha melihat laptop dan ponsel di meja kafe" }}
      credit="Foto oleh Wonderlane (CC BY) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
