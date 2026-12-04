// Yayınlar sayfası: vakfın kitapları.
// YENİ KİTAP EKLEMEK: kapak görselini public/kitaplar/ klasörüne koyun ve `books` listesine bir kayıt ekleyin.
//   status → 'matbaada' (yakında çıkacak) | 'yayinda' (yayınlandı)
//   covers → kapak görselleri; birden fazla verilirse kartta kapak seçenekleri olarak gösterilir
//   author → yazar adı belli değilse boş bırakın ('')
//   buyUrl → yayınlandığında satış/indirme bağlantısı (isteğe bağlı)

import type { Locale } from '@/lib/i18n';

type L = { tr: string; en: string; ar: string };
export type BookStatus = 'matbaada' | 'yayinda';
export type Book = {
  slug: string;
  status: BookStatus;
  covers: string[];
  title: string; // kapakta yazan özgün (Türkçe) ad
  subtitle?: string;
  author?: string;
  topic: L;
  about: L;
  buyUrl?: string;
};

export const books: Book[] = [
  {
    slug: 'iman-ve-aksiyon',
    status: 'matbaada',
    covers: ['/kitaplar/iman-ve-aksiyon.jpg'],
    title: 'İman ve Aksiyon',
    subtitle: 'Kontrol Kimde?',
    topic: { tr: 'İman ve Şahsiyet', en: 'Faith & Character', ar: 'الإيمان والشخصية' },
    about: {
      tr: 'İman, sadece inanmak değil; doğru yönde harekete geçmek ve kendini kontrol edebilmektir.',
      en: 'Faith is not only believing; it is setting out in the right direction and being able to govern oneself.',
      ar: 'الإيمان ليس مجرد اعتقاد، بل هو الانطلاق في الاتجاه الصحيح والقدرة على ضبط النفس.',
    },
  },
  {
    slug: 'cihad-hal-diliyle-gonul-fethi',
    status: 'matbaada',
    covers: ['/kitaplar/cihad-hal-diliyle-gonul-fethi.jpg'],
    title: 'Cihad',
    subtitle: 'Hal Diliyle Gönül Fethi',
    topic: { tr: 'Davet', en: 'Da‘wah', ar: 'الدعوة' },
    about: {
      tr: 'Sözden önce hâl ile; ahlakı, merhameti ve örnek yaşantısıyla gönülleri fetheden bir davet anlayışı.',
      en: 'An understanding of the call that wins hearts through conduct before words: through character, mercy and example.',
      ar: 'فهمٌ للدعوة يفتح القلوب بلسان الحال قبل المقال: بالأخلاق والرحمة والقدوة الحسنة.',
    },
  },
  {
    slug: 'saf-saf-dirilis',
    status: 'matbaada',
    covers: ['/kitaplar/saf-saf-dirilis.jpg'],
    title: 'Saf Saf Diriliş',
    subtitle: 'Mersus',
    topic: { tr: 'Ümmetin Birliği', en: 'Unity of the Ummah', ar: 'وحدة الأمة' },
    about: {
      tr: '“Kenetlenmiş bir bina gibi” (Saf, 61:4) saf tutan bir ümmetin yeniden dirilişi üzerine.',
      en: 'On the revival of an ummah that stands in ranks “like a solid structure” (as-Saff 61:4).',
      ar: 'عن نهضة أمةٍ تقف صفًّا «كأنهم بنيان مرصوص» (الصف: ٤).',
    },
  },
  {
    slug: 'en-kiymetli-miras',
    status: 'matbaada',
    covers: ['/kitaplar/en-kiymetli-miras.jpg', '/kitaplar/en-kiymetli-miras-bordo.jpg'],
    title: 'En Kıymetli Miras',
    subtitle: 'Gönülde Filizlenen Güzel Ahlâk',
    topic: { tr: 'Aile ve Ahlak', en: 'Family & Character', ar: 'الأسرة والأخلاق' },
    about: {
      tr: 'Nesilden nesile aktarılan en değerli emanet: çocukların gönlünde filizlenen güzel ahlak.',
      en: 'The most precious trust passed from generation to generation: good character growing in the hearts of children.',
      ar: 'أثمن أمانة تنتقل من جيل إلى جيل: حُسن الخُلق الذي ينبت في قلوب الأبناء.',
    },
  },
];

