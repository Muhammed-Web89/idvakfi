import type { Metadata } from 'next';
import { LanternArt, PatternBg, SkyArt } from '@/components/art/Art';
import { PageHero } from '@/components/Blocks';
import { Icon } from '@/components/Icon';
import { VideoGallery } from '@/components/VideoGallery';
import { getMedia, videos } from '@/content/pages/media';
import { getDict, isLocale } from '@/lib/i18n';
import { site } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale).nav.media, description: getMedia(locale).hero.lead };
}

export default async function Media({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const m = getMedia(locale);
  const lang = isLocale(locale) ? locale : 'tr';

  return (
    <>
      <PageHero
        eyebrow={m.hero.eyebrow}
        title={m.hero.title}
        lead={m.hero.lead}
        art={<div style={{ borderRadius: 24, overflow: 'hidden' }}><SkyArt variant={1} /></div>}
        crumbs={[{ href: `/${locale}/`, label: t.nav.home }, { href: `/${locale}/multimedya/`, label: t.nav.media }]}
      />

      <section className="section">
        <div className="container">
          <VideoGallery videos={videos} m={m} lang={lang} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <PatternBg id="yt" className="page-hero-pattern" />
            <div style={{ position: 'relative' }}>
              <div className="eyebrow">{m.channel.eyebrow}</div>
              <h2>{m.channel.title}</h2>
              <p>{m.channel.text}</p>
              <div className="btn-row">
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                  {m.channel.subscribe}
                  <Icon name="youtube" />
                </a>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  {m.channel.follow}
                </a>
              </div>
            </div>
            <div className="art">
              <LanternArt />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
