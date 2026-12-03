import type { Metadata } from 'next';
import { LanternArt, PatternBg } from '@/components/art/Art';
import { PageHero, SectionHead } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { CopyButton } from '@/components/Motion';
import { getDict } from '@/lib/i18n';
import { site } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.donate, description: t.donate.hero.lead };
}

export default async function Donate({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const d = t.donate;
  const b = site.bank;

  return (
    <>
      <PageHero eyebrow={d.hero.eyebrow} title={d.hero.title} lead={d.hero.lead} art={<LanternArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/bagis/`, label: t.nav.donate }]} />

      <section className="section">
        <div className="container split">
          <div className="reveal reveal--left">
            <h2>{d.title}</h2>
            <p className="lead">{d.text}</p>
            <ol className="numbered" style={{ marginTop: 28 }}>
              {d.steps.map((s) => (
                <li key={s.t}>
                  <strong>{s.t}</strong>
                  <span>{s.d}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="reveal reveal--right">
            <div className="iban-card">
              <PatternBg id="ib" />
              <div className="shine" />
              <div style={{ position: 'relative' }}>
                <div className="label">{d.labels.iban}</div>
                <div className="iban">{b.iban}</div>
                <dl>
                  <dt>{d.labels.holder}</dt>
                  <dd>{b.holder}</dd>
                  <dt>{d.labels.bank}</dt>
                  <dd>{b.name}</dd>
                  <dt>{d.labels.branch}</dt>
                  <dd>{b.branch}</dd>
                  <dt>{d.labels.currency}</dt>
                  <dd>{b.currency}</dd>
                </dl>
                <CopyButton text={b.iban} label={d.labels.copy} done={d.labels.copied} />
              </div>
            </div>
            <p className="note" style={{ marginTop: 16 }}>{d.note}</p>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead title={d.uses.title} center />
          <div className="grid grid-4 stagger">
            {d.uses.items.map((u) => (
              <div className="card" key={u.t}>
                <div className="card-icon">
                  <Icon name={u.icon} />
                </div>
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
