// "Keşfet: İslam'ı Öğren" sayfasının metinleri (TR / EN / AR).
// İslam'ı yeni tanıyanlar için sade, Kur’an ve Sünnet ölçüsünde temel bilgiler.

import type { Locale } from '@/lib/i18n';

type Item = { icon: string; t: string; d: string };

export type ExploreText = {
  hero: { eyebrow: string; title: string; lead: string; ask: string; learn: string };
  what: { eyebrow: string; title: string; p1: string; p2: string; facts: Item[] };
  ikhlas: { ar: string; tr: string; cite: string };
  faith: { eyebrow: string; title: string; lead: string; items: Item[] };
  pillars: { eyebrow: string; title: string; lead: string; items: { l: string; t: string; d: string }[] };
  shahada: { eyebrow: string; title: string; ar: string; translit: string; meaning: string; note: string };
  faq: { eyebrow: string; title: string; lead: string; items: { q: string; a: string }[] };
  ask: {
    eyebrow: string;
    title: string;
    lead: string;
    points: string[];
    form: {
      name: string;
      email: string;
      country: string;
      topic: string;
      topics: string[];
      question: string;
      kvkk: string;
      submit: string;
      sending: string;
      ok: string;
      err: string;
    };
  };
};

const tr: ExploreText = {
  hero: {
    eyebrow: 'Keşfet · İslam’ı Öğren',
    title: 'Zamanı aşan mesajı keşfedin',
    lead: 'İslam’ı merak edenler ve yeni tanıyanlar için; inanç esaslarını, ibadetleri ve en çok sorulan soruları sade bir dille bir araya getirdik.',
    ask: 'Sorunuzu Sorun',
    learn: 'Temel bilgilerle başlayın',
  },
  what: {
    eyebrow: 'İslam nedir?',
    title: 'Allah’a teslim olmak, kalbin huzuru bulması',
    p1: '“İslam” kelimesi Arapçada teslimiyet, barış ve esenlik anlamlarına gelen “s-l-m” kökünden gelir. İslam; insanın, kendisini ve kâinatı yaratan tek Allah’a gönülden teslim olması ve hayatını O’nun rızasına göre düzenlemesidir.',
    p2: 'Müslümanlar; Hz. Âdem’den Hz. Muhammed’e (s.a.v.) kadar gönderilen bütün peygamberlerin aynı tevhid mesajını getirdiğine inanır. Kur’an-ı Kerim bu mesajın son ve korunmuş halidir.',
    facts: [
      { icon: 'star', t: 'Tevhid', d: 'Allah birdir; O’nun eşi, benzeri ve ortağı yoktur.' },
      { icon: 'book', t: 'Kur’an-ı Kerim', d: 'Allah’ın, Hz. Muhammed’e (s.a.v.) 23 yılda indirdiği son kitap.' },
      { icon: 'globe', t: 'Evrensel mesaj', d: 'Irk, renk ve dil ayırmadan bütün insanlığa hitap eder.' },
    ],
  },
  ikhlas: {
    ar: 'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    tr: 'De ki: O Allah birdir. Allah Samed’dir; her şey O’na muhtaçtır. O doğurmamış ve doğurulmamıştır. Hiçbir şey O’na denk değildir.',
    cite: 'İhlâs Sûresi, 112:1–4',
  },
  faith: {
    eyebrow: 'İnanç esasları',
    title: 'İmanın altı esası',
    lead: 'Bir Müslümanın kalben tasdik ettiği temel inanç esasları, Cibrîl hadisinde Peygamber Efendimiz (s.a.v.) tarafından şöyle sayılmıştır.',
    items: [
      { icon: 'star', t: 'Allah’a iman', d: 'Allah’ın varlığına, birliğine, isim ve sıfatlarına; tek yaratıcı ve tek ibadet edilecek olduğuna inanmak.' },
      { icon: 'sparkle', t: 'Meleklere iman', d: 'Nurdan yaratılmış, Allah’ın emirlerini yerine getiren ve O’na asla isyan etmeyen varlıklara inanmak.' },
      { icon: 'book', t: 'Kitaplara iman', d: 'Tevrat, Zebur, İncil ve Kur’an başta olmak üzere Allah’ın peygamberlerine indirdiği kitaplara inanmak.' },
      { icon: 'users', t: 'Peygamberlere iman', d: 'Hz. Âdem’den Hz. Muhammed’e (s.a.v.) kadar bütün peygamberlere ayrım yapmadan inanmak.' },
      { icon: 'compass', t: 'Ahiret gününe iman', d: 'Ölümden sonra dirilişe, hesaba, cennet ve cehenneme; her insanın yaptığının karşılığını göreceğine inanmak.' },
      { icon: 'scale', t: 'Kadere iman', d: 'Hayrın ve şerrin Allah’ın ilmi ve takdiri dahilinde olduğuna; insanın ise iradesiyle sorumlu tutulduğuna inanmak.' },
    ],
  },
  pillars: {
    eyebrow: 'İbadetler',
    title: 'İslam’ın beş şartı',
    lead: '“İslam beş temel üzerine bina edilmiştir.” (Buhârî, Müslim) Bu beş ibadet, Müslümanın gündelik hayatına yön veren direklerdir.',
    items: [
      { l: '1', t: 'Kelime-i Şehadet', d: 'Allah’tan başka ilah olmadığına ve Muhammed’in O’nun kulu ve elçisi olduğuna şahitlik etmek.' },
      { l: '2', t: 'Namaz', d: 'Günde beş vakit Allah’ın huzuruna durmak; kulun Rabbiyle buluşması.' },
      { l: '3', t: 'Oruç', d: 'Ramazan ayı boyunca tan yerinin ağarmasından güneş batana kadar yeme, içme ve nefsî arzulardan uzak durmak.' },
      { l: '4', t: 'Zekât', d: 'Belli bir zenginliğe ulaşan kişinin malının bir kısmını ihtiyaç sahipleriyle paylaşması.' },
      { l: '5', t: 'Hac', d: 'Gücü yeten her Müslümanın ömründe bir kez Kâbe’yi ziyaret ederek haccetmesi.' },
    ],
  },
  shahada: {
    eyebrow: 'Müslüman olmak',
    title: 'İslam’a ilk adım: Şehadet',
    ar: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit: 'Eşhedü en lâ ilâhe illallâh ve eşhedü enne Muhammeden abdühû ve resûlüh.',
    meaning: 'Şahitlik ederim ki Allah’tan başka ilah yoktur ve yine şahitlik ederim ki Muhammed O’nun kulu ve elçisidir.',
    note: 'Müslüman olmak için bir kuruma kayıt, bir din adamının izni ya da özel bir tören gerekmez. Bu sözü anlamını bilerek ve kalben inanarak söylemek yeterlidir. Bu adımı atmak isteyen ya da sorularını konuşmak isteyen herkesle gönüllü ekibimiz yüz yüze veya çevrim içi görüşmeye hazırdır.',
  },
  faq: {
    eyebrow: 'Sık sorulan sorular',
    title: 'Merak edilenler',
    lead: 'İslam’ı yeni tanıyanların en sık sorduğu sorulara kısa cevaplar. Sorunuzun cevabını bulamazsanız aşağıdaki formdan bize yazabilirsiniz.',
    items: [
      { q: 'Müslümanlar kime ibadet eder?', a: 'Müslümanlar yalnızca, her şeyi yaratan tek Allah’a ibadet eder. “Allah” kelimesi Arapçada “ilah” anlamına gelir; Arap Hristiyanlar da Tanrı için aynı kelimeyi kullanır. Müslümanlar Hz. Muhammed’e (s.a.v.) değil, onun tebliğ ettiği Allah’a ibadet eder.' },
      { q: 'Hz. Muhammed (s.a.v.) kimdir?', a: 'Miladi 571 yılında Mekke’de doğmuş, 40 yaşında peygamberlik görevi verilmiş son peygamberdir. Güvenilirliği sebebiyle peygamberlikten önce de “el-Emîn” (güvenilir) diye anılırdı. Hayatı ve sözleri (Sünnet), Kur’an’ın en güzel uygulaması olarak Müslümanlara örnektir.' },
      { q: 'Müslümanlar Hz. İsa’ya ve Hz. Musa’ya inanır mı?', a: 'Evet. Hz. İsa ve Hz. Musa, İslam’da büyük peygamberler arasındadır ve onlara iman etmek imanın şartlarındandır. Kur’an’da Hz. İsa’nın annesi Hz. Meryem’in adını taşıyan bir sure bulunur ve Hz. Musa’nın adı Kur’an’da en çok geçen peygamber ismidir.' },
      { q: 'Kur’an nasıl bir kitaptır?', a: 'Kur’an, Allah’ın Cebrâil (a.s.) aracılığıyla Hz. Muhammed’e (s.a.v.) 23 yılda indirdiği kelamıdır. 114 sureden oluşur; indirildiği günden bu yana hem ezberlerde hem de yazılı nüshalarda harfi harfine korunmuştur. Bugün dünyanın dört bir yanında milyonlarca hafız Kur’an’ın tamamını ezbere bilmektedir.' },
      { q: 'İslam şiddeti onaylar mı?', a: 'Hayır. Kur’an, haksız yere bir insanı öldürmeyi bütün insanlığı öldürmekle, bir insanın hayatını kurtarmayı da bütün insanlığı kurtarmakla bir tutar (Mâide, 5:32). “Dinde zorlama yoktur” (Bakara, 2:256) ilkesiyle inanç hürriyeti güvence altındadır. Davet; hikmet ve güzel öğütle yapılır (Nahl, 16:125).' },
      { q: 'Müslüman olmak için Arapça bilmek gerekir mi?', a: 'Hayır. İslam her dilden ve her milletten insana hitap eder. Namazda okunan bazı kısa sureler ve dualar zamanla Arapça öğrenilir; ancak bu, Müslüman olmanın ön şartı değildir. Kur’an’ın anlamı, pek çok dilde meallerle okunabilir.' },
      { q: 'Yeni Müslüman olan biri nereden başlamalı?', a: 'Önce imanın esaslarını öğrenmek, ardından abdest ve namazı adım adım öğrenmek iyi bir başlangıçtır. Acele etmeden, yakınındaki bir caminin ya da güvenilir bir kurumun desteğiyle ilerlemek önemlidir. Vakfımız, talep eden herkese ücretsiz rehberlik ve kaynak desteği sunar.' },
    ],
  },
  ask: {
    eyebrow: 'Sorun · Öğrenin',
    title: 'İslam hakkında sorunuz mu var?',
    lead: 'Hiçbir soru küçük değildir. Merak ettiğinizi yazın; ilim ehli gönüllülerimiz size en kısa sürede, sizin dilinizde dönüş yapsın.',
    points: [
      'Sorularınız gizli tutulur, hiçbir yerde yayınlanmaz.',
      'Türkçe, İngilizce ve Arapça cevap verilir.',
      'İsterseniz yüz yüze ya da çevrim içi görüşme ayarlanır.',
    ],
    form: {
      name: 'Adınız',
      email: 'E-posta adresiniz',
      country: 'Ülke / şehir',
      topic: 'Konu',
      topics: ['İnanç (Akide)', 'İbadetler', 'Kur’an ve Peygamber', 'Müslüman olmak', 'Diğer'],
      question: 'Sorunuz',
      kvkk: 'Bilgilerimin yalnızca soruma cevap verilmesi amacıyla kullanılmasını kabul ediyorum.',
      submit: 'Soruyu Gönder',
      sending: 'Gönderiliyor…',
      ok: 'Sorunuz bize ulaştı. Teşekkür ederiz; en kısa sürede e-posta ile dönüş yapacağız.',
      err: 'Gönderim sırasında bir sorun oluştu. Lütfen tekrar deneyin ya da doğrudan yazın:',
    },
  },
};

