import type { Metadata } from 'next';
import { BookArt, GlobeArt, PatternBg, UnityArt } from '@/components/art/Art';
import { CtaBand, PageHero, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { getDict } from '@/lib/i18n';
import { partners } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.activities, description: t.activities.hero.lead };
}

export default async function Activities({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const a = t.activities;
  const p = a.partnerships;

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} lead={a.hero.lead} art={<BookArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/faaliyetler/`, label: t.nav.activities }]} />

      {/* Eğitim */}
      <section className="section" id="egitim">
        <div className="container">
          <SectionHead eyebrow={a.education.eyebrow} title={a.education.title} lead={a.education.lead} />
          <div className="grid grid-3 stagger">
            {a.education.items.map((x) => (
              <div className="card" key={x.t}>
                <div className="card-icon">
                  <Icon name={x.icon} />
                </div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>

          <div className="cta-band reveal mt-l" style={{ gridTemplateColumns: '1fr' }}>
            <PatternBg id="fi" />
            <div style={{ position: 'relative' }}>
              <h2 style={{ marginBottom: 8 }}>{a.education.fiveI.t}</h2>
              <p>{a.education.fiveI.d}</p>
              <div className="pillars stagger" style={{ marginTop: 26 }}>
                {a.education.fiveI.items.map((x) => (
                  <div className="pillar" key={x} style={{ padding: '22px 12px' }}>
                    <div className="pillar-letter" style={{ width: 52, height: 52, fontSize: '1.4rem' }}>{x.replace(/^[‘']/, '').slice(0, 1)}</div>
                    <h3 style={{ margin: 0 }}>{x}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Birimler */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow={a.units.eyebrow} title={a.units.title} lead={a.units.lead} />
          <div className="grid grid-4 stagger">
            {a.units.items.map((x) => (
              <div className="card" key={x.t}>
                <div className="card-icon">
                  <Icon name={x.icon} />
                </div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* İş birlikleri */}
      <section className="section" id="isbirlikleri">
        <div className="container">
          <div className="split" style={{ marginBottom: 48 }}>
            <SectionHead eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
            <div className="art-wrap reveal reveal--zoom" style={{ maxWidth: 280, justifySelf: 'end' }}>
              <UnityArt />
            </div>
          </div>
          <div className="grid grid-2 stagger">
            <div className="card">
              <div className="card-icon">
                <Icon name="handshake" />
              </div>
              <h3>{p.kim.t}</h3>
              <p style={{ marginBottom: 18 }}>{p.kim.d}</p>
              <ul className="check-list">
                {p.kim.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="card-icon">
                <Icon name="file" />
              </div>
              <h3>{p.protocol.t}</h3>
              <p style={{ marginBottom: 18 }}>{p.protocol.d}</p>
              <div className="grid grid-2" style={{ gap: 12, marginBottom: 16 }}>
                {[p.protocol.a, p.protocol.b].map((s) => (
                  <div key={s.t} style={{ padding: 16, borderRadius: 14, background: 'var(--ivory)', border: '1px solid var(--line)' }}>
                    <strong style={{ color: 'var(--navy-900)' }}>{s.t}</strong>
                    <p style={{ fontSize: '0.92rem' }}>{s.d}</p>
                  </div>
                ))}
              </div>
              <p className="note">{p.protocol.audit}</p>
            </div>
          </div>

          <div className="card reveal mt-l">
            <div className="split" style={{ gap: 30 }}>
              <div>
                <h3>{p.platform.t}</h3>
                <p>{p.platform.d}</p>
              </div>
              <ul className="check-list">
                {p.platform.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-3 mt-l">
            {[
              { t: p.ngos, list: partners.ngos },
              { t: p.companies, list: partners.companies },
              { t: p.network, list: partners.network },
            ].map((g) => (
              <div key={g.t} className="reveal">
                <h3 style={{ fontSize: '1.15rem' }}>{g.t}</h3>
                <div className="chips stagger">
                  {g.list.map((n) => (
                    <span className="chip" key={n}>{n}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hedefler */}
      <section className="section section--navy" id="hedefler">
        <PatternBg id="hd" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="split" style={{ marginBottom: 48 }}>
            <SectionHead eyebrow={a.goals.eyebrow} title={a.goals.title} lead={a.goals.lead} />
            <div className="art-wrap reveal reveal--zoom" style={{ maxWidth: 300, justifySelf: 'end' }}>
              <GlobeArt />
            </div>
          </div>
          <div className="grid grid-3 stagger">
            {a.goals.items.map((g) => (
              <div className="card card--navy" key={g.t}>
                <div className="kpi">
                  <b>{g.n}</b>
                </div>
                <h3 style={{ marginTop: 16 }}>{g.t}</h3>
                <p>{g.d}</p>
              </div>
            ))}
          </div>
          <p className="lead center reveal mt-l" style={{ maxWidth: 720, marginInline: 'auto' }}>
            {a.goals.extra}
          </p>
        </div>
      </section>

      {/* Mekânlar */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={a.places.eyebrow} title={a.places.title} center />
          <div className="grid grid-3 stagger">
            {a.places.items.map((x) => (
              <div className="card" key={x.t}>
                <div className="card-icon">
                  <Icon name="pin" />
                </div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
