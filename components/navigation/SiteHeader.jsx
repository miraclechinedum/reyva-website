'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { navigation } from '@/data/site';

const normalise = path => (path || '/').replace(/\/+$/, '') || '/';

export default function SiteHeader() {
  const pathname = normalise(usePathname());
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  const isActive = href => {
    const target = normalise(href);
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  // Close the menu on Escape, lock page scroll while it is open, and move
  // focus into the menu so keyboard users land on the first link.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 820) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.documentElement.classList.add('nav-locked');
    navRef.current?.querySelector('a')?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.documentElement.classList.remove('nav-locked');
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${open ? 'menu-open' : ''}`}>
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Reyva — home" onClick={close}>
          <BrandMark />
          <span>
            reyva<span className="brand-period">.</span>
          </span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(value => !value)}
        >
          <span />
          <span />
        </button>

        <nav ref={navRef} className={`primary-nav ${open ? 'open' : ''}`} id="primary-nav" aria-label="Main navigation">
          <ul>
            {navigation.map(item => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav-link"
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={close}
                >
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-index">{item.index}</span>
                </Link>
              </li>
            ))}
            <li className="nav-cta-item">
              <Link
                className="nav-cta"
                href="/contact/"
                aria-current={isActive('/contact/') ? 'page' : undefined}
                onClick={close}
              >
                Start a project <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
              </Link>
            </li>
          </ul>
          <p className="nav-mobile-note" aria-hidden="true">
            ONE PART CREATIVE ✳ ONE PART TECHNOLOGY
          </p>
        </nav>
      </div>
    </header>
  );
}
