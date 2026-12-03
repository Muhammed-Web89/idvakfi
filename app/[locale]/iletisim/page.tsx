import type { Metadata } from 'next';
import Link from 'next/link';
import { GlobeArt } from '@/components/art/Art';
import { PageHero } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { getDict } from '@/lib/i18n';
import { site } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.contact, description: t.contact.hero.lead };
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const c = t.contact;

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} art={<GlobeArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/iletisim/`, label: t.nav.contact }]} />

      <section className="section">
        <div className="container">
          <div className="grid grid-2 stagger">
            <div className="info-box">
              <div className="card-icon"><Icon name="pin" /></div>
              <div>
                <strong>{c.labels.address}</strong>
                <span>{site.address}</span>
                <div style={{ marginTop: 12 }}>
                  <a className="card-link" href={site.mapUrl} target="_blank" rel="noopener noreferrer" style={{ marginTop: 0 }}>
                    {c.labels.map} <Icon name="arrow" />
                  </a>
                </div>
              </div>
            </div>
            <div className="info-box">
              <div className="card-icon"><Icon name="phone" /></div>
              <div>
                <strong>{c.labels.phone}</strong>
                {site.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} style={{ display: 'block' }} dir="ltr">
                    {p}
                  </a>
                ))}
              </div>
            </div>
            <div className="info-box">
              <div className="card-icon"><Icon name="mail" /></div>
              <div>
                <strong>{c.labels.email}</strong>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="info-box">
              <div className="card-icon"><Icon name="file" /></div>
              <div>
                <strong>{c.labels.uets}</strong>
                <span dir="ltr">{site.uets}</span>
              </div>
            </div>
          </div>

          <div className="cta-band reveal mt-l">
            <div style={{ position: 'relative' }}>
              <h2>{c.labels.social}</h2>
              <p>{c.text}</p>
              <div className="btn-row">
                <a href={site.social.x} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><Icon name="x" /> X</a>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><Icon name="youtube" /> YouTube</a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><Icon name="instagram" /> Instagram</a>
                <Link href={`/${locale}/uyelik/#basvuru`} className="btn btn--gold">
                  {t.nav.membership} <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div className="art">
              <GlobeArt />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
