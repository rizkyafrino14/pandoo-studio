import ArticleLayout from '@/components/ArticleLayout';
import ArticleSections from '@/components/ArticleSections';
import { pageMetadata } from '@/lib/seo';

const path = '/artikel/balas-chat-pelanggan';
const title = 'Contoh Balasan Chat Pelanggan di WhatsApp yang Cepat dan Ramah';
const description =
  'Contoh pesan salam, balasan harga, di luar jam buka, dan konfirmasi pesanan, serta cara memakai fitur balasan cepat di WhatsApp Business.';

export const metadata = pageMetadata({ path, title: `${title} | Pandoo Studio`, description });

const sections = [
  {
    h: 'Pakai fitur yang sudah ada',
    p: ['Aplikasi WhatsApp Business menyediakan beberapa fitur gratis yang menghemat waktu. Letak menunya bisa berubah mengikuti pembaruan aplikasi.'],
    list: ['Pesan salam untuk orang yang baru menghubungi', 'Pesan di luar jam kerja', 'Balasan cepat, dipanggil dengan mengetik garis miring', 'Katalog produk', 'Label untuk menandai pesanan baru, belum bayar, atau selesai'],
  },
  {
    h: 'Salam pembuka',
    example: 'Halo Kak, terima kasih sudah menghubungi [nama usaha]. Mau tanya produk yang mana?',
  },
  {
    h: 'Saat ditanya harga',
    p: ['Jawab harganya langsung, lalu beri satu pertanyaan lanjutan. Jangan membuat pembeli bertanya dua kali.'],
    example: 'Nasi box mulai Rp 25.000, Kak, minimal 20 kotak. Rencananya untuk tanggal berapa?',
  },
  {
    h: 'Di luar jam buka',
    example: 'Terima kasih pesannya, Kak. Kami buka lagi pukul 08.00 dan akan membalas saat itu. Daftar harga bisa dilihat di katalog kami.',
  },
  {
    h: 'Konfirmasi pesanan',
    p: ['Ulangi isi pesanan sebelum diproses supaya tidak salah.'],
    example: 'Saya catat ya Kak: [jumlah dan nama barang], diantar [tanggal] ke [alamat], total Rp [jumlah]. Sudah benar?',
  },
];

export default function Page() {
  return (
    <ArticleLayout
      path={path}
      title={title}
      description={description}
      published="2026-12-11"
      intro="Balasan yang cepat dan jelas membantu pembeli mengambil keputusan. Siapkan sekali, lalu pakai berulang."
      cover={{ src: '/images/artikel/balas-chat.webp', alt: 'Barista menuang minuman di meja kerja' }}
      credit="Foto dari Unsplash."
    >
      <ArticleSections sections={sections} />
    </ArticleLayout>
  );
}
