import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { navigation, site } from '@/data/site';
import { servicePillars } from '@/data/services';

export default function SiteFooter() {
  // Rendered at build time: rebuild the site to roll the year over.
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-top">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/" aria-label="Reyva — home">
            <BrandMark />
            <span>
              reyva<span className="brand-period">.</span>
            </span>
          </Link>
          <p>
            Independent by design.
            <br />
            Ambitious by default.
          </p>
        </div>

        <nav className="footer-col" aria-label="Footer">
          <p className="footer-col-title">Navigate</p>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {navigation.map(item => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact/">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="footer-col">
          <p className="footer-col-title">Services</p>
          <ul>
            {servicePillars.map(pillar => (
              <li key={pillar.id}>
                <Link href={`/services/#${pillar.id}`}>{pillar.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <p className="footer-col-title">Start something</p>
          <ul>
            <li>
              <Link href="/contact/">Project enquiry</Link>
            </li>
            {site.contactEmail ? (
              <li>
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              </li>
            ) : null}
          </ul>
          <a className="back-top" href="#top">
            BACK TO TOP <ArrowUp aria-hidden="true" strokeWidth={1.6} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {year} REYVA. ALL RIGHTS RESERVED.</span>
        <span>CREATIVE THINKING. TECHNOLOGY THAT WORKS.</span>
        <span>
          MADE FOR WHAT&apos;S NEXT <b aria-hidden="true">✳</b>
        </span>
      </div>
    </footer>
  );
}
