'use client';

import { useState } from 'react';
import type { Book, BooksText } from '@/content/pages/books';
import { Icon } from './Icon';

type Lang = 'tr' | 'en' | 'ar';

export function BookCard({ b, bt, lang }: { b: Book; bt: BooksText; lang: Lang }) {
  const [i, setI] = useState(0);
  const full = b.subtitle ? `${b.title}: ${b.subtitle}` : b.title;
  return (
    <article className="book-card">
      <div className="book-cover">
        <img src={b.covers[i]} alt={`${full} — ${bt.coverN}`} loading="lazy" decoding="async" width={600} height={900} />
        <span className={`book-status book-status--${b.status}`}>{bt.status[b.status]}</span>
      </div>
      {b.covers.length > 1 && (
        <div className="book-covers" role="group" aria-label={bt.covers}>
          {b.covers.map((c, n) => (
            <button key={c} type="button" aria-pressed={i === n} aria-label={`${bt.coverN} ${n + 1}`} onClick={() => setI(n)}>
              <img src={c} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <div className="book-body">
        <span className="tag">{b.topic[lang]}</span>
        <h3 lang="tr" dir="ltr">{b.title}</h3>
        {b.subtitle && <p className="book-sub" lang="tr" dir="ltr">{b.subtitle}</p>}
        {lang !== 'tr' && bt.origTitle && <p className="note">{bt.origTitle}</p>}
        {b.author && <p className="book-author">{b.author}</p>}
        <p className="book-about">{b.about[lang]}</p>
        {b.status === 'yayinda' && b.buyUrl && (
          <a className="card-link" href={b.buyUrl} target="_blank" rel="noopener noreferrer">
            {bt.buy}
            <Icon name="arrow" />
          </a>
        )}
      </div>
    </article>
  );
}
