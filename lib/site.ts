// Vakfın resmi, herkese açık bilgileri (eski site + derleme).
// Kişisel cep telefonları bilinçli olarak YAYINLANMAZ (KVKK).

export const site = {
  name: 'Uluslararası İslami Davet Vakfı',
  short: 'İSDAV',
  url: 'https://www.islamidavetvakfi.com',
  email: 'islamidavetvakfi@gmail.com',
  phones: ['+90 534 662 70 40', '+90 549 462 74 17'],
  address: 'Güvercintepe Mah. Fatih Cad. No: 190-192, İç Kapı No: 2, Başakşehir / İstanbul',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=G%C3%BCvercintepe+Mah.+Fatih+Cad.+No%3A190+Ba%C5%9Fak%C5%9Fehir+%C4%B0stanbul',
  uets: '42690-96005-14189',
  bank: {
    name: 'VakıfBank',
    branch: 'Aykosan İkitelli Şubesi',
    holder: 'Uluslararası İslami Davet Vakfı',
    iban: 'TR77 0001 5001 5800 7324 3307 19',
    currency: 'TRY',
  },
  social: {
    x: 'https://x.com/islamidavetvkf',
    youtube: 'https://www.youtube.com/@%C4%B0slamiDavetVakf%C4%B1',
    instagram: 'https://www.instagram.com/islamidavetvakfi',
  },
  // Üyelik formu e-postaya FormSubmit üzerinden iletilir.
  // İlk gönderimde FormSubmit, bu adrese bir onay e-postası yollar; bir kez onaylamak yeterlidir.
  formEndpoint: 'https://formsubmit.co/ajax/islamidavetvakfi@gmail.com',
};

type L = { tr: string; en: string; ar: string };
export type Person = { name: string; role: L; note?: L };

const r = (tr: string, en: string, ar: string): L => ({ tr, en, ar });

export const board: Person[] = [
  { name: 'Ömer Faruk Ocakzade', role: r('Genel Başkan', 'President', 'الرئيس العام') },
  { name: 'Yusuf Temizsoy', role: r('Başkan Vekili', 'Acting President', 'نائب الرئيس بالوكالة') },
  { name: 'M. Zahid Gürsoy', role: r('Başkan Yardımcısı', 'Vice President', 'نائب الرئيس') },
  { name: 'Celal Bucak', role: r('Ekonomik İşlerden Sorumlu Başkan Yardımcısı', 'Vice President, Economic Affairs', 'نائب الرئيس للشؤون الاقتصادية') },
  { name: 'Mürsel Sürücü', role: r('Teşkilatlanmadan Sorumlu Başkan Yardımcısı', 'Vice President, Organisation', 'نائب الرئيس لشؤون التنظيم') },
  { name: 'Cemil Arslan', role: r('Aileden Sorumlu Başkan Yardımcısı', 'Vice President, Family', 'نائب الرئيس لشؤون الأسرة') },
  { name: 'Mehmet Arslan', role: r('Kardeş Kuruluşlardan Sorumlu Başkan Yardımcısı', 'Vice President, Partner Organisations', 'نائب الرئيس للمؤسسات الشقيقة') },
  { name: 'Yılmaz Madenoğlu', role: r('Eğitim İşlerinden Sorumlu Başkan Yardımcısı', 'Vice President, Education', 'نائب الرئيس لشؤون التعليم') },
  { name: 'Yalçın Cebel', role: r('Finansmandan Sorumlu Başkan Yardımcısı', 'Vice President, Finance', 'نائب الرئيس للشؤون المالية') },
  { name: 'Ömer Şener Keskin', role: r('Kurumsal Üyelerden Sorumlu Başkan Yardımcısı', 'Vice President, Corporate Members', 'نائب الرئيس للأعضاء المؤسسيين') },
  { name: 'Süleyman Gülek', role: r('Davet Okulundan Sorumlu Başkan Yardımcısı', 'Vice President, School of Da‘wah', 'نائب الرئيس لمدرسة الدعوة') },
  { name: 'Hacı Ahmet Eroğlu', role: r('Gayrimenkul İşlerinden Sorumlu Yönetim Kurulu Üyesi', 'Board Member, Real Estate', 'عضو مجلس الإدارة لشؤون العقارات') },
];

