// Multimedya sayfası: YouTube kanalındaki videolar ve sayfa metinleri.
// YENİ VİDEO EKLEMEK: `videos` listesinin EN BAŞINA bir satır ekleyin.
//   id   → YouTube adresindeki kimlik (youtube.com/watch?v=BURASI veya youtube.com/shorts/BURASI)
//   cat  → 'ibadet' | 'siyer' | 'aile' | 'hayat' | 'gezi'
//   t    → başlık (tr / en / ar). Videolar Türkçedir; diğer dillerde başlık çevirisi gösterilir.

import type { Locale } from '@/lib/i18n';

export type VideoCat = 'ibadet' | 'siyer' | 'aile' | 'hayat' | 'gezi';
type L = { tr: string; en: string; ar: string };
export type Video = { id: string; date: string; cat: VideoCat; short?: boolean; featured?: boolean; t: L };

const v = (id: string, date: string, cat: VideoCat, tr: string, en: string, ar: string, extra: Partial<Video> = {}): Video => ({
  id,
  date,
  cat,
  t: { tr, en, ar },
  ...extra,
});

export const videos: Video[] = [
  v('gtYGMzhpbFs', '2026-08-24', 'siyer', 'Hz. Ali ve Hicretin Sırrı', 'Ali (ra) and the Secret of the Hijrah', 'علي رضي الله عنه وسرّ الهجرة', { short: true }),
  v('e3kc47hovro', '2026-08-21', 'gezi', 'Semerkant ve Buhara Gezisi · İslam’ın İzinde', 'A Journey to Samarkand and Bukhara · In the Footsteps of Islam', 'رحلة إلى سمرقند وبخارى · على خطى الإسلام', { featured: true }),
  v('tTcHOhTku_A', '2026-08-19', 'ibadet', 'Camilerin Önemi ve Manevi Değeri', 'The Importance and Spiritual Value of Mosques', 'مكانة المساجد وقيمتها الروحية'),
  v('3lOqzibLxsE', '2026-08-17', 'siyer', 'Hz. Âdem’e Verilen Üç Büyük Nimet', 'Three Great Blessings Given to Adam (as)', 'ثلاث نعم عظيمة أُعطيها آدم عليه السلام'),
  v('hZZGBUksGzA', '2026-08-16', 'siyer', 'Arafat’ta Söylenen Dört Şey', 'Four Truths Spoken at Arafat', 'أربعة أمور قيلت في عرفات'),
  v('FvDJiGSDGBA', '2026-08-09', 'ibadet', 'Beş Vakit Namazın Önemi ve Nimetleri', 'The Importance and Blessings of the Five Daily Prayers', 'أهمية الصلوات الخمس وبركاتها', { short: true }),
  v('SATxltEzrQg', '2026-07-30', 'siyer', 'Sahabeler, Peygamberimizin Getirdiği Din Hakkında Ne Dedi?', 'What Did the Companions Say About the Religion the Prophet Brought?', 'ماذا قال الصحابة عن الدين الذي جاء به النبي ﷺ؟'),
  v('EwkWcVB5sSI', '2026-07-29', 'aile', 'Çocuk Terbiyesinin İncelikleri ve 40 Hadis', 'The Subtleties of Raising Children and the 40 Hadith', 'دقائق تربية الأبناء والأربعون حديثًا'),
  v('4Tra9FiOeSs', '2026-07-26', 'ibadet', 'Sabır ve Hacet Namazının Önemi', 'Patience and the Prayer of Need', 'الصبر وأهمية صلاة الحاجة', { short: true }),
  v('_3MukCNjY0k', '2026-07-25', 'hayat', 'Dinin Kolaylıkları', 'The Ease of the Religion', 'يُسر الدين'),
  v('136ZZCcP3wo', '2026-07-23', 'hayat', 'Dine ve Dünyaya Faydalı Olmanın Önemi', 'Being Beneficial to Both Faith and World', 'أهمية النفع للدين والدنيا'),
  v('bTsjrZA158U', '2026-07-20', 'hayat', 'Musibet Anında Ne Yapmalı?', 'What to Do in Times of Hardship?', 'ماذا نفعل عند المصيبة؟'),
  v('uelHvSQDm9g', '2026-07-17', 'aile', 'Hasta Ziyaretinin Faziletleri', 'The Virtues of Visiting the Sick', 'فضائل عيادة المريض'),
  v('HVP_OyfPNuU', '2026-07-15', 'siyer', 'Çobanlıktan Veliliğe İbretlik Bir Hikâye', 'From Shepherd to Saint: A Story of Lessons', 'من راعٍ إلى وليّ: قصة فيها عبرة'),
  v('AIVE0_x1v8U', '2026-07-14', 'aile', 'Evliliğin Önemi ve Mutluluğun Sırrı', 'The Importance of Marriage and the Secret of Happiness', 'أهمية الزواج وسرّ السعادة'),
];

