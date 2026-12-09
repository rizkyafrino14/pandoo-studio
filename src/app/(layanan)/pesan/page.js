import OrderWizard from '@/components/OrderWizard';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pesan Website: Pilih Desain dan Paket | Pandoo Studio',
  description:
    'Pilih desain, lihat demonya, tentukan paket, lalu kirim pesanan lewat WhatsApp. Admin Pandoo Studio menghubungi Anda untuk membahas detail website.',
  path: '/pesan',
});

export default function OrderPage() {
  return (
    <>
      <header className="night py-12 sm:py-16">
        <div className="backdrop-grid" />
        <div className="container-page">
          <h1 className="h2">Pesan website Anda</h1>
          <p className="lead max-w-xl">Pilih desain dan paket. Detailnya kita bicarakan lewat WhatsApp sebelum ada pembayaran.</p>
        </div>
      </header>
      <OrderWizard />
    </>
  );
}
