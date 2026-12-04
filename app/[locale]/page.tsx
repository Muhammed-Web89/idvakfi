import Link from 'next/link';
import { HeroScene, MihrabArt, PatternBg, RosetteArt, UnityArt } from '@/components/art/Art';
import { CtaBand, SectionHead } from '@/components/Blocks';
import { PostCard } from '@/components/Cards';
import { Icon } from '@/components/Icon';
import { Counter } from '@/components/Motion';
import { getEntries } from '@/lib/content';
import { videos } from '@/content/pages/media';
import { books } from '@/content/pages/books';
import { getDict } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const h = t.home;
  const L = (p: string) => `/${locale}/${p}`;
  const articles = getEntries('articles', locale).slice(0, 3);
  const meetings = getEntries('istisareler', locale).slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <HeroScene rtl={locale === 'ar'} />
        <div className="container">
          <div className="hero-content hero-in">
            <div className="hero-badge">
              <i />
              {h.hero.badge}
            </div>
            <h1>
              {h.hero.title1} <em>{h.hero.titleEm}</em> {h.hero.title2}
            </h1>
            <p className="lead">{h.hero.lead}</p>
            <div className="btn-row">
              <Link href={L('hakkimizda/')} className="btn btn--gold">
                {h.hero.primary}
                <Icon name="arrow" />
              </Link>
              <Link href={L('uyelik/')} className="btn btn--ghost">
                {h.hero.secondary}
              </Link>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true" />
      </section>

      {/* INTRO */}
      <section className="section">
        <div className="container split">
          <div>
            <div className="reveal">
              <div className="eyebrow">{h.intro.eyebrow}</div>
              <h2>{h.intro.title}</h2>
              <p className="lead">{h.intro.p1}</p>
              <p>{h.intro.p2}</p>
              <Link href={L('hakkimizda/')} className="btn btn--outline" style={{ marginTop: 8 }}>
                {h.intro.link}
                <Icon name="arrow" />
              </Link>
            </div>
            <div className="grid stagger" style={{ marginTop: 40, gap: 14 }}>
              {h.intro.highlights.map((x) => (
                <div key={x.title} className="info-box">
                  <div className="card-icon">
                    <Icon name={x.icon} />
                  </div>
                  <div>
                    <strong>{x.title}</strong>
                    <span>{x.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="art-wrap reveal reveal--zoom" style={{ maxWidth: 440, justifySelf: 'center' }}>
            <MihrabArt />
          </div>
        </div>
      </section>

      {/* DISCOVER */}
      <section className="section section--paper">
        <div className="container">
          <div className="split" style={{ alignItems: 'end', marginBottom: 40 }}>
            <SectionHead eyebrow={h.discover.eyebrow} title={h.discover.title} lead={h.discover.lead} />
            <div className="btn-row reveal" style={{ justifySelf: 'end' }}>
              <Link href={L('kesfet/')} className="btn btn--navy">
                {h.discover.learn}
                <Icon name="arrow" />
              </Link>
              <Link href={L('kesfet/#soru-sor')} className="btn btn--outline">
                {h.discover.ask}
              </Link>
            </div>
          </div>
          <div className="grid grid-3 stagger">
            {h.discover.cards.map((c) => (
              <Link href={L(c.href)} className="card" key={c.t}>
                <div className="card-icon">
                  <Icon name={c.icon} />
                </div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <span className="card-link">
                  {t.common.readMore}
                  <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="section section--navy">
        <PatternBg id="pl" />
        <div className="container" style={{ position: 'relative' }}>
          <SectionHead eyebrow={h.pillars.eyebrow} title={h.pillars.title} lead={h.pillars.lead} center />
          <div className="pillars stagger">
            {h.pillars.items.map((p) => (
              <div className="pillar" key={p.t}>
                <div className="pillar-letter">{p.l}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section section--tight">
        <div className="container">
          <div className="stats reveal">
            {h.stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-num">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={h.principles.eyebrow} title={h.principles.title} lead={h.principles.lead} />
          <div className="grid grid-3 stagger">
            {h.principles.items.map((p, i) => (
              <div className="card" key={p.t}>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="card-icon">
                  <Icon name={p.icon} />
                </div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
          <div className="center mt-l reveal">
            <Link href={L('hakkimizda/')} className="btn btn--navy">
              {h.principles.link}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* HADITH */}
      <section className="section section--navy quote-band">
        <PatternBg id="qb" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="reveal" style={{ width: 120, margin: '0 auto 24px' }}>
            <RosetteArt size={120} />
          </div>
          <blockquote className="reveal">
            <p className="ar" lang="ar">{h.hadith.ar}</p>
            {locale !== 'ar' && <p className="tr">{h.hadith.tr}</p>}
            <cite>— {h.hadith.cite}</cite>
          </blockquote>
        </div>
      </section>

      {/* AREAS */}
      <section className="section section--paper">
        <div className="container">
          <div className="split" style={{ alignItems: 'end', marginBottom: 48 }}>
            <SectionHead eyebrow={h.areas.eyebrow} title={h.areas.title} lead={h.areas.lead} />
            <div className="art-wrap reveal reveal--zoom" style={{ maxWidth: 280, justifySelf: 'end' }}>
              <UnityArt />
            </div>
          </div>
          <div className="grid grid-3 stagger">
            {h.areas.items.map((a) => (
              <Link href={L(a.href)} className="card" key={a.t}>
                <div className="card-icon">
                  <Icon name={a.icon} />
                </div>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
                <span className="card-link">
                  {t.common.readMore}
                  <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTATIONS */}
      {meetings.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow={h.consult.eyebrow} title={h.consult.title} lead={h.consult.lead} />
            <div className="grid grid-2 stagger">
              {meetings.map((m) => (
                <PostCard key={m.slug} e={m} href={L(`istisareler/${m.slug}/`)} t={t} kind="meeting" />
              ))}
            </div>
            <div className="center mt-l reveal">
              <Link href={L('istisareler/')} className="btn btn--outline">
                {h.consult.link}
                <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ARTICLES */}
      {articles.length > 0 && (
        <section className="section section--paper">
          <div className="container">
            <SectionHead eyebrow={h.articles.eyebrow} title={h.articles.title} lead={h.articles.lead} />
            <div className="grid grid-3 stagger">
              {articles.map((a) => (
                <PostCard key={a.slug} e={a} href={L(`makaleler/${a.slug}/`)} t={t} kind="article" />
              ))}
            </div>
            <div className="center mt-l reveal">
              <Link href={L('makaleler/')} className="btn btn--outline">
                {h.articles.link}
                <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* BOOKS */}
      <section className="section section--navy">
        <PatternBg id="bks" />
        <div className="container" style={{ position: 'relative' }}>
          <SectionHead eyebrow={h.books.eyebrow} title={h.books.title} lead={h.books.lead} />
          <div className="book-shelf stagger">
            {books.slice(0, 4).map((b) => (
              <Link href={L('yayinlar/')} key={b.slug} className="book-shelf-item">
                <img src={b.covers[0]} alt={b.subtitle ? `${b.title}: ${b.subtitle}` : b.title} loading="lazy" decoding="async" width={600} height={900} />
              </Link>
            ))}
          </div>
          <div className="center mt-l reveal">
            <Link href={L('yayinlar/')} className="btn btn--gold">
              {h.books.link}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={h.media.eyebrow} title={h.media.title} lead={h.media.lead} />
          <div className="grid grid-3 stagger">
            {videos.slice(0, 3).map((v) => (
              <Link href={L('multimedya/')} className="card video-card" key={v.id}>
                <span className="lite-yt" aria-hidden="true">
                  <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
                  <span className="lite-play">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
                  </span>
                </span>
                <div className="video-body">
                  <h3>{v.t[locale as 'tr' | 'en' | 'ar'] ?? v.t.tr}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="center mt-l reveal">
            <Link href={L('multimedya/')} className="btn btn--outline">
              {h.media.link}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
