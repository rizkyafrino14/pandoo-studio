import { Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import JsonLd from './JsonLd';
import Reveal from './Reveal';
import { businessSchema } from '@/lib/seo';
import { defaultWaMessage, waLink } from '@/lib/site';
import '@/app/globals.css';

// Font diunduh saat build dan disajikan dari domain sendiri.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

export default function RootShell({ children, headSchemas = [] }) {
  return (
    <html lang="id" className={jakarta.variable} data-scroll-behavior="smooth">
      <head>
        {[businessSchema, ...headSchemas].map((schema) => (
          <JsonLd key={schema['@type']} data={schema} />
        ))}
      </head>
      <body className="font-sans antialiased">
        <div className="kemajuan" aria-hidden="true" />
        <Navbar />
        <main>{children}</main>
        <Reveal />
        <Footer />
        <a
          href={waLink(defaultWaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Pandoo Studio via WhatsApp"
          className="fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-1 ring-white/20 transition-transform hover:scale-110"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
        {/* Vercel Web Analytics: tanpa cookie, hasilnya hanya terlihat di dasbor Vercel. Aktifkan dulu di dasbor. */}
        <Script id="va-queue">{`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}`}</Script>
        <Script src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