const en: ExploreText = {
  hero: {
    eyebrow: 'Explore · Learn about Islam',
    title: 'Discover the timeless message',
    lead: 'For those who are curious about Islam or just getting to know it: the articles of faith, the acts of worship and the most frequently asked questions, in plain words.',
    ask: 'Ask a Question',
    learn: 'Start with the basics',
  },
  what: {
    eyebrow: 'What is Islam?',
    title: 'Submitting to God, finding peace of heart',
    p1: 'The word “Islam” comes from the Arabic root “s-l-m”, which carries the meanings of submission, peace and safety. Islam is the wholehearted submission of a person to the One God who created them and the universe, and the shaping of one’s life according to His pleasure.',
    p2: 'Muslims believe that every prophet, from Adam to Muhammad (peace be upon him), brought the same message of the oneness of God. The Qur’an is the final and preserved form of that message.',
    facts: [
      { icon: 'star', t: 'Tawhid', d: 'God is One; He has no partner, equal or likeness.' },
      { icon: 'book', t: 'The Qur’an', d: 'The final scripture, revealed to Muhammad (pbuh) over 23 years.' },
      { icon: 'globe', t: 'A universal message', d: 'Addressed to all humanity, regardless of race, colour or language.' },
    ],
  },
  ikhlas: {
    ar: 'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    tr: 'Say: He is God, the One. God, the Self-Sufficient, upon whom all depend. He neither begets nor was He begotten. And there is none comparable to Him.',
    cite: 'Surah al-Ikhlas, 112:1–4',
  },
  faith: {
    eyebrow: 'Articles of faith',
    title: 'The six pillars of faith',
    lead: 'The core beliefs a Muslim affirms in the heart were listed by the Prophet (pbuh) in the well-known Hadith of Jibril.',
    items: [
      { icon: 'star', t: 'Belief in God', d: 'Believing in His existence and oneness, His names and attributes; that He alone creates and He alone is worshipped.' },
      { icon: 'sparkle', t: 'Belief in the angels', d: 'Believing in beings created from light who carry out God’s commands and never disobey Him.' },
      { icon: 'book', t: 'Belief in the scriptures', d: 'Believing in the books God revealed to His prophets, including the Torah, the Psalms, the Gospel and the Qur’an.' },
      { icon: 'users', t: 'Belief in the prophets', d: 'Believing in all the prophets from Adam to Muhammad (pbuh), without making distinction between them.' },
      { icon: 'compass', t: 'Belief in the Last Day', d: 'Believing in resurrection after death, the reckoning, Paradise and Hell; that everyone will meet the outcome of their deeds.' },
      { icon: 'scale', t: 'Belief in divine decree', d: 'Believing that good and evil occur within God’s knowledge and decree, while each person is accountable for their own choices.' },
    ],
  },
  pillars: {
    eyebrow: 'Worship',
    title: 'The five pillars of Islam',
    lead: '“Islam is built upon five.” (Bukhari, Muslim) These five acts of worship are the pillars that shape a Muslim’s daily life.',
    items: [
      { l: '1', t: 'Shahada', d: 'Testifying that there is no god but God, and that Muhammad is His servant and messenger.' },
      { l: '2', t: 'Prayer (Salah)', d: 'Standing before God five times a day: the meeting of the servant with their Lord.' },
      { l: '3', t: 'Fasting', d: 'Abstaining from food, drink and desires from dawn to sunset throughout the month of Ramadan.' },
      { l: '4', t: 'Zakat', d: 'Sharing a portion of one’s wealth with those in need once it reaches a set threshold.' },
      { l: '5', t: 'Pilgrimage (Hajj)', d: 'Performing the pilgrimage to the Ka‘bah once in a lifetime, for every Muslim who is able.' },
    ],
  },
  shahada: {
    eyebrow: 'Becoming Muslim',
    title: 'The first step: the Shahada',
    ar: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit: 'Ash-hadu an lā ilāha illallāh, wa ash-hadu anna Muḥammadan ‘abduhū wa rasūluh.',
    meaning: 'I bear witness that there is no god but God, and I bear witness that Muhammad is His servant and messenger.',
    note: 'Becoming Muslim requires no registration, no permission from a cleric and no special ceremony. Saying these words with understanding and sincere belief is enough. Our volunteers are ready to meet, in person or online, anyone who wishes to take this step or simply talk through their questions.',
  },
  faq: {
    eyebrow: 'Frequently asked',
    title: 'Common questions',
    lead: 'Short answers to the questions most often asked by people discovering Islam. If you cannot find your answer, write to us using the form below.',
    items: [
      { q: 'Whom do Muslims worship?', a: 'Muslims worship only the One God who created everything. “Allah” is simply the Arabic word for God; Arab Christians use the same word. Muslims do not worship Muhammad (pbuh); they worship the God whose message he conveyed.' },
      { q: 'Who is Muhammad (pbuh)?', a: 'He is the final prophet, born in Mecca in 571 CE and given prophethood at the age of forty. Even before prophethood he was known as “al-Amin”, the trustworthy. His life and sayings (the Sunnah) are the finest living example of the Qur’an for Muslims.' },
      { q: 'Do Muslims believe in Jesus and Moses?', a: 'Yes. Jesus and Moses are among the greatest prophets in Islam, and believing in them is part of faith. A chapter of the Qur’an is named after Mary, the mother of Jesus, and Moses is the prophet mentioned by name most often in the Qur’an.' },
      { q: 'What kind of book is the Qur’an?', a: 'The Qur’an is the word of God, revealed to Muhammad (pbuh) through the angel Gabriel over 23 years. It has 114 chapters and has been preserved letter for letter, both in memory and in writing, since the day it was revealed. Millions around the world today know the entire Qur’an by heart.' },
      { q: 'Does Islam approve of violence?', a: 'No. The Qur’an equates unjustly killing one person with killing all of humanity, and saving one life with saving all of humanity (al-Ma’idah 5:32). With the principle “There is no compulsion in religion” (al-Baqarah 2:256) freedom of belief is protected. The call to faith is made with wisdom and good counsel (an-Nahl 16:125).' },
      { q: 'Do I need to know Arabic to become Muslim?', a: 'No. Islam speaks to people of every language and nation. A few short chapters and supplications recited in prayer are learned in Arabic over time, but this is not a precondition for becoming Muslim. The meaning of the Qur’an can be read in translations in many languages.' },
      { q: 'Where should a new Muslim begin?', a: 'A good start is learning the articles of faith, then learning ablution and prayer step by step. It is important to move at a steady pace, with the support of a nearby mosque or a trustworthy organisation. Our foundation offers free guidance and resources to anyone who asks.' },
    ],
  },
  ask: {
    eyebrow: 'Ask · Learn',
    title: 'Do you have a question about Islam?',
    lead: 'No question is too small. Write to us about whatever you are curious about, and our knowledgeable volunteers will reply as soon as possible, in your language.',
    points: [
      'Your questions are kept confidential and never published.',
      'Answers are given in Turkish, English and Arabic.',
      'If you wish, an in-person or online meeting can be arranged.',
    ],
    form: {
      name: 'Your name',
      email: 'Your email address',
      country: 'Country / city',
      topic: 'Topic',
      topics: ['Belief (Aqidah)', 'Worship', 'The Qur’an and the Prophet', 'Becoming Muslim', 'Other'],
      question: 'Your question',
      kvkk: 'I agree that my details will be used only to answer my question.',
      submit: 'Send Question',
      sending: 'Sending…',
      ok: 'Your question has reached us. Thank you; we will reply by email as soon as possible.',
      err: 'Something went wrong while sending. Please try again or write to us directly:',
    },
  },
};

