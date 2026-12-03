'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { MediaText, Video, VideoCat } from '@/content/pages/media';
import { formatDate } from '@/lib/i18n';
import { Icon } from './Icon';

type Lang = 'tr' | 'en' | 'ar';

const thumb = (id: string, hi = false) => `https://i.ytimg.com/vi/${id}/${hi ? 'maxresdefault' : 'hqdefault'}.jpg`;
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

/** Önce yalnızca küçük resim yüklenir; tıklanınca YouTube oynatıcısı gelir (düşük bant genişliği dostu). */
function LitePlayer({ v, lang, m, big }: { v: Video; lang: Lang; m: MediaText; big?: boolean }) {
  const [on, setOn] = useState(false);
  const title = v.t[lang];
  if (on) {
    return (
      <div className="lite-yt is-on">
        <iframe
          src={embed(v.id)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="lite-yt" onClick={() => setOn(true)} aria-label={`${m.play}: ${title}`}>
      <img src={thumb(v.id, big)} alt="" loading={big ? 'eager' : 'lazy'} decoding="async"
        onError={(e) => { if (big) (e.currentTarget as HTMLImageElement).src = thumb(v.id); }} />
      <span className="lite-play" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
      </span>
      {v.short && <span className="lite-badge">{m.short}</span>}
    </button>
  );
}

export function VideoGallery({ videos, m, lang }: { videos: Video[]; m: MediaText; lang: Lang }) {
  const [cat, setCat] = useState<VideoCat | 'all'>('all');
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = useMemo(() => videos.filter((v) => v.id !== featured.id), [videos, featured]);
  const shown = cat === 'all' ? rest : rest.filter((v) => v.cat === cat);
  const cats = (Object.keys(m.cats) as VideoCat[]).filter((c) => rest.some((v) => v.cat === c));
  const gridRef = useRef<HTMLDivElement>(null);

  // Filtre değişince kartlar görünür kalsın (stagger animasyonu yeniden tetiklenmesin)
  useEffect(() => {
    gridRef.current?.classList.add('is-visible');
  }, [cat]);

  return (
    <>
      <div className="video-featured reveal">
        <LitePlayer v={featured} lang={lang} m={m} big />
        <div className="video-featured-info">
          <span className="tag">{m.featured} · {m.cats[featured.cat]}</span>
          <h2>{featured.t[lang]}</h2>
          <p className="video-meta">
            <Icon name="mic" size={16} /> {m.speaker}
            <span aria-hidden="true">·</span>
            {formatDate(featured.date, lang)}
          </p>
          {m.langNote && <p className="note">{m.langNote}</p>}
          <a className="btn btn--outline" href={`https://www.youtube.com/watch?v=${featured.id}`} target="_blank" rel="noopener noreferrer">
            {m.watchOn}
            <Icon name="youtube" />
          </a>
        </div>
      </div>

      <div className="filter-bar" role="toolbar" aria-label={m.hero.eyebrow}>
        <button type="button" className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
          {m.all} <small>{rest.length}</small>
        </button>
        {cats.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {m.cats[c]} <small>{rest.filter((v) => v.cat === c).length}</small>
          </button>
        ))}
      </div>

      <div className="grid grid-3 stagger video-grid" ref={gridRef}>
        {shown.map((v) => (
          <article className="card video-card" key={v.id}>
            <LitePlayer v={v} lang={lang} m={m} />
            <div className="video-body">
              <div className="post-meta">
                <span className="tag">{m.cats[v.cat]}</span>
                <span>{formatDate(v.date, lang)}</span>
              </div>
              <h3>{v.t[lang]}</h3>
              <a className="card-link" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">
                {m.watchOn}
                <Icon name="arrow" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
