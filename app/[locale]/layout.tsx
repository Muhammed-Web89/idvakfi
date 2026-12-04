import type { Metadata, Viewport } from 'next';
import { Amiri, IBM_Plex_Sans_Arabic, Inter, Playfair_Display } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Blocks';
import { ScrollProgress } from '@/components/Motion';
import { dirOf, getDict, isLocale, locales, staticLocaleParams } from '@/lib/i18n';
import { site } from '@/lib/site';

const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], variable: '--f-playfair', display: 'swap' });
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--f-inter', display: 'swap' });
const amiri = Amiri({ subsets: ['arabic', 'latin'], weight: ['400', '700'], variable: '--f-amiri', display: 'swap' });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600'], variable: '--f-plex-ar', display: 'swap' });

export const dynamicParams = false;
export function generateStaticParams() {
  return staticLocaleParams();
}

export const viewport: Viewport = { themeColor: '#0b1f38' };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.siteTitle, template: `%s · ${t.siteTitle}` },
    description: t.siteDescription,
    icons: { icon: '/favicon.svg' },
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/`])),
    },
    openGraph: { title: t.siteTitle, description: t.siteDescription, type: 'website', locale },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const L = (p: string) => `/${locale}/${p}`;
  const nav = [
    { href: L(''), label: t.nav.home, mobileOnly: true },
    { href: L('kesfet/'), label: t.nav.explore },
    { href: L('hakkimizda/'), label: t.nav.about },
    { href: L('teskilat/'), label: t.nav.organization },
    { href: L('faaliyetler/'), label: t.nav.activities },
    { href: L('istisareler/'), label: t.nav.consultations },
    { href: L('makaleler/'), label: t.nav.articles },
    { href: L('yayinlar/'), label: t.nav.books },
    { href: L('multimedya/'), label: t.nav.media },
    { href: L('uyelik/'), label: t.nav.membership, mobileOnly: true },
    { href: L('bagis/'), label: t.nav.donate },
    { href: L('iletisim/'), label: t.nav.contact },
  ];

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${playfair.variable} ${inter.variable} ${amiri.variable} ${plexAr.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal,.stagger>*{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main" className="skip-link">
          {locale === 'tr' ? 'İçeriğe geç' : locale === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}
        </a>
        <ScrollProgress />
        <Header locale={locale} nav={nav} brand={t.brand} tagline={t.tagline} cta={t.nav.membership} menuLabel={t.menu} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
