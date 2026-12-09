import Link from 'next/link';
import RootShell from '@/components/RootShell';

export const metadata = { title: 'Halaman Tidak Ditemukan | Pandoo Studio' };

export default function GlobalNotFound() {
  return (
    <RootShell>
      <section className="py-24 sm:py-36">
        <div className="container-page">
          <h1 className="h2">Halaman Tidak Ditemukan</h1>
          <p className="lead">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
          <Link href="/" className="btn btn-primary mt-8">Kembali ke Beranda</Link>
        </div>
      </section>
    </RootShell>
  );
}
