# Uluslararası İslami Davet Vakfı — Web Sitesi

Next.js 15 ile yapılmış, **statik** (sunucu gerektirmeyen) çok dilli site: Türkçe (`/tr`), İngilizce (`/en`), Arapça (`/ar`, sağdan sola).

## Çalıştırma

```bash
npm install          # ilk seferde
npm run dev          # geliştirme: http://localhost:3000/tr/
npm run build        # yayın çıktısı → out/ klasörü
```

`out/` klasörü herhangi bir hostinge (cPanel, Vercel, Netlify, GitHub Pages…) olduğu gibi yüklenebilir.

## Yeni makale eklemek

1. `content/articles/tr/` içine yeni bir `.md` dosyası oluşturun (dosya adı = sayfa adresi, ör. `helal-lokma.md` → `/tr/makaleler/helal-lokma/`).
2. Dosyanın başına şu bilgileri yazın, altına makaleyi normal metin olarak yazın:

```markdown
---
title: "Makale başlığı"
summary: "Kartta görünen kısa özet."
date: 2026-11-10
category: "Davet"
author: "İSDAV Yayın Kurulu"
art: "book"        # görsel: globe | book | unity | meeting | sky-0 | sky-1
---

Makale metni… **kalın**, ## ara başlık, - madde, > alıntı, tablo kullanılabilir.
```

3. Aynı dosya adıyla `content/articles/en/` ve `content/articles/ar/` içine çevirilerini koyun (isteğe bağlı; çeviri yoksa o dilde görünmez).
4. `npm run build` → `out/` klasörünü yeniden yükleyin.

İstişare raporları da aynı şekilde `content/istisareler/<dil>/` içine eklenir (`number`, `speaker`, `place` alanlarıyla).

## Yeni video eklemek (Multimedya)

`content/pages/media.ts` dosyasındaki `videos` listesinin **en başına** bir satır ekleyin:

```ts
v('VIDEO_KIMLIGI', '2026-12-01', 'ibadet', 'Türkçe başlık', 'English title', 'العنوان بالعربية'),
```

Kategoriler: `ibadet`, `siyer`, `aile`, `hayat`, `gezi`. Kısa videolar için sona `{ short: true }`, öne çıkan video için `{ featured: true }` ekleyin.

## Yeni kitap eklemek (Yayınlar)

1. Kapak görselini `public/kitaplar/` klasörüne koyun (ör. `yeni-kitap.jpg`).
2. `content/pages/books.ts` dosyasındaki `books` listesine bir kayıt ekleyin.
3. Kitap matbaadan çıkınca `status: 'matbaada'` değerini `status: 'yayinda'` yapın; isterseniz `buyUrl` ile satış bağlantısı ekleyin. Kitap otomatik olarak “Yayınlanan kitaplarımız” bölümüne geçer.

## Üyelik formu

Üyelik formu ve Keşfet sayfasındaki “Sorunuzu Sorun” formu, başvuruları **FormSubmit** üzerinden `islamidavetvakfi@gmail.com` adresine e-posta olarak iletir.
**İlk başvuruda** FormSubmit bu adrese bir onay e-postası gönderir; içindeki bağlantıya bir kez tıklamak yeterlidir. Adres `lib/site.ts` içindeki `formEndpoint` alanından değiştirilebilir.

## Nerede ne var?

| Dosya | İçerik |
|---|---|
| `lib/site.ts` | Adres, telefon, e-posta, IBAN, sosyal medya, kurul üyeleri |
| `content/dict/tr.ts`, `en.ts`, `ar.ts` | Tüm sayfa metinleri |
| `content/pages/explore.ts` | Keşfet: İslam’ı Öğren sayfası metinleri (3 dil) |
| `content/pages/media.ts` | Multimedya video listesi |
| `vercel.json` | Eski site adreslerinden yeni sayfalara yönlendirmeler |
| `content/articles/`, `content/istisareler/` | Makaleler ve istişare raporları (markdown) |
| `components/art/Art.tsx` | 2D animasyonlu SVG görseller |
| `app/globals.css` | Tasarım sistemi (renkler, tipografi, animasyonlar) |

Kişisel cep telefonları, KVKK gereği bilinçli olarak yayınlanmamıştır.
