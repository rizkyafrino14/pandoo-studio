import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/rumah-ditinggal-liburan';
const title = "Rumah Kosong Ditinggal Libur Akhir Tahun: Daftar Cek Sebelum Kunci Diputar";
const description =
  "Daftar pemeriksaan rumah sebelum ditinggal liburan: listrik, gas, air, keamanan, titip tetangga, dan unggahan media sosial.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kecemasan seperti itu bisa dicegah dengan daftar yang dikerjakan setengah jam sebelum berangkat. Cetak atau simpan di ponsel, dan bagi tugasnya ke anggota keluarga."
    ]
  },
  {
    "h": "Api, listrik, dan air",
    "p": [
      "Lepaskan regulator gas. Cabut setrika, penanak nasi, pemanas air, dan alat yang tidak perlu menyala. Matikan lilin atau dupa. Tutup keran dan, bila memungkinkan, keran utama.",
      "Di musim hujan, bersihkan talang dan naikkan barang elektronik serta dokumen dari lantai."
    ],
    "example": "Jalan sekali putaran dari belakang ke depan: dapur, kamar mandi, kamar, ruang tamu, teras. Foto kompor dan setrika sebelum keluar, untuk menjawab keraguan nanti."
  },
  {
    "h": "Kulkas dan sampah",
    "p": [
      "Habiskan atau bagikan makanan yang mudah rusak. Buang semua sampah dapur. Periksa tidak ada air yang tergenang di ember atau bak, karena itu akan menjadi tempat bertelur nyamuk selama Anda pergi."
    ]
  },
  {
    "h": "Pintu dan barang berharga",
    "p": [
      "Kunci semua pintu dan jendela, termasuk yang jarang dipakai. Jangan menyimpan kunci cadangan di bawah keset atau pot. Uang, perhiasan, dan dokumen penting jangan ditinggal di tempat yang mudah ditebak.",
      "Nyalakan lampu teras dengan sensor atau pengatur waktu bila ada."
    ],
    "iklan": [
      "Usaha Anda juga libur?",
      "Pasang jadwal tutup di website dan Google supaya pelanggan tidak datang ke pintu yang terkunci. Pandoo Studio bisa membantu menyiapkannya."
    ]
  },
  {
    "h": "Titip kepada manusia",
    "p": [
      "Kabari satu tetangga dan ketua RT bahwa rumah kosong sampai tanggal sekian, beserta nomor yang bisa dihubungi. Minta paket atau barang di teras diamankan.",
      "Untuk hewan peliharaan dan tanaman, pastikan ada orang yang datang dengan jadwal yang jelas."
    ]
  },
  {
    "h": "Tahan dulu unggahannya",
    "p": [
      "Foto boarding pass dan status “dua minggu di kampung” memberi tahu orang yang salah bahwa rumah Anda kosong. Unggah liburannya setelah pulang, atau batasi ke teman dekat.",
      "Ketika pulang dan mendapati pintu rusak, jangan masuk. Menjauh, lalu hubungi polisi atau 110."
    ],
    "baca": [
      "/artikel/nyamuk-dbd-musim-hujan",
      "Mencegah DBD di musim hujan"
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
      intro={"Sudah sampai pintu tol, mobil hening, lalu seseorang di kursi belakang bertanya: setrika tadi sudah dicabut, belum?"}
      cover={{ src: '/images/artikel/rumah-liburan.webp', alt: "Kunci logam di lubang kunci" }}
      credit="Foto oleh Amol Tyagi di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