export type MediaText = {
  hero: { eyebrow: string; title: string; lead: string };
  featured: string;
  speaker: string;
  all: string;
  cats: Record<VideoCat, string>;
  short: string;
  play: string;
  watchOn: string;
  langNote: string;
  channel: { eyebrow: string; title: string; text: string; subscribe: string; follow: string };
};

const text: Record<Locale, MediaText> = {
  tr: {
    hero: {
      eyebrow: 'Multimedya',
      title: 'Sohbetler, kısa videolar ve geziler',
      lead: 'Vakfımızın YouTube kanalında yayınlanan sohbetler, “İslam’ın İzinde” gezi programları ve kısa hatırlatmalar tek bir yerde.',
    },
    featured: 'Öne çıkan',
    speaker: 'Nimetullah Hoca',
    all: 'Tümü',
    cats: { ibadet: 'İbadet', siyer: 'Siyer ve Kıssalar', aile: 'Aile', hayat: 'İslam ve Hayat', gezi: 'İslam’ın İzinde' },
    short: 'Kısa',
    play: 'Videoyu oynat',
    watchOn: 'YouTube’da izle',
    langNote: '',
    channel: {
      eyebrow: 'Kanalımız',
      title: 'Yeni videolardan haberdar olun',
      text: 'Her hafta yeni sohbet ve kısa videolar yayınlıyoruz. Kanalımıza abone olarak bu hayra ortak olabilir, paylaşarak davete katkı sunabilirsiniz.',
      subscribe: 'YouTube’da Abone Ol',
      follow: 'Instagram’da Takip Et',
    },
  },
  en: {
    hero: {
      eyebrow: 'Media',
      title: 'Talks, short videos and journeys',
      lead: 'Talks published on our foundation’s YouTube channel, the “In the Footsteps of Islam” travel programme and short reminders, all in one place.',
    },
    featured: 'Featured',
    speaker: 'Nimetullah Hoca',
    all: 'All',
    cats: { ibadet: 'Worship', siyer: 'Seerah & Stories', aile: 'Family', hayat: 'Islam & Life', gezi: 'Footsteps of Islam' },
    short: 'Short',
    play: 'Play video',
    watchOn: 'Watch on YouTube',
    langNote: 'Videos are in Turkish; titles are translated.',
    channel: {
      eyebrow: 'Our channel',
      title: 'Stay up to date with new videos',
      text: 'We publish new talks and short videos every week. Subscribe to our channel to share in this good work, and help the call by sharing it.',
      subscribe: 'Subscribe on YouTube',
      follow: 'Follow on Instagram',
    },
  },
  ar: {
    hero: {
      eyebrow: 'المرئيات',
      title: 'دروس ومقاطع قصيرة ورحلات',
      lead: 'الدروس المنشورة على قناة الوقف في يوتيوب، وبرنامج الرحلات «على خطى الإسلام»، وتذكيرات قصيرة، في مكان واحد.',
    },
    featured: 'مختارات',
    speaker: 'الشيخ نعمة الله',
    all: 'الكل',
    cats: { ibadet: 'العبادات', siyer: 'السيرة والقصص', aile: 'الأسرة', hayat: 'الإسلام والحياة', gezi: 'على خطى الإسلام' },
    short: 'قصير',
    play: 'تشغيل المقطع',
    watchOn: 'شاهد على يوتيوب',
    langNote: 'المقاطع باللغة التركية، والعناوين مترجمة.',
    channel: {
      eyebrow: 'قناتنا',
      title: 'تابع المقاطع الجديدة',
      text: 'ننشر كل أسبوع دروسًا ومقاطع قصيرة جديدة. اشترك في قناتنا لتكون شريكًا في هذا الخير، وساهم في الدعوة بمشاركتها.',
      subscribe: 'اشترك في يوتيوب',
      follow: 'تابعنا على إنستغرام',
    },
  },
};

export function getMedia(locale: string): MediaText {
  return text[(locale in text ? locale : 'tr') as Locale];
}
