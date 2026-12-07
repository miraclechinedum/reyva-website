import { projects } from '@/data/projects';
import { absoluteUrl } from '@/data/site';

// Generated once at build time into /out/sitemap.xml.
export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date();
  const pages = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/work/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/studio/', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/contact/', priority: 0.8, changeFrequency: 'yearly' },
    ...projects.map(project => ({ path: `/work/${project.slug}/`, priority: 0.6, changeFrequency: 'yearly' }))
  ];

  return pages.map(page => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority
  }));
}
