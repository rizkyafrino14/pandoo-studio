import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/jamur-dinding-dan-plafon-lembap';
const title = "Dinding Berjamur dan Cat Mengelupas? Bedakan Lembap Biasa dengan Bocor Tersembunyi";
const description =
  "Cara menangani jamur dinding dan plafon lembap: membedakan kelembapan udara dengan rembesan pipa atau atap, cara membersihkan yang aman, dan pencegahannya.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bercak hitam di sudut dinding, bau apek di kamar, dan cat yang menggelembung seperti berpasir adalah masalah klasik rumah tropis — terutama saat musim hujan.",
      "Banyak orang langsung mengecat ulang bagian yang mengelupas. Dua bulan kemudian, bercak hitam dan gelembungnya muncul lagi persis di tempat yang sama karena sumber airnya belum dicari."
    ]
  },
  {
    "h": "Cari tahu sumber basahnya lebih dulu",
    "p": [
      "Sebelum membeli cat baru, raba dan amati pola basahnya. Penanganan dinding yang lembap karena udara pengap sangat berbeda dengan dinding yang basah karena rembesan air."
    ],
    "list": [
      "Rembesan dari atap atau talang: bercak muncul di plafon atau dinding atas, dan melebar setiap kali hujan deras.",
      "Kebocoran pipa kamar mandi: bercak lembap terus basah bahkan saat kemarau, biasanya di dinding yang bersebelahan dengan kamar mandi atau keran.",
      "Naiknya air tanah (kapilaritas): cat mengelupas di bagian bawah dinding dekat lantai.",
      "Kelembapan udara (kondensasi): bintik jamur halus di sudut ruangan, belakang lemari, atau kamar tanpa jendela yang sirkulasinya minim."
    ]
  },
  {
    "h": "Bersihkan jamur dengan aman, jangan langsung ditimpa cat",
    "p": [
      "Jika sumber airnya sudah diperbaiki atau memang hanya lembap udara, bersihkan jamurnya lebih dulu. Pakai masker dan sarung tangan, lalu lap area berjamur dengan cairan pembersih antijamur atau larutan air dan pemutih pakaian secukupnya di ruangan berventilasi baik.",
      "Jangan langsung mengerok kering tanpa pelindung karena spora jamur bisa beterbangan dan mengganggu pernapasan."
    ],
    "example": "Biarkan dinding benar-benar kering beberapa hari setelah dibersihkan sebelum mengoleskan lapisan dasar anti-alkali/waterproofing dan cat akhir."
  },
  {
    "h": "Beri jarak lemari dari dinding",
    "p": [
      "Lemari kayu atau rak kardus yang menempel rapat ke dinding luar sering menjebak uap lembap di belakangnya tanpa terlihat. Beri jarak minimal lima sampai sepuluh sentimeter antara lemari dan tembok supaya udara tetap bergerak.",
      "Buka jendela atau nyalakan kipas/exhaust fan kamar mandi secara rutin agar uap air mandi dan jemuran tidak mengendap di dinding."
    ],
    "iklan": [
      "Toko bersih dan terawat bikin pelanggan percaya",
      "Kesan rapi di tempat usaha Anda akan semakin lengkap dengan tampilan online yang profesional lewat website sendiri. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Perbaiki sumber rembesan sebelum mengecat ulang",
    "p": [
      "Untuk dinding luar yang terkena tampias hujan langsung, lapisi bagian luar dengan cat pelapis anti-bocor (waterproofing) yang tahan cuaca. Mengecat bagian dalam saja hanya menahan air sebentar sebelum catnya menggelembung lagi.",
      "Kalau ada tanda rembesan di dekat stopkontak atau sakelar listrik, segera matikan MCB jalur tersebut dan minta teknisi memeriksanya."
    ],
    "baca": [
      "/artikel/atap-rumah-bocor",
      "Penanganan sementara atap bocor sebelum tukang datang"
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-20"
      intro={"Mengecat ulang dinding berjamur tanpa memutus sumber lembapnya hanya menyembunyikan masalah selama beberapa minggu."}
      cover={{ src: '/images/artikel/jamur-dinding.webp', alt: "Dinding lembap dengan cat mengelupas yang perlu diperbaiki" }}
      credit="Foto oleh Daniel Schwen (CC BY-SA 4.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
