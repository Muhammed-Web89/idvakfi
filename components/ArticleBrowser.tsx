'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { EntryMeta } from '@/lib/content';
import type { Dict } from '@/lib/i18n';
import { PostCard } from './Cards';
import { Icon } from './Icon';

/** Türkçe/Arapça duyarlı, aksan ve harekeden bağımsız arama için normalleştirme */
function norm(s: string, lang: string) {
  return s
    .toLocaleLowerCase(lang === 'tr' ? 'tr-TR' : lang)
    .normalize('NFD')
    .replace(/[̀-ًͯ-ْٰ]/g, '')
    .replace(/ı/g, 'i')
    .replace(/[’'‘`]/g, '');
}

const ranges: [number, number][] = [
  [0, Infinity],
  [0, 5],
  [6, 15],
  [16, Infinity],
];

export function ArticleBrowser({ list, t, locale }: { list: EntryMeta[]; t: Dict; locale: string }) {
  const a = t.articles;
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('');
  const [len, setLen] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const cats = useMemo(() => Array.from(new Set(list.map((e) => e.category).filter(Boolean))), [list]);

  const shown = useMemo(() => {
    const terms = norm(q, locale).split(/\s+/).filter(Boolean);
    const [min, max] = ranges[len];
    return list.filter((e) => {
      if (cat && e.category !== cat) return false;
      if (e.readingMinutes < min || e.readingMinutes > max) return false;
      if (!terms.length) return true;
      const hay = norm(`${e.title} ${e.summary} ${e.category} ${e.author ?? ''}`, locale);
      return terms.every((w) => hay.includes(w));
    });
  }, [list, q, cat, len, locale]);

  useEffect(() => {
    gridRef.current?.classList.add('is-visible');
  }, [shown]);

  const filtered = q || cat || len;
  const reset = () => {
    setQ('');
    setCat('');
    setLen(0);
  };

  return (
    <>
      <div className="article-tools reveal">
        <label className="search-box">
          <Icon name="search" size={20} />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={a.search}
            aria-label={a.search}
          />
        </label>
        <div className="filter-bar" role="group" aria-label={t.nav.articles}>
          <button type="button" className="chip" aria-pressed={!cat} onClick={() => setCat('')}>
            {a.allCats}
          </button>
          {cats.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(cat === c ? '' : c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="filter-bar filter-bar--sub" role="group" aria-label={a.length}>
          <span className="filter-label">
            <Icon name="clock" size={16} /> {a.length}
          </span>
          {a.lengths.map((l, i) => (
            <button key={l} type="button" className="chip chip--s" aria-pressed={len === i} onClick={() => setLen(i)}>
              {l}
            </button>
          ))}
        </div>
        <p className="results-line" aria-live="polite">
          <strong>{shown.length}</strong> {a.results}
          {filtered ? (
            <button type="button" className="link-btn" onClick={reset}>
              {a.clear}
            </button>
          ) : null}
        </p>
      </div>

      {shown.length === 0 ? (
        <p className="lead center" style={{ padding: '40px 0' }}>{a.noResults}</p>
      ) : (
        <div className="grid grid-3 stagger" ref={gridRef}>
          {shown.map((e) => (
            <PostCard key={e.slug} e={e} href={`/${locale}/makaleler/${e.slug}/`} t={t} kind="article" />
          ))}
        </div>
      )}
    </>
  );
}
