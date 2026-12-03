import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EntryPage } from '@/components/EntryPage';
import { allSlugs, getEntries, getEntry } from '@/lib/content';
import { getDict, locales } from '@/lib/i18n';

export const dynamicParams = false;
export function generateStaticParams() {
  return allSlugs('istisareler', locales);
}

type P = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const e = getEntry('istisareler', locale, slug);
  return e ? { title: e.title, description: e.summary } : {};
}

export default async function Page({ params }: P) {
  const { locale, slug } = await params;
  const e = getEntry('istisareler', locale, slug);
  if (!e) notFound();
  const others = getEntries('istisareler', locale).filter((x) => x.slug !== slug);
  return <EntryPage e={e} t={getDict(locale)} locale={locale} kind="meeting" others={others} />;
}
