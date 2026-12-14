import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/giveaway-usaha-aman';
const title = "Mau Bikin Giveaway untuk Usaha? Pahami Dulu Izin, Pajak, dan Risiko Penipuannya";
const description =
  "Hal yang perlu diperiksa sebelum mengadakan giveaway: tujuan, syarat yang jelas, izin undian, pajak hadiah, dan akun tiruan.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Cara ini terlihat mudah: siapkan hadiah, minta orang mengikuti akun dan menandai teman, lalu tunggu angka naik. Kenyataannya, sebagian besar peserta bisa jadi hanya mengejar hadiah dan berhenti mengikuti setelah pengumuman.",
      "Karena itu, tentukan dulu apa yang ingin dicapai. Apakah ingin lebih banyak orang mencoba produk, mengumpulkan ulasan, atau mengenalkan cabang baru. Tujuan itu yang menentukan hadiahnya. Hadiah berupa produk sendiri cenderung menarik orang yang memang tertarik pada jualan Anda."
    ]
  },
  {
    "h": "Pilih hadiah yang mendekatkan ke produk",
    "p": [
      "Hadiah mahal yang tidak ada hubungannya dengan usaha, seperti ponsel untuk akun penjual kue, akan menarik orang dari mana saja yang ingin ponsel. Hadiah berupa paket produk, voucer belanja, atau layanan gratis biasanya lebih murah dan peserta yang datang lebih mungkin menjadi pembeli.",
      "Pikirkan juga kemampuan memenuhi hadiah. Pastikan stoknya ada, masa berlaku voucer masuk akal, dan pemenang dari luar kota tetap bisa menerimanya. Hadiah yang terlambat atau tidak sesuai foto dapat merusak kepercayaan lebih parah daripada tidak mengadakan acara sama sekali."
    ]
  },
  {
    "h": "Tulis syarat yang tidak bisa ditafsirkan dua arti",
    "p": [
      "Cantumkan kapan mulai dan berakhir, siapa yang boleh ikut, langkah yang harus dilakukan, cara memilih pemenang, tanggal pengumuman, siapa yang menanggung ongkos kirim dan pajak, serta batas waktu pemenang membalas.",
      "Simpan syarat itu dalam satu tempat yang bisa dibuka kapan saja, misalnya unggahan yang disematkan atau halaman di website. Mengubah syarat di tengah jalan hampir selalu memancing protes."
    ]
  },
  {
    "h": "Umumkan pemenang secara terbuka",
    "p": [
      "Cara memilih pemenang sebaiknya bisa dilihat, misalnya lewat rekaman layar saat pengundian. Tampilkan nama akun pemenang tanpa membuka nomor telepon, alamat, atau data pribadi lainnya. Minta data pengiriman hanya kepada pemenang lewat jalur pribadi dari akun resmi.",
      "Bila pemenang tidak membalas sampai batas waktu, jalankan aturan yang sudah ditulis. Simpan bukti pengiriman hadiah dan bukti potong pajaknya. Catatan itu berguna bila suatu hari ada yang mempertanyakan apakah hadiahnya benar-benar diberikan."
    ]
  },
  {
    "h": "Periksa izin undian berhadiah",
    "p": [
      "Di Indonesia, undian gratis berhadiah untuk promosi diatur oleh Kementerian Sosial, antara lain lewat Permensos Nomor 3 Tahun 2024, dan penyelenggaraannya memerlukan izin. Bentuk giveaway di media sosial bisa berbeda-beda, jadi jangan menebak sendiri apakah acara Anda termasuk.",
      "Sebelum mengumumkan, baca aturan terbaru atau tanyakan ke dinas sosial setempat. Proses izin butuh waktu, sehingga perlu direncanakan jauh sebelum tanggal acara."
    ]
  },
  {
    "h": "Hitung pajak hadiahnya",
    "p": [
      "Hadiah undian dikenai Pajak Penghasilan final sebesar 25 persen dari nilai hadiah, sesuai Peraturan Pemerintah Nomor 132 Tahun 2000. Penyelenggara wajib memotong atau memungutnya. Untuk hadiah berupa barang, yang dihitung adalah nilai pasarnya.",
      "Sebagai gambaran, hadiah uang satu juta rupiah berarti pajaknya dua ratus lima puluh ribu rupiah. Putuskan sejak awal apakah potongan itu ditanggung pemenang atau Anda, lalu tulis di syarat."
    ],
    "iklan": [
      "Buat halaman khusus untuk acara promosi",
      "Syarat, tanggal, dan nama pemenang bisa dipajang di satu halaman resmi milik usaha Anda. Pandoo Studio siap membuatkannya."
    ]
  },
  {
    "h": "Waspadai akun tiruan",
    "p": [
      "Saat giveaway ramai, sering muncul akun yang meniru nama dan foto usaha, lalu mengirim pesan bahwa peserta menang dan harus membayar biaya admin. Beri tahu peserta sejak awal bahwa pengumuman hanya lewat satu akun dan Anda tidak pernah meminta uang, kata sandi, atau kode OTP.",
      "Bila menemukan akun tiruan, simpan tangkapan layar, laporkan ke platform, dan umumkan peringatan singkat kepada pengikut."
    ],
    "baca": [
      "/artikel/kata-sandi-akun-usaha",
      "Cara mengamankan akun usaha"
    ]
  },
  {
    "h": "Ukur hasilnya sesudah acara",
    "p": [
      "Jangan berhenti pada jumlah komentar. Lihat berapa pengikut yang bertahan setelah sebulan, berapa yang bertanya soal produk, dan berapa yang akhirnya membeli. Bandingkan dengan biaya hadiah, pajak, dan waktu yang terpakai. Angka itu yang membantu memutuskan apakah cara ini layak diulang."
    ],
    "baca": [
      "/artikel/promo-tanpa-bikin-rugi",
      "Cara membuat promo yang tidak bikin rugi"
    ],
    "sumber": [
      [
        "https://peraturan.bpk.go.id/Details/307116/permensos-no-3-tahun-2024",
        "Permensos Nomor 3 Tahun 2024"
      ],
      [
        "https://www.pajak.go.id/id/pajak-penghasilan-atas-hadiah-undian",
        "Pajak Penghasilan atas hadiah undian, pajak.go.id"
      ]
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
      intro={"Giveaway bisa mendatangkan ribuan komentar dalam sehari. Sebelum mengumumkannya, ada beberapa hal yang tidak boleh dilewati."}
      cover={{ src: '/images/artikel/giveaway.webp', alt: "Kotak hadiah berbungkus kertas cokelat dengan pita merah muda" }}
      credit="Foto oleh Jess Bailey di Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
