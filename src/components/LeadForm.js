'use client';

import { ArrowUpRight } from 'lucide-react';
import { waLink } from '@/lib/site';

const field =
  'mt-1 w-full rounded-none border-0 border-b border-white/30 bg-transparent py-3 text-base font-normal text-white placeholder:text-white/35 focus:border-accent-soft focus:outline-none focus-visible:border-b-2';

export default function LeadForm() {
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      'Halo Pandoo Studio, saya ingin konsultasi website.',
      '',
      `*Nama Bisnis:* ${data.get('business').trim()}`,
      `*Jenis Website:* ${data.get('type')}`,
      `*Catatan:* ${data.get('notes').trim() || '-'}`,
    ].join('\n');
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={submit} className="space-y-7 text-sm font-semibold">
      <label className="block">
        Nama Bisnis
        <input name="business" required maxLength={80} pattern=".*\S.*" autoComplete="organization" placeholder="Contoh: CV Maju Bersama" className={field} />
      </label>
      <label className="block">
        Jenis Website yang Dibutuhkan
        <select name="type" required defaultValue="" className={`${field} *:text-ink`}>
          <option value="" disabled>Pilih jenis website</option>
          <option>Landing Page</option>
          <option>Company Profile</option>
          <option>Toko Online / Custom</option>
          <option>Belum tahu, minta saran</option>
        </select>
      </label>
      <label className="block">
        Catatan Singkat <span className="font-normal text-white/50">(opsional)</span>
        <textarea name="notes" rows={2} maxLength={500} placeholder="Tujuan, tenggat, atau referensi" className={field} />
      </label>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        Kirim via WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