const ar: ExploreText = {
  hero: {
    eyebrow: 'اكتشف · تعرّف على الإسلام',
    title: 'اكتشف الرسالة التي تتجاوز الزمن',
    lead: 'لمن يريد أن يتعرّف على الإسلام أو بدأ يتعرّف عليه حديثًا: جمعنا أركان الإيمان والعبادات وأكثر الأسئلة شيوعًا بلغة سهلة واضحة.',
    ask: 'اطرح سؤالك',
    learn: 'ابدأ بالأساسيات',
  },
  what: {
    eyebrow: 'ما هو الإسلام؟',
    title: 'الاستسلام لله وطمأنينة القلب',
    p1: 'كلمة «الإسلام» مشتقة من الجذر العربي «س ل م» الذي يحمل معاني الاستسلام والسلام والسلامة. والإسلام هو أن يُسلِم الإنسان قلبه طوعًا لله الواحد الذي خلقه وخلق الكون، وأن يُقيم حياته على ما يرضيه سبحانه.',
    p2: 'يؤمن المسلمون بأن جميع الأنبياء من آدم إلى محمد ﷺ جاؤوا برسالة التوحيد نفسها، وأن القرآن الكريم هو الصورة الأخيرة المحفوظة لهذه الرسالة.',
    facts: [
      { icon: 'star', t: 'التوحيد', d: 'الله واحد لا شريك له ولا ندّ ولا مثيل.' },
      { icon: 'book', t: 'القرآن الكريم', d: 'آخر الكتب السماوية، نزل على محمد ﷺ في ثلاث وعشرين سنة.' },
      { icon: 'globe', t: 'رسالة عالمية', d: 'تخاطب البشرية جمعاء دون تمييز بين عِرق أو لون أو لغة.' },
    ],
  },
  ikhlas: {
    ar: 'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
    tr: '',
    cite: 'سورة الإخلاص، ١١٢: ١–٤',
  },
  faith: {
    eyebrow: 'أركان الإيمان',
    title: 'أركان الإيمان الستة',
    lead: 'ذكر النبي ﷺ في حديث جبريل المشهور أصولَ الإيمان التي يُصدّق بها المسلم بقلبه.',
    items: [
      { icon: 'star', t: 'الإيمان بالله', d: 'الإيمان بوجوده ووحدانيته وأسمائه وصفاته، وأنه وحده الخالق المستحق للعبادة.' },
      { icon: 'sparkle', t: 'الإيمان بالملائكة', d: 'الإيمان بمخلوقات من نور يفعلون ما يؤمرون ولا يعصون الله ما أمرهم.' },
      { icon: 'book', t: 'الإيمان بالكتب', d: 'الإيمان بالكتب التي أنزلها الله على رسله، ومنها التوراة والزبور والإنجيل والقرآن.' },
      { icon: 'users', t: 'الإيمان بالرسل', d: 'الإيمان بجميع الأنبياء من آدم إلى محمد ﷺ دون تفريق بين أحد منهم.' },
      { icon: 'compass', t: 'الإيمان باليوم الآخر', d: 'الإيمان بالبعث بعد الموت والحساب والجنة والنار، وأن كل إنسان يلقى جزاء عمله.' },
      { icon: 'scale', t: 'الإيمان بالقدر', d: 'الإيمان بأن الخير والشر بعلم الله وتقديره، وأن الإنسان مسؤول عن اختياره.' },
    ],
  },
  pillars: {
    eyebrow: 'العبادات',
    title: 'أركان الإسلام الخمسة',
    lead: '«بُني الإسلام على خمس» (البخاري ومسلم). هذه العبادات الخمس هي الأعمدة التي تنظّم حياة المسلم اليومية.',
    items: [
      { l: '١', t: 'الشهادتان', d: 'شهادة أن لا إله إلا الله وأن محمدًا عبده ورسوله.' },
      { l: '٢', t: 'الصلاة', d: 'الوقوف بين يدي الله خمس مرات في اليوم؛ لقاء العبد بربه.' },
      { l: '٣', t: 'الصيام', d: 'الإمساك عن الطعام والشراب والشهوات من الفجر إلى غروب الشمس طوال شهر رمضان.' },
      { l: '٤', t: 'الزكاة', d: 'إخراج جزء من المال للمحتاجين إذا بلغ النصاب.' },
      { l: '٥', t: 'الحج', d: 'حج بيت الله الحرام مرة في العمر لمن استطاع إليه سبيلًا.' },
    ],
  },
  shahada: {
    eyebrow: 'الدخول في الإسلام',
    title: 'الخطوة الأولى: الشهادتان',
    ar: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit: '',
    meaning: '',
    note: 'لا يحتاج الدخول في الإسلام إلى تسجيل في مؤسسة ولا إلى إذن من أحد ولا إلى مراسم خاصة؛ يكفي النطق بالشهادتين مع فهم معناهما والتصديق بهما في القلب. ويسعد متطوعونا بلقاء كل من يرغب في هذه الخطوة أو في الحديث عن أسئلته، وجهًا لوجه أو عبر الإنترنت.',
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'أسئلة يكثر طرحها',
    lead: 'إجابات موجزة عن أكثر الأسئلة شيوعًا لدى من يتعرّفون على الإسلام. وإن لم تجد جواب سؤالك فاكتب إلينا عبر النموذج أدناه.',
    items: [
      { q: 'من يعبد المسلمون؟', a: 'يعبد المسلمون الله وحده خالق كل شيء. ولفظ «الله» هو اسم الإله في العربية، ويستعمله المسيحيون العرب أيضًا. والمسلمون لا يعبدون محمدًا ﷺ، بل يعبدون الله الذي بلّغ رسالته.' },
      { q: 'من هو محمد ﷺ؟', a: 'هو خاتم الأنبياء، وُلد في مكة سنة ٥٧١م، وبُعث نبيًّا في الأربعين من عمره. وكان يُعرف قبل البعثة بـ«الأمين» لصدقه وأمانته. وسيرته وأقواله (السنة) هي التطبيق الأكمل للقرآن وقدوة للمسلمين.' },
      { q: 'هل يؤمن المسلمون بعيسى وموسى عليهما السلام؟', a: 'نعم. عيسى وموسى عليهما السلام من أولي العزم من الرسل، والإيمان بهما من أركان الإيمان. وفي القرآن سورة باسم مريم أم عيسى عليه السلام، وموسى عليه السلام هو أكثر الأنبياء ذكرًا باسمه في القرآن.' },
      { q: 'ما هو القرآن الكريم؟', a: 'القرآن كلام الله، أنزله على محمد ﷺ بواسطة جبريل عليه السلام في ثلاث وعشرين سنة. يتكون من ١١٤ سورة، وقد حُفظ حرفًا حرفًا في الصدور والسطور منذ نزوله. ويحفظه اليوم ملايين المسلمين كاملًا في أنحاء العالم.' },
      { q: 'هل يُقِرّ الإسلام العنف؟', a: 'لا. فالقرآن يجعل قتل نفس واحدة بغير حق كقتل الناس جميعًا، وإحياءها كإحياء الناس جميعًا (المائدة: ٣٢). ومبدأ «لا إكراه في الدين» (البقرة: ٢٥٦) يكفل حرية المعتقد. والدعوة تكون بالحكمة والموعظة الحسنة (النحل: ١٢٥).' },
      { q: 'هل يجب أن أعرف العربية لأصبح مسلمًا؟', a: 'لا. الإسلام يخاطب الناس من كل لغة وأمة. ويتعلّم المسلم الجديد مع الوقت بعض السور القصيرة والأدعية التي تُقرأ في الصلاة بالعربية، لكن ذلك ليس شرطًا للدخول في الإسلام. ويمكن قراءة معاني القرآن مترجمة بلغات كثيرة.' },
      { q: 'من أين يبدأ المسلم الجديد؟', a: 'البداية الحسنة أن يتعلّم أركان الإيمان، ثم الوضوء والصلاة خطوة خطوة، دون استعجال، وبمساندة مسجد قريب أو مؤسسة موثوقة. ويقدّم وقفنا الإرشاد والمصادر مجانًا لكل من يطلبها.' },
    ],
  },
  ask: {
    eyebrow: 'اسأل · تعلّم',
    title: 'هل لديك سؤال عن الإسلام؟',
    lead: 'لا يوجد سؤال صغير. اكتب لنا ما تريد معرفته، وسيجيبك متطوعونا من أهل العلم في أقرب وقت وبلغتك.',
    points: [
      'أسئلتك سرّية ولا تُنشر في أي مكان.',
      'نجيب بالتركية والإنجليزية والعربية.',
      'يمكن ترتيب لقاء وجهًا لوجه أو عبر الإنترنت إن رغبت.',
    ],
    form: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      country: 'البلد / المدينة',
      topic: 'الموضوع',
      topics: ['العقيدة', 'العبادات', 'القرآن والنبي ﷺ', 'الدخول في الإسلام', 'أخرى'],
      question: 'سؤالك',
      kvkk: 'أوافق على استخدام بياناتي فقط للإجابة عن سؤالي.',
      submit: 'أرسل السؤال',
      sending: 'جارٍ الإرسال…',
      ok: 'وصلنا سؤالك. شكرًا لك؛ سنرد عليك عبر البريد الإلكتروني في أقرب وقت.',
      err: 'حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة:',
    },
  },
};

const all: Record<Locale, ExploreText> = { tr, en, ar };
export function getExplore(locale: string): ExploreText {
  return all[(locale in all ? locale : 'tr') as Locale];
}
