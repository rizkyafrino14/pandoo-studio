import Link from 'next/link';
import { ArrowUpRight, Gift, Sparkles } from 'lucide-react';

// Promo musiman yang bisa dilepas setelah periode Nataru tanpa mengubah tema utama.
export default function NataruPromo() {
  return (
    <aside aria-label="Promo Natal dan Tahun Baru" className="nataru-promo">
      <span className="nataru-promo__icon" aria-hidden="true"><Gift size={19} /></span>
      <div className="nataru-promo__message">
        <p className="nataru-promo__eyebrow"><Sparkles size={13} aria-hidden="true" /> Promo Natal & Tahun Baru</p>
        <p className="nataru-promo__offer">
          Diskon <strong>9%</strong> dengan kode <code className="nataru-promo__code">NATARU27</code>
          <span className="nataru-promo__expiry"> · Sampai 5 Januari</span>
        </p>
      </div>
      <Link href="/pesan" className="nataru-promo__link" aria-label="Gunakan promo Nataru">
        <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </aside>
  );
}
