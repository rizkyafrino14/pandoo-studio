import RootShell from '@/components/RootShell';
import { faqSchema, websiteSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = { metadataBase: new URL(site.url) };
export const viewport = { themeColor: '#0F172A' };

// Root layout khusus beranda: WebSite dan FAQPage hanya dipasang di halaman beranda.
export default function HomeLayout({ children }) {
  return <RootShell headSchemas={[websiteSchema, faqSchema]}>{children}</RootShell>;
}
