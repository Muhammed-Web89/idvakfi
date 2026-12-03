import type { Metadata } from 'next';
import { MeetingArt } from '@/components/art/Art';
import { CtaBand, PageHero } from '@/components/Blocks';
import { PostCard } from '@/components/Cards';
import { getEntries } from '@/lib/content';
import { getDict } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.consultations, description: t.consultations.hero.lead };
}

export default async function Consultations({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const list = getEntries('istisareler', locale);
  return (
    <>
      <PageHero eyebrow={t.consultations.hero.eyebrow} title={t.consultations.hero.title} lead={t.consultations.hero.lead} art={<MeetingArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/istisareler/`, label: t.nav.consultations }]} />
      <section className="section">
        <div className="container">
          {list.length === 0 ? (
            <p className="lead center">{t.consultations.empty}</p>
          ) : (
            <div className="grid grid-2 stagger">
              {list.map((m) => (
                <PostCard key={m.slug} e={m} href={`/${locale}/istisareler/${m.slug}/`} t={t} kind="meeting" />
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
