import Link from 'next/link';
import type { Dict } from '@/lib/i18n';
import { site } from '@/lib/site';
import { LanternArt, PatternBg } from './art/Art';
import { Icon } from './Icon';

export function PageHero({
  title,
  lead,
  eyebrow,
  art,
  crumbs,
  actions,
}: {
  title: string;
  lead?: string;
  eyebrow?: string;
  art?: React.ReactNode;
  crumbs?: { href: string; label: string }[];
  actions?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <PatternBg id="ph" />
      <div className="container">
        <div className="hero-in">
          {crumbs && (
            <nav className="breadcrumb" aria-label="breadcrumb">
              {crumbs.map((c, i) => (
                <span key={c.href} style={{ display: 'contents' }}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <Link href={c.href}>{c.label}</Link>
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {actions}
        </div>
        {art && <div className="page-hero-art art-wrap reveal reveal--zoom">{art}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center }: { eyebrow?: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={`section-head reveal${center ? ' section-head--center' : ''}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function CtaBand({ locale, t }: { locale: string; t: Dict }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band reveal">
          <PatternBg id="cta" className="page-hero-pattern" />
          <div style={{ position: 'relative' }}>
            <div className="eyebrow">{t.cta.eyebrow}</div>
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <div className="btn-row">
              <Link href={`/${locale}/uyelik/`} className="btn btn--gold">
                {t.cta.join}
                <Icon name="arrow" />
              </Link>
              <Link href={`/${locale}/bagis/`} className="btn btn--ghost">
                {t.cta.donate}
              </Link>
            </div>
          </div>
          <div className="art">
            <LanternArt />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ locale, t }: { locale: string; t: Dict }) {
  const L = (p: string) => `/${locale}/${p}`;
  return (
    <footer className="site-footer">
      <PatternBg id="ft" className="footer-pattern" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link href={`/${locale}/`} className="brand">
              <img src="/logo-white.png" alt="" width={46} height={46} />
              <span className="brand-text">
                <strong>{t.brand}</strong>
                <span>{t.tagline}</span>
              </span>
            </Link>
            <p>{t.footer.about}</p>
            <div className="socials">
              <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="X">
                <Icon name="x" />
              </a>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Icon name="youtube" />
              </a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="instagram" />
              </a>
            </div>
          </div>
          <div>
            <h4>{t.footer.foundation}</h4>
            <ul>
              <li><Link href={L('kesfet/')}>{t.nav.explore}</Link></li>
              <li><Link href={L('hakkimizda/')}>{t.nav.about}</Link></li>
              <li><Link href={L('teskilat/')}>{t.nav.organization}</Link></li>
              <li><Link href={L('faaliyetler/')}>{t.nav.activities}</Link></li>
              <li><Link href={L('uyelik/')}>{t.nav.membership}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.content}</h4>
            <ul>
              <li><Link href={L('makaleler/')}>{t.nav.articles}</Link></li>
              <li><Link href={L('yayinlar/')}>{t.nav.books}</Link></li>
              <li><Link href={L('multimedya/')}>{t.nav.media}</Link></li>
              <li><Link href={L('istisareler/')}>{t.nav.consultations}</Link></li>
              <li><Link href={L('bagis/')}>{t.nav.donate}</Link></li>
              <li><Link href={L('iletisim/')}>{t.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t.footer.contact}</h4>
            <ul>
              <li>{site.address}</li>
              {site.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`} dir="ltr">{p}</a></li>
              ))}
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>UETS: <span dir="ltr">{site.uets}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. {t.footer.rights}</span>
          <span>{t.footer.motto}</span>
        </div>
      </div>
    </footer>
  );
}

export function PersonCard({ name, role, sub, lead }: { name: string; role: string; sub?: string; lead?: boolean }) {
  const ini = initialsOf(name);
  return (
    <div className={`person${lead ? ' person--lead' : ''}`}>
      <div className="avatar" aria-hidden="true">{ini}</div>
      <div>
        <strong>{name}</strong>
        <span>{role}</span>
        {sub && <span>{sub}</span>}
      </div>
    </div>
  );
}

function initialsOf(name: string) {
  const parts = name
    .replace(/(Prof\.|Dr\.|Doç\.|Av\.|Seyyit|M\.)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toLocaleUpperCase('tr-TR');
}
