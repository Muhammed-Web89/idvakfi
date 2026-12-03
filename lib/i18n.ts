import tr from '@/content/dict/tr';
import en from '@/content/dict/en';
import ar from '@/content/dict/ar';

export const locales = ['tr', 'en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'tr';

export type Dict = typeof tr;

const dicts: Record<Locale, Dict> = { tr, en, ar };

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function getDict(locale: string): Dict {
  return dicts[isLocale(locale) ? locale : defaultLocale];
}

export function dirOf(locale: string): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export const localeNames: Record<Locale, string> = { tr: 'TR', en: 'EN', ar: 'ع' };

export function formatDate(iso: string, locale: string) {
  const map: Record<string, string> = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-EG' };
  return new Date(iso + 'T12:00:00').toLocaleDateString(map[locale] ?? 'tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function staticLocaleParams() {
  return locales.map((locale) => ({ locale }));
}
