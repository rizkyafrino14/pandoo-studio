import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/ikut-bazar-pertama';
const title = "Pertama Kali Ikut Bazar? Daftar Bawaan dan Hitungan Supaya Tidak Pulang Rugi";
const description =
  "Persiapan ikut bazar untuk UMKM: menghitung titik impas sewa stan, memilih produk, perlengkapan, dan menindaklanjuti pembeli.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bazar bisa menjadi cara cepat bertemu ratusan calon pelanggan. Ia juga bisa menjadi akhir pekan yang melelahkan dengan hasil yang habis untuk sewa dan bensin.",
      "Bedanya sering ditentukan seminggu sebelum acara."
    ]
  },
  {
    "h": "Hitung titik impas",
    "p": [
      "Jumlahkan sewa, transportasi, makan, upah pembantu, dan perlengkapan. Bagi dengan laba per produk. Hasilnya adalah jumlah minimal yang harus terjual.",
      "Kalau angkanya terasa tidak masuk akal untuk pengunjung acara itu, cari bazar yang lebih murah atau berbagi stan dengan usaha lain."
    ],
    "example": "Total biaya Rp 650.000, laba per cup Rp 8.000. Harus laku sekitar 82 cup dalam dua hari baru impas."
  },
  {
    "h": "Tanyakan sebelum mendaftar",
    "p": [
      "Berapa pengunjung acara sebelumnya, siapa mereka, di mana posisi stan Anda, berapa daya listrik yang tersedia, dan berapa penjual dengan produk serupa. Minta juga aturan bila acara batal karena hujan.",
      "Kalau bisa, bicara dengan satu penjual yang pernah ikut. Jawabannya biasanya lebih jujur daripada brosur."
    ]
  },
  {
    "h": "Daftar bawaan",
    "p": [
      "Uang kembalian, QRIS tercetak, daftar harga besar, taplak, lampu, kabel, lakban, gunting, kantong, tisu, kantong sampah, air minum, dan terpal. Di musim hujan, terpal naik ke urutan atas.",
      "Bawa dua atau tiga produk terlaris dalam jumlah cukup. Stan dengan dua puluh pilihan membuat pembeli lama berdiri dan antrean macet."
    ],
    "iklan": [
      "Pembeli bazar sebaiknya bisa menemukan Anda lagi",
      "Cetak kode QR menuju website atau katalog Anda dan taruh di meja stan. Pandoo Studio bisa membuatkan halamannya."
    ]
  },
  {
    "h": "Di hari acara",
    "p": [
      "Berdiri, sapa, dan tawarkan contoh bila produknya memungkinkan. Stan yang penjaganya sibuk dengan ponsel dilewati begitu saja.",
      "Catat penjualan per jam, dan pindahkan uang dari laci ke tempat yang lebih aman secara berkala. Periksa notifikasi QRIS sebelum menyerahkan barang."
    ]
  },
  {
    "h": "Sesudah stan dibongkar",
    "p": [
      "Hitung hasilnya malam itu juga, selagi ingat. Bandingkan dengan titik impas, lalu tulis apa yang kurang dibawa dan apa yang tidak laku.",
      "Pantau selama sebulan apakah ada pembeli bazar yang memesan lagi. Bazar yang hanya impas tetapi membawa lima pelanggan kantor bisa jadi bazar terbaik Anda."
    ],
    "baca": [
      "/artikel/kemasan-produk-umkm",
      "Kemasan produk untuk UMKM"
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
      intro={"Sewa stan empat ratus ribu untuk dua hari. Pertanyaannya sederhana: berapa bungkus yang harus laku sebelum Anda mulai untung?"}
      cover={{ src: '/images/artikel/ikut-bazar.webp', alt: "Penjual makanan di pasar jalanan" }}
      credit="Foto oleh Bruno Martins di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
