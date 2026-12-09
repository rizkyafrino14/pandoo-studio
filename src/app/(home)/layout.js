import RootShell from '@/components/RootShell';
import { faqSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = { metadataBase: new URL(site.url) };
export const viewport = { themeColor: '#0F172A' };

// Root layout khusus beranda: FAQPage hanya dipasang di halaman yang menampilkan FAQ.
export default function HomeLayout({ children }) {
  return <RootShell headSchemas={[faqSchema]}>{children}</RootShell>;
}
