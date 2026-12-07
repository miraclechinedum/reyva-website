import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/home.css';
import '@/styles/work.css';
import '@/styles/pages.css';
import '@/styles/contact.css';

import { body, display, mono } from '@/app/fonts';
import TopLine from '@/components/layout/TopLine';
import SiteHeader from '@/components/navigation/SiteHeader';
import SiteFooter from '@/components/footer/SiteFooter';
import JsonLd from '@/components/layout/JsonLd';
import { site } from '@/data/site';
import { ogImage } from '@/lib/metadata';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Reyva — ${site.tagline}`,
    template: '%s — Reyva'
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    locale: site.locale,
    title: `Reyva — ${site.tagline}`,
    description: site.description,
    images: [ogImage]
  },
  twitter: { card: 'summary_large_image', images: [ogImage.url] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false }
};

export const viewport = {
  themeColor: '#f4f1ea',
  width: 'device-width',
  initialScale: 1
};

const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  ...(site.contactEmail ? { email: site.contactEmail } : {})
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div id="top" />
        <TopLine />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organisationSchema} />
      </body>
    </html>
  );
}
