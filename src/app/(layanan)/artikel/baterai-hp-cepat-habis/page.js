import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/baterai-hp-cepat-habis';
const title = "Baterai HP Habis Sebelum Makan Siang? Cek Ini Sebelum ke Tukang Servis";
const description =
  "Cara mencari penyebab baterai ponsel boros, kebiasaan mengisi daya yang aman, dan tanda baterai harus segera diganti.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Baterai ponsel memang menurun seiring usia. Namun penurunan yang mendadak sering punya penyebab yang bisa ditemukan dalam lima menit, tanpa membongkar apa pun."
    ]
  },
  {
    "h": "Tanya ponselnya sendiri",
    "p": [
      "Buka Pengaturan lalu menu Baterai. Di sana ada daftar aplikasi yang paling banyak memakai daya. Cari nama yang tidak sebanding dengan seberapa sering Anda membukanya.",
      "Di iPhone ada menu Kesehatan Baterai, dan sebagian Android punya informasi serupa. Perhatikan juga apakah borosnya mulai setelah memasang aplikasi tertentu."
    ],
    "example": "Waktu layar gim 25 menit, tetapi memakai 38 persen baterai dan jalan di latar belakang seharian. Batasi atau hapus, lalu lihat besok."
  },
  {
    "h": "Layar dan sinyal",
    "p": [
      "Kecerahan penuh dan layar yang lama menyala adalah pemakan daya besar. Aktifkan kecerahan otomatis dan pendekkan waktu layar padam.",
      "Di tempat dengan sinyal lemah, ponsel bekerja keras mencari jaringan. Pakai WiFi bila ada, dan matikan hotspot yang lupa menyala."
    ]
  },
  {
    "h": "Rapikan yang berjalan diam-diam",
    "p": [
      "Batasi aktivitas latar belakang dan akses lokasi untuk aplikasi yang tidak membutuhkannya. Matikan notifikasi yang membangunkan layar puluhan kali sehari.",
      "Hindari aplikasi penghemat baterai yang menjanjikan keajaiban. Sebagian hanya menambah iklan dan beban."
    ],
    "iklan": [
      "Konter atau servis HP Anda mudah ditemukan?",
      "Daftar jasa, kisaran harga, dan lokasi di satu halaman membuat orang berani datang. Pandoo Studio membuat website untuk usaha seperti itu."
    ]
  },
  {
    "h": "Kebiasaan mengisi daya",
    "p": [
      "Pakai pengisi daya dan kabel yang layak, isi di permukaan keras, dan jangan di bawah bantal atau selimut. Panas adalah musuh baterai, termasuk dasbor mobil di siang hari.",
      "Jangan memakai ponsel yang sedang diisi dengan kabel terkelupas atau dalam keadaan basah."
    ]
  },
  {
    "h": "Kapan harus ke servis",
    "p": [
      "Baterai yang menggembung, bodi atau layar yang terangkat, bau terbakar, atau panas berlebihan adalah tanda bahaya. Berhenti memakai dan mengisinya, jangan ditekan atau ditusuk, lalu bawa ke pusat servis.",
      "Sebelum menyerahkan ponsel, cadangkan data, dan tanyakan jenis baterai pengganti, harganya, serta garansinya."
    ],
    "baca": [
      "/artikel/memori-hp-penuh",
      "Cara mengosongkan memori HP"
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
      intro={"Berangkat pukul tujuh dengan seratus persen. Pukul sebelas tinggal dua puluh dua, padahal rasanya tidak dipakai apa-apa."}
      cover={{ src: '/images/artikel/baterai-hp.webp', alt: "Ponsel hitam tersambung ke kabel pengisi daya" }}
      credit="Foto oleh Andreas Haslinger di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
