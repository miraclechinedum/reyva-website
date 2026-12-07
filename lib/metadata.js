import { site } from '@/data/site';

export const ogImage = {
  url: '/images/reyva-og.png',
  width: 1200,
  height: 630,
  alt: 'Reyva — Make your next move matter. A creative and technology agency.'
};

/**
 * Consistent per-page metadata: unique title + description, a canonical URL
 * and Open Graph / Twitter tags. Paths must include the trailing slash used
 * by the static export (e.g. "/work/").
 */
export function pageMetadata({ title, description, path = '/', type = 'website' }) {
  const fullTitle = title ? `${title} — Reyva` : `Reyva — ${site.tagline}`;
  return {
    title: title ? title : { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      images: [ogImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url]
    }
  };
}
