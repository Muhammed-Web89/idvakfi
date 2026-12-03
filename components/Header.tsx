'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { localeNames, locales } from '@/lib/i18n';
import { Icon } from './Icon';
import { RevealObserver } from './Motion';

type NavItem = { href: string; label: string; mobileOnly?: boolean };

export function Header({
  locale,
  nav,
  brand,
  tagline,
  cta,
  menuLabel,
}: {
  locale: string;
  nav: NavItem[];
  brand: string;
  tagline: string;
  cta: string;
  menuLabel: string;
}) {
  const pathname = usePathname() || `/${locale}/`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const rest = pathname.replace(/^\/(tr|en|ar)(?=\/|$)/, '') || '/';
  const isActive = (href: string) => {
    const p = pathname.endsWith('/') ? pathname : pathname + '/';
    if (href === `/${locale}/`) return p === href;
    return p.startsWith(href);
  };

  return (
    <header className={`site-header${scrolled || open ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <RevealObserver path={pathname} />
      <div className="container">
        <Link href={`/${locale}/`} className="brand" aria-label={brand}>
          <img src="/logo-white.png" alt="" width={46} height={46} />
          <span className="brand-text">
            <strong>{brand}</strong>
            <span>{tagline}</span>
          </span>
        </Link>

        <nav className="nav" id="site-nav" aria-label="Ana menü">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={n.mobileOnly ? 'nav-mobile' : undefined} aria-current={isActive(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Dil">
            {locales.map((l) => (
              <a key={l} href={`/${l}${rest}`} hrefLang={l} aria-current={l === locale ? 'true' : undefined}>
                {localeNames[l]}
              </a>
            ))}
          </div>
          <Link href={`/${locale}/uyelik/`} className="btn btn--gold header-cta">
            {cta}
            <Icon name="arrow" />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={menuLabel}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
