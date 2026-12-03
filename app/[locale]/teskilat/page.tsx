import type { Metadata } from 'next';
import { GlobeArt, MeetingArt, PatternBg } from '@/components/art/Art';
import { CtaBand, PageHero, PersonCard, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { getDict, type Locale } from '@/lib/i18n';
import { advisoryBoard, advisors, board, committees, founderCities, founderMix, highCouncil } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.organization, description: t.org.hero.lead };
}

export default async function Org({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const o = t.org;
  const l = locale as Locale;
  const total = founderMix.reduce((s, m) => s + m.value, 0);

  return (
    <>
      <PageHero eyebrow={o.hero.eyebrow} title={o.hero.title} lead={o.hero.lead} art={<MeetingArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/teskilat/`, label: t.nav.organization }]} />

      {/* Yönetim Kurulu */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={o.hero.eyebrow} title={o.boardTitle} lead={o.boardLead} />
          <div className="people stagger">
            {board.map((p, i) => (
              <PersonCard key={p.name} name={p.name} role={p.role[l]} lead={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Kurullar */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead title={o.committeesTitle} lead={o.committeesLead} />
          <div className="grid grid-3 stagger">
            {committees.map((c) => (
              <div className="card" key={c.key}>
                <div className="card-icon">
                  <Icon name={c.key === 'audit' ? 'file' : c.key === 'discipline' ? 'shield' : 'scale'} />
                </div>
                <h3>{o.committees[c.key].t}</h3>
                <p style={{ marginBottom: 18 }}>{o.committees[c.key].d}</p>
                <ul className="check-list" style={{ gap: 10 }}>
                  {c.members.map((m) => (
                    <li key={m.name + m.role.tr}>
                      <span>
                        <strong style={{ color: 'var(--navy-900)', fontWeight: 600 }}>{m.name}</strong>
                        <br />
                        <span className="note">{m.role[l]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Danışmanlar */}
      <section className="section">
        <div className="container">
          <div className="board-group">
            <h3 className="reveal">{o.advisorsTitle}</h3>
            <div className="people stagger">
              {advisors.map((p) => (
                <PersonCard key={p.name} name={p.name} role={p.role[l]} />
              ))}
            </div>
          </div>
          <div className="board-group">
            <h3 className="reveal">{o.advisoryTitle}</h3>
            <p className="lead reveal">{o.advisoryLead}</p>
            <div className="people stagger">
              {advisoryBoard.map((p) => (
                <PersonCard key={p.name} name={p.name} role={p.role[l]} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Yüksek İstişare Kurulu */}
      <section className="section section--navy">
        <PatternBg id="yik" />
        <div className="container" style={{ position: 'relative' }}>
          <SectionHead title={o.councilTitle} lead={o.councilLead} center />
          <div className="table-wrap reveal" style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'var(--line-light)' }}>
            <table style={{ color: '#dbe3ee' }}>
              <tbody>
                {highCouncil.map((p) => (
                  <tr key={p.name}>
                    <td style={{ borderColor: 'var(--line-light)', width: '30%' }}>
                      <span className="tag">{p.role[l]}</span>
                    </td>
                    <td style={{ borderColor: 'var(--line-light)', color: '#fff', fontWeight: 600 }}>{p.name}</td>
                    <td style={{ borderColor: 'var(--line-light)', color: 'var(--gold-200)' }}>{p.order[l]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Kurucular */}
      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <SectionHead title={o.foundersTitle} lead={o.foundersLead} />
            <div className="stats reveal" style={{ gridTemplateColumns: '1fr 1fr', marginBottom: 32 }}>
              <div className="stat">
                <div className="stat-num">75</div>
                <div className="stat-label">{o.foundersTitle}</div>
              </div>
              <div className="stat" style={{ borderInlineEnd: 0 }}>
                <div className="stat-num">11</div>
                <div className="stat-label">{o.citiesTitle}</div>
              </div>
            </div>
            <h3 className="reveal">{o.citiesTitle}</h3>
            <div className="chips stagger" style={{ marginBottom: 14 }}>
              {founderCities.map((c) => (
                <span className="chip" key={c}>{c}</span>
              ))}
              <span className="chip" style={{ borderColor: 'var(--gold-500)' }}>🌏 {l === 'tr' ? 'Güney Kore' : l === 'ar' ? 'كوريا الجنوبية' : 'South Korea'}</span>
            </div>
            <p className="note reveal">{o.citiesNote}</p>
          </div>
          <div className="card reveal">
            <h3>{o.mixTitle}</h3>
            <div className="bars">
              {founderMix.map((m) => (
                <div className="bar-row" key={m.key}>
                  <div className="bar-head">
                    <strong>{o.mix[m.key]}</strong>
                    <span>~{m.value}</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ ['--w' as string]: String(m.value / total / 0.3) }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ maxWidth: 180, margin: '28px auto 0' }}>
              <GlobeArt />
            </div>
          </div>
        </div>
        <div className="container">
          <p className="note center reveal mt-l" style={{ maxWidth: 720, marginInline: 'auto' }}>
            {o.privacy}
          </p>
        </div>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
