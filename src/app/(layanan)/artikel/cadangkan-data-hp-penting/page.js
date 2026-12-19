import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/cadangkan-data-hp-penting';
const title = "Sebelum HP Rusak atau Hilang, Aktifkan Tiga Cadangan Data Ini Cukup Sekali";
const description =
  "Cara mencadangkan kontak, chat WhatsApp, dan foto penting di HP secara otomatis agar data keluarga dan usaha tetap aman saat HP rusak atau hilang.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "HP jarang memberi tanda lama sebelum mati total, jatuh ke air, atau hilang. Yang paling bikin pusing biasanya bukan harga HP penggantinya, melainkan ribuan nomor pelanggan, riwayat chat pesanan, dan foto dokumen yang ikut lenyap.",
      "Kabar baiknya, mencadangkan data tidak perlu dilakukan tiap minggu secara manual. Cukup atur sekali agar berjalan otomatis."
    ]
  },
  {
    "h": "Satu: simpan kontak ke akun, bukan memori HP",
    "p": [
      "Banyak orang baru sadar kontaknya hilang karena selama ini nomor pelanggan tersimpan di memori internal atau kartu SIM, bukan di akun Google atau iCloud.",
      "Buka aplikasi Kontak, cek setelan akun penyimpanan bawaan (Default account for new contacts), dan pastikan mengarah ke alamat email utama Anda. Setelah itu, kontak baru otomatis ikut terbawa saat ganti HP."
    ]
  },
  {
    "h": "Dua: nyalakan cadangan WhatsApp otomatis",
    "p": [
      "Masuk ke Setelan WhatsApp > Chat > Cadangan chat. Pilih akun Google (Android) atau iCloud (iPhone), lalu atur pencadangan otomatis mingguan atau harian saat terhubung ke WiFi.",
      "Kalau memori Google Drive mulai penuh, matikan opsi “Sertakan video” pada cadangan WhatsApp agar riwayat chat teks dan foto pesanan tetap aman tanpa menghabiskan kuota penyimpanan."
    ],
    "example": "Satu cadangan chat teks dan foto nota biasanya jauh lebih kecil dibanding beberapa video panjang yang ikut tersimpan."
  },
  {
    "h": "Tiga: cadangkan foto penting dan dokumen",
    "p": [
      "Aktifkan pencadangan otomatis di Google Photos atau iCloud Photos khusus untuk folder kamera dan tangkapan layar penting (seperti bukti transfer atau foto KTP/NIB bila diperlukan).",
      "Matikan pencadangan untuk folder gambar WhatsApp yang penuh stiker dan kiriman grup agar ruang penyimpanan gratis tidak cepat habis."
    ],
    "iklan": [
      "Data usaha lebih aman jika tidak hanya di HP",
      "Menaruh katalog, daftar harga, dan kontak di website berarti pelanggan tetap bisa menemukan usaha Anda meski HP sedang bermasalah. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Catat email dan kata sandinya di tempat aman",
    "p": [
      "Semua cadangan otomatis tadi tidak ada gunanya kalau Anda lupa alamat email dan kata sandinya saat harus masuk di HP baru.",
      "Tulis alamat email utama beserta kata sandinya di buku catatan fisik yang disimpan di rumah, dan pastikan nomor pemulihan akunnya masih aktif."
    ]
  },
  {
    "h": "Luangkan sepuluh menit malam ini",
    "p": [
      "Cek ketiga pengaturan di atas sekarang selagi HP masih menyala normal. Anda tidak akan pernah menyesal meluangkan sepuluh menit hari ini ketika suatu saat HP tiba-tiba bermasalah."
    ],
    "baca": [
      "/artikel/memori-hp-penuh",
      "Cara membersihkan memori HP yang penuh tanpa menghapus data penting"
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
      intro={"Kehilangan HP memang menyebalkan, tetapi kehilangan seluruh kontak pelanggan dan foto penting jauh lebih mahal biayanya."}
      cover={{ src: '/images/artikel/backup-hp.webp', alt: "Ponsel dan laptop di atas meja kerja" }}
      credit="Foto oleh सुबोध कुलकर्णी (CC BY-SA 4.0) melalui Wikimedia Commons."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
