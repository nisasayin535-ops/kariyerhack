# KariyerPusulası — Vizyon ve Yol Haritası

> **Manifesto:** _"Türkiye'de bir öğrenci hangi mesleği merak ederse etsin, Google'da yazdığı ilk sorguda KariyerPusulası'nın açık, kapsamlı ve güvenilir cevabıyla karşılaşmalı."_

Bu doküman, KariyerPusulası ürününün **SEO-first**, **semantik** ve **kullanıcıyı dinleyen** bir omurga üzerine inşa edilmesi için izlenecek vizyonu, mimari kararları, içerik stratejisini, izleme modelini ve aşamalı yol haritasını tanımlar.

**Hedef kitle:** Türkiye'de YKS'ye hazırlanan lise 10-12 öğrencileri ve yön değiştirmek isteyen mezun adaylar.

---

## İçindekiler

1. [Vizyon ve Stratejik İlkeler](#1-vizyon-ve-stratejik-ilkeler)
2. [Hedef Kullanıcı Personası ve Arama Niyetleri](#2-hedef-kullanıcı-personası-ve-arama-niyetleri)
3. [Bilgi Mimarisi (URL ve İçerik Hiyerarşisi)](#3-bilgi-mimarisi-url-ve-içerik-hiyerarşisi)
4. [Teknik SEO Omurgası](#4-teknik-seo-omurgası)
5. [Semantik HTML Yeniden Yapılandırması](#5-semantik-html-yeniden-yapılandırması)
6. [İçerik Stratejisi: Niyet Eşleme](#6-içerik-stratejisi-niyet-eşleme)
7. [Semantik İzleme (Tracking) Modeli](#7-semantik-izleme-tracking-modeli)
8. [Aşamalı Yol Haritası](#8-aşamalı-yol-haritası)
9. [Başarı Metrikleri (Definition of Done)](#9-başarı-metrikleri-definition-of-done)

---

## 1. Vizyon ve Stratejik İlkeler

KariyerPusulası, üniversite tercihinden önce zihninde yüzlerce sorusu olan bir öğrencinin **ilk durağı** olmayı hedefler. Mevcut prototip görsel olarak güçlüdür ancak tek `index.html` SPA mimarisi nedeniyle:

- Arama motorları meslek sayfalarını **göremiyor**.
- HTML semantiği zayıf olduğu için içerik **anlaşılmıyor**.
- Kullanıcı sinyalleri toplanmadığı için ürün **öğrenmiyor**.

Bu üç sorunu birden çözen tek vizyon: **"Aranan Cevap, Bulunan Yol"**.

### Üç Stratejik İlke

1. **Kullanıcı niyeti merkezli içerik** — Her sayfa, bir öğrencinin Google'da yazdığı somut bir sorgunun karşılığıdır. Önce niyet, sonra şablon.
2. **Semantik şeffaflık** — HTML, veri katmanı ve URL yapısı; bot ile insanın aynı anlamı çıkardığı tek bir gerçeklik üretir.
3. **Ölçülen rehberlik** — Her tıklama, arama ve karşılaştırma bir sinyaldir. Sinyaller içerik üretim sırasını ve UX iyileştirmelerini yönlendirir.

---

## 2. Hedef Kullanıcı Personası ve Arama Niyetleri

| Persona | Profil | Tipik Sorgular | Karşılayan Şablon |
|---|---|---|---|
| **A — Kararsız Lise 11** | Mesleğe değil, "günlük hayatına" bakar. Empati arar. | `psikolog ne iş yapar`, `mimar olmak nasıl bir duygu`, `yazılımcının bir günü` | Meslek detayı → "Profesyonel Yaşam" sütunu |
| **B — Sayısal Tercih Eden 12** | Veri ister: puan, ders, maaş. | `endüstri mühendisliği taban puanı 2026`, `tıp fakültesi kaç yıl`, `bilgisayar mühendisi maaşı` | Bölüm detayı + Meslek detayı → "Akademik" ve "Gelecek" sütunları |
| **C — Yön Değiştiren Mezun** | Alternatif yollar arar. | `üniversite okumadan yazılımcı olmak`, `yatay geçiş hangi bölümler`, `2. üniversite avantajları` | SSS hub'ı + ilgili meslekler bağlantı ağı |

### Persona Başına Birincil Anahtar Kelime Kümeleri

- **Persona A:** `<meslek> ne iş yapar`, `<meslek> günlük rutin`, `<meslek> stresli mi`
- **Persona B:** `<bölüm> taban puanı <yıl>`, `<bölüm> dersleri zor mu`, `<meslek> maaşı <yıl>`
- **Persona C:** `<meslek> sertifika yeterli mi`, `<bölüm> yatay geçiş`, `mezun olmadan <meslek>`

> Bu kümeler her çeyrekte Google Search Console verisi ile güncellenir.

---

## 3. Bilgi Mimarisi (URL ve İçerik Hiyerarşisi)

Tek SPA yerine **prerendered, statik üretilen** sayfa şablonları kullanılır. Her sayfanın gerçek bir URL'si ve indekslenebilir HTML iskeleti olur.

### URL Şeması

| Yol | İçerik | Şablon |
|---|---|---|
| `/` | Kategori keşfi, popüler aramalar, test girişi | Ana sayfa |
| `/meslekler/` | Tüm meslekler hub'ı (kategorilere göre) | Liste hub |
| `/meslekler/<slug>/` | Tek meslek detayı (5 sütun) | Detay |
| `/bolumler/<slug>/` | Bölüm detayı (müfredat, taban puan, üniversiteler) | Detay |
| `/karsilastir/<a>-vs-<b>/` | Otomatik üretilen karşılaştırma | Karşılaştırma |
| `/test/` | Meslek testi | Etkileşim |
| `/sss/` | Sıkça sorulan sorular hub'ı | SSS |

### Slug Kuralı

- Türkçe karakterler normalize edilir (`yazılım` → `yazilim`).
- Tire ile ayrılır, en fazla 4 kelime: `yazilim-muhendisi`, `adli-bilisim`, `endustri-muhendisligi`.
- Slug'lar veri kaynağında sabittir; değişirse 301 yönlendirme zorunludur.

### Crawlability

- Her sayfa için **statik HTML iskeleti**: ilk istekte tam içerik döner, JS hidrasyonu sonrası SPA gibi davranır.
- `noscript` fallback ile JS kapalıyken bile temel içerik okunabilir olur.

---

## 4. Teknik SEO Omurgası

### `<head>` Standartları (Her Sayfa İçin Zorunlu)

- `<title>` — 60 karakter altı, anahtar kelime + marka kalıbı:
  `Yazılım Mühendisi Nedir, Ne İş Yapar? | KariyerPusulası`
- `<meta name="description">` — 155 karakter altı, niyet karşılayan tek paragraf.
- `<link rel="canonical">` — her sayfanın kanonik URL'si.
- `<meta name="robots" content="index,follow,max-image-preview:large">`
- **Open Graph:** `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:type=article`, `og:locale=tr_TR`.
- **Twitter Card:** `summary_large_image`.
- `<html lang="tr">` ve `<link rel="alternate" hreflang="tr-TR">`.

### Yapısal Veri (JSON-LD, Schema.org)

| Sayfa Türü | Şema |
|---|---|
| Meslek detayı | `Occupation` + `BreadcrumbList` + `FAQPage` |
| Bölüm detayı | `EducationalOccupationalProgram` + `BreadcrumbList` |
| Karşılaştırma | `WebPage` + iki `Occupation` referansı |
| Ana site (sitewide) | `WebSite` + `SearchAction` (sitelinks search box) |
| Test sayfası | `Quiz` |

### Altyapı Dosyaları

- `sitemap.xml` — meslek/bölüm/karşılaştırma sayfalarının veri kaynağından otomatik üretildiği indeks.
- `robots.txt` — sitemap referansı, login altındaki path'ler `Disallow`.
- `manifest.webmanifest` — PWA temelleri.
- `humans.txt` — ekip ve katkıda bulunanlar.

### Performans Bütçesi (Core Web Vitals)

| Metrik | Hedef |
|---|---|
| LCP | ≤ 2.5 s |
| INP | ≤ 200 ms |
| CLS | ≤ 0.1 |
| Lighthouse SEO | ≥ 95 |
| Lighthouse Performance | ≥ 90 (mobil) |

**Uygulama notları:**
- Canvas arka planı `prefers-reduced-motion` ve düşük cihaz gücünde devre dışı.
- Kritik CSS inline, geri kalan stiller defer.
- Görseller WebP/AVIF + `loading="lazy"` + `fetchpriority="high"` (LCP görseli için).
- Tüm üçüncü taraf JS asenkron, tracker'lar `defer`.

---

## 5. Semantik HTML Yeniden Yapılandırması

Mevcut `<div>` ağırlıklı yapı, HTML5 landmark'larına taşınır:

```
<header>   → marka, ana navigasyon, kullanıcı menüsü
<nav>      → arama, kategori filtreleri (role="search")
<main>     → sayfanın anlamlı ana içeriği
  <article>  → meslek/bölüm detayı (her detay bir article)
    <header>   → başlık, ikon, etiketler, breadcrumb
    <section>  → 5 sütundan her biri (id'li, başlıklı)
    <footer>   → kaynak/referans, son güncelleme
  <aside>    → ilgili meslekler, hızlı karşılaştır CTA'sı
<footer>   → kurumsal, gizlilik, KVKK, sitemap linki
```

### Heading Hiyerarşisi

- Her sayfada **tek bir `<h1>`** (sayfanın ana konusu).
- `<section>` içinde `<h2>` (5 sütun başlığı).
- Alt başlıklar `<h3>`, asla atlanmaz (`<h2>` → `<h4>` yasak).

### Erişilebilirlik (a11y) — SEO ile Birlikte

- Nav: `aria-label="Ana navigasyon"`
- Aktif link: `aria-current="page"`
- Açılır sekmeler: `aria-expanded`, `aria-controls`
- Arama formu: `role="search"`
- Meslek kartları: `role="article"` ve okunabilir `aria-label`
- Renk kontrastı WCAG AA ≥ 4.5:1.

### Kritik Karar: Login'in Kapsamı

Auth duvarı **içerik üstüne** değil **kişiselleştirme katmanına** taşınır:

- **Herkese açık:** Tüm meslek/bölüm/karşılaştırma sayfaları, test girişi.
- **Login gerekir:** Favoriye ekleme, PDF dışa aktarma, "araştırma karnesi" kaydetme.

Bu, SEO'nun temel şartıdır: Bot'un göremediği sayfa, Google için yoktur.

---

## 6. İçerik Stratejisi: Niyet Eşleme

Her meslek sayfası, tek bir konu yerine **bir öğrenci yolculuğunun** tüm aşamalarını karşılar.

### Sayfa İçi Niyet Bileşenleri

| Bileşen | Niyet Türü | Anahtar Kelime Şablonu |
|---|---|---|
| Tanım paragrafı | Bilgi | `<meslek> nedir`, `<meslek> ne demek` |
| Günlük rutin | Bilgi / Empati | `<meslek> ne iş yapar`, `<meslek>nin bir günü` |
| Yetkinlikler | Eylem | `<meslek> olmak için ne gerekir`, `<meslek> hangi yetenekler` |
| Akademik analiz | Karar | `<bölüm> dersleri zor mu`, `<bölüm> kaç yıl`, `<bölüm> müfredat` |
| Maaş ve gelecek | Karar | `<meslek> maaşı 2026`, `<meslek> yurt dışı imkanları` |
| SSS bloğu | Long-tail | `<meslek> X mi Y mi`, `<meslek> evden çalışılır mı` |
| İlgili meslekler | İç bağlantı | (otomatik öneri, `rel="related"`) |

### E-A-T Sinyalleri (Expertise, Authoritativeness, Trustworthiness)

- Her sayfada **"Son güncelleme: YYYY-AA-GG"** ve veri kaynağı linki.
- Hibrit veri akışı: AI üretim + YÖK/resmi veri + mezun röportajları.
- Mezun alıntıları için `<blockquote cite="...">` ve `Person` schema referansı.
- "Bu sayfayı kim hazırladı / inceledi" satırı (Faz 5'te aktif).

### İçerik Üretim Disiplini

- Her meslek sayfası ≥ **1200 kelime** özgün Türkçe içerik.
- Her sayfa ≥ **5 SSS** (FAQPage schema).
- Her sayfa ≥ **3 ilgili meslek** ve ≥ **2 ilgili bölüm** iç bağlantısı.

---

## 7. Semantik İzleme (Tracking) Modeli

### Veri Katmanı: `window.kpDataLayer`

Tek doğruluk kaynağı. Tüm olaylar buraya yazılır, oradan analytics sağlayıcısına yayılır.

```js
window.kpDataLayer = window.kpDataLayer || [];
window.kpDataLayer.push({
  event: 'career_view',
  career_slug: 'yazilim-muhendisi',
  entry_source: 'organic_search',
  persona_guess: 'B',
  ts: Date.now()
});
```

### Olay Sözlüğü (Event Taxonomy)

| Olay | Tetikleyici | Özellikler |
|---|---|---|
| `page_view` | Sayfa girişi | `path`, `page_type`, `persona_guess` |
| `search_executed` | Arama formu submit | `query`, `result_count`, `source` |
| `career_view` | Meslek detayı açılışı | `career_slug`, `entry_source` |
| `section_engaged` | Sütun aç / scroll %75 | `career_slug`, `section_id`, `dwell_ms` |
| `compare_initiated` | Karşılaştırma başlatma | `a_slug`, `b_slug` |
| `quiz_started` | Test başlangıç | `source` |
| `quiz_completed` | Test sonuç | `duration_ms`, `result_top3` |
| `favorite_toggled` | Yıldız | `career_slug`, `state` |
| `pdf_exported` | PDF dışa aktarım | `career_slug` |

### Analytics Stack'i

- **Birincil:** Plausible (gizlilik dostu, KVKK uyumu kolay, çerez gerektirmez).
- **Yedek/derin analiz:** GA4 (yalnızca onay verildiğinde aktif).
- **Yerel:** `localStorage` üzerinde "araştırma karnesi" — kullanıcıya kişisel özet ("Son 30 günde 12 meslek inceledin, en çok karşılaştırdığın: …").

### Geri Besleme Döngüsü

Haftalık otomatik rapor:
1. **En çok aranan ama içeriği zayıf olan meslekler** → içerik üretim sırası.
2. **En yüksek bounce rate'e sahip detay sayfaları** → UX revizyon kuyruğu.
3. **En çok karşılaştırılan ikililer** → öne çıkarılan karşılaştırma sayfaları.

### Gizlilik (KVKK)

- IP adresi anonimleştirme.
- Çerez izni banner'ı (yalnızca opsiyonel tracker'lar için).
- "Verilerimi sil" akışı, kullanıcı profilinde.

---

## 8. Aşamalı Yol Haritası

### Faz 0 — Temizlik ✅ (2026-04-28)

**Hedef:** Tek dosya SPA'yı sürdürülebilir bir yapıya bölmek.

- [x] `index.html` → `style.css` + `app.js` + `data/careers-data.js` + `data/test-data.js` ayrımı.
- [x] Her meslek için `slug` alanı eklendi; URL şeması netleştirildi.
- [ ] Geliştirme ortamı: yerel statik sunucu, Lighthouse CI baseline.

**DoD:** Mevcut işlevler bozulmadan dosya ayrımı tamamlanmış; baseline Lighthouse skoru kayıtlı.

---

### Faz 1 — Semantik ve SEO Çekirdeği ✅ (2026-04-28)

**Hedef:** İlk sayfa indekslenebilir hâle gelsin.

- [x] HTML5 landmark dönüşümü (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<aside>`).
- [x] `<head>` standartları (title/description/canonical/OG/Twitter/hreflang/robots).
- [x] JSON-LD şablonları: `WebSite+SearchAction` (sitewide), `Occupation` + `FAQPage` + `BreadcrumbList` (meslek detayı, dinamik güncelleme).
- [x] `sitemap.xml` ve `robots.txt` oluşturuldu.
- [x] Login duvarı içerikten ayrıldı (favoriler/PDF için opsiyonel modal).
- [x] Heading hiyerarşisi düzeltildi (her view'da tek `<h1>`; sekmeler `<h2>`/`<h3>`).
- [x] `role="tablist"`, `aria-selected`, `aria-controls` eklendi.
- [x] `role="search"`, `role="status"`, `aria-live` ile erişilebilirlik iyileştirildi.
- [x] Her meslek için `faq` alanı ve `<details>` SSS bloğu eklendi.
- [x] `ilgiliMeslekler` alanı ve `<aside>` ilgili meslekler bölümü eklendi.
- [x] `window.kpDataLayer` tracking ve olay sözlüğü implementasyonu (Faz 3 öncüsü).
- [x] `prefers-reduced-motion` desteği CSS'e eklendi.

**DoD:** Bir meslek sayfası Google Rich Results Test'ten temiz geçiyor; Lighthouse SEO ≥ 95.

---

### Faz 2 — Crawlability (Hafta 3-5)

**Hedef:** Tüm meslek/bölüm sayfaları gerçek URL'lerle sunulsun.

- [ ] Statik üretim/prerender pipeline'ı.
- [ ] Karşılaştırma sayfalarının indekslenebilir formu (en popüler 200 ikili önceden üretilir, gerisi on-demand).
- [ ] Performans bütçesi: Lighthouse ≥ 90 (Performance, SEO, A11y, Best Practices).
- [ ] 301 yönlendirme katmanı (slug değişikliklerinde güvence).

**DoD:** Search Console'a sitemap gönderilmiş, ilk 10 sayfa "Submitted and indexed" durumunda.

---

### Faz 3 — İzleme ve Geri Besleme (Hafta 5-7)

**Hedef:** Ürün öğrenmeye başlasın.

- [ ] `kpDataLayer` ve olay sözlüğü implementasyonu.
- [ ] Plausible kurulumu, GA4 opsiyonel.
- [ ] "Araştırma karnesi" özelliği (localStorage tabanlı).
- [ ] KVKK çerez izni banner'ı.
- [ ] Haftalık otomatik içerik öncelik raporu.

**DoD:** Olay sözlüğündeki tüm olaylar canlı sayfada test edildi; ilk haftalık rapor üretildi.

---

### Faz 4 — İçerik Ölçeklendirme (Hafta 7-12)

**Hedef:** Otorite oluşmaya başlasın.

- [ ] İlk **50 meslek** için tam 5-sütun içerik. _(Mevcut: 40 meslek — Yazılım Müh., Doktor, Mimar, Veri Bilimcisi, Psikolog, Avukat, Endüstri Müh., Makine Müh., Elektrik-Elektronik Müh., Diş Hekimi, Öğretmen, Eczacı, Mali Müşavir, Hemşire, İnşaat Müh., Pilot, Grafik Tasarımcı, Aşçı, İktisatçı, Gazeteci, Şehir Plancısı, Çevre Müh., Diyetisyen, Veteriner, Fizyoterapist, Optisyen, Ebe, Odyolog, Acil Tıp Teknisyeni, Hakim & Savcı, Sosyolog, Antropolog, Sosyal Hizmet Uzmanı, Tercüman, Kimya Müh., Biyomedikal Müh., Gıda Müh., Havacılık & Uzay Müh., Astronom, Moleküler Biyolog)_
- [ ] İlk **30 bölüm** için akademik veri.
- [ ] **100 SSS sorusunun** yapısal işlenmesi (FAQPage schema).
- [ ] İlk içerik geri besleme raporu → 51-100. mesleklerin sırası.
- [ ] İç bağlantı denetimi (her sayfa ≥ 3 ilgili sayfaya bağlanıyor).

**DoD:** En az 50 meslek + 30 bölüm sayfası canlıda; her biri ≥ 1200 kelime.

---

### Faz 5 — Otorite (Hafta 12+)

**Hedef:** Sektörde referans olmak.

- [ ] E-A-T: mezun röportajları (en az 20), üniversite hocası katkı sayfaları.
- [ ] Yıllık maaş güncelleme rutini (otomatik veri çekme + manuel doğrulama).
- [ ] Bağlantı çekme: üniversite kariyer merkezleriyle iş birliği, eğitim blogları.
- [ ] Bölüm bazında "mezun panellerinden alıntı" formatı.

**DoD:** Hedef anahtar kelimelerin %60'ında ilk sayfa; ay başına ≥ 10K organik oturum.

---

## 9. Başarı Metrikleri (Definition of Done)

| Boyut | Metrik | Hedef |
|---|---|---|
| **Teknik** | Lighthouse SEO | 100 |
| **Teknik** | Core Web Vitals "Good" segmenti | %90+ sayfa |
| **Keşfedilebilirlik** | Hedef 50 long-tail anahtar kelime | ≥ 30'unda ilk sayfa |
| **Keşfedilebilirlik** | İndekslenmiş sayfa sayısı | ≥ %95 |
| **Etkileşim** | Sayfa / oturum | ≥ 2.5 |
| **Etkileşim** | Karşılaştırma veya teste ulaşan oturum | ≥ %35 |
| **İçerik** | Meslek sayfası kelime sayısı | ≥ 1200 |
| **İçerik** | Son 12 ay içinde güncellenmiş sayfa | %100 |
| **Kullanıcı** | Favori + test kaydeden kayıtlı kullanıcı | ≥ %40 |

---

## Ek: Açık Kararlar

Aşağıdaki kararlar Faz 0 başlangıcından önce kesinleştirilir:

- **Statik üretim yaklaşımı:** Mevcut tek HTML korunup runtime prerender script'i (önerilen) **veya** Astro/11ty SSG geçişi.
- **Analytics:** Plausible (önerilen) **veya** GA4.
- **Login kapsamı:** Yalnızca favoriler+PDF (önerilen) **veya** test sonucu kişiselleştirmesi de auth gerektirir.

Bu üç karar, Faz 1 PR'larının kapsamını doğrudan belirleyecektir.

---

_Son güncelleme: 2026-04-29_
