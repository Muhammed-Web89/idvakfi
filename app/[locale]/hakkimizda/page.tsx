import type { Metadata } from 'next';
import { MihrabArt, PatternBg, RosetteArt, UnityArt } from '@/components/art/Art';
import { CtaBand, PageHero, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { getDict } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.about, description: t.about.vision.text };
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const a = t.about;

  return (
    <>
      <PageHero eyebrow={a.hero.eyebrow} title={a.hero.title} lead={a.hero.lead} art={<MihrabArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/hakkimizda/`, label: t.nav.about }]} />

      {/* Vizyon & Misyon */}
      <section className="section">
        <div className="container split">
          <div className="reveal reveal--left">
            <div className="eyebrow">{a.vision.eyebrow}</div>
            <h2>{a.vision.title}</h2>
            <p className="lead">{a.vision.text}</p>
            <div className="prose" style={{ margin: 0 }}>
              <blockquote>
                <p>{a.vision.quote}</p>
              </blockquote>
            </div>
          </div>
          <div className="reveal reveal--right">
            <div className="eyebrow">{a.mission.eyebrow}</div>
            <h2>{a.mission.title}</h2>
            <ul className="check-list">
              {a.mission.items.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* İlkeler */}
      <section className="section section--paper" id="ilkeler">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 120 }}>
            <SectionHead eyebrow={a.principles.eyebrow} title={a.principles.title} />
            <div className="reveal reveal--zoom" style={{ maxWidth: 300 }}>
              <RosetteArt size={300} />
            </div>
          </div>
          <ol className="numbered stagger">
            {a.principles.items.map((p) => (
              <li key={p.t}>
                <strong>{p.t}</strong>
                <span>{p.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* İşleyiş */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={a.governance.eyebrow} title={a.governance.title} lead={a.governance.lead} center />
          <div className="grid grid-4 stagger">
            {a.governance.items.map((g) => (
              <div className="card" key={g.t}>
                <div className="card-icon">
                  <Icon name={g.icon} />
                </div>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Etik */}
      <section className="section section--navy" id="etik">
        <PatternBg id="et" />
        <div className="container split" style={{ position: 'relative' }}>
          <div className="reveal reveal--left">
            <div className="eyebrow">{a.ethics.eyebrow}</div>
            <h2>{a.ethics.title}</h2>
            <p className="lead">{a.ethics.lead}</p>
            <div className="chips" style={{ margin: '24px 0 32px' }}>
              {a.ethics.items.map((x) => (
                <span className="chip" key={x}>{x}</span>
              ))}
            </div>
            <div className="card card--navy" style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
              <div className="card-icon" style={{ margin: 0, flexShrink: 0 }}>
                <Icon name="shield" />
              </div>
              <p style={{ color: '#fff', fontSize: '1.05rem' }}>{a.ethics.protect}</p>
            </div>
          </div>
          <div className="art-wrap reveal reveal--zoom" style={{ maxWidth: 360, justifySelf: 'center' }}>
            <UnityArt />
          </div>
        </div>
      </section>

      {/* Paydaşlar */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={a.stakeholders.eyebrow} title={a.stakeholders.title} lead={a.stakeholders.lead} />
          <div className="grid grid-4 stagger">
            {a.stakeholders.items.map((s) => (
              <div className="card" key={s.t}>
                <div className="card-icon">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <p className="lead center reveal mt-l" style={{ maxWidth: 760, marginInline: 'auto' }}>
            {a.stakeholders.special}
          </p>
        </div>
      </section>

      {/* Ekonomi */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow={a.economy.eyebrow} title={a.economy.title} lead={a.economy.lead} center />
          <div className="grid grid-3 stagger">
            {a.economy.items.map((e, i) => (
              <div className="card" key={e.t}>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="card-icon">
                  <Icon name={e.icon} />
                </div>
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
