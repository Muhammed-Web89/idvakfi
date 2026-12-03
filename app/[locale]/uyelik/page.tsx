import type { Metadata } from 'next';
import { GateArt, PatternBg } from '@/components/art/Art';
import { PageHero, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { MembershipForm } from '@/components/MembershipForm';
import { getDict } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.membership, description: t.membership.hero.lead };
}

export default async function Membership({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const m = t.membership;

  return (
    <>
      <PageHero eyebrow={m.hero.eyebrow} title={m.hero.title} lead={m.hero.lead} art={<GateArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/uyelik/`, label: t.nav.membership }]} />

      {/* Süreç */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={m.steps.eyebrow} title={m.steps.title} center />
          <div className="steps stagger">
            {m.steps.items.map((s, i) => (
              <div className="step" key={s.t}>
                <div className="step-dot">{i + 1}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Türler */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow={m.types.eyebrow} title={m.types.title} />
          <div className="grid grid-3 stagger">
            {m.types.items.map((x) => (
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

      {/* Vazifeler */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={m.duties.eyebrow} title={m.duties.title} lead={m.duties.lead} />
          <ol className="numbered grid grid-2 stagger">
            {m.duties.items.map((d) => (
              <li key={d.t}>
                <strong>{d.t}</strong>
                <span>{d.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vasıflar & yasaklar */}
      <section className="section section--navy">
        <PatternBg id="vs" />
        <div className="container grid grid-2" style={{ position: 'relative', gap: 48 }}>
          <div className="reveal reveal--left">
            <div className="eyebrow">{m.qualities.eyebrow}</div>
            <h2>{m.qualities.title}</h2>
            <ul className="check-list" style={{ marginTop: 24 }}>
              {m.qualities.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="reveal reveal--right">
            <div className="eyebrow">{m.forbidden.eyebrow}</div>
            <h2>{m.forbidden.title}</h2>
            <ul className="check-list x-list" style={{ marginTop: 24 }}>
              {m.forbidden.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="card card--navy" style={{ marginTop: 28 }}>
              <p>{m.forbidden.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section" id="basvuru">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div style={{ position: 'sticky', top: 120 }}>
            <SectionHead eyebrow={m.form.eyebrow} title={m.form.title} lead={m.form.lead} />
            <div className="reveal reveal--zoom" style={{ maxWidth: 260 }}>
              <GateArt />
            </div>
          </div>
          <div className="form-card reveal">
            <MembershipForm f={m.form} />
          </div>
        </div>
      </section>
    </>
  );
}
