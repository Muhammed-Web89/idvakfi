import type { Metadata } from 'next';
import Link from 'next/link';
import { BookArt, PatternBg } from '@/components/art/Art';
import { PageHero, SectionHead } from '@/components/Blocks';
import { BookCard } from '@/components/BookCard';
import { Icon } from '@/components/Icon';
import { books, getBooksText } from '@/content/pages/books';
import { getDict, isLocale } from '@/lib/i18n';
import { site } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale).nav.books, description: getBooksText(locale).hero.lead };
}

export default async function Books({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const bt = getBooksText(locale);
  const lang = isLocale(locale) ? locale : 'tr';
  const upcoming = books.filter((b) => b.status === 'matbaada');
  const published = books.filter((b) => b.status === 'yayinda');

  return (
    <>
      <PageHero
        eyebrow={bt.hero.eyebrow}
        title={bt.hero.title}
        lead={bt.hero.lead}
        art={<BookArt />}
        crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/yayinlar/`, label: t.nav.books }]}
      />

      {upcoming.length > 0 && (
        <section className="section" id="yakinda">
          <div className="container">
            <SectionHead eyebrow={bt.upcoming.eyebrow} title={bt.upcoming.title} lead={bt.upcoming.lead} />
            <div className="book-grid stagger">
              {upcoming.map((b) => (
                <BookCard key={b.slug} b={b} bt={bt} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--paper" id="yayinlananlar">
        <div className="container">
          <SectionHead eyebrow={bt.published.eyebrow} title={bt.published.title} />
          {published.length > 0 ? (
            <div className="book-grid stagger">
              {published.map((b) => (
                <BookCard key={b.slug} b={b} bt={bt} lang={lang} />
              ))}
            </div>
          ) : (
            <div className="info-box reveal" style={{ maxWidth: 640 }}>
              <div className="card-icon">
                <Icon name="book" />
              </div>
              <div>
                <span>{bt.published.empty}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal" style={{ gridTemplateColumns: '1fr' }}>
            <PatternBg id="bk" className="page-hero-pattern" />
            <div style={{ position: 'relative' }}>
              <h2>{bt.notify.title}</h2>
              <p>{bt.notify.text}</p>
              <div className="btn-row">
                <Link href={`/${locale}/iletisim/`} className="btn btn--gold">
                  {bt.notify.cta}
                  <Icon name="arrow" />
                </Link>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  <Icon name="instagram" /> Instagram
                </a>
                <a href={site.social.x} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  <Icon name="x" /> X
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
