import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export type Collection = 'articles' | 'istisareler';

export type Entry = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  author?: string;
  speaker?: string;
  place?: string;
  number?: number;
  art?: string;
  readingMinutes: number;
  html: string;
  toc: { id: string; text: string }[];
};

/** Liste ve arama için gövdesiz özet */
export type EntryMeta = Omit<Entry, 'html' | 'toc'>;

function slugify(text: string, used: Set<string>) {
  let base = text
    .toLocaleLowerCase('tr-TR')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/g, '')
    .replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c] as string)
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'bolum';
  let id = base;
  for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
  used.add(id);
  return id;
}

/** h2 başlıklarına kimlik verir ve içindekiler listesini çıkarır */
function withToc(html: string) {
  const used = new Set<string>();
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
    const id = slugify(text, used);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

const root = path.join(process.cwd(), 'content');

function dirFor(collection: Collection, locale: string) {
  return path.join(root, collection, locale);
}

function parse(file: string, slug: string): Entry {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ''),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ''),
    category: String(data.category ?? ''),
    author: data.author ? String(data.author) : undefined,
    speaker: data.speaker ? String(data.speaker) : undefined,
    place: data.place ? String(data.place) : undefined,
    number: data.number ? Number(data.number) : undefined,
    art: data.art ? String(data.art) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    ...withToc(marked.parse(content, { async: false }) as string),
  };
}

export function getEntries(collection: Collection, locale: string): Entry[] {
  const dir = dirFor(collection, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parse(path.join(dir, f), f.replace(/\.md$/, '')))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getEntry(collection: Collection, locale: string, slug: string): Entry | null {
  const file = path.join(dirFor(collection, locale), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  return parse(file, slug);
}

/** Tüm dillerdeki slug'ları birleştirir (statik sayfa üretimi için). */
export function allSlugs(collection: Collection, locales: readonly string[]) {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const e of getEntries(collection, locale)) out.push({ locale, slug: e.slug });
  }
  return out;
}

export function toMeta({ html: _h, toc: _t, ...rest }: Entry): EntryMeta {
  return rest;
}