export const committees: { key: 'audit' | 'discipline' | 'arbitration'; members: Person[] }[] = [
  {
    key: 'audit',
    members: [
      { name: 'İhsan Bermekoğlu', role: r('Başkan', 'Chair', 'الرئيس') },
      { name: 'Mehmet Emin Başpehlivan', role: r('Üye', 'Member', 'عضو') },
      { name: 'Ahmet Faruk Ocakzade', role: r('Üye', 'Member', 'عضو') },
    ],
  },
  {
    key: 'discipline',
    members: [
      { name: 'Av. İsa Kandemir', role: r('Üye · Avukat', 'Member · Lawyer', 'عضو · محامٍ') },
      { name: 'İhsan Bermekoğlu', role: r('Üye', 'Member', 'عضو') },
      { name: 'Murat Gürsoy', role: r('Üye', 'Member', 'عضو') },
    ],
  },
  {
    key: 'arbitration',
    members: [
      { name: 'Doç. Süleyman Akdemir', role: r('Üye · Doçent', 'Member · Assoc. Prof.', 'عضو · أستاذ مشارك') },
      { name: 'Av. İhsan Bermekoğlu', role: r('Üye · Avukat', 'Member · Lawyer', 'عضو · محامٍ') },
      { name: 'Av. Kâmil Özçelik', role: r('Üye · Avukat', 'Member · Lawyer', 'عضو · محامٍ') },
      { name: 'Ömer Faruk Ocakzade', role: r('Üye', 'Member', 'عضو') },
      { name: 'Yusuf Temizsoy', role: r('Üye', 'Member', 'عضو') },
      { name: 'Murat Gürsoy', role: r('Üye', 'Member', 'عضو') },
    ],
  },
];

export const advisors: Person[] = [
  { name: 'İrşadi Akbaş', role: r('İdari Baş Danışman', 'Chief Administrative Adviser', 'كبير المستشارين الإداريين') },
  { name: 'Hasan Ali Coşkun', role: r('İktisadi Konularda Baş Danışman', 'Chief Economic Adviser', 'كبير المستشارين الاقتصاديين') },
  { name: 'Metin Aşar', role: r('Stratejik Danışman · İş İnsanı', 'Strategic Adviser · Businessman', 'مستشار استراتيجي · رجل أعمال') },
];

