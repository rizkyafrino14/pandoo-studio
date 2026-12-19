import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/harga-bahan-baku-naik';
const title = "Harga Bahan Baku Naik-Turun: Kapan Boleh Naikkan Harga Jual tanpa Ditinggal Pembeli";
const description =
  "Cara menyikapi kenaikan harga bahan baku bagi usaha kecil: bedakan lonjakan sesaat dan permanen, hitung ulang margin, dan cara mengabari pelanggan tetap.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Harga telur, cabai, minyak, gula, atau kain tidak pernah diam. Saat modal naik, pemilik usaha sering serba salah: menaikkan harga takut pelanggan lari, menahan harga malah bekerja tanpa sisa untung.",
      "Kuncinya adalah bereaksi berdasarkan hitungan, bukan panik saat melihat struk belanja hari ini."
    ]
  },
  {
    "h": "Bedakan lonjakan sesaat dan kenaikan tetap",
    "p": [
      "Harga bahan musiman seperti cabai atau bawang sering melonjak beberapa minggu lalu turun lagi. Untuk kondisi ini, menaikkan harga menu permanen biasanya tidak perlu, kecuali selisihnya sangat besar.",
      "Berbeda kalau harga bahan pokok atau kemasan naik berbulan-bulan. Jika keuntungan per produk mulai habis atau minus, harga jual memang harus disesuaikan."
    ]
  },
  {
    "h": "Hitung dampak ke satu porsi atau satu barang",
    "p": [
      "Jangan menebak kenaikan dari harga sekarung atau seliter. Bagi sampai ke ukuran satu porsi atau satu buah agar Anda tahu persis berapa rupiah modal yang bertambah.",
      "Sering kali kenaikan satu bahan hanya menambah Rp 400 per porsi. Angka kecil seperti ini lebih mudah diputuskan apakah perlu diserap sementara atau dinaikkan sekalian."
    ],
    "example": "Minyak goreng naik Rp 3.000 per liter. Kalau satu liter dipakai menggoreng 30 porsi, modal per porsi naik Rp 100, bukan Rp 3.000."
  },
  {
    "h": "Tiga pilihan selain menaikkan harga",
    "p": [
      "Sebelum mengganti angka di daftar harga, lihat apakah ada ruang aman untuk efisiensi tanpa mengorbankan rasa atau kualitas utama.",
      "Anda bisa mengurangi pemborosan takaran, menegosiasikan harga grosir dengan pemasok untuk bahan yang paling sering habis, atau membuat paket bundel yang margin gabungannya lebih sehat."
    ],
    "list": [
      "Jangan diam-diam menurunkan kualitas bahan inti: pelanggan setia hampir selalu menyadarinya lebih cepat dari dugaan Anda.",
      "Kalau ukuran porsi dikecilkan, beri tahu dengan jujur daripada membuat pembeli merasa tertipu."
    ],
    "iklan": [
      "Perbarui daftar harga di satu tempat",
      "Kalau punya website, Anda cukup mengubah harga sekali tanpa bingung dengan puluhan brosur dan postingan lama. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Cara mengabari pelanggan tetap",
    "p": [
      "Kalau memang harus naik, beri pengumuman singkat beberapa hari sebelumnya. Sebutkan tanggal berlakunya dan alasan singkat yang wajar tanpa terlihat mengeluh panjang.",
      "Sebagian besar pelanggan yang puas dengan produk dan pelayanan Anda biasanya tetap bertahan selama kenaikannya masuk akal dan disampaikan secara terbuka."
    ],
    "example": "“Mulai 1 Januari, harga paket nasi kotak menjadi Rp 22.000 mengikuti penyesuaian harga bahan. Terima kasih sudah terus memesan di tempat kami.”"
  },
  {
    "h": "Evaluasi setiap kuartal",
    "p": [
      "Biasakan mengecek ulang harga modal bahan utama setiap tiga bulan sekali. Dengan begitu, perubahan harga tidak menumpuk sampai memaksa Anda menaikkan tarif secara drastis sekaligus.",
      "Usaha yang sehat adalah usaha yang masih memberi ruang untuk bertumbuh, bukan sekadar bertahan ramai tanpa untung."
    ],
    "baca": [
      "/artikel/menentukan-harga-jual",
      "Cara menghitung harga jual agar untung benar-benar terlihat"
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
      intro={"Menahan harga jual memang terasa ramah, tetapi kalau modal terus naik tanpa penyesuaian, usaha justru ikut tergerus pelan-pelan."}
      cover={{ src: '/images/artikel/bahan-baku-naik.webp', alt: "Bahan masakan harian seperti telur, minyak, tepung, dan cabai di atas meja kayu bersama timbangan dapur" }}
      credit="Foto oleh EvinDC (CC BY) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
