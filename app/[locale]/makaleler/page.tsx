import type { Metadata } from 'next';
import { BookArt } from '@/components/art/Art';
import { CtaBand, PageHero } from '@/components/Blocks';
import { ArticleBrowser } from '@/components/ArticleBrowser';
import { getEntries, toMeta } from '@/lib/content';
import { getDict } from '@/lib/i18n';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.nav.articles, description: t.articles.hero.lead };
}

export default async function Articles({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const list = getEntries('articles', locale);
  return (
    <>
      <PageHero eyebrow={t.articles.hero.eyebrow} title={t.articles.hero.title} lead={t.articles.hero.lead} art={<BookArt />} crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/makaleler/`, label: t.nav.articles }]} />
      <section className="section">
        <div className="container">
          {list.length === 0 ? (
            <p className="lead center">{t.articles.empty}</p>
          ) : (
            <ArticleBrowser list={list.map(toMeta)} t={t} locale={locale} />
          )}
        </div>
      </section>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
