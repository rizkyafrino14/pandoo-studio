import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/jualan-di-musim-hujan';
const title = "Musim Hujan Datang, Pembeli Malas Keluar: Ini yang Bisa Dilakukan Pemilik Usaha";
const description =
  "Persiapan usaha kecil menghadapi musim hujan: pesan antar, lindungi stok dan listrik, atur menu, dan komunikasi dengan pelanggan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bagi banyak pedagang, Desember sampai Februari adalah bulan yang serba tanggung. Ada libur yang mendatangkan pembeli, tetapi ada hujan yang menahan mereka di rumah. Cuaca tidak bisa diatur, sedangkan cara menghadapinya bisa.",
      "Persiapan yang berguna sebagian besar murah dan bisa dikerjakan minggu ini."
    ]
  },
  {
    "h": "Amankan barang dan listrik dulu",
    "p": [
      "Naikkan stok dari lantai dengan palet atau rak, terutama beras, tepung, kemasan, dan barang elektronik. Periksa talang dan atap sebelum bocor tepat di atas etalase. Simpan nota dan dokumen penting dalam wadah tertutup, lalu foto sebagai cadangan.",
      "Jangan menyepelekan listrik. Stopkontak di dekat lantai dan kabel sambungan yang basah dapat membahayakan nyawa. Bila air masuk ke tempat usaha, matikan aliran listrik hanya jika bisa dilakukan dari tempat yang kering, dan mintalah instalasi diperiksa oleh teknisi."
    ]
  },
  {
    "h": "Sesuaikan yang dijual",
    "p": [
      "Cuaca mengubah selera. Warung makan bisa menambah menu berkuah dan minuman hangat, toko kelontong memajang payung dan jas hujan di depan, bengkel menawarkan cek rem dan ban, laundry menonjolkan layanan kering cepat.",
      "Kurangi dulu jumlah produksi untuk barang yang tidak tahan lama. Lebih baik memasak dalam dua gelombang daripada membuang separuh panci ketika hujan turun sampai malam."
    ]
  },
  {
    "h": "Buka jalan supaya pembeli tidak perlu keluar",
    "p": [
      "Kalau orang enggan datang, antarkan. Tidak harus langsung masuk aplikasi besar. Menerima pesanan lewat WhatsApp untuk radius satu atau dua kilometer sudah cukup untuk memulai.",
      "Beri perkiraan waktu yang longgar dan jangan mendesak pengantar saat hujan deras. Tidak ada pesanan yang sepadan dengan kecelakaan di jalan licin."
    ],
    "example": "Hujan ya, Kak? Soto kami bisa diantar sampai 2 km. Pesan sebelum jam 6, ongkir Rp 5.000.",
    "iklan": [
      "Terima pesanan walau jalanan basah",
      "Halaman menu dengan tombol pesan ke WhatsApp memudahkan pelanggan memesan dari rumah. Pandoo Studio bisa menyiapkannya."
    ]
  },
  {
    "h": "Beri kabar sebelum ditanya",
    "p": [
      "Saat cuaca buruk, pertanyaan pelanggan selalu sama: buka atau tidak, bisa antar atau tidak. Jawab sekali di status WhatsApp dan perbarui bila keadaan berubah. Kalau tutup, ubah juga jam buka di Google.",
      "Kabar yang jujur tentang keterlambatan jauh lebih mudah dimaafkan daripada diam selama dua jam."
    ],
    "baca": [
      "/artikel/layanan-pesan-antar-makanan",
      "Memulai layanan pesan antar makanan"
    ]
  },
  {
    "h": "Siapkan uang untuk minggu buruk",
    "p": [
      "Akan ada minggu ketika omzet turun tajam. Sisihkan sebagian pendapatan saat cuaca baik untuk menutup sewa dan gaji pada minggu seperti itu, dan tahan dulu pembelian besar yang tidak mendesak sampai musim lewat.",
      "Catat juga apa yang laku dan tidak selama hujan tahun ini. Desember depan, catatan itu akan menjadi rencana belanja Anda."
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
      intro={"Langit gelap sejak pukul tiga sore, jalan tergenang, dan dagangan yang biasanya habis masih setengah panci."}
      cover={{ src: '/images/artikel/musim-hujan.webp', alt: "Orang-orang berpayung di depan lapak saat hujan" }}
      credit="Foto oleh Joylynn Goh di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
