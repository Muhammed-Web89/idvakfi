import type { Metadata } from 'next';
import Link from 'next/link';
import { GateArt, PatternBg, RosetteArt } from '@/components/art/Art';
import { PageHero, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { QuestionForm } from '@/components/QuestionForm';
import { getExplore } from '@/content/pages/explore';
import { getDict } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const x = getExplore(locale);
  return { title: getDict(locale).nav.explore, description: x.hero.lead };
}

export default async function Explore({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const x = getExplore(locale);

  return (
    <>
      <PageHero
        eyebrow={x.hero.eyebrow}
        title={x.hero.title}
        lead={x.hero.lead}
        art={<GateArt />}
        crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/kesfet/`, label: t.nav.explore }]}
        actions={
          <div className="btn-row" style={{ marginTop: 30 }}>
            <a href="#soru-sor" className="btn btn--gold">
              {x.hero.ask}
              <Icon name="chat" />
            </a>
            <a href="#islam-nedir" className="btn btn--ghost">
              {x.hero.learn}
            </a>
          </div>
        }
      />

      {/* İslam nedir */}
      <section className="section" id="islam-nedir">
        <div className="container split">
          <div className="reveal">
            <div className="eyebrow">{x.what.eyebrow}</div>
            <h2>{x.what.title}</h2>
            <p className="lead">{x.what.p1}</p>
            <p>{x.what.p2}</p>
          </div>
          <div className="grid stagger" style={{ gap: 14 }}>
            {x.what.facts.map((f) => (
              <div key={f.t} className="info-box">
                <div className="card-icon">
                  <Icon name={f.icon} />
                </div>
                <div>
                  <strong>{f.t}</strong>
                  <span>{f.d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* İhlâs */}
      <section className="section section--navy quote-band section--tight">
        <PatternBg id="ix" />
        <div className="container" style={{ position: 'relative' }}>
          <div className="reveal" style={{ width: 96, margin: '0 auto 20px' }}>
            <RosetteArt size={96} />
          </div>
          <blockquote className="reveal">
            <p className="ar" lang="ar">{x.ikhlas.ar}</p>
            {x.ikhlas.tr && <p className="tr">{x.ikhlas.tr}</p>}
            <cite>— {x.ikhlas.cite}</cite>
          </blockquote>
        </div>
      </section>

      {/* İman esasları */}
      <section className="section" id="iman">
        <div className="container">
          <SectionHead eyebrow={x.faith.eyebrow} title={x.faith.title} lead={x.faith.lead} />
          <div className="grid grid-3 stagger">
            {x.faith.items.map((f, i) => (
              <div className="card" key={f.t}>
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="card-icon">
                  <Icon name={f.icon} />
                </div>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* İslam'ın şartları */}
      <section className="section section--navy" id="ibadet">
        <PatternBg id="ps" />
        <div className="container" style={{ position: 'relative' }}>
          <SectionHead eyebrow={x.pillars.eyebrow} title={x.pillars.title} lead={x.pillars.lead} center />
          <div className="pillars stagger">
            {x.pillars.items.map((p) => (
              <div className="pillar" key={p.t}>
                <div className="pillar-letter">{p.l}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Şehadet */}
      <section className="section section--paper">
        <div className="container">
          <div className="shahada reveal">
            <div className="eyebrow">{x.shahada.eyebrow}</div>
            <h2>{x.shahada.title}</h2>
            <p className="shahada-ar" lang="ar" dir="rtl">{x.shahada.ar}</p>
            {x.shahada.translit && <p className="shahada-translit">{x.shahada.translit}</p>}
            {x.shahada.meaning && <p className="shahada-meaning">“{x.shahada.meaning}”</p>}
            <p className="shahada-note">{x.shahada.note}</p>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="section" id="sss">
        <div className="container">
          <SectionHead eyebrow={x.faq.eyebrow} title={x.faq.title} lead={x.faq.lead} />
          <div className="faq stagger">
            {x.faq.items.map((f, i) => (
              <details key={f.q} className="faq-item" open={i === 0}>
                <summary>
                  <span>{f.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Soru sor */}
      <section className="section section--paper" id="soru-sor">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal">
            <div className="eyebrow">{x.ask.eyebrow}</div>
            <h2>{x.ask.title}</h2>
            <p className="lead">{x.ask.lead}</p>
            <ul className="check-list" style={{ marginTop: 26 }}>
              {x.ask.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <Link href={`/${locale}/multimedya/`} className="btn btn--outline" style={{ marginTop: 30 }}>
              {t.nav.media}
              <Icon name="youtube" />
            </Link>
          </div>
          <div className="form-card reveal">
            <QuestionForm f={x.ask.form} />
          </div>
        </div>
      </section>
    </>
  );
}
