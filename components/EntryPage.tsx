import Link from 'next/link';
import { ArtByName, PatternBg } from './art/Art';
import { CtaBand } from './Blocks';
import { PostCard } from './Cards';
import { Icon } from './Icon';
import { ReaderTools, Toc } from './ReaderTools';
import type { Entry } from '@/lib/content';
import { formatDate, type Dict } from '@/lib/i18n';

export function EntryPage({
  e,
  t,
  locale,
  kind,
  others,
}: {
  e: Entry;
  t: Dict;
  locale: string;
  kind: 'article' | 'meeting';
  others: Entry[];
}) {
  const base = kind === 'article' ? 'makaleler' : 'istisareler';
  const sectionLabel = kind === 'article' ? t.nav.articles : t.nav.consultations;
  return (
    <>
      <section className="page-hero">
        <PatternBg id="eh" />
        <div className="container">
          <div className="hero-in">
            <nav className="breadcrumb" aria-label="breadcrumb">
              <Link href={`/${locale}/`}>{t.nav.home}</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/${locale}/${base}/`}>{sectionLabel}</Link>
            </nav>
            <div className="eyebrow">{kind === 'meeting' ? `${e.number}. ${t.common.meeting}` : e.category}</div>
            <h1>{e.title}</h1>
            <p className="lead">{e.summary}</p>
            <div className="article-meta">
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <Icon name="calendar" size={18} /> {formatDate(e.date, t.lang)}
              </span>
              {e.place && (
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <Icon name="pin" size={18} /> {e.place}
                </span>
              )}
              {e.speaker && (
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <Icon name="mic" size={18} /> {t.common.speaker}: {e.speaker}
                </span>
              )}
              {e.author && (
                <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                  <Icon name="users" size={18} /> {e.author}
                </span>
              )}
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <Icon name="clock" size={18} /> {e.readingMinutes} {t.common.minutes}
              </span>
            </div>
          </div>
          <div className="page-hero-art art-wrap reveal reveal--zoom" style={{ borderRadius: 24, overflow: 'hidden', maxWidth: 420 }}>
            <ArtByName name={e.art} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={`reader${e.toc.length > 1 ? '' : ' reader--solo'}`}>
            <aside className="reader-side">
              <div className="reader-sticky">
                <ReaderTools target="entry-body" t={t} title={e.title} />
                {e.toc.length > 1 && <Toc items={e.toc} label={t.common.toc} />}
              </div>
            </aside>
            <article id="entry-body" className="prose reveal" dangerouslySetInnerHTML={{ __html: e.html }} />
          </div>
          <div className="prose" style={{ marginTop: 48 }}>
            <Link href={`/${locale}/${base}/`} className="btn btn--outline">
              <span style={{ display: 'inline-flex', transform: 'scaleX(-1)' }}>
                <Icon name="arrow" />
              </span>
              {t.common.back}
            </Link>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <div className="section-head reveal">
              <h2>{t.common.related}</h2>
            </div>
            <div className="grid grid-3 stagger">
              {others.slice(0, 3).map((o) => (
                <PostCard key={o.slug} e={o} href={`/${locale}/${base}/${o.slug}/`} t={t} kind={kind} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand locale={locale} t={t} />
    </>
  );
}
