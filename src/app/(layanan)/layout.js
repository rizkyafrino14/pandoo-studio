import RootShell from '@/components/RootShell';
import { site } from '@/lib/site';

export const metadata = { metadataBase: new URL(site.url) };
export const viewport = { themeColor: '#0F172A' };

export default function ServiceLayout({ children }) {
  return <RootShell>{children}</RootShell>;
}
