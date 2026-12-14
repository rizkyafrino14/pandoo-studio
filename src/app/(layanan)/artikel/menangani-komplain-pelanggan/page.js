import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/menangani-komplain-pelanggan';
const title = "Pelanggan Komplain Jangan Langsung Membela Diri, Coba Lakukan Ini Lebih Dulu";
const description =
  "Langkah menghadapi keluhan pelanggan secara tenang, contoh kalimat balasan, menghadapi ulasan buruk, dan mencegah masalah terulang.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Pesanan salah, kiriman terlambat, atau rasa yang tidak sesuai harapan bisa terjadi di usaha mana pun. Yang membedakan adalah apa yang dilakukan penjual setelah menerima keluhan.",
      "Reaksi pertama biasanya membela diri. Wajar, sebab penjual tahu betapa keras ia bekerja. Sayangnya, penjelasan yang datang terlalu cepat terdengar seperti bantahan di telinga pelanggan."
    ]
  },
  {
    "h": "Dengarkan sampai selesai",
    "p": [
      "Beri pelanggan kesempatan menceritakan masalahnya. Jangan memotong, apalagi langsung menyebut kemungkinan kesalahan ada pada mereka.",
      "Setelah itu, ulangi inti keluhannya dengan kalimat sendiri. Cara ini menunjukkan bahwa Anda menyimak dan memastikan tidak ada salah paham."
    ],
    "example": "Jadi pesanannya sampai pukul satu, padahal dijanjikan pukul sebelas, ya Kak? Mohon maaf, kami cek sekarang."
  },
  {
    "h": "Akui yang memang salah",
    "p": [
      "Meminta maaf atas ketidaknyamanan tidak membuat usaha terlihat lemah. Bila kesalahan ada di pihak Anda, katakan dengan jelas tanpa mencari kambing hitam, termasuk tanpa menyalahkan karyawan di depan pelanggan.",
      "Bila setelah diperiksa ternyata bukan kesalahan Anda, jelaskan dengan bukti dan nada yang tetap sopan. Catatan pesanan yang rapi sangat membantu pada saat seperti ini."
    ],
    "baca": [
      "/artikel/terima-pesanan-lewat-whatsapp",
      "Cara mencatat pesanan lewat WhatsApp"
    ]
  },
  {
    "h": "Tawarkan jalan keluar yang nyata",
    "p": [
      "Sebutkan apa yang bisa dilakukan: mengganti barang, mengembalikan sebagian uang, atau memberi potongan untuk pesanan berikutnya. Tawarkan sesuatu yang benar-benar bisa dipenuhi.",
      "Janji yang tidak ditepati membuat keluhan kedua jauh lebih keras daripada yang pertama. Sebutkan juga kapan penyelesaiannya akan dilakukan."
    ],
    "iklan": [
      "Tulis aturan pemesanan sejak awal",
      "Ketentuan antar, pembatalan, dan penukaran bisa dicantumkan di website usaha. Pandoo Studio siap membuatkannya."
    ]
  },
  {
    "h": "Menghadapi ulasan buruk di internet",
    "p": [
      "Balas dengan tenang dan singkat. Ucapkan terima kasih atas masukannya, akui bila ada yang perlu diperbaiki, lalu ajak menyelesaikan rinciannya lewat pesan pribadi.",
      "Ingat bahwa calon pembeli ikut membaca. Balasan yang sopan memperlihatkan bagaimana Anda memperlakukan pelanggan. Jangan pernah membuka data pribadi mereka untuk membela diri."
    ],
    "baca": [
      "/artikel/minta-ulasan-pelanggan",
      "Cara meminta ulasan pelanggan"
    ]
  },
  {
    "h": "Jangan menjawab saat sedang emosi",
    "p": [
      "Pesan bernada keras sering datang di waktu yang tidak enak, misalnya saat dapur sedang sibuk atau menjelang tidur. Jawaban yang diketik dalam keadaan kesal mudah disalin dan disebarkan.",
      "Kirim dulu kalimat singkat bahwa keluhannya sudah diterima dan akan diperiksa, lalu sebutkan kapan Anda akan menjawab lengkap. Jeda itu memberi waktu untuk melihat catatan, bertanya kepada karyawan, dan menenangkan diri."
    ]
  },
  {
    "h": "Contoh: kiriman kue yang rusak",
    "p": [
      "Bayangkan pelanggan mengirim foto kue yang hancur setibanya di rumah. Penjual yang menjawab \"waktu dikirim masih bagus\" mungkin benar, tetapi tidak menyelesaikan apa pun.",
      "Jawaban yang lebih membantu adalah meminta maaf, menanyakan waktu diterimanya, lalu menawarkan penggantian atau pengembalian sebagian sesuai aturan usaha. Setelah itu periksa kotak dan cara pengantarannya, supaya kejadian serupa tidak terulang pada pesanan berikutnya."
    ]
  },
  {
    "h": "Jadikan bahan perbaikan",
    "p": [
      "Catat setiap keluhan beserta penyebabnya. Bila masalah yang sama muncul berulang, berarti ada yang perlu diubah: cara mengemas, jadwal kirim, atau keterangan produk.",
      "Pelanggan yang menyampaikan keluhan sebenarnya memberi kesempatan kedua. Yang lebih merugikan adalah mereka yang diam, tidak kembali, lalu bercerita kepada orang lain."
    ]
  }
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-14"
      intro={"Keluhan memang tidak enak didengar. Namun cara menjawabnya sering lebih diingat daripada kesalahannya."}
      cover={{ src: '/images/artikel/komplain.webp', alt: "Pelanggan berbicara dengan kasir di meja layanan" }}
      credit="Foto oleh SpotOn di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
