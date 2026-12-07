import { absoluteUrl } from '@/data/site';

// Generated once at build time into /out/robots.txt.
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml')
  };
}
