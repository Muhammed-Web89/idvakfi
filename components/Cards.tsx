import Link from 'next/link';
import type { EntryMeta } from '@/lib/content';
import { formatDate, type Dict } from '@/lib/i18n';
import { ArtByName } from './art/Art';
import { Icon } from './Icon';

export function PostCard({ e, href, t, kind }: { e: EntryMeta; href: string; t: Dict; kind: 'article' | 'meeting' }) {
  return (
    <Link href={href} className="card post-card">
      <div className="post-thumb">
        <ArtByName name={e.art} />
      </div>
      <div className="post-body">
        <div className="post-meta">
          <span className="tag">{kind === 'meeting' ? `${e.number}. ${t.common.meeting}` : e.category}</span>
          <span>{formatDate(e.date, t.lang)}</span>
          {kind === 'article' && <span>{e.readingMinutes} {t.common.minutes}</span>}
        </div>
        <h3>{e.title}</h3>
        <p>{e.summary}</p>
        <span className="card-link">
          {t.common.readMore}
          <Icon name="arrow" />
        </span>
      </div>
    </Link>
  );
}