export const advisoryBoard: Person[] = [
  { name: 'Prof. Dr. Orhan Çeker', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Prof. Dr. Saim Ayaz', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Prof. Dr. Musa Kazım', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Doç. Dr. Abdulkadir Turan', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Ahmet Bulut', role: r('Namaz Platformu Başkanı · Yazar', 'Chair of Namaz Platform · Author', 'رئيس منصة الصلاة · كاتب') },
  { name: 'Rüstem Altınbaş', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Yaşar Yıldırım', role: r('Danışma Kurulu', 'Advisory Board', 'المجلس الاستشاري') },
  { name: 'Şafak Soy', role: r('Türkmen Dernek Federasyonu Temsilcisi', 'Representative, Turkmen Associations Federation', 'ممثل اتحاد الجمعيات التركمانية') },
  { name: 'Veli Kamiloğlu', role: r('Danışma Kurulu · Güney Kore', 'Advisory Board · South Korea', 'المجلس الاستشاري · كوريا الجنوبية') },
];

export const highCouncil: (Person & { order: L })[] = [
  ['Seyyit Ünal Esmer', 'Nakşi-Kadiri', 'Naqshbandi-Qadiri', 'النقشبندية-القادرية', 's'],
  ['Mesut Arslan', 'Nakşi', 'Naqshbandi', 'النقشبندية', 's'],
  ['Fazlı Arslan', 'Nakşi', 'Naqshbandi', 'النقشبندية', 's'],
  ['Seyyit Hüseyin Köse Balaban', 'Nakşi-Kadiri', 'Naqshbandi-Qadiri', 'النقشبندية-القادرية', 's'],
  ['Seyyit Ali Paşa Yazan', 'Şazeli', 'Shadhili', 'الشاذلية', 's'],
  ['Seyyit Muhammet Tevfik Öztürk', 'Kadiri-Rufai', 'Qadiri-Rifa‘i', 'القادرية-الرفاعية', 's'],
  ['Yakup Yıldırım', 'Nakşi', 'Naqshbandi', 'النقشبندية', 's'],
  ['Yusuf Ezel', 'Nakşi', 'Naqshbandi', 'النقشبندية', 's'],
  ['Abdülhamid Coşkun', 'el-Kadiri ez-Zaferi', 'al-Qadiri az-Zafiri', 'القادرية الظافرية', 's'],
  ['Abdullah Dağıstani', 'Nakşi', 'Naqshbandi', 'النقشبندية', 'so'],
  ['Şerafettin Dağıstani', 'Nakşi', 'Naqshbandi', 'النقشبندية', 'ho'],
  ['Yusuf Temizsoy', 'Nakşi', 'Naqshbandi', 'النقشبندية', 'h'],
  ['Cemal Aksakallı', 'Kadiri', 'Qadiri', 'القادرية', 'h'],
  ['Ömer Faruk Ocakzade', '—', '—', '—', 'm'],
].map(([name, t, e, a, k]) => {
  const titles: Record<string, L> = {
    s: r('Şeyh', 'Shaykh', 'شيخ'),
    so: r('Şeyh (Onursal)', 'Shaykh (Honorary)', 'شيخ (فخري)'),
    ho: r('Seyyit / Halife (Onursal)', 'Sayyid / Khalifa (Honorary)', 'سيد / خليفة (فخري)'),
    h: r('Halife', 'Khalifa', 'خليفة'),
    m: r('Üye · Yönetim Temsilcisi', 'Member · Board Representative', 'عضو · ممثل الإدارة'),
  };
  return { name, role: titles[k], order: r(t, e, a) };
});

// Kurucular Kurulu — meslek dağılımı (rapor verilerine göre, toplam 75)
export const founderMix = [
  { key: 'business', value: 20 },
  { key: 'academia', value: 9 },
  { key: 'spiritual', value: 10 },
  { key: 'law', value: 7 },
  { key: 'technical', value: 6 },
  { key: 'culture', value: 2 },
  { key: 'other', value: 21 },
] as const;

export const founderCities = [
  'İstanbul', 'Bursa', 'Kocaeli', 'Sakarya', 'Yalova', 'Bolu', 'Ankara', 'Kırıkkale', 'Antalya', 'Kayseri', 'Manisa',
];

export const partners = {
  ngos: [
    'Asilyar Anadolu Seyyidleri Derneği',
    'İstanbul Stratejik Düşünce Derneği',
    'KİM Vakfı',
    'Bülent Akarcalı Anadolu Feneri Spor Kulübü',
  ],
  companies: [
    'Osmanlı Mimari İnşaat A.Ş.',
    'Bortek Mekanik Mühendislik',
    'Bünyamin Arslan Sigorta',
    'Güzel Kent A.Ş.',
    'Sancak International A.Ş.',
  ],
  network: [
    'Medeniyetler Arası Mevlevi Kültürü Derneği',
    'Yedi Beyza Tasavvuf İlim Kültür Derneği',
    'Dost Kalkınma ve İş Dünyası Derneği',
    'Anadolu Seyyidleri İlim Yardımlaşma Derneği',
    'Mehmet Akif Ersoy Derneği',
    'Evliyalı Köyü Yardım ve Kalkındırma Derneği',
    'Kardeşlik Kültür ve Dayanışma Yörük Türkmen Derneği',
    'Bekir Türel Rahmet Köprüsü Derneği',
    'Sesleniş Derneği',
    'İhramcızade İlim İrfan Sosyal Yardımlaşma Derneği',
    'Uluslararası Kudüs Derneği',
    'İslami Davet Cemiyetleri Platformu',
    'Yabancı Yatırımcıları Koruma Derneği',
    'Gayret Derneği',
  ],
};

export function initials(name: string) {
  const clean = name.replace(/^(Prof\.|Dr\.|Doç\.|Av\.|Seyyit|M\.)\s*/g, '').replace(/(Prof\.|Dr\.|Doç\.|Av\.)\s*/g, '');
  const parts = clean.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts[parts.length - 1]?.[0] ?? '')).toLocaleUpperCase('tr-TR');
}