export type BooksText = {
  hero: { eyebrow: string; title: string; lead: string };
  upcoming: { eyebrow: string; title: string; lead: string };
  published: { eyebrow: string; title: string; empty: string };
  status: Record<BookStatus, string>;
  covers: string;
  coverN: string;
  buy: string;
  notify: { title: string; text: string; cta: string };
  origTitle: string;
};

const text: Record<Locale, BooksText> = {
  tr: {
    hero: {
      eyebrow: 'Yayınlarımız',
      title: 'Davete kalemle hizmet',
      lead: 'Vakfımızın iman, davet, ümmetin birliği ve aile üzerine hazırladığı kitaplar. Yayınlanan ve yakında okuyucuyla buluşacak eserlerimizi burada paylaşıyoruz.',
    },
    upcoming: {
      eyebrow: 'Yakında',
      title: 'Matbaadaki kitaplarımız',
      lead: 'Baskı aşamasındaki bu eserler çok yakında okuyucularla buluşacak.',
    },
    published: {
      eyebrow: 'Yayınlananlar',
      title: 'Yayınlanan kitaplarımız',
      empty: 'Matbaadaki kitaplarımız yayınlandıkça burada yer alacak.',
    },
    status: { matbaada: 'Matbaada', yayinda: 'Yayında' },
    covers: 'Kapak seçenekleri',
    coverN: 'Kapak',
    buy: 'Kitabı edinin',
    notify: {
      title: 'Kitaplar çıktığında haberdar olun',
      text: 'Yeni kitaplarımızı ve dağıtım noktalarını sosyal medya hesaplarımızdan duyuruyoruz. Toplu sipariş ve kitap bağışı için bizimle iletişime geçebilirsiniz.',
      cta: 'İletişime Geçin',
    },
    origTitle: '',
  },
  en: {
    hero: {
      eyebrow: 'Publications',
      title: 'Serving the call with the pen',
      lead: 'Books prepared by our foundation on faith, da‘wah, the unity of the ummah and the family. Here we share our published works and those soon to reach readers.',
    },
    upcoming: {
      eyebrow: 'Coming soon',
      title: 'Books at the printer',
      lead: 'These works are being printed and will reach readers very soon.',
    },
    published: {
      eyebrow: 'Published',
      title: 'Published books',
      empty: 'Our books at the printer will appear here as they are published.',
    },
    status: { matbaada: 'At the printer', yayinda: 'Available' },
    covers: 'Cover options',
    coverN: 'Cover',
    buy: 'Get the book',
    notify: {
      title: 'Be the first to know',
      text: 'We announce new books and where to find them on our social media accounts. Contact us for bulk orders or to donate books.',
      cta: 'Contact Us',
    },
    origTitle: 'Original Turkish title',
  },
  ar: {
    hero: {
      eyebrow: 'إصداراتنا',
      title: 'نخدم الدعوة بالقلم',
      lead: 'كتب أعدّها الوقف في الإيمان والدعوة ووحدة الأمة والأسرة. نشارك هنا إصداراتنا المنشورة والتي ستصل إلى القرّاء قريبًا.',
    },
    upcoming: {
      eyebrow: 'قريبًا',
      title: 'كتب قيد الطباعة',
      lead: 'هذه المؤلفات في مرحلة الطباعة وستصل إلى القرّاء قريبًا جدًّا.',
    },
    published: {
      eyebrow: 'المنشورات',
      title: 'الكتب المنشورة',
      empty: 'ستظهر هنا كتبنا التي قيد الطباعة فور نشرها.',
    },
    status: { matbaada: 'قيد الطباعة', yayinda: 'متوفر' },
    covers: 'خيارات الغلاف',
    coverN: 'غلاف',
    buy: 'احصل على الكتاب',
    notify: {
      title: 'كن أول من يعلم',
      text: 'نعلن عن كتبنا الجديدة وأماكن توزيعها عبر حساباتنا في وسائل التواصل. تواصل معنا للطلبات الجماعية أو للتبرع بالكتب.',
      cta: 'تواصل معنا',
    },
    origTitle: 'العنوان الأصلي بالتركية',
  },
};

export function getBooksText(locale: string): BooksText {
  return text[(locale in text ? locale : 'tr') as Locale];
}
