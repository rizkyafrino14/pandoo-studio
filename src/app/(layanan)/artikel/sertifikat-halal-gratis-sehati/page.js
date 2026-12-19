import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/sertifikat-halal-gratis-sehati';
const title = "Mau Urus Sertifikat Halal Gratis (SEHATI)? Ini Syarat dan Langkahnya";
const description =
  "Panduan mengurus sertifikat halal gratis program SEHATI BPJPH untuk usaha makanan dan minuman kecil: syarat self declare, dokumen, dan alur daftar di SIHALAL.";

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    "h": "",
    "p": [
      "Bagi usaha makanan dan minuman kecil, label halal sering menjadi pertanyaan pertama dari calon pembeli, terutama saat produk mulai masuk toko oleh-oleh, kantor, atau pesanan acara.",
      "Pemerintah menyediakan program SEHATI (Sertifikasi Halal Gratis) lewat BPJPH agar usaha mikro dan kecil bisa mengurusnya tanpa biaya melalui skema pernyataan mandiri atau self declare."
    ]
  },
  {
    "h": "Siapa yang bisa ikut jalur gratis",
    "p": [
      "Program SEHATI ditujukan bagi usaha mikro dan kecil yang sudah memiliki NIB, memiliki omzet dalam batas skala UMK, serta proses produksinya masih sederhana dengan peralatan manual atau semi-otomatis.",
      "Umumnya jalur self declare dibatasi untuk satu tempat produksi dan satu outlet penjualan, serta produknya tidak termasuk kategori berisiko tinggi."
    ]
  },
  {
    "h": "Pastikan bahan bakunya jelas",
    "p": [
      "Kunci lolos self declare adalah semua bahan baku, bumbu, bahan tambahan, dan kemasan yang bersentuhan dengan makanan harus sudah dipastikan kehalalannya. Simpan foto kemasan dan merek setiap bahan yang Anda pakai.",
      "Kalau ada bahan hewani seperti daging olahan atau kaldu, pastikan berasal dari pemasok atau rumah potong yang bersertifikat halal. Hindari bahan curah tanpa keterangan jelas."
    ],
    "example": "Catat satu daftar ringkas: tepung terigu merek A (nomor halal di kemasan), gula pasir merek B, margarin merek C, dan minyak goreng merek D."
  },
  {
    "h": "Siapkan dokumen sebelum mendaftar",
    "p": [
      "Siapkan NIB, data pelaku usaha, daftar bahan lengkap, alur proses produksi dari bahan masuk sampai pengemasan, serta foto produk yang rapi.",
      "Anda juga akan didampingi Pendamping Proses Produk Halal (Pendamping PPH) yang membantu memeriksa kecocokan bahan dan tempat produksi sebelum diajukan ke Komite Fatwa."
    ],
    "iklan": [
      "Sertifikat sudah siap, tampilkan juga di website",
      "Foto produk, daftar menu, dan info legalitas usaha akan lebih mudah dicari calon pembeli lewat website sendiri. Pandoo Studio siap membantu."
    ]
  },
  {
    "h": "Alur daftar lewat SIHALAL",
    "p": [
      "Pendaftaran dilakukan secara online di portal resmi ptsp.halal.go.id. Buat akun pelaku usaha, lengkapi profil dan NIB, pilih jalur fasilitasi SEHATI bila kuota masih tersedia, lalu unggah daftar bahan, alur produksi, dan foto produk.",
      "Setelah dikirim, Pendamping PPH akan memverifikasi data Anda. Bila lolos verifikasi dan sidang fatwa, sertifikat halal bisa diunduh langsung dari akun tersebut."
    ]
  },
  {
    "h": "Pantau kuota dan hindari calo",
    "p": [
      "Karena kuota program SEHATI terbatas tiap tahunnya, pantau informasi pembukaan langsung di situs resmi BPJPH (halal.go.id) atau lewat pendamping halal resmi di daerah Anda.",
      "Jangan tergiur pihak yang menjamin sertifikat terbit cepat dengan biaya tinggi di luar jalur resmi. Jika usaha belum masuk kriteria self declare, masih ada jalur reguler yang prosedurnya jelas."
    ],
    "sumber": [
      ["https://ptsp.halal.go.id", "Portal Layanan SIHALAL BPJPH (ptsp.halal.go.id)"],
      ["https://halal.go.id", "Situs Resmi BPJPH (halal.go.id)"]
    ],
    "baca": [
      "/artikel/membuat-nib-usaha",
      "Gunanya NIB dan cara mengurusnya sendiri lewat OSS"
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
      intro={"Punya label halal membantu pembeli merasa tenang. Untuk usaha rumahan, jalur gratisnya memang ada selama bahan dan prosesnya rapi."}
      cover={{ src: '/images/artikel/sertifikat-halal.webp', alt: "Dapur usaha rumahan yang bersih dengan camilan kemasan rapi" }}
      credit="Foto oleh OakleyOriginals (CC BY) melalui Openverse."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
