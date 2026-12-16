import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/atap-rumah-bocor';
const title = "Atap Bocor di Tengah Malam: Penanganan Sementara sampai Tukang Datang";
const description =
  "Langkah saat atap rumah bocor: amankan listrik, tampung air, cari sumbernya, dan persiapan bicara dengan tukang.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Kebocoran hampir selalu memilih waktu terburuk, dan memperbaikinya dengan benar harus menunggu terang dan kering. Tugas Anda malam ini lebih sederhana: mencegah kerusakannya melebar."
    ]
  },
  {
    "h": "Listrik dulu",
    "p": [
      "Lihat apakah air mengalir ke dekat lampu, stopkontak, atau kabel. Kalau iya, matikan listrik dari MCB selama bisa dijangkau dengan tangan dan lantai yang kering, dan jangan menyentuh titik yang basah.",
      "Keluar dari ruangan bila plafon tampak menggelembung besar atau melendut. Plafon yang penuh air bisa runtuh."
    ]
  },
  {
    "h": "Tampung dan pindahkan",
    "p": [
      "Taruh ember dengan kain di dasarnya supaya tidak bercipratan. Geser kasur, buku, dokumen, dan elektronik. Barang yang tidak bisa digeser ditutup plastik.",
      "Foto kebocoran dan kerusakannya. Foto itu berguna untuk tukang, pemilik kontrakan, atau asuransi bila ada."
    ],
    "example": "Kepada pemilik kontrakan: Pak, malam ini atap kamar depan bocor, ini fotonya. Listrik kamar sudah saya matikan. Bisa minta tukang besok pagi?"
  },
  {
    "h": "Jangan naik malam ini",
    "p": [
      "Genteng basah sangat licin, dan jatuh dari atap adalah kecelakaan rumah tangga yang serius. Tidak ada plafon yang sepadan dengan itu.",
      "Tunggu pagi, dan sebaiknya serahkan kepada orang yang biasa mengerjakannya."
    ],
    "iklan": [
      "Tukang langganan yang mudah dicari itu berharga",
      "Kalau Anda menjalankan jasa renovasi, website dengan foto hasil kerja membuat orang berani menelepon. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Bicara dengan tukang",
    "p": [
      "Sumber bocor sering tidak tepat di atas tetesannya, karena air bisa merambat di kayu atau rangka. Tunjukkan foto, ceritakan arah angin, dan kapan tetesan mulai.",
      "Minta perkiraan biaya bahan dan ongkos sebelum mulai. Setelah diperbaiki, bersihkan talang dan periksa lagi pada hujan besar pertama."
    ]
  },
  {
    "h": "Keringkan sampai benar-benar kering",
    "p": [
      "Setelah hujan reda, pekerjaan belum selesai. Buka jendela, nyalakan kipas bila listrik sudah dinyatakan aman, dan jemur kain serta karpet. Kasur yang basah sampai ke dalam sering sulit diselamatkan.",
      "Dinding dan plafon yang lembap berhari-hari mudah ditumbuhi jamur, yang dapat mengganggu pernapasan terutama pada anak, lansia, dan penderita asma. Jangan mengecat ulang sebelum permukaannya kering."
    ]
  },
  {
    "h": "Perawatan sebelum musim berikutnya",
    "p": [
      "Sebagian besar kebocoran memberi peringatan lebih dulu: noda cokelat di plafon, genteng yang bergeser, talang yang meluap, atau bau apak setelah hujan.",
      "Jadikan pemeriksaan atap sebagai pekerjaan rutin di musim kemarau. Membayar tukang setengah hari pada bulan Agustus hampir selalu lebih murah daripada mengganti plafon pada bulan Januari."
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
      intro={"Tik. Tik. Tik. Pukul satu pagi, suara itu datang dari langit-langit kamar dan semakin cepat."}
      cover={{ src: '/images/artikel/atap-bocor.webp', alt: "Genteng cokelat dari jarak dekat" }}
      credit="Foto oleh Peter Muscutt di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
