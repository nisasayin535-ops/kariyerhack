/* =========================================================
   KariyerPusulası — Meslek Veri Kütüphanesi
   Kaynak: YÖK, Kariyer.net, mezun anketleri, sektör raporları
   Son güncelleme: Nisan 2026
   ========================================================= */

const CAREERS = {
  "Yazılım Mühendisi": {
    slug: "yazilim-muhendisi",
    icon: "💻", color: "#6c63ff",
    tags: ["Teknoloji", "Kamu & Özel", "Yüksek Talep"],
    desc: "Yazılım mühendisi; uygulama, sistem ve web yazılımlarını tasarlayan, geliştiren ve test eden kişidir. Türkiye'de ve dünyada en yüksek talep gören meslekler arasındadır.",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Bilgisayar Bilimleri", "Adli Bilişim", "Yönetim Bilişim Sistemleri"],
    altDallar: ["Backend Developer", "Frontend Developer", "Full-Stack Developer", "DevOps Mühendisi", "Mobil Uygulama Geliştiricisi", "Oyun Geliştiricisi"],
    gunlukRutin: "Sabah stand-up toplantısı, öğleden önce kod yazma / code review, öğleden sonra sprint planlama ve bug fix. VS Code, Jira, Git, Slack temel araçlar.",
    sektorler: ["Fintech", "E-ticaret", "SaaS startup", "Oyun şirketleri", "Kamu kurumları (e-Devlet vb.)", "Freelance / Remote"],
    sorumluluklar: "Yeni özellik geliştirme, mevcut sistemi bakımı, test yazma, takım iletişimi, müşteriyle teknik brifing.",
    hardSkills: [
      { n: "Programlama (Python/Java/JS)", v: 92 },
      { n: "Veri Yapıları & Algoritmalar", v: 88 },
      { n: "Git & CI/CD", v: 85 },
      { n: "Veritabanı (SQL/NoSQL)", v: 80 },
      { n: "Cloud (AWS/Azure/GCP)", v: 70 }
    ],
    softSkills: [
      { n: "Problem Çözme", v: 95 },
      { n: "Takım Çalışması", v: 82 },
      { n: "Sürekli Öğrenme", v: 90 },
      { n: "İletişim", v: 75 }
    ],
    roadmap: [
      { step: "0-6 ay", title: "Temel Programlama", body: "Bir dil seç (Python veya JS), veri yapıları ve algoritma öğren, ilk projeni GitHub'a koy." },
      { step: "6-18 ay", title: "Framework & Araçlar", body: "React/Node veya Django/Spring öğren, küçük fullstack projeler geliştir." },
      { step: "18-36 ay", title: "İlk İş Deneyimi", body: "Staj veya junior pozisyon, gerçek production koduna katkı, code review alışkanlığı." },
      { step: "3-5 yıl", title: "Uzmanlık", body: "Seçili alanda derinleş (backend/mobile/devops), sistem tasarımı öğren, mentorluk ver." }
    ],
    dersOdak: { mat: 70, teorik: 55, uygulamali: 90 },
    zorDersler: ["Algoritmalar & Karmaşıklık", "Lineer Cebir", "Bilgisayar Mimarisi", "Derleyici Tasarımı"],
    calisma: "Haftalık ort. 30-45 saat ders dışı çalışma önerilir. Proje dönemlerinde 50+ saate çıkabilir.",
    ciktilar: ["Tam yığın web uygulaması geliştirme", "API tasarımı ve entegrasyonu", "Veri tabanı yönetimi", "Test otomasyonu"],
    maaslar: { baslangic: "18.000 - 30.000 ₺", orta: "40.000 - 75.000 ₺", kıdemli: "90.000 - 200.000+ ₺" },
    global: "Türkiye dışında çok güçlü geçerlilik. Avrupa ve ABD'de uzaktan çalışma imkânı geniş. Visa sponsorluğu kolaylıkla alınır.",
    faq: [
      { q: "Yazılım mühendisi olmak için hangi bölümü okumak gerekir?", a: "Bilgisayar Mühendisliği en yaygın tercih olmakla birlikte Yazılım Mühendisliği, Bilgisayar Bilimleri ve Yönetim Bilişim Sistemleri bölümleri de yazılım kariyerine kapı açar." },
      { q: "Yazılım mühendisliği dersleri zor mu?", a: "Algoritmalar, Lineer Cebir ve Bilgisayar Mimarisi en zorlu dersler olarak öne çıkmaktadır. Haftalık 30-45 saat ders dışı çalışma önerilir." },
      { q: "Yazılım mühendisi evden çalışabilir mi?", a: "Evet. Özellikle fintech, e-ticaret ve SaaS sektörlerinde remote çalışma oldukça yaygındır. Yurt dışı şirketlerle remote çalışma imkânı da mevcuttur." }
    ],
    ilgiliMeslekler: ["Veri Bilimcisi", "Mimar"],
    particles: ["⚙️", "🔧", "💡", "🖥️", "📱", "🚀"]
  },

  "Doktor": {
    slug: "doktor",
    icon: "🩺", color: "#ef4444",
    tags: ["Sağlık", "Kamu & Özel", "Uzun Eğitim"],
    desc: "Hekimler; hastaları muayene eden, tanı koyan, tedavi planlayan ve sağlık korumasına rehberlik eden medikal uzmanlardır.",
    bolumler: ["Tıp Fakültesi (6 yıl)", "Diş Hekimliği (5 yıl)"],
    altDallar: ["Genel Cerrahi", "Kardiyoloji", "Nöroloji", "Psikiyatri", "Acil Tıp", "Radyoloji", "Aile Hekimi"],
    gunlukRutin: "Vizit, poliklinik muayenesi, ameliyat (cerrahi için), konsültasyon, vaka tartışması. Hastane HBS, EKG/MR raporlama.",
    sektorler: ["Devlet hastanesi", "Özel hastane", "Klinik", "SGK", "Serbest muayenehane", "Yurt dışı (denklik ile)"],
    sorumluluklar: "Tanı & tedavi, hasta takibi, rapor yazımı, etik karar verme, asistan eğitimi.",
    hardSkills: [
      { n: "Anatomi & Fizyoloji", v: 98 },
      { n: "Klinik Tanı", v: 92 },
      { n: "İlaç Yönetimi", v: 88 },
      { n: "Cerrahi Teknikler", v: 75 },
      { n: "Acil Müdahale (ACLS/BLS)", v: 85 }
    ],
    softSkills: [
      { n: "Empati", v: 95 },
      { n: "Stres Yönetimi", v: 90 },
      { n: "İletişim", v: 88 },
      { n: "Karar Alma", v: 93 }
    ],
    roadmap: [
      { step: "0-6 yıl", title: "Tıp Fakültesi", body: "Temel bilimler (1-3. yıl) + Klinik rotasyonlar (4-6. yıl)." },
      { step: "6-7 yıl", title: "Mecburi Hizmet", body: "Atama ile Türkiye genelinde 1 yıl görev." },
      { step: "7-12 yıl", title: "Uzmanlık (TUS)", body: "TUS sınavıyla ihtisas, 4-5 yıl yoğun asistanlık." },
      { step: "12+ yıl", title: "Uzman / Öğretim Üyesi", body: "Bağımsız pratik, akademik kariyer veya özel sektör." }
    ],
    dersOdak: { mat: 30, teorik: 80, uygulamali: 85 },
    zorDersler: ["Biyokimya", "Histoloji", "Fizyoloji", "Farmakoloji", "Patoloji"],
    calisma: "1-3. yılda haftalık 50-60 saat; klinik dönem + nöbet tutulduğunda 70-80 saate çıkar.",
    ciktilar: ["Tam fizik muayene", "Radyolojik görüntü yorumlama", "Temel girişimsel işlemler", "Akılcı ilaç kullanımı"],
    maaslar: { baslangic: "28.000 - 40.000 ₺", orta: "55.000 - 100.000 ₺", kıdemli: "120.000 - 300.000+ ₺" },
    global: "TUS sonrası yurt dışı denklik (Almanya, İngiltere) alınabilir. AB'de doktor talebi yüksek.",
    faq: [
      { q: "Doktor olmak için kaç yıl okumak gerekir?", a: "Tıp fakültesi 6 yıl sürer, ardından 1 yıl mecburi hizmet gelir. Uzmanlık için ek 4-5 yıl TUS asistanlığı gerekebilir." },
      { q: "Tıp fakültesi dersleri zor mu?", a: "Biyokimya, Histoloji ve Fizyoloji en zorlu dersler olarak bilinir. İlk üç yılda haftalık 50-60 saat çalışma normaldir." },
      { q: "Doktor maaşı 2026 ne kadar?", a: "Başlangıç düzeyinde 28.000-40.000 ₺, uzman hekimler için 120.000-300.000+ ₺ aralığındadır. Özel sektörde daha yüksek gelir mümkündür." }
    ],
    ilgiliMeslekler: ["Psikolog", "Avukat"],
    particles: ["💊", "🩺", "❤️", "🔬", "🧬", "⚕️"]
  },

  "Mimar": {
    slug: "mimar",
    icon: "🏛️", color: "#f59e0b",
    tags: ["İnşaat & Tasarım", "Serbest & Özel", "Yaratıcı"],
    desc: "Mimarlar; binaların ve kentsel alanların tasarımını, işlevselliğini ve estetiğini belirleyen, projeleri denetleyen uzmanlardır.",
    bolumler: ["Mimarlık (5 yıl)", "İç Mimarlık", "Şehir & Bölge Planlama"],
    altDallar: ["Konut Mimarisi", "İç Mimarlık", "Peyzaj Mimarisi", "Restorasyon", "Kentsel Tasarım", "BIM Uzmanı"],
    gunlukRutin: "Proje çizimi (AutoCAD/Revit), müşteriyle toplantı, şantiye denetimi, render hazırlama, ihale süreci takibi.",
    sektorler: ["Mimarlık bürosu", "İnşaat şirketi", "Belediye", "Bakanlık", "Yurt dışı büro", "Serbest"],
    sorumluluklar: "Yapı tasarımı, teknik çizim, mevzuat takibi, proje yönetimi, maliyet tahmini.",
    hardSkills: [
      { n: "AutoCAD / Revit", v: 90 },
      { n: "3ds Max / SketchUp", v: 80 },
      { n: "Yapı Fiziği", v: 75 },
      { n: "İmar Mevzuatı", v: 70 },
      { n: "BIM", v: 65 }
    ],
    softSkills: [
      { n: "Yaratıcılık", v: 95 },
      { n: "Detay Odaklılık", v: 90 },
      { n: "Müşteri İletişimi", v: 80 },
      { n: "Zaman Yönetimi", v: 75 }
    ],
    roadmap: [
      { step: "0-5 yıl", title: "Mimarlık Lisans", body: "Studio dersleri, teknik bilgi, 2 adet staj zorunlu." },
      { step: "5-7 yıl", title: "Stajyerlik", body: "Ruhsat için Oda kaydı ve 2 yıl büro deneyimi." },
      { step: "7-10 yıl", title: "Serbest Mimar", body: "Kendi imza yetkisi, küçük projeler, portföy oluşturma." },
      { step: "10+ yıl", title: "Kıdemli / Ortak", body: "Büro ortaklığı veya öğretim üyeliği." }
    ],
    dersOdak: { mat: 55, teorik: 60, uygulamali: 95 },
    zorDersler: ["Statik", "Yapı Malzemesi", "Mimari Proje Studio", "Taşıyıcı Sistem"],
    calisma: "Studio dönemleri geceleri sürer; haftalık 60-80 saat çalışma normaldir.",
    ciktilar: ["Tasarım çizimi & modelleme", "Yapı ruhsatı hazırlama", "Şantiye denetimi", "BIM modeli üretme"],
    maaslar: { baslangic: "15.000 - 22.000 ₺", orta: "35.000 - 60.000 ₺", kıdemli: "80.000 - 180.000 ₺" },
    global: "RIBA denkliği ile İngiltere; ARB ile AB'de çalışma. Körfez ülkelerinde yüksek talep.",
    faq: [
      { q: "Mimarlık bölümü kaç yıl?", a: "Türkiye'de mimarlık lisans programı 5 yıldır. Ardından Mimarlar Odası'na kayıt ve 2 yıl büro stajı ruhsat için gereklidir." },
      { q: "Mimar maaşı ne kadar?", a: "Başlangıç düzeyinde 15.000-22.000 ₺, kıdemli mimarlarda 80.000-180.000 ₺ aralığındadır. Serbest çalışmada proje bazlı gelir çok daha yüksek olabilir." },
      { q: "Mimarlık dersleri zor mu?", a: "Statik, Yapı Malzemesi ve Studio dersleri en zorlu olanlardır. Studio dönemlerinde haftalık 60-80 saat çalışma normaldir." }
    ],
    ilgiliMeslekler: ["Yazılım Mühendisi", "Veri Bilimcisi"],
    particles: ["📐", "🏗️", "✏️", "🏠", "🌆", "📏"]
  },

  "Veri Bilimcisi": {
    slug: "veri-bilimcisi",
    icon: "📊", color: "#10b981",
    tags: ["Teknoloji", "Analitik", "Yüksek Maaş"],
    desc: "Veri bilimciler; büyük veri setlerini analiz ederek iş kararlarını destekleyen modeller ve öngörüler üreten uzmanlardır.",
    bolumler: ["İstatistik", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği", "Matematik", "Ekonometri"],
    altDallar: ["ML Mühendisi", "NLP Uzmanı", "BI Analisti", "Araştırma Bilimcisi", "MLOps Mühendisi"],
    gunlukRutin: "Veri temizleme (Pandas), model geliştirme (Sklearn/PyTorch), sonuç sunumu (Jupyter, Tableau), A/B test analizi.",
    sektorler: ["Fintech", "E-ticaret", "Sağlık tech", "Telekomünikasyon", "Danışmanlık", "Araştırma merkezi"],
    sorumluluklar: "Veri pipeline kurma, model eğitimi & dağıtımı, dashboard tasarımı, iş birimleriyle iş birliği.",
    hardSkills: [
      { n: "Python / R", v: 93 },
      { n: "Makine Öğrenmesi", v: 88 },
      { n: "SQL & Veri Tabanı", v: 85 },
      { n: "İstatistik & Olasılık", v: 90 },
      { n: "Deep Learning", v: 72 }
    ],
    softSkills: [
      { n: "Analitik Düşünme", v: 97 },
      { n: "Hikaye Anlatımı (Veri)", v: 85 },
      { n: "Merak", v: 92 },
      { n: "İş Odaklılık", v: 80 }
    ],
    roadmap: [
      { step: "0-6 ay", title: "Matematik & Python Temeli", body: "Lineer cebir, istatistik, Python programlama + NumPy/Pandas." },
      { step: "6-18 ay", title: "ML Kütüphaneleri", body: "Sklearn, model türleri, feature engineering, Kaggle yarışmaları." },
      { step: "18-36 ay", title: "İlk Pozisyon", body: "Data analyst veya junior data scientist, gerçek iş verisi." },
      { step: "3-5 yıl", title: "Uzmanlık", body: "Deep learning, MLOps, büyük veri (Spark), domain uzmanlığı." }
    ],
    dersOdak: { mat: 90, teorik: 75, uygulamali: 85 },
    zorDersler: ["Matematiksel İstatistik", "Optimizasyon", "Derin Öğrenme", "Stokastik Süreçler"],
    calisma: "Proje yoğun; haftalık 40-50 saat. Kaggle için ek 10-20 saat.",
    ciktilar: ["Tahminsel model geliştirme", "EDA raporları", "ML pipeline oluşturma", "İş zekası panoları"],
    maaslar: { baslangic: "22.000 - 38.000 ₺", orta: "55.000 - 95.000 ₺", kıdemli: "120.000 - 250.000+ ₺" },
    global: "Küresel talep çok yüksek. Remote pozisyonlar bol. ABD, AB ve Körfez'de sponsorluk kolay.",
    faq: [
      { q: "Veri bilimcisi olmak için ne okumalıyım?", a: "İstatistik, Matematik, Bilgisayar Mühendisliği veya Endüstri Mühendisliği mezunları veri bilimine kolayca geçiş yapabilir. Python ve makine öğrenmesi temel başlangıç noktasıdır." },
      { q: "Veri bilimcisi maaşı 2026?", a: "Türkiye'de başlangıç seviyesinde 22.000-38.000 ₺, kıdemlilerde 120.000-250.000+ ₺ aralığındadır. Yurt dışı remote pozisyonlarda bu rakam çok daha yüksektir." },
      { q: "Veri bilimcisi evden çalışabilir mi?", a: "Evet, veri bilimi remote çalışmaya en uygun mesleklerden biridir. Pek çok şirket tam remote veri bilimci pozisyonları sunmaktadır." }
    ],
    ilgiliMeslekler: ["Yazılım Mühendisi", "Mimar"],
    particles: ["📊", "📈", "🔢", "🧮", "💡", "🤖"]
  },

  "Psikolog": {
    slug: "psikolog",
    icon: "🧠", color: "#8b5cf6",
    tags: ["Sağlık", "Sosyal", "Lisans + Yüksek Lisans"],
    desc: "Psikologlar; insan davranışı, duygu ve zihinsel süreçleri inceler, bireysel veya grup terapisi yürütür.",
    bolumler: ["Psikoloji", "Psikolojik Danışmanlık & Rehberlik", "Sosyal Hizmet"],
    altDallar: ["Klinik Psikolog", "Eğitim Psikoloğu", "Endüstriyel Psikolog", "Adli Psikolog", "Çocuk Psikoloğu"],
    gunlukRutin: "Seans öncesi hazırlık, bireysel/grup terapisi, vaka notları, süpervizyon, araştırma.",
    sektorler: ["Hastane", "Özel klinik", "Okul", "Şirket İK", "Adliye", "NGO"],
    sorumluluklar: "Tanı değerlendirmesi, terapi planı oluşturma, kriz müdahalesi, raporlama, gizlilik ilkesi.",
    hardSkills: [
      { n: "Psikolojik Testler (MMPI vb.)", v: 85 },
      { n: "CBT / DBT Teknikleri", v: 88 },
      { n: "Vaka Formülasyonu", v: 82 },
      { n: "Araştırma Yöntemleri", v: 75 },
      { n: "DSM-5 / ICD-11", v: 90 }
    ],
    softSkills: [
      { n: "Empati", v: 98 },
      { n: "Aktif Dinleme", v: 96 },
      { n: "Etik Karar Verme", v: 90 },
      { n: "Sabır", v: 93 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Lisans", body: "Deneysel psikoloji, sosyal psikoloji, klinik temelleri." },
      { step: "4-6 yıl", title: "Yüksek Lisans (Zorunlu)", body: "Klinik veya danışmanlık alanında YL; süpervizyon saatleri tamamlanır." },
      { step: "6-8 yıl", title: "Zorunlu Süpervizyon", body: "Ruhsatlı çalışmak için akredite süpervizyon." },
      { step: "8+ yıl", title: "Bağımsız Pratik", body: "Özel klinik veya kurumda tam yetkili çalışma." }
    ],
    dersOdak: { mat: 20, teorik: 80, uygulamali: 75 },
    zorDersler: ["Psikofarmakoloji", "Nöropsikoloji", "İstatistik (SPSS)", "Klinik Mülakat Teknikleri"],
    calisma: "Seanslar dışında süpervizyon + kişisel terapi zorunludur; haftalık 35-50 saat.",
    ciktilar: ["Psikolojik değerlendirme raporları", "Bireysel terapi yürütme", "Kriz müdahalesi", "Grup terapisi"],
    maaslar: { baslangic: "13.000 - 20.000 ₺", orta: "28.000 - 55.000 ₺", kıdemli: "65.000 - 150.000 ₺" },
    global: "Yurt dışında YL + süpervizyon saatleri ile lisans. AB ülkelerinde ve ABD'de yüksek talep.",
    faq: [
      { q: "Psikolog olmak için yüksek lisans şart mı?", a: "Türkiye'de klinik psikolog unvanı için yüksek lisans zorunludur. Psikoloji lisansı sonrası klinik veya danışmanlık alanında YL yapılması önerilir." },
      { q: "Psikolog ne iş yapar?", a: "Psikologlar bireysel ve grup terapisi yürütür, psikolojik testler uygular, vaka formülasyonu yapar ve kriz müdahalesinde bulunur. Hastane, okul, şirket ve özel klinik gibi farklı ortamlarda çalışabilirler." },
      { q: "Psikolog maaşı ne kadar?", a: "Başlangıç 13.000-20.000 ₺ aralığında olup kıdemli psikologlar 65.000-150.000 ₺'ye ulaşabilir. Özel klinik sahibi psikologlar bu rakamların üzerinde kazanabilir." }
    ],
    ilgiliMeslekler: ["Doktor", "Avukat"],
    particles: ["🧠", "💭", "🌿", "✨", "🫶", "🎗️"]
  },

  "Avukat": {
    slug: "avukat",
    icon: "⚖️", color: "#0ea5e9",
    tags: ["Hukuk", "Kamu & Özel", "Uzun Eğitim"],
    desc: "Avukatlar; bireyleri ve kurumları hukuki süreçlerde temsil eden, danışmanlık yapan ve davaları takip eden hukuk uzmanlarıdır.",
    bolumler: ["Hukuk Fakültesi (4 yıl)"],
    altDallar: ["Ceza Avukatı", "İş Hukuku", "Aile Hukuku", "Ticaret Hukuku", "Uluslararası Hukuk", "IP Avukatı"],
    gunlukRutin: "Dava dosyası incelemesi, mahkeme duruşması, müvekkil görüşmesi, dilekçe yazımı, mevzuat araştırması.",
    sektorler: ["Özel avukatlık bürosu", "Baro", "Kurumsal hukuk müşavirliği", "Kamu (savcılık, hakimlik)", "Uluslararası büro"],
    sorumluluklar: "Müvekkil savunuculuğu, sözleşme hazırlama, hukuki araştırma, müzakere, etik yükümlülük.",
    hardSkills: [
      { n: "Medeni Hukuk & HUMK", v: 90 },
      { n: "Ceza Hukuku", v: 85 },
      { n: "Dilekçe Yazımı", v: 92 },
      { n: "Mevzuat Araştırması", v: 88 },
      { n: "İngilizce Hukuk", v: 70 }
    ],
    softSkills: [
      { n: "Analitik Düşünme", v: 95 },
      { n: "İkna Kabiliyeti", v: 90 },
      { n: "Stres Yönetimi", v: 85 },
      { n: "Etik", v: 98 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Hukuk Fakültesi", body: "Kamu, özel, ceza hukuku temelleri + staj." },
      { step: "4-5 yıl", title: "Avukatlık Stajı", body: "Barolarda 1 yıl zorunlu staj." },
      { step: "5-8 yıl", title: "Junior Avukat", body: "Büro deneyimi, uzmanlaşma alanı belirleme." },
      { step: "8+ yıl", title: "Ortak / Bağımsız Büro", body: "Kendi müvekkil portföyü, büro ortaklığı." }
    ],
    dersOdak: { mat: 10, teorik: 95, uygulamali: 65 },
    zorDersler: ["Borçlar Hukuku", "Medeni Usul", "Ticaret Hukuku", "Anayasa Hukuku"],
    calisma: "Yoğun okuma bazlı; haftada 50-60 saat. Dönem sonlarında 70+ saate çıkar.",
    ciktilar: ["Dava dilekçesi yazma", "Mahkeme temsili", "Sözleşme analizi", "Hukuki danışmanlık raporu"],
    maaslar: { baslangic: "14.000 - 22.000 ₺", orta: "35.000 - 70.000 ₺", kıdemli: "80.000 - 300.000+ ₺" },
    global: "Uluslararası bürolarda İngilizce ile çalışma. LLM ile ABD/İngiltere barolarına geçiş imkânı.",
    faq: [
      { q: "Avukatlık için hangi bölümü okumalıyım?", a: "Avukat olmak için Hukuk Fakültesi mezunu olmak zorunludur. Lisans 4 yıl sürer, ardından 1 yıl barolarda zorunlu staj yapılır." },
      { q: "Avukat maaşı 2026 ne kadar?", a: "Başlangıç 14.000-22.000 ₺ aralığında, kıdemli avukatlarda 80.000-300.000+ ₺'ye ulaşabilir. Uluslararası bürolarda bu rakamlar önemli ölçüde artabilir." },
      { q: "Hukuk fakültesi dersleri zor mu?", a: "Borçlar Hukuku, Medeni Usul ve Ticaret Hukuku en zorlu dersler olarak öne çıkar. Haftalık 50-60 saat yoğun okuma gerektirir." }
    ],
    ilgiliMeslekler: ["Doktor", "Psikolog"],
    particles: ["⚖️", "📜", "🔏", "🏛️", "📋", "🖊️"]
  },

  "Endüstri Mühendisi": {
    slug: "endustri-muhendisi",
    icon: "📈", color: "#14b8a6",
    tags: ["Mühendislik", "Yönetim", "Çok Sektörlü"],
    desc: "Endüstri mühendisleri; insan, makine, malzeme ve bilgi içeren karmaşık sistemleri analiz ederek verimliliği, kaliteyi ve maliyeti optimize eden mühendislerdir.",
    bolumler: ["Endüstri Mühendisliği", "İşletme Mühendisliği", "Sistem Mühendisliği", "Endüstri & Sistem Mühendisliği"],
    altDallar: ["Üretim Planlama Uzmanı", "Tedarik Zinciri Mühendisi", "Kalite Mühendisi (Six Sigma)", "İş Analisti", "Operasyon Araştırmacısı (OR)", "Lean/Yalın Üretim Uzmanı", "Süreç İyileştirme Uzmanı"],
    gunlukRutin: "Üretim sahası gözlemi, KPI dashboard analizi, simülasyon modeli kurma (Arena/AnyLogic), iyileştirme atölyesi (Kaizen), tedarik zinciri planlama toplantısı.",
    sektorler: ["Otomotiv & Üretim", "Lojistik & Tedarik Zinciri", "Bankacılık & Sigorta", "Danışmanlık", "E-ticaret & Operasyon", "Havacılık", "Sağlık Sistemleri"],
    sorumluluklar: "Süreç haritalama, kapasite planlama, optimizasyon modelleme, kalite iyileştirme, iş gücü planlaması, maliyet analizi.",
    hardSkills: [
      { n: "Yöneylem Araştırması", v: 90 },
      { n: "İstatistik & SPC", v: 88 },
      { n: "Simülasyon (Arena/AnyLogic)", v: 80 },
      { n: "ERP & SAP", v: 78 },
      { n: "Python / R / Excel VBA", v: 82 }
    ],
    softSkills: [
      { n: "Sistemik Düşünme", v: 95 },
      { n: "Liderlik", v: 85 },
      { n: "İletişim", v: 88 },
      { n: "Problem Çözme", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Endüstri Müh. Lisans", body: "Yöneylem, üretim sistemleri, ergonomi, ekonomi temelleri + 2 staj." },
      { step: "4-6 yıl", title: "Junior Mühendis", body: "Üretim/planlama/tedarik zincirinde saha deneyimi, ERP eğitimleri." },
      { step: "6-10 yıl", title: "Uzman / Süreç Lideri", body: "Six Sigma Black Belt, simülasyon projeleri, çoklu fabrika rolü." },
      { step: "10+ yıl", title: "Operasyon Direktörü / Danışman", body: "Çapraz fonksiyonel liderlik, dijital dönüşüm projeleri." }
    ],
    dersOdak: { mat: 85, teorik: 70, uygulamali: 80 },
    zorDersler: ["Yöneylem Araştırması", "Stokastik Süreçler", "Üretim Planlama & Kontrol", "Mühendislik Ekonomisi"],
    calisma: "Lisansta haftalık 30-40 saat ders dışı çalışma; bitirme projesi döneminde 50+ saat olabilir.",
    ciktilar: ["Üretim hattı verimlilik analizi", "Tedarik zinciri optimizasyon modeli", "Kalite iyileştirme projeleri", "ERP/SAP süreç tasarımı"],
    maaslar: { baslangic: "20.000 - 32.000 ₺", orta: "45.000 - 80.000 ₺", kıdemli: "100.000 - 220.000+ ₺" },
    global: "MBA + endüstri mühendisliği kombinasyonu yurt dışında çok değerli. Almanya ve ABD'de operasyon/danışmanlık fırsatları bol.",
    faq: [
      { q: "Endüstri mühendisi ne iş yapar?", a: "Endüstri mühendisleri; üretim, lojistik, hizmet veya finans sistemlerinde verimliliği artıran, maliyeti düşüren ve kaliteyi iyileştiren süreçler tasarlar. Veri analizi, simülasyon ve optimizasyon temel araçlarıdır." },
      { q: "Endüstri mühendisliği taban puanı 2026?", a: "Türkiye'nin önde gelen üniversitelerinde (Boğaziçi, ODTÜ, İTÜ, Bilkent, Koç, Sabancı) endüstri mühendisliği SAY puan türünde ilk %1'lik dilime girmektedir. Devlet üniversitelerinde geniş bir taban puan yelpazesi vardır." },
      { q: "Endüstri mühendisi maaşı 2026 ne kadar?", a: "Başlangıç seviyesinde 20.000-32.000 ₺, kıdemli mühendislerde 100.000-220.000+ ₺ aralığındadır. Danışmanlık ve teknoloji şirketleri en yüksek paketleri sunmaktadır." },
      { q: "Endüstri mühendisliği zor mu?", a: "Yöneylem Araştırması, Stokastik Süreçler ve Mühendislik Ekonomisi en zorlu derslerdir. Matematik ağırlıklıdır ancak diğer mühendisliklere göre daha çok iş ve sistem perspektifi içerir." }
    ],
    ilgiliMeslekler: ["Veri Bilimcisi", "Yazılım Mühendisi", "Makine Mühendisi"],
    particles: ["📈", "⚙️", "📊", "🏭", "🔄", "📦"]
  },

  "Makine Mühendisi": {
    slug: "makine-muhendisi",
    icon: "⚙️", color: "#475569",
    tags: ["Mühendislik", "Üretim", "Geniş Sektör"],
    desc: "Makine mühendisleri; mekanik sistemleri, makineleri ve enerji dönüşüm cihazlarını tasarlayan, üreten ve bakımını yapan mühendislerdir.",
    bolumler: ["Makine Mühendisliği", "Mekatronik Mühendisliği", "Otomotiv Mühendisliği", "Uçak ve Uzay Mühendisliği"],
    altDallar: ["Tasarım Mühendisi (CAD/SolidWorks)", "Termodinamik / HVAC Uzmanı", "Otomotiv Mühendisi", "Üretim & İmalat Mühendisi", "Robotik & Mekatronik Mühendisi", "Bakım Mühendisi", "Ar-Ge Mühendisi"],
    gunlukRutin: "CAD modelleme (SolidWorks/CATIA), FEA simülasyonu (Ansys), saha-fabrika denetimi, prototip testi, tedarikçi görüşmesi, teknik resim onayı.",
    sektorler: ["Otomotiv & Yan Sanayi", "Beyaz Eşya", "Savunma Sanayi", "Enerji (Termik/Yenilenebilir)", "Havacılık", "İmalat Fabrikaları", "Petrol & Gaz"],
    sorumluluklar: "Mekanik tasarım, termal analiz, üretim süreci kurma, kalite kontrol, bakım planlama, prototip doğrulama.",
    hardSkills: [
      { n: "CAD (SolidWorks/CATIA)", v: 92 },
      { n: "FEA (Ansys/Abaqus)", v: 80 },
      { n: "Termodinamik & Akışkanlar", v: 85 },
      { n: "Malzeme Bilimi", v: 80 },
      { n: "İmalat Yöntemleri", v: 82 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 92 },
      { n: "Problem Çözme", v: 95 },
      { n: "Saha Uyumu", v: 80 },
      { n: "Takım Çalışması", v: 85 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Makine Müh. Lisans", body: "Mekanik, termodinamik, malzeme, imalat dersleri + 2 zorunlu staj." },
      { step: "4-6 yıl", title: "Junior Tasarım/Üretim Mühendisi", body: "CAD ustalığı, ilk gerçek tasarım projeleri, fabrika rotasyonu." },
      { step: "6-10 yıl", title: "Uzman / Proje Müh.", body: "Bağımsız tasarım sorumluluğu, FEA uzmanlığı, alt-tedarikçi yönetimi." },
      { step: "10+ yıl", title: "Ar-Ge Müdürü / Danışman", body: "Yeni ürün geliştirme liderliği veya bağımsız mühendislik." }
    ],
    dersOdak: { mat: 80, teorik: 75, uygulamali: 90 },
    zorDersler: ["Termodinamik", "Akışkanlar Mekaniği", "Mukavemet", "Makine Tasarımı"],
    calisma: "Lisansta haftalık 35-45 saat çalışma. Tasarım projeleri yoğun dönemlerde 50+ saat olabilir.",
    ciktilar: ["3D parça & montaj tasarımı", "Termal/yapısal analiz raporu", "İmalat süreç planı", "Prototip test & doğrulama"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "38.000 - 70.000 ₺", kıdemli: "85.000 - 180.000 ₺" },
    global: "Almanya, İtalya ve ABD'de otomotiv ve havacılık sektörlerinde yüksek talep. Mavi kart ile Avrupa'ya geçiş yaygın.",
    faq: [
      { q: "Makine mühendisi ne iş yapar?", a: "Makine mühendisleri; otomobil parçalarından enerji santrallerine, klima sistemlerinden robotlara kadar her türlü mekanik sistemi tasarlar, simüle eder, üretir ve bakımını yapar." },
      { q: "Makine mühendisliği bölümü kaç yıl?", a: "Türkiye'de makine mühendisliği lisans programı 4 yıldır. Pek çok üniversitede 1 yıl İngilizce hazırlık programı bulunur." },
      { q: "Makine mühendisi maaşı 2026?", a: "Başlangıçta 18.000-28.000 ₺, kıdemli mühendislerde 85.000-180.000 ₺ aralığındadır. Otomotiv ve savunma sanayi en yüksek maaşları sunan sektörlerdendir." },
      { q: "Makine mühendisliği zor mu?", a: "Termodinamik, Akışkanlar Mekaniği ve Mukavemet en zorlu dersler olarak öne çıkar. Hem matematik hem de fiziksel sezgi gerektirir." }
    ],
    ilgiliMeslekler: ["Elektrik-Elektronik Mühendisi", "Endüstri Mühendisi", "Mimar"],
    particles: ["⚙️", "🔩", "🛠️", "🚗", "🏭", "🔧"]
  },

  "Elektrik-Elektronik Mühendisi": {
    slug: "elektrik-elektronik-muhendisi",
    icon: "⚡", color: "#f59e0b",
    tags: ["Mühendislik", "Teknoloji", "Yüksek Talep"],
    desc: "Elektrik-elektronik mühendisleri; elektrik enerjisi üretiminden mikroçip tasarımına kadar elektronik sistemleri ve haberleşme altyapılarını geliştiren mühendislerdir.",
    bolumler: ["Elektrik-Elektronik Mühendisliği", "Elektrik Mühendisliği", "Elektronik & Haberleşme Mühendisliği", "Kontrol & Otomasyon Mühendisliği", "Telekomünikasyon Mühendisliği"],
    altDallar: ["Güç Sistemleri Mühendisi", "Gömülü Sistem (Embedded) Mühendisi", "RF & Haberleşme Mühendisi", "Otomasyon & PLC Mühendisi", "VLSI / Çip Tasarımı", "Yenilenebilir Enerji Uzmanı", "Sinyal İşleme Mühendisi"],
    gunlukRutin: "Devre tasarımı (Altium/KiCad), gömülü kod yazma (C/Embedded), laboratuvarda osiloskop ile test, MATLAB/Simulink simülasyonu, saha keşfi.",
    sektorler: ["Savunma Sanayi (ASELSAN, ROKETSAN)", "Telekomünikasyon", "Enerji (TEİAŞ, EÜAŞ, özel GES/RES)", "Otomotiv Elektroniği", "Yarı İletken & Çip", "Beyaz Eşya Ar-Ge", "Havacılık"],
    sorumluluklar: "Devre & PCB tasarımı, gömülü yazılım geliştirme, sistem doğrulama testi, EMC/EMI uyumluluk, saha kurulumu, dökümantasyon.",
    hardSkills: [
      { n: "Devre & PCB Tasarımı", v: 90 },
      { n: "Gömülü C / Mikrodenetleyici", v: 85 },
      { n: "MATLAB / Simulink", v: 82 },
      { n: "Sinyal İşleme", v: 78 },
      { n: "Güç Elektroniği", v: 75 }
    ],
    softSkills: [
      { n: "Analitik Düşünme", v: 95 },
      { n: "Sabır (Hata Ayıklama)", v: 90 },
      { n: "Takım Çalışması", v: 82 },
      { n: "Sürekli Öğrenme", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "EE Müh. Lisans", body: "Devre teorisi, elektromanyetik, sayısal sistemler, mikrodenetleyiciler + 2 staj." },
      { step: "4-6 yıl", title: "Junior Donanım/Gömülü Müh.", body: "İlk gerçek devre projesi, FPGA/STM32 üzerinde geliştirme." },
      { step: "6-10 yıl", title: "Uzman / Sistem Mühendisi", body: "Bağımsız sistem mimarisi, saha kurulumu liderliği, savunma projeleri." },
      { step: "10+ yıl", title: "Lider Mühendis / Ar-Ge Yöneticisi", body: "Çok disiplinli proje liderliği, patent çıkışı, akademiye dönüş seçeneği." }
    ],
    dersOdak: { mat: 90, teorik: 80, uygulamali: 85 },
    zorDersler: ["Elektromanyetik Teori", "Sinyaller & Sistemler", "Kontrol Sistemleri", "Yarı İletken Fiziği"],
    calisma: "Lisansta haftalık 35-50 saat çalışma. Devre projeleri ve laboratuvar yoğun dönemlerinde 60+ saate çıkar.",
    ciktilar: ["PCB devre tasarımı", "Gömülü yazılım geliştirme", "Otomasyon sistemi kurma", "RF/haberleşme link tasarımı"],
    maaslar: { baslangic: "20.000 - 32.000 ₺", orta: "42.000 - 80.000 ₺", kıdemli: "95.000 - 220.000+ ₺" },
    global: "Çip tasarımı (VLSI) ve gömülü sistem alanları küresel talepte zirvede. ABD, Tayvan, Almanya ve Hollanda'da sponsorluk imkânı yüksek.",
    faq: [
      { q: "Elektrik-elektronik mühendisi ne iş yapar?", a: "EE mühendisleri; elektrik dağıtım sistemlerinden mikroçiplere, otomasyon sistemlerinden telefon haberleşme şebekelerine kadar geniş bir yelpazede tasarım, geliştirme ve test çalışmaları yürütür." },
      { q: "Elektrik mühendisliği ile elektrik-elektronik farkı nedir?", a: "Elektrik mühendisliği daha çok yüksek gerilim, güç sistemleri ve enerji üretimine odaklanır. Elektrik-elektronik mühendisliği ise bunlara ek olarak haberleşme, kontrol, mikroelektronik ve yarı iletken alanlarını kapsar." },
      { q: "Elektrik-elektronik mühendisi maaşı 2026?", a: "Başlangıç düzeyinde 20.000-32.000 ₺, kıdemli mühendislerde 95.000-220.000+ ₺ aralığındadır. Savunma sanayi ve uluslararası çip tasarımı şirketleri en yüksek paketleri sunar." },
      { q: "EE mühendisliği zor mu?", a: "Elektromanyetik Teori, Sinyaller & Sistemler ve Yarı İletken Fiziği bölümün en zorlu dersleridir. Yoğun matematik altyapısı (diferansiyel denklemler, kompleks analiz) gerektirir." }
    ],
    ilgiliMeslekler: ["Yazılım Mühendisi", "Makine Mühendisi", "Veri Bilimcisi"],
    particles: ["⚡", "🔌", "💡", "📡", "🔋", "🛰️"]
  },

  "Diş Hekimi": {
    slug: "dis-hekimi",
    icon: "🦷", color: "#06b6d4",
    tags: ["Sağlık", "Cerrahi", "Uzun Eğitim"],
    desc: "Diş hekimleri; ağız, diş ve çene sağlığını korumak, tanı koymak ve tedavi etmek için klinik ve cerrahi işlemleri yürüten sağlık uzmanlarıdır.",
    bolumler: ["Diş Hekimliği Fakültesi (5 yıl)"],
    altDallar: ["Ortodonti", "Endodonti", "Periodontoloji", "Ağız & Çene Cerrahisi", "Protetik Diş Tedavisi", "Pedodonti (Çocuk Diş Hekimliği)", "Restoratif Diş Tedavisi", "Implantoloji"],
    gunlukRutin: "Hasta muayenesi, dolgu/kanal tedavisi, çekim, implant uygulaması, ortodontik kontrol, panoramik röntgen değerlendirme, tedavi planlama.",
    sektorler: ["Devlet hastanesi", "ADSM (Ağız ve Diş Sağlığı Merkezi)", "Üniversite diş hastanesi", "Özel klinik", "Diş polikliniği zinciri", "Yurt dışı (denklik ile)"],
    sorumluluklar: "Tanı & tedavi planı, restoratif uygulamalar, ağız cerrahisi, hijyen kontrolü, hasta eğitimi, sterilizasyon yönetimi.",
    hardSkills: [
      { n: "Diş Anatomisi", v: 95 },
      { n: "Restoratif İşlemler", v: 90 },
      { n: "Endodonti (Kanal)", v: 85 },
      { n: "Cerrahi (Çekim/İmplant)", v: 80 },
      { n: "Radyoloji Yorumlama", v: 82 }
    ],
    softSkills: [
      { n: "El Becerisi", v: 95 },
      { n: "Hasta İletişimi", v: 90 },
      { n: "Sabır", v: 88 },
      { n: "Dikkat & Konsantrasyon", v: 92 }
    ],
    roadmap: [
      { step: "0-5 yıl", title: "Diş Hekimliği Fakültesi", body: "Temel bilimler (1-2. yıl) + klinik dersler ve hasta uygulamaları (3-5. yıl)." },
      { step: "5-6 yıl", title: "Mecburi Hizmet", body: "Devlet ataması ile bir bölgede 1 yıl zorunlu görev." },
      { step: "6-10 yıl", title: "Uzmanlık (DUS) - Opsiyonel", body: "DUS sınavı ile ortodonti/endodonti gibi alanlarda 4 yıl uzmanlık." },
      { step: "10+ yıl", title: "Bağımsız / Klinik Sahibi", body: "Özel klinik açma, marka kliniği veya akademik kariyer." }
    ],
    dersOdak: { mat: 25, teorik: 75, uygulamali: 95 },
    zorDersler: ["Diş Anatomisi", "Histoloji", "Farmakoloji", "Restoratif Diş Tedavisi", "Ağız Cerrahisi"],
    calisma: "1-2. yılda haftalık 40-50 saat; klinik döneminde hasta uygulamaları ile 50-60 saat.",
    ciktilar: ["Dolgu & kanal tedavisi", "Diş çekimi", "İmplant uygulaması", "Ortodontik tedavi planı"],
    maaslar: { baslangic: "30.000 - 45.000 ₺", orta: "60.000 - 110.000 ₺", kıdemli: "130.000 - 350.000+ ₺" },
    global: "Almanya, İngiltere ve ABD'de denklik sınavlarıyla çalışma imkânı. Avrupa'da diş hekimi açığı yüksek.",
    faq: [
      { q: "Diş hekimliği kaç yıl?", a: "Türkiye'de diş hekimliği fakültesi 5 yıldır. Ardından 1 yıl mecburi hizmet gelir. Uzmanlık için DUS sınavı ile 4 yıl ek eğitim alınabilir." },
      { q: "Diş hekimi maaşı 2026?", a: "Devlet hastanesinde başlangıç 30.000-45.000 ₺, kendi kliniği olan kıdemli diş hekimlerinde 130.000-350.000+ ₺ aralığındadır. Özel kliniklerde gelir hasta hacmine göre çok yüksek olabilir." },
      { q: "Diş hekimi mi tıp mı?", a: "Diş hekimliği 5 yıl, tıp ise 6 yıl + uzmanlık ister. Diş hekimliği daha kısa sürede serbest meslek imkânı sunar; tıp ise daha geniş bir uzmanlık yelpazesi içerir. Tercih, kişinin cerrahi mi yoksa kapsamlı klinik mi istediğine bağlıdır." },
      { q: "Diş hekimliği taban puanı yüksek mi?", a: "Evet, diş hekimliği SAY puan türünde tıp fakültesinden hemen sonra gelen en yüksek puanlı bölümlerden biridir. Türkiye genelinde ilk %1'lik dilime girmek gerekir." }
    ],
    ilgiliMeslekler: ["Doktor", "Eczacı", "Psikolog"],
    particles: ["🦷", "🪥", "💉", "🩻", "✨", "⚕️"]
  },

  "Öğretmen": {
    slug: "ogretmen",
    icon: "📚", color: "#db2777",
    tags: ["Eğitim", "Kamu & Özel", "KPSS"],
    desc: "Öğretmenler; çocukların ve gençlerin akademik, sosyal ve duygusal gelişimini destekleyen, ders veren ve rehberlik eden eğitim profesyonelleridir.",
    bolumler: ["Sınıf Öğretmenliği", "Matematik Öğretmenliği", "Türkçe / Türk Dili & Edebiyatı Öğretmenliği", "İngilizce Öğretmenliği", "Okul Öncesi Öğretmenliği", "Fen Bilgisi Öğretmenliği", "Sosyal Bilgiler Öğretmenliği", "Rehberlik & Psikolojik Danışmanlık (PDR)"],
    altDallar: ["Sınıf Öğretmeni (1-4. sınıf)", "Branş Öğretmeni (Mat / Türkçe / Fen / Sosyal vb.)", "Okul Öncesi Öğretmeni", "Özel Eğitim Öğretmeni", "Rehber Öğretmen (PDR)", "Yabancı Dil Öğretmeni", "Eğitim Koçu / Kurs Eğitmeni", "Online Eğitim İçerik Üreticisi"],
    gunlukRutin: "Sabah ders hazırlığı, ders anlatımı, ödev kontrolü, veli görüşmesi, zümre toplantısı, sınav hazırlama, etkinlik koordinasyonu.",
    sektorler: ["MEB (Devlet okulları)", "Özel okullar", "Anadolu/Fen liseleri", "Dershane & kurs", "Online eğitim platformları (Khan Academy TR, Eba)", "Yurt dışı Türk okulları", "Üniversiteler (akademik kariyer)"],
    sorumluluklar: "Müfredat planlama, ders işleme, ölçme-değerlendirme, rehberlik, veli iletişimi, sınıf yönetimi, gelişim takibi.",
    hardSkills: [
      { n: "Pedagoji & Eğitim Bilimleri", v: 92 },
      { n: "Branş Bilgisi", v: 95 },
      { n: "Ölçme & Değerlendirme", v: 85 },
      { n: "Eğitim Teknolojileri (EBA/Z-kitap)", v: 78 },
      { n: "Sınıf Yönetimi", v: 90 }
    ],
    softSkills: [
      { n: "İletişim", v: 95 },
      { n: "Sabır", v: 96 },
      { n: "Empati", v: 92 },
      { n: "Liderlik", v: 85 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Eğitim Fakültesi Lisans", body: "Branş + pedagojik formasyon dersleri, 2 dönem öğretmenlik uygulaması." },
      { step: "4-5 yıl", title: "KPSS & Atama", body: "KPSS Eğitim Bilimleri + ÖABT sınavları, MEB ataması veya özel okul başvurusu." },
      { step: "5-10 yıl", title: "Sınıf Öğretmeni", body: "Aktif öğretmenlik, sertifikalar, branşta uzmanlaşma, müfredat tecrübesi." },
      { step: "10+ yıl", title: "Müdür Yardımcısı / Müdür / Akademisyen", body: "İdarecilik sınavları veya yüksek lisans/doktora ile akademik geçiş." }
    ],
    dersOdak: { mat: 50, teorik: 85, uygulamali: 80 },
    zorDersler: ["Eğitim Psikolojisi", "Ölçme & Değerlendirme", "Özel Öğretim Yöntemleri", "Branş Alan Bilgisi"],
    calisma: "Lisansta haftalık 25-35 saat; KPSS yılında haftalık 40-60 saat sınav hazırlığı normaldir.",
    ciktilar: ["Ders planı hazırlama", "Sınav & ölçme materyali üretme", "Bireysel rehberlik dosyası", "Veli geri bildirim raporu"],
    maaslar: { baslangic: "26.000 - 35.000 ₺", orta: "38.000 - 55.000 ₺", kıdemli: "55.000 - 90.000 ₺" },
    global: "Yurt dışı Türk okulları (MEB), uluslararası IB okulları ve Türkçe öğretmeni olarak Avrupa'da fırsatlar mevcut. İngilizce öğretmenleri için TEFL ile küresel imkân.",
    faq: [
      { q: "Öğretmen olmak için hangi bölümü okumalıyım?", a: "Öğretmen olmak için Eğitim Fakültesi'nin ilgili branş programını (Sınıf, Matematik, Türkçe, İngilizce, Okul Öncesi vb.) okumak gerekir. Bazı branşlarda Fen-Edebiyat Fakültesi mezunları formasyon ile öğretmen olabilir." },
      { q: "KPSS olmadan öğretmen olunur mu?", a: "Devlet okullarına atanmak için KPSS şarttır (Eğitim Bilimleri + ÖABT). Özel okullarda ve dershanelerde ise KPSS olmadan da çalışılabilir." },
      { q: "Öğretmen maaşı 2026 ne kadar?", a: "Devlet okulunda başlangıç 26.000-35.000 ₺, kıdemli öğretmenlerde 55.000-90.000 ₺ aralığındadır. Özel okullarda branşa ve okula göre 40.000-120.000 ₺ aralığında değişir." },
      { q: "En çok atama hangi branşta yapılıyor?", a: "Son yıllarda en çok atama Sınıf Öğretmenliği, Okul Öncesi, Özel Eğitim, İngilizce ve Rehberlik (PDR) branşlarında yapılmaktadır. Atama sayıları her yıl MEB tarafından belirlenir." }
    ],
    ilgiliMeslekler: ["Psikolog", "Avukat", "Veri Bilimcisi"],
    particles: ["📚", "✏️", "🍎", "📐", "🎓", "📝"]
  },

  "Eczacı": {
    slug: "eczaci",
    icon: "💊", color: "#22c55e",
    tags: ["Sağlık", "Serbest & Özel", "5 Yıl"],
    desc: "Eczacılar; ilaçların etkilerini, kullanımını ve etkileşimlerini bilen; reçeteleri kontrol eden, hastaya akılcı ilaç kullanımı konusunda rehberlik eden sağlık profesyonelleridir.",
    bolumler: ["Eczacılık Fakültesi (5 yıl)"],
    altDallar: ["Serbest Eczacı", "Hastane Eczacısı", "Klinik Eczacı", "Endüstriyel Eczacı (İlaç Ar-Ge & Üretim)", "Kozmetik & Dermokozmetik Uzmanı", "İlaç Mümessili", "Medikal Yazar / Regülasyon Uzmanı", "Toksikoloji Uzmanı"],
    gunlukRutin: "Reçete kontrolü, ilaç etkileşim danışmanlığı, hasta bilgilendirmesi, stok ve sipariş yönetimi, dermokozmetik tavsiyeleri, magistral ilaç hazırlama.",
    sektorler: ["Serbest eczane", "Hastane eczanesi", "İlaç fabrikaları (Abdi İbrahim, Bilim, Sanofi vb.)", "İlaç Ar-Ge laboratuvarları", "Sağlık Bakanlığı / TİTCK", "Kozmetik şirketleri", "Akademi"],
    sorumluluklar: "İlaç temini & saklama, reçete uygunluk kontrolü, hasta danışmanlığı, ilaç etkileşim takibi, ruhsat & regülasyon süreçleri, akılcı ilaç kullanımı eğitimi.",
    hardSkills: [
      { n: "Farmakoloji", v: 95 },
      { n: "Farmasötik Kimya", v: 88 },
      { n: "İlaç Etkileşimleri", v: 92 },
      { n: "Magistral Hazırlama", v: 80 },
      { n: "Regülasyon (TİTCK)", v: 78 }
    ],
    softSkills: [
      { n: "Dikkat & Hassasiyet", v: 95 },
      { n: "Hasta İletişimi", v: 90 },
      { n: "Etik", v: 95 },
      { n: "İşletme Becerisi", v: 80 }
    ],
    roadmap: [
      { step: "0-5 yıl", title: "Eczacılık Fakültesi", body: "Temel bilimler + farmakoloji, farmasötik teknoloji, eczane uygulamaları + 6 ay zorunlu staj." },
      { step: "5-6 yıl", title: "Eczacı Olarak Tescil", body: "Eczacı odasına kayıt, mecburi hizmet (yer açıldığında) veya özel sektör başlangıcı." },
      { step: "6-10 yıl", title: "Serbest / Sektör Eczacısı", body: "Kendi eczanesini açma (yerleşim kotası ile) veya ilaç firmasında uzmanlaşma." },
      { step: "10+ yıl", title: "Klinik Eczacı / Yönetici", body: "Doktora, klinik eczacılık uzmanlığı veya çoklu şube/firma yöneticiliği." }
    ],
    dersOdak: { mat: 35, teorik: 85, uygulamali: 80 },
    zorDersler: ["Farmakoloji", "Farmasötik Kimya", "Biyokimya", "Farmasötik Teknoloji"],
    calisma: "Lisansta haftalık 35-45 saat çalışma. Sınav dönemlerinde ezber yoğunluğu nedeniyle 50+ saat olabilir.",
    ciktilar: ["Reçete değerlendirme", "Akılcı ilaç kullanımı danışmanlığı", "Magistral ilaç hazırlama", "Klinik vaka analizi"],
    maaslar: { baslangic: "30.000 - 45.000 ₺", orta: "55.000 - 90.000 ₺", kıdemli: "100.000 - 250.000+ ₺" },
    global: "Almanya, İngiltere ve ABD'de denklik sınavı (FPGEE, NAPLEX) ile çalışma imkânı. AB ülkelerinde eczacı talebi yüksektir.",
    faq: [
      { q: "Eczacılık kaç yıl?", a: "Türkiye'de eczacılık fakültesi 5 yıldır. Bu süre içinde 6 ay zorunlu eczane stajı yapılır. Mezuniyet sonrası eczacı odasına kayıt ile meslek icra edilebilir." },
      { q: "Eczacı maaşı 2026?", a: "Çalışan eczacı için başlangıç 30.000-45.000 ₺, kendi eczanesini işleten kıdemli eczacılarda 100.000-250.000+ ₺ aralığındadır. İlaç firmaları en yüksek kurumsal maaşları sunan sektördür." },
      { q: "Eczacılık için sayısal puan kaç olmalı?", a: "Eczacılık SAY puan türünde, devlet üniversitelerinde Türkiye genelinde ilk %3-7'lik dilime girmek genellikle yeterlidir. Vakıf üniversiteleri puan aralığı daha geniştir." },
      { q: "Sadece eczane açmak mı zorunlu, başka iş alanları var mı?", a: "Hayır, eczacılar sadece serbest eczanede değil; hastane, ilaç fabrikası, Ar-Ge laboratuvarı, regülasyon (TİTCK), klinik eczacılık ve akademide de çalışabilir. Endüstriyel eczacılık son yıllarda hızla büyüyen alandır." }
    ],
    ilgiliMeslekler: ["Doktor", "Diş Hekimi", "Veri Bilimcisi"],
    particles: ["💊", "🧪", "🌿", "⚗️", "🩺", "🧬"]
  },

  "Mali Müşavir": {
    slug: "mali-musavir",
    icon: "💼", color: "#0f766e",
    tags: ["Finans", "Serbest & Kurumsal", "SMMM Sınavı"],
    desc: "Mali müşavirler (SMMM); şirketlerin ve bireylerin muhasebe, vergi ve finansal raporlama süreçlerini yöneten, mevzuata uygunluğunu denetleyen mali danışmanlardır.",
    bolumler: ["İşletme", "İktisat", "Maliye", "Muhasebe & Finansal Yönetim", "İşletme Mühendisliği", "Çalışma Ekonomisi & Endüstri İlişkileri"],
    altDallar: ["Serbest Mali Müşavir (SMMM)", "Yeminli Mali Müşavir (YMM)", "Vergi Danışmanı", "Bağımsız Denetçi (KGK)", "Adli Muhasebeci", "Kurumsal Finans Uzmanı", "Transfer Fiyatlandırma Uzmanı", "Muhasebe Müdürü"],
    gunlukRutin: "E-fatura/e-defter işlemleri, KDV-muhtasar beyanname hazırlama, müvekkille mali tablo görüşmesi, bordro & SGK işlemleri, vergi danışmanlığı.",
    sektorler: ["Bağımsız SMMM bürosu", "Big4 (PwC, EY, Deloitte, KPMG)", "Holding mali işler birimi", "Vergi Dairesi & Hazine", "Bankacılık", "KGK denetim şirketleri"],
    sorumluluklar: "Defter tutma, beyanname verme, mali tablo hazırlama, vergi planlama, denetim, müvekkil temsil, bordrolama.",
    hardSkills: [
      { n: "Vergi Mevzuatı (VUK/KDV/GV)", v: 92 },
      { n: "TDHP & Muhasebe Standartları", v: 90 },
      { n: "Logo / Mikro / Luca", v: 85 },
      { n: "Excel / Veri Analizi", v: 82 },
      { n: "Bağımsız Denetim (BDS/UFRS)", v: 75 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 95 },
      { n: "Etik & Güvenilirlik", v: 95 },
      { n: "Müvekkil İletişimi", v: 85 },
      { n: "Stres Yönetimi (Beyan Dönemi)", v: 80 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Lisans (İşletme/İktisat/Maliye)", body: "Muhasebe, vergi, finans, ticaret hukuku temelleri." },
      { step: "4-7 yıl", title: "SMMM Stajı (3 yıl)", body: "Bir SMMM/YMM yanında 3 yıl staj, ardından SMMM Yeterlilik Sınavı." },
      { step: "7-12 yıl", title: "Serbest SMMM", body: "Kendi büro veya kurumsal pozisyon, müvekkil portföyü oluşturma." },
      { step: "12+ yıl", title: "YMM / Ortak / Müdür", body: "10 yıl SMMM tecrübesi sonrası YMM sınavı; veya Big4'te direktörlük." }
    ],
    dersOdak: { mat: 60, teorik: 85, uygulamali: 80 },
    zorDersler: ["Maliyet Muhasebesi", "Vergi Hukuku", "Finansal Tablolar Analizi", "Denetim"],
    calisma: "Lisansta haftalık 25-35 saat. Beyan dönemlerinde (Mart-Nisan-Temmuz) 60+ saat çalışma normaldir.",
    ciktilar: ["Beyanname hazırlama (KDV, GV, KV)", "Mali tablo & analiz raporu", "Bağımsız denetim raporu", "Bordro & SGK işlemleri"],
    maaslar: { baslangic: "22.000 - 32.000 ₺", orta: "45.000 - 90.000 ₺", kıdemli: "100.000 - 350.000+ ₺" },
    global: "ACCA, CPA, CFA gibi sertifikalarla yurt dışı geçiş. Big4 üzerinden Avrupa ve Körfez ülkelerine transfer imkânı yaygındır.",
    faq: [
      { q: "Mali müşavir olmak için hangi bölümü okumalıyım?", a: "İşletme, İktisat, Maliye, Muhasebe & Finansal Yönetim, İşletme Mühendisliği veya Çalışma Ekonomisi bölümlerinden mezun olanlar SMMM stajına başlayabilir. En yaygın tercih İşletme'dir." },
      { q: "SMMM olmak kaç yıl sürer?", a: "4 yıl lisans + 3 yıl staj + SMMM Yeterlilik Sınavı = ortalama 7-8 yıl. Yeminli Mali Müşavir (YMM) için ek olarak 10 yıl SMMM deneyimi gerekir." },
      { q: "Mali müşavir maaşı 2026?", a: "Çalışan SMMM için başlangıç 22.000-32.000 ₺, kendi bürosunu işleten kıdemli SMMM'lerde 100.000-350.000+ ₺ aralığındadır. YMM ve Big4 partneri seviyesinde gelir çok daha yüksektir." },
      { q: "SMMM sınavı zor mu?", a: "Yıllık olarak yapılan SMMM Yeterlilik Sınavı 7 dersten oluşur (Vergi, Muhasebe, Hukuk, Maliyet vb.) ve geçme oranı genellikle %20-35 aralığındadır. Düzenli çalışma şarttır." }
    ],
    ilgiliMeslekler: ["Avukat", "Veri Bilimcisi", "Endüstri Mühendisi"],
    particles: ["💼", "📊", "🧾", "💰", "📑", "🖋️"]
  },

  "Hemşire": {
    slug: "hemsire",
    icon: "👩‍⚕️", color: "#ec4899",
    tags: ["Sağlık", "Kamu & Özel", "Yüksek İstihdam"],
    desc: "Hemşireler; hastaların bakımını üstlenen, tedavi sürecini takip eden, doktorlara klinik destek sağlayan ve sağlık eğitimi veren sağlık profesyonelleridir.",
    bolumler: ["Hemşirelik (4 yıl)", "Hemşirelik & Sağlık Hizmetleri", "Ebelik (alt dallar arasında)"],
    altDallar: ["Yoğun Bakım Hemşiresi", "Ameliyathane Hemşiresi", "Acil Servis Hemşiresi", "Onkoloji Hemşiresi", "Pediatri Hemşiresi", "Diyaliz Hemşiresi", "Halk Sağlığı Hemşiresi", "Başhemşire / Yönetici Hemşire"],
    gunlukRutin: "Vital bulgu takibi, ilaç uygulaması, pansuman, hasta-hekim koordinasyonu, hemşire notu yazımı, hasta-aile eğitimi, nöbet devri.",
    sektorler: ["Devlet hastanesi", "Üniversite hastanesi", "Özel hastane zincirleri", "112 Acil & Ambulans", "Aile sağlığı merkezi", "Yurt dışı hastaneler (Almanya, İngiltere)"],
    sorumluluklar: "Hasta bakımı, ilaç & enjeksiyon uygulaması, hijyen kontrolü, vital takibi, kayıt tutma, hasta savunuculuğu.",
    hardSkills: [
      { n: "Vital Bulgu Takibi", v: 95 },
      { n: "İV/IM/SC Enjeksiyon", v: 90 },
      { n: "Acil Müdahale (BLS/ACLS)", v: 88 },
      { n: "Hasta Kayıt Sistemleri (HBYS)", v: 80 },
      { n: "Yara Bakımı", v: 85 }
    ],
    softSkills: [
      { n: "Empati", v: 95 },
      { n: "Stres Yönetimi", v: 92 },
      { n: "Hızlı Karar Verme", v: 90 },
      { n: "Takım Çalışması", v: 93 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Hemşirelik Lisans", body: "Anatomi, fizyoloji, klinik dersler + her yıl staj." },
      { step: "4-5 yıl", title: "İlk Pozisyon (KPSS / Özel)", body: "KPSS ile devlet hastanesi ataması veya özel hastanede başlangıç." },
      { step: "5-10 yıl", title: "Uzmanlık Alanı", body: "Yoğun bakım/ameliyathane gibi sertifikalı uzmanlık alanı." },
      { step: "10+ yıl", title: "Sorumlu / Başhemşire / Akademisyen", body: "Klinik yöneticiliği, başhemşirelik veya yüksek lisans-doktora ile akademik kariyer." }
    ],
    dersOdak: { mat: 25, teorik: 75, uygulamali: 95 },
    zorDersler: ["Anatomi & Fizyoloji", "Farmakoloji", "İç Hastalıkları Hemşireliği", "Cerrahi Hemşirelik"],
    calisma: "Lisansta haftalık 35-50 saat (klinik staj dahil). Mesleğe başlandıktan sonra vardiya & nöbet düzeni 40-60 saat/hafta.",
    ciktilar: ["Hasta bakım planı", "İlaç uygulama kayıt", "Acil müdahale", "Hasta-aile eğitim materyali"],
    maaslar: { baslangic: "26.000 - 38.000 ₺", orta: "40.000 - 65.000 ₺", kıdemli: "65.000 - 110.000 ₺" },
    global: "Almanya, İngiltere, ABD ve Suudi Arabistan'da çok yüksek talep. Dil yeterliliği (B2+) ile yurt dışı geçiş kolaylığı yüksek.",
    faq: [
      { q: "Hemşire olmak için hangi bölümü okumalıyım?", a: "Türkiye'de hemşire olmak için Hemşirelik Lisans Programı (4 yıllık) okumak zorunludur. Sağlık meslek lisesi mezunları artık doğrudan hemşire olamaz; lisans şartı vardır." },
      { q: "Hemşire maaşı 2026 ne kadar?", a: "Devlet hastanesinde başlangıç 26.000-38.000 ₺, kıdemli ve uzmanlaşmış hemşirelerde 65.000-110.000 ₺ aralığındadır. Yurt dışında (özellikle Almanya) bu rakam 2-3 katına çıkar." },
      { q: "Yurt dışında hemşire olmak kolay mı?", a: "Almanya ve İngiltere hemşire açığı nedeniyle Türk hemşirelere kolaylık sağlamaktadır. Almanca B2 + denklik süreci tamamlandığında çalışma izni nispeten hızlı alınmaktadır." },
      { q: "Hemşirelik bölümü zor mu?", a: "Anatomi, Fizyoloji, Farmakoloji ve klinik staj dersleri en zorlu olanlardır. Klinik staj döneminde haftalık 40+ saat hastane uygulaması yapılır." }
    ],
    ilgiliMeslekler: ["Doktor", "Eczacı", "Psikolog"],
    particles: ["👩‍⚕️", "💉", "🩺", "💊", "❤️", "🏥"]
  },

  "İnşaat Mühendisi": {
    slug: "insaat-muhendisi",
    icon: "🏗️", color: "#a16207",
    tags: ["Mühendislik", "Saha", "Altyapı"],
    desc: "İnşaat mühendisleri; bina, köprü, yol, baraj ve altyapı projelerini tasarlayan, hesaplayan ve şantiye süreçlerini yöneten mühendislerdir.",
    bolumler: ["İnşaat Mühendisliği", "Çevre Mühendisliği (yakın alan)", "Geomatik Mühendisliği"],
    altDallar: ["Statik / Yapı Mühendisi", "Geoteknik Mühendisi (Zemin)", "Ulaştırma / Yol Mühendisi", "Hidrolik Mühendisi (Su Yapıları)", "Şantiye Şefi", "BIM Koordinatörü", "Kalite Kontrol Mühendisi", "Maliyet & Hakediş Uzmanı"],
    gunlukRutin: "Şantiye keşfi, statik hesap (SAP2000/ETABS), AutoCAD detay çizimi, taşeron koordinasyonu, hakediş & metraj, kalite-iş güvenliği denetimi.",
    sektorler: ["Müteahhitlik firmaları", "Karayolları & DSİ (kamu)", "Altyapı & enerji projeleri", "Belediye İmar İşleri", "Yurt dışı inşaat (Türkmenistan, Katar, Cezayir)", "Yapı denetim firmaları"],
    sorumluluklar: "Statik tasarım, şantiye yönetimi, taşeron sözleşmesi, iş güvenliği, kalite kontrolü, metraj-hakediş, ruhsat süreçleri.",
    hardSkills: [
      { n: "AutoCAD / Revit", v: 90 },
      { n: "SAP2000 / ETABS", v: 85 },
      { n: "Yapı Statiği & Mukavemet", v: 88 },
      { n: "Geoteknik & Zemin Mekaniği", v: 75 },
      { n: "Şantiye & Maliyet Yönetimi", v: 82 }
    ],
    softSkills: [
      { n: "Liderlik (Şantiye)", v: 90 },
      { n: "Saha Uyumu", v: 92 },
      { n: "Karar Verme", v: 88 },
      { n: "Stres Yönetimi", v: 85 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "İnşaat Müh. Lisans", body: "Statik, mukavemet, betonarme, çelik yapı, geoteknik temelleri + 2 staj." },
      { step: "4-7 yıl", title: "Şantiye / Ofis Mühendisi", body: "Şantiyede saha tecrübesi veya ofis statik tasarım." },
      { step: "7-12 yıl", title: "Şantiye Şefi / Proje Mühendisi", body: "Bağımsız proje sorumluluğu, taşeron yönetimi, ihale süreçleri." },
      { step: "12+ yıl", title: "Proje Müdürü / Müteahhit", body: "Birden çok proje yönetimi veya kendi şirketini kurma." }
    ],
    dersOdak: { mat: 85, teorik: 70, uygulamali: 90 },
    zorDersler: ["Yapı Statiği", "Betonarme & Çelik Yapılar", "Zemin Mekaniği", "Akışkanlar Mekaniği"],
    calisma: "Lisansta haftalık 35-45 saat. Şantiye dönemlerinde 50-60 saat yaygındır.",
    ciktilar: ["Statik proje hesabı", "Şantiye iş programı", "Hakediş & metraj raporu", "Yapı denetim raporu"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "40.000 - 75.000 ₺", kıdemli: "85.000 - 220.000+ ₺" },
    global: "Körfez ülkeleri (Katar, BAE, Suudi Arabistan), Kuzey Afrika ve Orta Asya'da Türk müteahhitlik şirketleriyle yüksek istihdam imkânı.",
    faq: [
      { q: "İnşaat mühendisi ne iş yapar?", a: "İnşaat mühendisleri; bina, köprü, yol, tünel, baraj ve altyapı projelerinin tasarımını yapar, statik hesaplarını çıkarır ve şantiye süreçlerini yönetir. Hem ofiste hem sahada çalışırlar." },
      { q: "İnşaat mühendisliği zor mu?", a: "Yapı Statiği, Betonarme ve Zemin Mekaniği bölümün en zorlu dersleridir. Hesaplama yoğunluğu ve detay dikkati gerektirir." },
      { q: "İnşaat mühendisi maaşı 2026?", a: "Başlangıç düzeyinde 20.000-30.000 ₺, kıdemli proje müdürlerinde 85.000-220.000+ ₺ aralığındadır. Yurt dışı projeler genellikle dolar bazlı paket sunar." },
      { q: "Şantiye mi ofis mi?", a: "Saha (şantiye) işleri yoğun, fiziksel ve gezici olabilir; ofis tasarımı daha düzenli saatler sunar. Pek çok inşaat mühendisi kariyer başında saha, ileride ofis-yönetim tercih eder." }
    ],
    ilgiliMeslekler: ["Mimar", "Makine Mühendisi", "Elektrik-Elektronik Mühendisi"],
    particles: ["🏗️", "🚧", "🧱", "📐", "🏢", "👷"]
  },

  "Pilot": {
    slug: "pilot",
    icon: "✈️", color: "#1d4ed8",
    tags: ["Havacılık", "Yüksek Maaş", "Sağlık Şartı"],
    desc: "Pilotlar; ticari, askeri veya özel uçuşlarda hava aracını uçuran, uçuş güvenliğinden ve yolcu/yük taşımacılığından sorumlu havacılık profesyonelleridir.",
    bolumler: ["Pilotaj (Lisans)", "Havacılık & Uzay Mühendisliği (yakın alan)", "Uçak Bakım & Onarım"],
    altDallar: ["Ticari Hat Pilotu (ATPL)", "Yardımcı Pilot (First Officer)", "Kaptan Pilot", "Helikopter Pilotu", "Askeri Pilot (Hava Kuvvetleri)", "Eğitmen Pilot (Flight Instructor)", "Test Pilotu", "Kargo Uçuş Pilotu"],
    gunlukRutin: "Briefing & hava durumu, uçuş öncesi kontroller (pre-flight check), kalkış-seyir-iniş, kontrol kulesi koordinasyonu, post-flight rapor, dinlenme.",
    sektorler: ["THY, Pegasus, AnadoluJet", "Yurt dışı havayolları (Emirates, Qatar, Lufthansa)", "Kargo havayolları", "Özel jet operatörleri", "Hava Kuvvetleri", "Ambulans helikopter & arama-kurtarma"],
    sorumluluklar: "Uçuş planlaması, hava aracı kontrolü, mürettebat liderliği, acil durum yönetimi, yasal uyumluluk (ICAO/SHGM), düzenli simülatör eğitimi.",
    hardSkills: [
      { n: "Uçuş Performansı & Aerodinamik", v: 90 },
      { n: "Aviation Meteorology", v: 85 },
      { n: "Navigasyon (IFR/VFR)", v: 92 },
      { n: "Aircraft Systems", v: 88 },
      { n: "İngilizce (ICAO Level 4+)", v: 95 }
    ],
    softSkills: [
      { n: "Stres Yönetimi", v: 95 },
      { n: "Hızlı Karar Verme", v: 95 },
      { n: "Liderlik (Crew)", v: 90 },
      { n: "Disiplin", v: 95 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Pilotaj Lisans / Uçuş Okulu", body: "PPL → CPL → IR → ME → ATPL teorik. Lisans ile birlikte 200+ saat uçuş." },
      { step: "4-6 yıl", title: "Yardımcı Pilot (First Officer)", body: "Havayolu type rating + sağ koltuk uçuşları (B737/A320 vb.)." },
      { step: "6-12 yıl", title: "Kaptan Pilot", body: "Yeterli saat (genelde 4000+ saat) sonrası sol koltuğa terfi." },
      { step: "12+ yıl", title: "Eğitmen / Yönetim Pilot", body: "Flight instructor, check pilot veya operasyon yönetimi." }
    ],
    dersOdak: { mat: 75, teorik: 80, uygulamali: 95 },
    zorDersler: ["Aerodinamik", "Aviation Meteorology", "Aircraft Systems", "Air Law", "Navigation"],
    calisma: "Lisans + uçuş okulu yoğun (haftalık 40-50 saat). Uçucu olarak aylık 80-100 blok saat (yasal limit).",
    ciktilar: ["Uçuş planı", "ATC iletişimi", "IFR/VFR uçuş yetkinliği", "Acil durum check-list uygulama"],
    maaslar: { baslangic: "60.000 - 110.000 ₺ (FO)", orta: "150.000 - 280.000 ₺ (Kaptan)", kıdemli: "350.000 - 800.000+ ₺ (Yurt dışı / Geniş Gövde)" },
    global: "Körfez (Emirates, Qatar, Etihad), Asya (Cathay, Singapore) ve Avrupa havayollarında Türk pilot talebi yüksek. ICAO Level 5+ İngilizce ile küresel hareketlilik kolay.",
    faq: [
      { q: "Pilot olmak için ne okumak gerekir?", a: "İki yol vardır: (1) Üniversitede Pilotaj Lisans Programı, (2) SHGM yetkili özel uçuş okulları (FTO/ATO). Her iki durumda da PPL → CPL → ATPL lisans aşamaları tamamlanır." },
      { q: "Pilot maaşı 2026 ne kadar?", a: "Türkiye'de yardımcı pilot başlangıç 60.000-110.000 ₺, kaptan pilot 150.000-280.000 ₺ aralığındadır. Körfez havayollarında geniş gövde kaptan pilot 350.000-800.000+ ₺ paket alabilir." },
      { q: "Pilot olmak için hangi sağlık şartları aranır?", a: "Class 1 Medical sertifikası gereklidir: göz (renk körlüğü hariç), kalp, kulak ve genel sağlık standartları yüksektir. Düzenli sağlık kontrolü zorunludur." },
      { q: "Pilot olmak ne kadar maliyetli?", a: "Özel uçuş okulunda lisanslar (PPL+CPL+IR+ME+ATPL) toplamı genelde 1.5-3 milyon ₺ aralığındadır. THY Havacılık Akademisi ve devlet üniversiteleri (örn. Eskişehir Teknik) daha uygun seçeneklerdir." }
    ],
    ilgiliMeslekler: ["Makine Mühendisi", "Elektrik-Elektronik Mühendisi", "Doktor"],
    particles: ["✈️", "🛫", "🛬", "🌍", "☁️", "🛩️"]
  },

  "Grafik Tasarımcı": {
    slug: "grafik-tasarimci",
    icon: "🎨", color: "#d946ef",
    tags: ["Yaratıcı", "Dijital", "Freelance Friendly"],
    desc: "Grafik tasarımcılar; markaların görsel kimliğini tasarlayan, dijital ve basılı materyalleri üreten, görsel iletişim çözümleri geliştiren yaratıcı profesyonellerdir.",
    bolumler: ["Grafik Tasarım", "Görsel İletişim Tasarımı", "Endüstri Ürünleri Tasarımı (yakın alan)", "İletişim Tasarımı"],
    altDallar: ["Marka & Kurumsal Kimlik Tasarımcısı", "UI/UX Tasarımcı", "Motion Graphics / Animatör", "Illustrator / İllüstratör", "Editorial / Yayın Tasarımcısı", "Ambalaj Tasarımcısı", "Sosyal Medya Tasarımcısı", "Tipograf"],
    gunlukRutin: "Brief alma, moodboard hazırlama, eskiz çıkarma, dijital tasarım (Figma/Illustrator), revizyon turu, dosya teslim & baskı kontrolü.",
    sektorler: ["Reklam & dijital ajanslar", "Marka & in-house ekipler", "Yayınevi & medya", "E-ticaret", "Oyun & animasyon stüdyoları", "Freelance & uzaktan çalışma"],
    sorumluluklar: "Görsel kimlik tasarımı, kampanya görseli, UI ekran tasarımı, kurumsal materyal, marka tutarlılığı, dosya hazırlığı (baskı/web).",
    hardSkills: [
      { n: "Adobe Illustrator", v: 92 },
      { n: "Adobe Photoshop", v: 90 },
      { n: "Figma / UI Tasarım", v: 85 },
      { n: "InDesign / Yayın", v: 80 },
      { n: "Tipografi & Renk Teorisi", v: 88 }
    ],
    softSkills: [
      { n: "Yaratıcılık", v: 95 },
      { n: "Detay Odaklılık", v: 92 },
      { n: "Geri Bildirime Açıklık", v: 88 },
      { n: "Zaman Yönetimi", v: 85 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Grafik Tasarım Lisans", body: "Tasarım temelleri, tipografi, renk, dijital araçlar + portföy ilk işleri." },
      { step: "4-6 yıl", title: "Junior Tasarımcı", body: "Ajansta veya in-house ekipte ilk profesyonel projeler, mentor desteği." },
      { step: "6-10 yıl", title: "Senior / Art Director", body: "Bağımsız konsept geliştirme, junior'lara yön verme, marka liderliği." },
      { step: "10+ yıl", title: "Creative Director / Stüdyo Sahibi", body: "Yaratıcı yön belirleme veya kendi tasarım stüdyosunu kurma." }
    ],
    dersOdak: { mat: 15, teorik: 60, uygulamali: 95 },
    zorDersler: ["Tipografi", "Tasarım Tarihi", "Marka Kimliği & Kurumsal Tasarım", "Yayın Tasarımı"],
    calisma: "Lisansta haftalık 35-50 saat (proje yoğun). Final teslim haftalarında 60+ saat normaldir.",
    ciktilar: ["Logo & marka kimliği", "Sosyal medya görsel seti", "UI ekran tasarımı", "Baskıya hazır yayın dosyası"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "32.000 - 60.000 ₺", kıdemli: "70.000 - 180.000 ₺" },
    global: "Behance/Dribbble portföyü ile uluslararası freelance müşteri çekmek mümkün. Avrupa ve ABD'deki uzaktan tasarım pozisyonlarına Türkiye'den erişim kolay.",
    faq: [
      { q: "Grafik tasarımcı olmak için üniversite şart mı?", a: "Şart değildir; ancak Grafik Tasarım veya Görsel İletişim Tasarımı lisansı sektör eğitimi ve mezun ağı için avantaj sağlar. Güçlü portföy üniversite kadar belirleyici olabilir." },
      { q: "Grafik tasarımcı maaşı 2026?", a: "Başlangıç 18.000-28.000 ₺, kıdemli/Art Director seviyesinde 70.000-180.000 ₺ aralığındadır. Yurt dışı uzaktan freelance işlerde proje başına gelir çok daha yüksek olabilir." },
      { q: "UI/UX ile grafik tasarım aynı şey mi?", a: "Hayır. Grafik tasarım marka, görsel kimlik ve basılı/dijital materyallere odaklanır; UI/UX ise dijital ürünlerin (uygulama/web) kullanım deneyimine ve arayüz mantığına odaklanır. Çoğu tasarımcı her iki alanda da becerilere sahiptir." },
      { q: "Hangi programları öğrenmeliyim?", a: "Adobe Illustrator, Photoshop ve InDesign klasik üçlüdür. Dijital tasarım için Figma artık zorunludur. Motion için After Effects, 3D için Blender öğrenmek değer katar." }
    ],
    ilgiliMeslekler: ["Mimar", "Yazılım Mühendisi", "Aşçı"],
    particles: ["🎨", "🖌️", "✏️", "🖼️", "🎭", "🌈"]
  },

  "Aşçı": {
    slug: "asci",
    icon: "👨‍🍳", color: "#ea580c",
    tags: ["Gastronomi", "Yaratıcı", "Saha"],
    desc: "Aşçı ve şefler; restoranlarda, otellerde ve catering işletmelerinde menü tasarlayan, yemek hazırlayan ve mutfak operasyonlarını yöneten gastronomi profesyonelleridir.",
    bolumler: ["Gastronomi & Mutfak Sanatları", "Aşçılık (Önlisans)", "Turizm & Otelcilik", "Yiyecek-İçecek İşletmeciliği"],
    altDallar: ["Sıcak Mutfak Aşçısı", "Soğuk Mutfak (Garde Manger)", "Pasta Şefi (Pastry Chef)", "Sous Chef", "Executive Chef", "Pâtissier / Boulanger", "Catering Şefi", "Özel Şef (Private Chef)"],
    gunlukRutin: "Mise en place hazırlığı, malzeme kalite kontrolü, servis vardiyası (line cook), tabak finalizasyonu, hijyen denetimi, kapanış temizliği.",
    sektorler: ["Lüks otel & resort mutfakları", "Fine dining & gourmet restoranlar", "Catering & toplu yemek", "Cruise gemileri (Princess, Royal Caribbean)", "Yurt dışı restoranlar (Avrupa, Körfez)", "Kendi restoranı / food truck"],
    sorumluluklar: "Menü tasarımı, malzeme tedariki, sağlık & hijyen (HACCP), maliyet kontrolü, mutfak ekibinin liderliği, müşteri memnuniyeti.",
    hardSkills: [
      { n: "Bıçak Becerisi & Mise en Place", v: 95 },
      { n: "Pişirme Teknikleri", v: 92 },
      { n: "HACCP & Mutfak Hijyeni", v: 88 },
      { n: "Menü Maliyetlendirme", v: 80 },
      { n: "Pâtisserie / Pastacılık", v: 75 }
    ],
    softSkills: [
      { n: "Stres Yönetimi", v: 95 },
      { n: "Liderlik", v: 88 },
      { n: "Yaratıcılık", v: 90 },
      { n: "Dayanıklılık", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Gastronomi / Aşçılık Eğitimi", body: "Lisans/önlisans + zorunlu staj (otel veya restoran). İlk profesyonel mutfak deneyimi." },
      { step: "4-6 yıl", title: "Commis / Demi Chef", body: "İstasyon (entremetier, saucier, pâtissier vb.) deneyimi, hız ve disiplin kazanma." },
      { step: "6-10 yıl", title: "Sous Chef / Chef de Partie", body: "İstasyon liderliği, menü katkısı, junior eğitimi." },
      { step: "10+ yıl", title: "Executive Chef / Restoran Sahibi", body: "Tüm mutfak operasyonu, menü yön belirleme, kendi yerini açma." }
    ],
    dersOdak: { mat: 20, teorik: 50, uygulamali: 95 },
    zorDersler: ["Pâtisserie & Şekercilik", "Mutfak Yönetimi", "Beslenme & Diyetetik", "Gıda Mikrobiyolojisi"],
    calisma: "Eğitimde haftalık 30-45 saat. Profesyonel mutfakta vardiya (öğle + akşam servisi) ile 50-65 saat/hafta yaygın.",
    ciktilar: ["Menü tasarımı", "Tabak sunum (plating)", "Mutfak ekip yönetimi", "Malzeme & maliyet planı"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "35.000 - 70.000 ₺", kıdemli: "80.000 - 250.000+ ₺" },
    global: "Cruise gemileri, Körfez (Dubai, Doha) ve Avrupa fine dining sahnesinde Türk şeflere talep yüksek. Michelin tecrübesi küresel kapı açar.",
    faq: [
      { q: "Aşçı / şef olmak için üniversite şart mı?", a: "Şart değildir; meslek lisesi + mutfak deneyimi ile yükselen pek çok şef vardır. Ancak Gastronomi & Mutfak Sanatları lisansı kuramsal altyapı, beslenme bilimi ve yönetim bilgisi açısından avantaj sağlar." },
      { q: "Şef maaşı 2026 ne kadar?", a: "Başlangıç (commis) 18.000-28.000 ₺, sous chef 35.000-70.000 ₺, executive chef ve butik restoran sahipleri 80.000-250.000+ ₺ aralığındadır. Lüks otel ve yurt dışı pozisyonlarda gelir çok daha yüksektir." },
      { q: "Aşçılık fiziksel olarak yorucu mu?", a: "Evet. Profesyonel mutfak ortamı sıcak, hızlı ve ayakta çalışmayı gerektirir. Vardiyalar genelde 10-12 saat sürebilir; dayanıklılık ve stres yönetimi kritik becerilerdir." },
      { q: "En iyi gastronomi okulları hangileri?", a: "Türkiye'de Yeditepe, Özyeğin, Bilkent ve Mersin Üniversiteleri öne çıkar. Yurt dışında Le Cordon Bleu (Fransa), Culinary Institute of America (ABD) ve Basque Culinary Center (İspanya) referans okullardır." }
    ],
    ilgiliMeslekler: ["Grafik Tasarımcı", "Mimar", "Psikolog"],
    particles: ["👨‍🍳", "🍳", "🔪", "🍝", "🥖", "🍷"]
  },

  "İktisatçı": {
    slug: "iktisatci",
    icon: "📉", color: "#0284c7",
    tags: ["Finans", "Analitik", "Akademi & Kurumsal"],
    desc: "İktisatçılar; ekonomik göstergeleri analiz eden, makro ve mikro düzeyde politikaları değerlendiren, finansal piyasaları ve kamu ekonomisini yorumlayan uzmanlardır.",
    bolumler: ["İktisat", "Ekonomi", "Ekonometri", "Uluslararası Ticaret & Finansman", "Çalışma Ekonomisi & Endüstri İlişkileri"],
    altDallar: ["Makro Ekonomist", "Finansal Analist", "Ekonometrist", "Merkez Bankası Uzmanı", "Hazine & Maliye Uzmanı", "Risk Analisti", "Yatırım Bankacısı", "Dış Ticaret Uzmanı"],
    gunlukRutin: "Ekonomik veri inceleme (TÜİK/TCMB), makro tahmin modeli güncelleme, sektör raporu yazımı, müşteri/komite sunumu, piyasa takibi.",
    sektorler: ["Merkez Bankası (TCMB)", "Hazine & Maliye Bakanlığı", "Bankalar (yatırım & ticari)", "Aracı kurumlar", "Düşünce kuruluşları & danışmanlık", "Uluslararası kuruluşlar (IMF, Dünya Bankası)", "Akademi"],
    sorumluluklar: "Makro/mikro analiz, ekonomik tahmin, politika değerlendirme, rapor yazımı, veri modelleme, risk değerlendirmesi.",
    hardSkills: [
      { n: "Ekonometri & STATA/EViews", v: 88 },
      { n: "Makro & Mikro İktisat", v: 92 },
      { n: "Excel & Finansal Modelleme", v: 85 },
      { n: "Python / R", v: 75 },
      { n: "Para & Finansal Piyasalar", v: 85 }
    ],
    softSkills: [
      { n: "Analitik Düşünme", v: 95 },
      { n: "Yazılı İletişim (Rapor)", v: 90 },
      { n: "Eleştirel Düşünme", v: 92 },
      { n: "Merak", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "İktisat / Ekonometri Lisans", body: "Mikro, makro, ekonometri, istatistik temelleri + İngilizce yetkinlik." },
      { step: "4-6 yıl", title: "Junior Analist / Uzman Yardımcısı", body: "Banka, TCMB, danışmanlık veya kamuda giriş seviyesi." },
      { step: "6-10 yıl", title: "Uzman / Kıdemli Ekonomist", body: "Sektör/portföy uzmanlığı, yüksek lisans tamamlama, sunum & rapor liderliği." },
      { step: "10+ yıl", title: "Baş Ekonomist / Akademisyen", body: "Kurum baş ekonomisti, danışmanlık ortağı veya doktora ile akademik kariyer." }
    ],
    dersOdak: { mat: 80, teorik: 90, uygulamali: 65 },
    zorDersler: ["Makro İktisat (İleri)", "Ekonometri", "Para & Banka Teorisi", "Matematiksel İktisat"],
    calisma: "Lisansta haftalık 30-40 saat. Yüksek lisans + iş kombinasyonunda 50+ saat normaldir.",
    ciktilar: ["Sektör/makro analiz raporu", "Ekonometrik tahmin modeli", "Politika notu", "Yatırım sunumu"],
    maaslar: { baslangic: "22.000 - 35.000 ₺", orta: "50.000 - 90.000 ₺", kıdemli: "110.000 - 300.000+ ₺" },
    global: "CFA, FRM gibi sertifikalarla uluslararası bankalara geçiş kolay. Londra, Frankfurt, New York gibi finans merkezlerinde Türk iktisatçı talebi mevcut.",
    faq: [
      { q: "İktisatçı ne iş yapar?", a: "İktisatçılar ekonomik verileri analiz eder, sektör ve makro raporları hazırlar, kamu politikası ya da yatırım kararları için ekonomik tahminler üretir. Bankalar, merkez bankaları, kamu ve danışmanlık şirketleri başlıca işverenleridir." },
      { q: "İktisat ile İşletme farkı nedir?", a: "İktisat ekonominin teorik ve makro analizine odaklanır; işletme ise şirket içi karar verme, pazarlama, finans ve yönetimi inceler. İktisat daha akademik, işletme daha uygulamalıdır." },
      { q: "İktisatçı maaşı 2026?", a: "Başlangıç 22.000-35.000 ₺, kıdemli baş ekonomistlerde 110.000-300.000+ ₺ aralığındadır. Yatırım bankacılığı ve uluslararası kurumlar en yüksek paketleri sunar." },
      { q: "İktisat bölümü zor mu?", a: "Makro İktisat, Ekonometri ve Matematiksel İktisat en zorlu derslerdir. Sayısal yetenek ve matematiksel modellemeye yatkınlık gerektirir." }
    ],
    ilgiliMeslekler: ["Mali Müşavir", "Veri Bilimcisi", "Avukat"],
    particles: ["📉", "📈", "💱", "🏦", "📊", "🌐"]
  },

  "Gazeteci": {
    slug: "gazeteci",
    icon: "📰", color: "#475569",
    tags: ["Medya", "İletişim", "Saha & Yazı"],
    desc: "Gazeteciler; haberleri araştıran, doğrulayan, yazan ve kamuoyuna iletilmesini sağlayan; toplumsal olayların kaydını tutan medya profesyonelleridir.",
    bolumler: ["Gazetecilik", "Halkla İlişkiler & Tanıtım", "Radyo, Televizyon & Sinema", "Yeni Medya & İletişim", "İletişim Bilimleri"],
    altDallar: ["Haber Muhabiri", "Yazı İşleri Editörü", "Spor Yazarı", "Ekonomi Muhabiri", "Foto Muhabiri", "TV Sunucusu / Spiker", "Belgesel Yapımcısı", "Dijital İçerik Üreticisi (Podcast/YouTube)", "Veri Gazetecisi"],
    gunlukRutin: "Sabah haber toplantısı, sahaya çıkma & röportaj, kaynak araması, haber metni yazımı, editör tarafından düzeltme, dijital yayın & sosyal medya akışı.",
    sektorler: ["Ulusal gazeteler & televizyonlar", "Haber ajansları (AA, İHA, Reuters)", "Dijital haber siteleri", "Bağımsız podcast/YouTube kanalları", "Kurumsal iletişim ekipleri", "Belgesel yapım şirketleri"],
    sorumluluklar: "Haber araştırma & doğrulama, kaynak yönetimi, yazım, yayın etiği, sosyal medya yönetimi, çoklu medya formatı üretme.",
    hardSkills: [
      { n: "Haber Yazımı & AP Style", v: 92 },
      { n: "Röportaj Teknikleri", v: 90 },
      { n: "Doğrulama (Fact-checking)", v: 90 },
      { n: "CMS & Sosyal Medya", v: 80 },
      { n: "Foto & Video Editing", v: 70 }
    ],
    softSkills: [
      { n: "Merak", v: 95 },
      { n: "İletişim", v: 95 },
      { n: "Etik", v: 92 },
      { n: "Strese Dayanıklılık", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "İletişim / Gazetecilik Lisans", body: "Yazım, hukuk, etik, multimedya temelleri + iki kez staj." },
      { step: "4-6 yıl", title: "Stajyer / Junior Muhabir", body: "Bir yayın kuruluşunda saha tecrübesi, ilk imzalı haberler." },
      { step: "6-10 yıl", title: "Uzman Muhabir / Editör", body: "Sektör veya konu uzmanlığı (siyaset, ekonomi, spor), yazı işleri sorumluluğu." },
      { step: "10+ yıl", title: "Köşe Yazarı / Yayın Yönetmeni", body: "Bağımsız sütun, yayın yönetmenliği veya kendi dijital yayın platformu." }
    ],
    dersOdak: { mat: 15, teorik: 80, uygulamali: 90 },
    zorDersler: ["Medya Hukuku", "Haber Yazımı (İleri)", "İletişim Sosyolojisi", "Belgesel & Araştırma Gazeteciliği"],
    calisma: "Lisansta haftalık 25-35 saat. Sahada çalışma vardiyalı ve sınırsız mesai içerebilir; haftalık 50+ saat olağandır.",
    ciktilar: ["Saha haberi & röportaj", "Araştırma dosyası", "Multimedya haber paketi", "Köşe yazısı"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "35.000 - 60.000 ₺", kıdemli: "70.000 - 200.000+ ₺" },
    global: "İngilizce yetkinliği ile uluslararası ajanslar (Reuters, AP, BBC) için stringer/freelance imkânı. Türkçe içerik üreticileri YouTube/Podcast ile küresel kitle yaratabilir.",
    faq: [
      { q: "Gazeteci olmak için iletişim fakültesi şart mı?", a: "Şart değildir; ancak Gazetecilik veya İletişim mezuniyeti yazı işleri kuralları, medya hukuku ve etiği konularında avantaj sağlar. Diğer bölümlerden gelenler de güçlü portföyle gazetecilik yapabilir." },
      { q: "Gazeteci maaşı 2026?", a: "Başlangıç 20.000-30.000 ₺, kıdemli muhabir/editörlerde 35.000-60.000 ₺, köşe yazarları ve yayın yönetmenlerinde 70.000-200.000+ ₺ aralığındadır. Bağımsız dijital içerik üreticileri reklam/sponsorlukla bu rakamların üzerine çıkabilir." },
      { q: "Gazeteci olmak tehlikeli mi?", a: "Saha gazeteciliği, özellikle savaş muhabirliği ve hassas konular, fiziksel ve hukuki riskler taşıyabilir. Ulusal medyada bu riskler genelde sınırlıdır; etik ve hukuki çizgilerin korunması esastır." },
      { q: "Geleceği var mı?", a: "Geleneksel basılı gazete daralırken dijital gazetecilik, podcast, video haber ve veri gazeteciliği büyümektedir. Çoklu format becerisi olan gazetecilere talep yüksektir." }
    ],
    ilgiliMeslekler: ["Avukat", "Grafik Tasarımcı", "Psikolog"],
    particles: ["📰", "🎤", "📷", "✍️", "📺", "🎙️"]
  },

  "Şehir Plancısı": {
    slug: "sehir-plancisi",
    icon: "🏙️", color: "#0d9488",
    tags: ["Planlama", "Kamu & Özel", "Çok Disiplinli"],
    desc: "Şehir plancıları; kentlerin ve bölgelerin geleceğini tasarlayan, arazi kullanımı, ulaşım ve sürdürülebilirlik planlarını hazırlayan plancılardır.",
    bolumler: ["Şehir & Bölge Planlama (4 yıl)", "Kentsel Tasarım (yüksek lisans)", "Coğrafi Bilgi Sistemleri (yan dal)"],
    altDallar: ["Nazım İmar Plancısı", "Uygulama İmar Plancısı", "Ulaşım Plancısı", "Kentsel Tasarımcı", "Bölge Plancısı", "GIS Uzmanı", "Kentsel Dönüşüm Uzmanı", "Sürdürülebilirlik Danışmanı"],
    gunlukRutin: "Saha analizi, GIS haritalama (ArcGIS/QGIS), nazım/uygulama planı çizimi (NetCAD), paydaş toplantısı, mevzuat & meclis kararı takibi, plan notu yazımı.",
    sektorler: ["Belediyeler (büyükşehir & ilçe)", "Çevre, Şehircilik & İklim Bakanlığı", "İller Bankası", "Özel planlama büroları", "Üniversiteler & araştırma merkezleri", "Yurt dışı planlama danışmanlığı"],
    sorumluluklar: "İmar planı hazırlama, kentsel dönüşüm projesi tasarımı, ulaşım modelleme, mevzuat takibi, halk katılımı süreci yönetimi.",
    hardSkills: [
      { n: "GIS (ArcGIS/QGIS)", v: 92 },
      { n: "AutoCAD / NetCAD", v: 88 },
      { n: "İmar Mevzuatı", v: 85 },
      { n: "Ulaşım Modellemesi", v: 70 },
      { n: "Veri Analizi & Demografi", v: 78 }
    ],
    softSkills: [
      { n: "Sistemik Düşünme", v: 92 },
      { n: "Müzakere", v: 85 },
      { n: "Çok Paydaşlı Çalışma", v: 90 },
      { n: "Vizyoner Bakış", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Şehir & Bölge Planlama Lisans", body: "Kentsel teori, GIS, planlama atölyeleri + 2 staj." },
      { step: "4-7 yıl", title: "Junior Plancı", body: "Belediye veya özel büroda nazım/uygulama planı tecrübesi." },
      { step: "7-12 yıl", title: "Uzman Plancı / Şef", body: "Plan müelifi sıfatı, kentsel dönüşüm projeleri, halk toplantıları." },
      { step: "12+ yıl", title: "Müdür / Akademisyen", body: "İmar müdürlüğü, bağımsız büro veya akademik kariyer." }
    ],
    dersOdak: { mat: 60, teorik: 75, uygulamali: 90 },
    zorDersler: ["Planlama Atölyesi", "Kentsel Tasarım", "Ulaşım Planlama", "İmar Hukuku & Mevzuat"],
    calisma: "Lisansta haftalık 35-45 saat. Atölye dönemlerinde 50-60 saat çalışma normaldir.",
    ciktilar: ["Nazım & uygulama imar planı", "GIS analiz haritaları", "Kentsel dönüşüm projesi", "Plan açıklama raporu"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "35.000 - 60.000 ₺", kıdemli: "75.000 - 180.000 ₺" },
    global: "AB ülkelerinde sürdürülebilirlik ve kentsel dönüşüm danışmanlığı talebi yüksek. RTPI (UK) gibi kuruluşlardan akreditasyon ile küresel hareketlilik.",
    faq: [
      { q: "Şehir plancısı ne iş yapar?", a: "Şehir plancıları kentlerin nasıl büyüyeceğini, yolların nereden geçeceğini, hangi bölgenin konut/ticaret/yeşil alan olacağını planlar. Hem teknik (GIS, çizim) hem de mevzuat-müzakere işidir." },
      { q: "Şehir plancılığı ile mimarlık farkı nedir?", a: "Mimarlık tek bir yapıyı tasarlarken, şehir plancılığı kentin tamamını ve bölgesel ölçeği planlar. Mimar 'binayı', plancı 'şehri' kurgular. İkisi sıkça birlikte çalışır." },
      { q: "Şehir plancısı maaşı 2026?", a: "Belediye başlangıcında 18.000-28.000 ₺, özel bürolarda kıdemli pozisyonlarda 75.000-180.000 ₺ aralığındadır. Plan müelifi olarak imzalanan büyük projeler ek gelir sağlar." },
      { q: "Bu bölümün iş bulma imkânı nasıl?", a: "Belediyeler ve özel planlama büroları başlıca istihdam noktalarıdır. Kentsel dönüşüm yasası ve sürdürülebilir kent gündemiyle son yıllarda talep artmaktadır." }
    ],
    ilgiliMeslekler: ["Mimar", "İnşaat Mühendisi", "Çevre Mühendisi"],
    particles: ["🏙️", "🗺️", "🌆", "🚦", "🌳", "📐"]
  },

  "Çevre Mühendisi": {
    slug: "cevre-muhendisi",
    icon: "🌱", color: "#16a34a",
    tags: ["Mühendislik", "Sürdürülebilirlik", "Kamu & Özel"],
    desc: "Çevre mühendisleri; su, hava ve toprak kirliliğini önleyen, atık yönetim sistemleri tasarlayan ve çevresel mevzuata uygunluğu sağlayan mühendislerdir.",
    bolumler: ["Çevre Mühendisliği", "Çevre & İklim Mühendisliği", "Su Kaynakları Mühendisliği"],
    altDallar: ["Su & Atıksu Arıtma Mühendisi", "Hava Kalitesi Uzmanı", "Atık Yönetimi Mühendisi", "Çevresel Etki Değerlendirme (ÇED) Uzmanı", "Sürdürülebilirlik & ESG Danışmanı", "İklim Değişikliği Uzmanı", "Karbon Ayak İzi Uzmanı"],
    gunlukRutin: "Saha numune alma, laboratuvar analizi (su/hava), ÇED raporu hazırlama, mevzuat denetimi, arıtma tesisi izleme, karbon hesaplama.",
    sektorler: ["Belediyeler (su & atık)", "Çevre Bakanlığı & TÜBİTAK", "Sanayi tesisleri (çelik, kimya, enerji)", "ÇED danışmanlık firmaları", "Yenilenebilir enerji şirketleri", "Uluslararası NGO'lar"],
    sorumluluklar: "Atık yönetimi, arıtma tasarımı, ÇED süreci, mevzuat uyumu, sürdürülebilirlik raporu, karbon emisyon takibi.",
    hardSkills: [
      { n: "Su & Atıksu Arıtma", v: 88 },
      { n: "Çevre Mevzuatı", v: 85 },
      { n: "AutoCAD / GIS", v: 78 },
      { n: "ÇED Süreci", v: 90 },
      { n: "ISO 14001 / Karbon", v: 82 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 90 },
      { n: "Saha Uyumu", v: 85 },
      { n: "Etik Sorumluluk", v: 95 },
      { n: "Çoklu Paydaş İletişimi", v: 80 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Çevre Müh. Lisans", body: "Akışkanlar, biyokimya, mikrobiyoloji, atık yönetimi + 2 staj." },
      { step: "4-7 yıl", title: "Junior Mühendis", body: "Arıtma tesisinde veya ÇED firmasında saha + ofis tecrübesi." },
      { step: "7-12 yıl", title: "ÇED Uzmanı / Tesis Yöneticisi", body: "Müelif yetkisiyle ÇED imzalama, sanayi tesisi çevre yönetimi." },
      { step: "12+ yıl", title: "Sürdürülebilirlik Direktörü / Danışman", body: "ESG/sürdürülebilirlik liderliği, kendi danışmanlık firması." }
    ],
    dersOdak: { mat: 75, teorik: 75, uygulamali: 85 },
    zorDersler: ["Çevre Kimyası", "Akışkanlar Mekaniği", "Su & Atıksu Mühendisliği", "Hava Kirliliği Kontrolü"],
    calisma: "Lisansta haftalık 30-40 saat. Saha & laboratuvar dönemlerinde 45+ saat olabilir.",
    ciktilar: ["Atıksu arıtma sistem tasarımı", "ÇED raporu", "Atık yönetim planı", "Sürdürülebilirlik & karbon raporu"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "35.000 - 65.000 ₺", kıdemli: "75.000 - 180.000 ₺" },
    global: "AB Yeşil Mutabakat ve karbon sınırı düzenlemeleriyle birlikte küresel talep hızla artıyor. Avrupa ve Körfez'de çevre/sürdürülebilirlik uzmanı arayışı yoğun.",
    faq: [
      { q: "Çevre mühendisi ne iş yapar?", a: "Çevre mühendisleri; içme suyu ve atıksu arıtma tesisleri tasarlar, hava kalitesini izler, atık yönetimi planlar, ÇED raporları hazırlar ve sanayi tesislerinde çevre mevzuatına uyumu sağlar." },
      { q: "Çevre mühendisi maaşı 2026?", a: "Başlangıçta 18.000-28.000 ₺, kıdemli sürdürülebilirlik direktörlerinde 75.000-180.000 ₺ aralığındadır. ESG/sürdürülebilirlik alanı son yıllarda en hızlı büyüyen ve maaşları yükselten alandır." },
      { q: "Çevre mühendisliği iş bulma açısından nasıl?", a: "AB Yeşil Mutabakat, karbon sınırı düzenlemesi ve büyük şirketlerin sürdürülebilirlik raporlamasıyla birlikte talep belirgin biçimde artmaktadır. Belediyeler ve sanayi tesisleri klasik istihdam noktalarıdır." },
      { q: "ÇED raporu nedir?", a: "Çevresel Etki Değerlendirmesi, büyük yatırımların çevreye etkisini önceden inceleyen yasal bir süreçtir. Çevre mühendisleri ÇED raporlarını hazırlayan ve müelifi olan başlıca meslek grubudur." }
    ],
    ilgiliMeslekler: ["İnşaat Mühendisi", "Şehir Plancısı", "Makine Mühendisi"],
    particles: ["🌱", "💧", "♻️", "🌍", "🍃", "🌬️"]
  },

  "Diyetisyen": {
    slug: "diyetisyen",
    icon: "🥗", color: "#84cc16",
    tags: ["Sağlık", "Beslenme", "Serbest & Klinik"],
    desc: "Diyetisyenler; bireylerin sağlık durumuna uygun beslenme planları hazırlayan, hastalıklarda tıbbi beslenme tedavisi uygulayan sağlık uzmanlarıdır.",
    bolumler: ["Beslenme & Diyetetik (4 yıl)"],
    altDallar: ["Klinik Diyetisyen", "Spor Diyetisyeni", "Pediatrik Diyetisyen", "Onkoloji Diyetisyeni", "Toplum Sağlığı Diyetisyeni", "Endüstriyel Diyetisyen (Toplu Mutfak)", "Online Beslenme Danışmanı", "Geriatrik Diyetisyen"],
    gunlukRutin: "Antropometrik ölçüm (BIA), beslenme öyküsü alma, kişisel diyet planı hazırlama, hasta takibi, mutfak/menü denetimi (kurumsal).",
    sektorler: ["Hastane (devlet & özel)", "Diyaliz merkezleri", "Spor kulüpleri & fitness merkezleri", "Toplu yemek şirketleri", "Anaokulu/yurt mutfak yönetimi", "Online beslenme platformları", "Serbest danışmanlık"],
    sorumluluklar: "Beslenme değerlendirmesi, kişisel/grup diyet planı, klinik takip, eğitim seminerleri, menü mühendisliği, kantin/yemekhane denetimi.",
    hardSkills: [
      { n: "Tıbbi Beslenme Tedavisi", v: 92 },
      { n: "Antropometri & BIA", v: 88 },
      { n: "Diyet Planlama Yazılımları (BeBİS)", v: 85 },
      { n: "Beslenme Biyokimyası", v: 88 },
      { n: "Toplu Beslenme Yönetimi", v: 78 }
    ],
    softSkills: [
      { n: "Empati", v: 92 },
      { n: "Motivasyon Verme", v: 90 },
      { n: "İletişim", v: 92 },
      { n: "Sabır", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Beslenme & Diyetetik Lisans", body: "Anatomi, biyokimya, beslenme ilkeleri, klinik staj." },
      { step: "4-5 yıl", title: "İlk Pozisyon (KPSS / Özel)", body: "Hastane veya özel klinik başlangıcı, beslenme danışmanlığı." },
      { step: "5-10 yıl", title: "Uzman Diyetisyen", body: "YL ile uzmanlık (klinik, spor, pediatrik), kendi danışmanlık ofisi." },
      { step: "10+ yıl", title: "Klinik Lider / Sağlık İşletmesi", body: "Başdiyetisyen veya kendi sağlıklı yaşam markası/online platformu." }
    ],
    dersOdak: { mat: 30, teorik: 80, uygulamali: 90 },
    zorDersler: ["Beslenme Biyokimyası", "Tıbbi Beslenme Tedavisi", "Klinik Diyetetik", "Toplum Beslenmesi"],
    calisma: "Lisansta haftalık 30-40 saat. Klinik staj döneminde hastane uygulamaları ile 45-50 saat.",
    ciktilar: ["Bireysel diyet planı", "Tıbbi beslenme tedavisi raporu", "Toplu beslenme menüsü", "Beslenme eğitimi materyali"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "35.000 - 60.000 ₺", kıdemli: "70.000 - 200.000+ ₺" },
    global: "İngiltere (HCPC), ABD (RDN) ve Avustralya'da denklik sınavlarıyla çalışma imkânı. Online danışmanlık ile küresel danışan portföyü oluşturulabilir.",
    faq: [
      { q: "Diyetisyen olmak için ne okumalıyım?", a: "Diyetisyen olabilmek için sadece üniversitelerin Beslenme & Diyetetik bölümünü (4 yıllık lisans) okumak zorunludur. 'Beslenme uzmanı' adı altında kısa kurslar yasal olarak diyetisyenlik yetkisi vermez." },
      { q: "Diyetisyen maaşı 2026?", a: "Devlet hastanesinde başlangıç 20.000-30.000 ₺, özel ve online danışmanlık yürüten kıdemli diyetisyenlerde 70.000-200.000+ ₺ aralığındadır. Sosyal medyada güçlü marka olan diyetisyenlerin geliri çok daha yüksektir." },
      { q: "Diyetisyen ile beslenme uzmanı aynı mı?", a: "Hayır. Diyetisyen, lisanslı bir sağlık çalışanıdır ve tıbbi beslenme tedavisi yapma yetkisi vardır. 'Beslenme uzmanı' yasal bir unvan değildir; bu adı kullanan kişilerin lisansı kontrol edilmelidir." },
      { q: "Diyetisyenlik bölümü zor mu?", a: "Beslenme Biyokimyası, Tıbbi Beslenme Tedavisi ve Klinik Diyetetik en zorlu derslerdir. Tıp temellerine yakın olduğundan ezber ve klinik mantık birlikte gerekir." }
    ],
    ilgiliMeslekler: ["Doktor", "Hemşire", "Aşçı"],
    particles: ["🥗", "🍎", "🥑", "🥦", "💪", "📋"]
  },

  "Veteriner": {
    slug: "veteriner",
    icon: "🐾", color: "#9333ea",
    tags: ["Sağlık", "Hayvan", "Cerrahi & Klinik"],
    desc: "Veteriner hekimler; evcil ve büyükbaş hayvanların sağlığını korumak, hastalıklarını tedavi etmek ve halk sağlığına katkı sağlamakla görevli sağlık profesyonelleridir.",
    bolumler: ["Veterinerlik (5 yıl)"],
    altDallar: ["Küçük Hayvan Klinisyeni (Pet)", "Büyükbaş & Çiftlik Veterineri", "Egzotik Hayvan Veterineri", "At Veterineri (Equine)", "Cerrahi Uzmanı (Vet)", "Patolog Veteriner", "Halk Sağlığı / Gıda Hijyeni Veterineri", "Yaban Hayatı Veterineri"],
    gunlukRutin: "Pet/çiftlik muayenesi, aşı & parazit programı, cerrahi operasyon, ultrason/röntgen, sahibi/yetiştiriciye danışmanlık, gıda denetimi (kamu).",
    sektorler: ["Pet klinikleri", "Hayvan hastaneleri", "Tarım & Orman Bakanlığı (Gıda Kontrol)", "Hayvancılık çiftlikleri", "İlaç & yem firmaları (Ar-Ge)", "Hayvanat bahçeleri & rehabilitasyon merkezleri", "Akademi"],
    sorumluluklar: "Tanı & tedavi, cerrahi, aşılama, üreme yönetimi (büyükbaş), gıda hijyeni, halk sağlığı (zoonotik hastalıklar).",
    hardSkills: [
      { n: "Veteriner Anatomi", v: 92 },
      { n: "Cerrahi Teknikler", v: 85 },
      { n: "Farmakoloji & Aşılama", v: 88 },
      { n: "Görüntüleme (USG/X-Ray)", v: 80 },
      { n: "Gıda Güvenliği & HACCP", v: 78 }
    ],
    softSkills: [
      { n: "Hayvan Sevgisi & Sabır", v: 95 },
      { n: "Sahip İletişimi", v: 88 },
      { n: "Stres Yönetimi", v: 88 },
      { n: "El Becerisi", v: 92 }
    ],
    roadmap: [
      { step: "0-5 yıl", title: "Veterinerlik Fakültesi", body: "Temel bilimler + klinik dersler ve klinik uygulamalar." },
      { step: "5-7 yıl", title: "Mecburi Hizmet / İlk Klinik", body: "Bakanlık atamasıyla saha veya pet kliniğinde başlangıç." },
      { step: "7-12 yıl", title: "Uzman Klinisyen / TUS Veteriner", body: "Cerrahi, dahiliye veya görüntüleme alanında uzmanlık." },
      { step: "12+ yıl", title: "Klinik Sahibi / Akademisyen", body: "Kendi pet hastanesi/akademik kariyer." }
    ],
    dersOdak: { mat: 25, teorik: 75, uygulamali: 95 },
    zorDersler: ["Veteriner Anatomi", "Mikrobiyoloji", "İç Hastalıkları", "Cerrahi", "Patoloji"],
    calisma: "Lisansta haftalık 35-50 saat. Klinik staj ve nöbet dönemlerinde 50+ saat olabilir.",
    ciktilar: ["Klinik tanı & tedavi planı", "Cerrahi operasyon", "Aşılama programı", "Gıda denetim raporu (kamu)"],
    maaslar: { baslangic: "22.000 - 35.000 ₺", orta: "40.000 - 75.000 ₺", kıdemli: "85.000 - 220.000+ ₺" },
    global: "AB ülkelerinde otomatik denklik (Avrupa Veteriner Eğitim Akreditasyonu — EAEVE), İngiltere ve İrlanda'da Türk veteriner talebi yüksek.",
    faq: [
      { q: "Veteriner olmak kaç yıl sürer?", a: "Veterinerlik fakültesi 5 yıldır. Mezuniyet sonrası Bakanlık ataması ile mecburi hizmet ya da özel klinikte mesleğe başlanır. Uzmanlık için ek 3-4 yıl eğitim alınabilir." },
      { q: "Veteriner ile doktor ders müfredatı benziyor mu?", a: "Evet, anatomi, fizyoloji, biyokimya, patoloji ve farmakoloji gibi temel tıp dersleri büyük ölçüde benzerdir. Veterinerlik bunlara hayvan tür farklılıkları ve halk sağlığı/gıda hijyeni boyutu ekler." },
      { q: "Veteriner maaşı 2026?", a: "Başlangıç düzeyinde 22.000-35.000 ₺, kendi pet hastanesi olan kıdemli veterinerlerde 85.000-220.000+ ₺ aralığındadır. Büyük şehirlerde pet sektörünün büyümesi maaşları yukarı çekmektedir." },
      { q: "Veterinerlik bölümü iş bulmak kolay mı?", a: "Pet sektörünün büyümesiyle özellikle büyükşehirlerde küçük hayvan klinisyenliği talebi yüksektir. Hayvancılık bölgelerinde büyükbaş veteriner ihtiyacı sürmektedir. Kamu (gıda denetim) atamaları da düzenli yapılır." }
    ],
    ilgiliMeslekler: ["Doktor", "Diş Hekimi", "Eczacı"],
    particles: ["🐾", "🐕", "🐈", "🩺", "💉", "🐎"]
  },

  "Fizyoterapist": {
    slug: "fizyoterapist",
    icon: "🦴", color: "#0891b2",
    tags: ["Sağlık", "Rehabilitasyon", "El Becerisi"],
    desc: "Fizyoterapistler; kas-iskelet sistemi, nörolojik veya kardiyopulmoner rahatsızlıkları olan hastalara hareket ve egzersiz tabanlı tedavi uygulayan sağlık profesyonelleridir.",
    bolumler: ["Fizyoterapi & Rehabilitasyon (4 yıl)"],
    altDallar: ["Ortopedik Fizyoterapist", "Nörolojik Fizyoterapist", "Pediatrik Fizyoterapist", "Sporcu Fizyoterapisti", "Kardiyopulmoner Rehabilitasyon", "Geriatrik Fizyoterapist", "Manuel Terapist", "Pelvik Sağlık Fizyoterapisti"],
    gunlukRutin: "Hasta değerlendirme (kas testi, ROM), egzersiz reçetesi, manuel terapi, elektroterapi, hareket eğitimi, sahibi/aileye ev programı.",
    sektorler: ["Devlet hastanesi", "Özel rehabilitasyon merkezleri", "Spor kulüpleri", "Fizik tedavi merkezleri", "Geriatri & bakım evleri", "Ev fizyoterapisi (mobil)", "Yurt dışı hastaneler"],
    sorumluluklar: "Değerlendirme, tedavi planı, manuel teknik uygulama, egzersiz programı, hasta eğitimi, ekipmanla rehabilitasyon.",
    hardSkills: [
      { n: "Manuel Terapi", v: 90 },
      { n: "Elektroterapi & Modaliteler", v: 85 },
      { n: "Egzersiz Reçetesi", v: 92 },
      { n: "Anatomi & Kinezyoloji", v: 95 },
      { n: "Ortez & Protez Bilgisi", v: 75 }
    ],
    softSkills: [
      { n: "El Becerisi & Dokunsal Hassasiyet", v: 92 },
      { n: "Empati", v: 92 },
      { n: "Motivasyon Verme", v: 90 },
      { n: "Sabır", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Fizyoterapi & Rehab. Lisans", body: "Anatomi, kinezyoloji, manuel terapi, klinik staj." },
      { step: "4-5 yıl", title: "İlk Pozisyon (KPSS / Özel)", body: "Hastane veya özel merkez başlangıcı." },
      { step: "5-10 yıl", title: "Uzman Fizyoterapist", body: "YL ile uzmanlık (ortopedi/nörolojik/spor), sertifikalı manuel terapi kursları." },
      { step: "10+ yıl", title: "Klinik Sahibi / Akademisyen", body: "Kendi merkezi, takım fizyoterapistliği veya akademik kariyer." }
    ],
    dersOdak: { mat: 30, teorik: 75, uygulamali: 95 },
    zorDersler: ["Anatomi", "Kinezyoloji", "Nörolojik Rehabilitasyon", "Ortopedik Rehabilitasyon"],
    calisma: "Lisansta haftalık 30-40 saat. Klinik staj döneminde 45-50 saat hasta uygulaması.",
    ciktilar: ["Hasta değerlendirme raporu", "Egzersiz programı", "Manuel terapi seansı", "Ev programı eğitimi"],
    maaslar: { baslangic: "22.000 - 32.000 ₺", orta: "38.000 - 65.000 ₺", kıdemli: "70.000 - 200.000+ ₺" },
    global: "İngiltere (HCPC), Almanya, ABD ve Körfez ülkelerinde fizyoterapist talebi yüksek. Spor takımlarında uluslararası transferler yaygın.",
    faq: [
      { q: "Fizyoterapist ne iş yapar?", a: "Fizyoterapistler; bel-boyun fıtığı, felç sonrası rehabilitasyon, sporcu sakatlığı, çocuk gelişimsel bozukluklar gibi durumlarda manuel terapi, egzersiz ve fiziksel modaliteler ile tedavi uygular." },
      { q: "Fizyoterapist maaşı 2026?", a: "Devlet hastanesinde başlangıç 22.000-32.000 ₺, kendi rehabilitasyon merkezi olan veya spor kulüplerinde çalışan kıdemli fizyoterapistlerde 70.000-200.000+ ₺ aralığındadır." },
      { q: "Fizyoterapist mi doktor mu hastayı tedavi eder?", a: "Doktor (Fizik Tedavi & Rehabilitasyon Uzmanı) tanı koyar ve tedavi planını belirler; fizyoterapist ise bu plan doğrultusunda manuel teknikleri ve egzersizleri uygular. İkisi birlikte çalışır." },
      { q: "Fizyoterapist ile spor bilimleri farkı nedir?", a: "Fizyoterapist sağlık çalışanıdır ve klinik tedavi yapar. Spor bilimleri / antrenörlük ise sağlıklı bireylerin performans gelişimine odaklanır. Yetki ve müfredat farklıdır." }
    ],
    ilgiliMeslekler: ["Doktor", "Hemşire", "Diyetisyen"],
    particles: ["🦴", "💪", "🤸", "🩹", "🧘", "🏋️"]
  },

  "Optisyen": {
    slug: "optisyen",
    icon: "👓", color: "#7c3aed",
    tags: ["Sağlık", "Önlisans", "Serbest"],
    desc: "Optisyenler; göz doktorlarının reçete ettiği gözlük ve kontakt lensleri uygulayan, optik ürünleri satan ve müşteriye uygun hale getiren sağlık çalışanlarıdır.",
    bolumler: ["Optisyenlik (Önlisans, 2 yıl)"],
    altDallar: ["Mağaza Optisyeni", "Kontakt Lens Uzmanı", "Optometrist (lisans + Uzmanlık)", "Optik Mağaza Sahibi", "Optik Tedarik & Satış Temsilcisi", "Optik Üretim Teknisyeni"],
    gunlukRutin: "Müşteri karşılama, reçete okuma, çerçeve uyum tavsiyesi, dioptri kontrolü (otorefraktometre), kontakt lens uygulaması, satış sonrası takip.",
    sektorler: ["Optik mağazalar (zincir & bağımsız)", "Hastane göz polikliniği", "Optik üretim firmaları (Essilor, Hoya)", "Online optik platformları", "Optik tedarik şirketleri", "Kendi optik mağazası"],
    sorumluluklar: "Reçete uygulama, çerçeve & lens önerisi, dioptri kontrolü, kontakt lens uygulama eğitimi, ruhsat & mevzuat takibi (Optisyenlik Yasası).",
    hardSkills: [
      { n: "Reçete Yorumlama", v: 92 },
      { n: "Çerçeve & Lens Bilgisi", v: 90 },
      { n: "Otorefraktometre Kullanımı", v: 85 },
      { n: "Kontakt Lens Uygulaması", v: 82 },
      { n: "Optik Mevzuat", v: 78 }
    ],
    softSkills: [
      { n: "Müşteri İletişimi", v: 92 },
      { n: "Estetik Algı", v: 85 },
      { n: "Satış Becerisi", v: 85 },
      { n: "Detay Odaklılık", v: 88 }
    ],
    roadmap: [
      { step: "0-2 yıl", title: "Optisyenlik Önlisans", body: "Göz anatomisi, optik fizik, reçete uygulama, optik mağaza stajı." },
      { step: "2-4 yıl", title: "Mağaza Optisyeni", body: "Zincir veya bağımsız mağazada giriş seviyesi, mevzuat & satış tecrübesi." },
      { step: "4-8 yıl", title: "Kıdemli Optisyen / Mağaza Sorumlusu", body: "Şube yönetimi, kontakt lens uzmanlığı, ekip eğitimi." },
      { step: "8+ yıl", title: "Optik Mağaza Sahibi", body: "Mesul müdür sıfatıyla kendi mağazasını açma." }
    ],
    dersOdak: { mat: 50, teorik: 65, uygulamali: 90 },
    zorDersler: ["Geometrik Optik", "Fizyolojik Optik", "Kontakt Lens", "Optik Mevzuat"],
    calisma: "Önlisans haftalık 25-35 saat ders + staj. Mağazada vardiyalı çalışma yaygın, haftalık 45-50 saat.",
    ciktilar: ["Reçeteye uygun gözlük üretim takibi", "Kontakt lens uyumlama", "Müşteri portföy yönetimi", "Mağaza ruhsat süreçleri"],
    maaslar: { baslangic: "20.000 - 28.000 ₺", orta: "30.000 - 50.000 ₺", kıdemli: "55.000 - 150.000 ₺" },
    global: "AB ülkelerinde optometrist (lisans + uzmanlık) olarak ileri yetkilerle çalışılabilir. Türkiye'deki optisyen yetkisi AB'ye göre daha kısıtlıdır.",
    faq: [
      { q: "Optisyenlik kaç yıl?", a: "Optisyenlik bir önlisans programıdır ve 2 yıl sürer. Mezunlar 'Optisyenlik Yasası' kapsamında ruhsat alarak optik mağazada mesul müdür olabilir." },
      { q: "Optisyen muayene yapabilir mi?", a: "Hayır. Türkiye'de göz muayenesi ve reçete yazma yetkisi sadece göz hastalıkları uzmanı doktorlara aittir. Optisyen reçeteyi uygular ve gözlük/kontakt lens işlemlerini yapar." },
      { q: "Optisyen maaşı 2026?", a: "Mağaza çalışanı optisyen için 20.000-28.000 ₺, kendi mağazasını işleten kıdemli optisyenlerde 55.000-150.000 ₺ aralığındadır. Mağaza geliri konum ve müşteri hacmine göre çok değişir." },
      { q: "Optisyen olmak için sayısal mı puan gerekir?", a: "Optisyenlik önlisans programları TYT puanı ile tercih edilir; sayısal/sözel ayrımı önlisans tercihinde belirleyici değildir. Sağlık alanında olduğundan TYT'de Fen ve Biyoloji bilgisi avantaj sağlar." }
    ],
    ilgiliMeslekler: ["Doktor", "Eczacı", "Diş Hekimi"],
    particles: ["👓", "👁️", "🔍", "🛒", "✨", "📏"]
  },

  "Ebe": {
    slug: "ebe",
    icon: "🤰", color: "#f43f5e",
    tags: ["Sağlık", "Kadın & Yenidoğan", "Lisans"],
    desc: "Ebeler; gebelik takibi, normal doğum, lohusa ve yenidoğan bakımı süreçlerinde uzmanlaşmış sağlık profesyonelleridir.",
    bolumler: ["Ebelik (4 yıl)"],
    altDallar: ["Doğumhane Ebesi", "Aile Sağlığı Merkezi (ASM) Ebesi", "Toplum Sağlığı Ebesi", "Yenidoğan Bakım Ebesi", "Gebe Eğitim & Doğuma Hazırlık Uzmanı", "Sertifikalı Doula", "Anne Sütü Danışmanı"],
    gunlukRutin: "Gebe takip muayenesi, NST/ultrason desteği, normal doğum yönetimi, lohusa eğitimi, yenidoğan bakımı, aşı takibi.",
    sektorler: ["Devlet hastaneleri (doğumhane)", "Özel hastaneler & klinikler", "Aile Sağlığı Merkezleri (ASM)", "Toplum Sağlığı Merkezleri (TSM)", "112 Acil (gebelik)", "Yurt dışı hastaneler"],
    sorumluluklar: "Gebelik izlem, normal doğum yönetimi, anne-bebek bakımı, gebe eğitimi, aşı uygulamaları, yüksek riskli gebeyi yönlendirme.",
    hardSkills: [
      { n: "Doğum Yönetimi", v: 92 },
      { n: "NST & Fetal Monitör", v: 88 },
      { n: "Yenidoğan Bakımı", v: 92 },
      { n: "Aşılama (Genişletilmiş Bağışıklama)", v: 85 },
      { n: "Acil Müdahale", v: 80 }
    ],
    softSkills: [
      { n: "Empati", v: 95 },
      { n: "Sakinlik (Stres Anı)", v: 92 },
      { n: "İletişim", v: 92 },
      { n: "Hızlı Karar Verme", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Ebelik Lisans", body: "Anatomi, kadın doğum, yenidoğan, klinik staj (en az 100 normal doğum gözlemi/asistanlığı)." },
      { step: "4-5 yıl", title: "İlk Pozisyon (KPSS)", body: "Hastane doğumhanesi veya ASM'de göreve başlama." },
      { step: "5-10 yıl", title: "Uzman Ebe", body: "YL ile alan uzmanlığı (yüksek riskli gebelik, yenidoğan)." },
      { step: "10+ yıl", title: "Sorumlu Ebe / Akademisyen", body: "Doğumhane sorumluluğu, eğitim ebesi veya akademik kariyer." }
    ],
    dersOdak: { mat: 25, teorik: 75, uygulamali: 95 },
    zorDersler: ["Doğum Bilgisi", "Yenidoğan Yoğun Bakımı", "Patolojik Gebelik", "Anatomi & Fizyoloji"],
    calisma: "Lisansta haftalık 35-45 saat (klinik staj dahil). Doğumhanede vardiya/nöbet ile 50-60 saat.",
    ciktilar: ["Gebelik izlem dosyası", "Normal doğum yönetimi", "Yenidoğan bakımı & aşılama", "Lohusa & emzirme eğitimi"],
    maaslar: { baslangic: "26.000 - 38.000 ₺", orta: "40.000 - 65.000 ₺", kıdemli: "65.000 - 110.000 ₺" },
    global: "İngiltere (NMC), Almanya ve Hollanda'da ebe açığı belirgindir. Avrupa ülkelerinde Türk ebelere kolay denklik imkânı sunulmaktadır.",
    faq: [
      { q: "Ebe ile hemşire arasındaki fark nedir?", a: "Hemşire genel sağlık bakımı yapan profesyoneldir. Ebe ise gebe takibi, normal doğum yönetimi, lohusa ve yenidoğan bakımında özelleşmiş ayrı bir sağlık çalışanıdır. Ebelik ayrı bir lisans programıdır." },
      { q: "Ebe normal doğum yaptırabilir mi?", a: "Evet. Türkiye'de ebeler, riskli olmayan normal doğumları bağımsız olarak yönetme yetkisine sahiptir. Riskli durumlarda doktor müdahalesi gereklidir." },
      { q: "Ebe maaşı 2026?", a: "Devlet hastanesinde başlangıç 26.000-38.000 ₺, kıdemli ebelerde 65.000-110.000 ₺ aralığındadır. Yurt dışında (özellikle İngiltere) maaşlar 2-3 kat daha yüksektir." },
      { q: "Ebelik bölümü iş bulmak kolay mı?", a: "MEB ve Sağlık Bakanlığı'nın düzenli atamaları sayesinde ebelik mezunları görece kolay iş bulur. ASM ve TSM kadroları her yıl açılır." }
    ],
    ilgiliMeslekler: ["Hemşire", "Doktor", "Diyetisyen"],
    particles: ["🤰", "👶", "🍼", "❤️", "🌸", "🩺"]
  },

  "Odyolog": {
    slug: "odyolog",
    icon: "👂", color: "#0ea5e9",
    tags: ["Sağlık", "İşitme & Denge", "Lisans + YL"],
    desc: "Odyologlar; işitme ve denge bozukluklarını değerlendiren, işitme cihazı uygulayan ve rehabilitasyon süreçlerini yöneten sağlık uzmanlarıdır.",
    bolumler: ["Odyoloji (4 yıl)", "Dil & Konuşma Terapisi (yan alan)"],
    altDallar: ["Pediatrik Odyolog", "İşitme Cihazı Uzmanı", "Koklear İmplant Programcısı", "Vestibüler Odyolog (Denge)", "Endüstriyel Odyolog (İşçi Sağlığı)", "Adli Odyolog", "Eğitim Odyoloğu"],
    gunlukRutin: "Odyometri (saf ses, konuşma), timpanometri, OAE/ABR testleri, işitme cihazı uyumlama, koklear implant programlaması, danışan eğitimi.",
    sektorler: ["Üniversite & devlet hastaneleri (KBB)", "Özel KBB klinikleri", "İşitme cihazı firmaları (Phonak, Oticon, Bernafon)", "Koklear implant merkezleri", "Eğitim merkezleri (işitme engelli çocuk)", "OSGB (iş sağlığı)"],
    sorumluluklar: "İşitme & denge testi, cihaz uyumlama, rehabilitasyon planı, danışan-aile eğitimi, koklear implant haritalama, raporlama.",
    hardSkills: [
      { n: "Odyometri & Timpanometri", v: 92 },
      { n: "İşitme Cihazı Uyumlama", v: 90 },
      { n: "ABR & OAE Testi", v: 85 },
      { n: "Koklear İmplant Programlama", v: 78 },
      { n: "Vestibüler Testler", v: 75 }
    ],
    softSkills: [
      { n: "Sabır", v: 92 },
      { n: "İletişim (Çocuk & Yaşlı)", v: 90 },
      { n: "Detay Odaklılık", v: 90 },
      { n: "Empati", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Odyoloji Lisans", body: "İşitme bilimi, anatomi, ses & akustik, klinik staj." },
      { step: "4-5 yıl", title: "İlk Pozisyon", body: "Hastane KBB veya işitme cihazı firmasında giriş." },
      { step: "5-10 yıl", title: "Uzman Odyolog (YL)", body: "Pediatrik, vestibüler veya implant alanında uzmanlık." },
      { step: "10+ yıl", title: "Klinik Sorumlusu / Akademisyen", body: "Merkez yöneticiliği veya akademik kariyer." }
    ],
    dersOdak: { mat: 50, teorik: 80, uygulamali: 90 },
    zorDersler: ["İşitme Bilimi (Audiology)", "Akustik & Psikoakustik", "Pediatrik Odyoloji", "Vestibüler Sistem"],
    calisma: "Lisansta haftalık 30-40 saat. Klinik staj döneminde 45 saat.",
    ciktilar: ["Odyolojik değerlendirme raporu", "İşitme cihazı uyum reçetesi", "Rehabilitasyon programı", "Bebek işitme tarama testi"],
    maaslar: { baslangic: "24.000 - 35.000 ₺", orta: "40.000 - 70.000 ₺", kıdemli: "75.000 - 200.000+ ₺" },
    global: "ABD (CCC-A), İngiltere (HCPC) ve Avustralya'da yüksek talep. İşitme cihazı sektörü küresel olarak Türk odyolog istihdam etmektedir.",
    faq: [
      { q: "Odyolog ne iş yapar?", a: "Odyologlar; işitme kaybı, çınlama (tinnitus), denge bozuklukları gibi durumları test eder, işitme cihazı uyumlar ve koklear implant programlamasını yapar. KBB doktoruyla yakın çalışırlar." },
      { q: "Odyoloji bölümü taban puanı nasıl?", a: "Odyoloji SAY puan türüyle tercih edilir. Türkiye genelinde orta-üst düzey bir taban puanı olan, son yıllarda popülaritesi artan bir bölümdür." },
      { q: "Odyolog maaşı 2026?", a: "Hastane başlangıcında 24.000-35.000 ₺, işitme cihazı firmasında veya kendi merkezinde çalışan kıdemli odyologlarda 75.000-200.000+ ₺ aralığındadır." },
      { q: "Odyolog ile KBB doktoru farkı nedir?", a: "KBB doktoru tıbbi tanı, ilaç ve cerrahi tedavi yapar. Odyolog ise testleri uygular, işitme cihazı uyumlar ve rehabilitasyonu yönetir. İkisi sıkça birlikte çalışır." }
    ],
    ilgiliMeslekler: ["Doktor", "Hemşire", "Eczacı"],
    particles: ["👂", "🔊", "🎧", "🔇", "📢", "🌀"]
  },

  "Acil Tıp Teknisyeni": {
    slug: "acil-tip-teknisyeni",
    icon: "🚑", color: "#dc2626",
    tags: ["Sağlık", "Acil & Saha", "Önlisans/Lisans"],
    desc: "Acil tıp teknisyenleri (ATT/Paramedik); 112 ambulanslarında ve acil servislerde hayat kurtaran ilk müdahaleyi yapan sağlık çalışanlarıdır.",
    bolumler: ["İlk & Acil Yardım (Önlisans, ATT)", "Paramedik (Lisans, 4 yıl)", "Acil Yardım & Afet Yönetimi (Lisans)"],
    altDallar: ["112 Ambulans ATT/Paramedik", "Acil Servis Sağlık Personeli", "Hava Ambulansı Personeli", "Afet Müdahale Ekibi (UMKE/AFAD)", "Üniversite Hastanesi Acil", "Etkinlik Sağlık Sorumlusu", "İş Yeri Sağlık Personeli (OSGB)"],
    gunlukRutin: "Vardiya devri, acil çağrı, sahada hızlı triaj, CPR/defibrilasyon, IV damar yolu, hasta naklinde takip, vaka raporu.",
    sektorler: ["112 Acil Sağlık Hizmetleri", "Devlet & üniversite hastaneleri (Acil)", "Özel hastane acil servisleri", "Afet ekipleri (AFAD/UMKE)", "Hava ambulansı (helikopter)", "Olimpiyat/maç vb. etkinlik sağlık ekibi"],
    sorumluluklar: "Saha triaj, hayat kurtarıcı işlemler (CPR, defibrilasyon), ilaç uygulama (paramedik yetkisinde), nakil güvenliği, vaka raporu.",
    hardSkills: [
      { n: "BLS / ACLS / ITLS", v: 95 },
      { n: "Damar Yolu & Enjeksiyon", v: 90 },
      { n: "Defibrilatör (AED)", v: 92 },
      { n: "Hızlı Triaj", v: 90 },
      { n: "Ambulans Cihaz Bilgisi", v: 88 }
    ],
    softSkills: [
      { n: "Hızlı Karar Verme", v: 95 },
      { n: "Stres Yönetimi", v: 95 },
      { n: "Takım Çalışması", v: 92 },
      { n: "Fiziksel Dayanıklılık", v: 90 }
    ],
    roadmap: [
      { step: "0-2 yıl", title: "İlk & Acil Yardım Önlisans", body: "Anatomi, ileri yaşam desteği, ambulans uygulaması + saha stajı." },
      { step: "2-4 yıl", title: "Paramedik Lisans (Opsiyonel)", body: "Önlisans sonrası DGS veya doğrudan 4 yıllık paramedik programı." },
      { step: "2-7 yıl", title: "112 ATT / Paramedik", body: "Ambulansta saha tecrübesi, sertifikalar (ITLS, AMLS)." },
      { step: "7+ yıl", title: "Şef / Eğitmen / Yönetici", body: "Komuta merkezi sorumlusu, eğitmen veya afet ekibinde liderlik." }
    ],
    dersOdak: { mat: 25, teorik: 70, uygulamali: 95 },
    zorDersler: ["Anatomi & Fizyoloji", "İleri Yaşam Desteği (ACLS)", "Travma Yaklaşımı", "Toksikoloji & Acil İlaçlar"],
    calisma: "Eğitimde haftalık 30-40 saat. Sahada vardiyalı çalışma (24 saat nöbet sistemi yaygın).",
    ciktilar: ["Saha triaj & ilk müdahale", "CPR & defibrilasyon", "Damar yolu açma & ilaç uygulama", "Vaka kayıt formu"],
    maaslar: { baslangic: "26.000 - 38.000 ₺", orta: "38.000 - 60.000 ₺", kıdemli: "60.000 - 95.000 ₺" },
    global: "Almanya, İngiltere ve Körfez ülkelerinde paramedik talebi yüksek. Hava ambulansı pozisyonları küresel olarak değerlidir.",
    faq: [
      { q: "ATT ile paramedik aynı mı?", a: "Hayır. ATT (Acil Tıp Teknisyeni) önlisans (2 yıl) mezunudur ve sınırlı ilaç yetkisine sahiptir. Paramedik ise 4 yıllık lisans mezunudur ve ileri yaşam desteği uygulamaları (entübasyon, ileri ilaç) yapma yetkisine sahiptir." },
      { q: "ATT/paramedik maaşı 2026?", a: "112'de başlangıç 26.000-38.000 ₺, kıdemli paramediklerde 60.000-95.000 ₺ aralığındadır. Yıpranma payı ve nöbet ücretleri eklenir." },
      { q: "Bu meslek psikolojik olarak zor mu?", a: "Evet. Ağır travma, ölüm ve aile kayıpları sıkça karşılaşılan durumlardır. Düzenli süpervizyon ve kişisel destek mekanizmaları önemlidir." },
      { q: "Hangi bölümü tercih etmeliyim?", a: "Saha çalışması istiyorsanız 'İlk & Acil Yardım' önlisans veya 'Paramedik' lisans bölümleri uygundur. Daha geniş yetki için lisans paramedik tavsiye edilir." }
    ],
    ilgiliMeslekler: ["Hemşire", "Doktor", "Fizyoterapist"],
    particles: ["🚑", "🚨", "💉", "❤️", "⚕️", "🏥"]
  },

  "Hakim & Savcı": {
    slug: "hakim-savci",
    icon: "🏛️", color: "#7c2d12",
    tags: ["Hukuk", "Kamu", "Yüksek Statü"],
    desc: "Hakim ve savcılar; mahkemelerde davaları yöneten, kamu adına soruşturma yürüten ve yargı kararlarını veren devlet memuru hukukçularıdır.",
    bolumler: ["Hukuk Fakültesi (4 yıl)"],
    altDallar: ["İdari Hakim", "Adli Hakim (Hukuk/Ceza)", "Cumhuriyet Savcısı", "Anayasa Mahkemesi Üyesi", "Yargıtay/Danıştay Üyesi", "Vergi Hakimi", "İcra Hakimi", "Çocuk Hakimi"],
    gunlukRutin: "Dosya inceleme, duruşma yönetme (hakim) / iddianame hazırlama (savcı), karar/talep yazımı, müzakere, mevzuat ve içtihat takibi.",
    sektorler: ["Adliye (her ilde)", "İdare/Vergi Mahkemeleri", "Yargıtay & Danıştay", "Anayasa Mahkemesi", "Adalet Bakanlığı", "HSK (Hakimler & Savcılar Kurulu)"],
    sorumluluklar: "Adil yargılama, soruşturma, karar yazımı, müzakere, etik bağımsızlık, dosya yönetimi, hukuki nitelendirme.",
    hardSkills: [
      { n: "Anayasa & İdare Hukuku", v: 92 },
      { n: "Ceza Hukuku & Usul", v: 92 },
      { n: "Medeni Hukuk & HUMK", v: 90 },
      { n: "İçtihat & Doktrin Takibi", v: 88 },
      { n: "Karar/İddianame Yazımı", v: 92 }
    ],
    softSkills: [
      { n: "Etik & Bağımsızlık", v: 98 },
      { n: "Karar Verme", v: 95 },
      { n: "Stres Yönetimi", v: 90 },
      { n: "Tarafsızlık", v: 98 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Hukuk Fakültesi", body: "Tüm hukuk dallarında temel + İngilizce yetkinlik." },
      { step: "4-5 yıl", title: "Hakim/Savcı Adaylık Sınavı", body: "Yazılı ve mülakatla seçim; ardından 2 yıl Adalet Akademisi eğitimi & staj." },
      { step: "5-12 yıl", title: "Hakim/Savcı (1. Sınıfa Yükselme)", body: "Bölgelerde görev, sicil değerlendirmesi, kademe yükselmesi." },
      { step: "12+ yıl", title: "Yüksek Yargı / Yönetici", body: "Yargıtay/Danıştay üyeliği veya başkanlık görevleri." }
    ],
    dersOdak: { mat: 10, teorik: 95, uygulamali: 70 },
    zorDersler: ["Borçlar Hukuku", "Anayasa Hukuku", "Ceza Hukuku", "Medeni Usul"],
    calisma: "Lisans + sınav hazırlığı yoğun, haftalık 50-70 saat. Görevde dosya yükü yoğun mesai gerektirebilir.",
    ciktilar: ["Mahkeme kararı / gerekçe", "İddianame", "Soruşturma raporu", "İçtihat değerlendirmesi"],
    maaslar: { baslangic: "65.000 - 85.000 ₺", orta: "100.000 - 180.000 ₺", kıdemli: "200.000 - 400.000+ ₺" },
    global: "Hakim & savcılık ulusal bir kamu görevidir; doğrudan yurt dışına transfer mümkün değildir. Akademik kariyere geçişle uluslararası alana yönelinebilir.",
    faq: [
      { q: "Hakim ile savcı arasındaki fark nedir?", a: "Savcı kamu adına suçu soruşturur ve iddianameyi düzenler; hakim ise mahkemede tarafsız konumda davayı yürütür ve kararı verir. Her ikisi de Hukuk Fakültesi mezunudur ve aynı sınavla mesleğe girer." },
      { q: "Hakim/savcı olmak için neler gerekir?", a: "Hukuk Fakültesi mezunu olmak, Adli/İdari Yargı Hakimlik Sınavı'nı kazanmak, ardından 2 yıl Adalet Akademisi eğitimi ve staj tamamlamak gerekir." },
      { q: "Hakim/savcı maaşı 2026?", a: "Stajyer hakim/savcılarda başlangıç 65.000-85.000 ₺, 1. sınıfa yükselen ve yüksek yargıda görev alan hakimlerde 200.000-400.000+ ₺ aralığındadır. Lojman ve diğer kamu hakları eklenir." },
      { q: "Hakimlik sınavı zor mu?", a: "Evet, çok rekabetçi bir sınavdır. Genellikle binlerce aday başvurur ve sınırlı kontenjan vardır. Disiplinli 1-2 yıllık çalışma standarttır." }
    ],
    ilgiliMeslekler: ["Avukat", "Mali Müşavir", "Sosyolog"],
    particles: ["🏛️", "⚖️", "📜", "🔏", "📋", "🖋️"]
  },

  "Sosyolog": {
    slug: "sosyolog",
    icon: "👥", color: "#6366f1",
    tags: ["Sosyal", "Araştırma", "Akademi & Saha"],
    desc: "Sosyologlar; toplumsal yapıları, ilişkileri ve değişimleri bilimsel yöntemlerle inceleyen, sosyal politika ve araştırma alanlarında çalışan uzmanlardır.",
    bolumler: ["Sosyoloji (4 yıl)", "Antropoloji (yan alan)", "Sosyal Hizmet"],
    altDallar: ["Saha Araştırmacısı", "Sosyal Politika Uzmanı", "Pazar Araştırmacısı (UX/Insight)", "Akademisyen", "Suç Sosyoloğu", "Kentsel Sosyolog", "Eğitim Sosyoloğu", "Toplumsal Cinsiyet Uzmanı"],
    gunlukRutin: "Saha araştırması, anket/derinlemesine görüşme, niteliksel analiz (NVivo), niceliksel analiz (SPSS), rapor yazımı, paydaş sunumu.",
    sektorler: ["Üniversiteler & araştırma merkezleri", "Düşünce kuruluşları (think tank)", "Pazar araştırma şirketleri", "Birleşmiş Milletler & uluslararası kuruluşlar", "Belediyeler (sosyal hizmet birimleri)", "STK'lar"],
    sorumluluklar: "Araştırma tasarımı, veri toplama, niteliksel/niceliksel analiz, rapor yazımı, sosyal politika önerileri.",
    hardSkills: [
      { n: "SPSS / R / NVivo", v: 85 },
      { n: "Niteliksel Araştırma", v: 90 },
      { n: "Anket Tasarımı", v: 85 },
      { n: "Akademik Yazım", v: 88 },
      { n: "Veri Görselleştirme", v: 75 }
    ],
    softSkills: [
      { n: "Eleştirel Düşünme", v: 95 },
      { n: "Empati", v: 88 },
      { n: "İletişim", v: 90 },
      { n: "Etik Sorumluluk", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Sosyoloji Lisans", body: "Klasik teori, çağdaş teori, araştırma yöntemleri, istatistik." },
      { step: "4-6 yıl", title: "Junior Araştırmacı", body: "Pazar araştırma şirketi, STK veya akademik proje asistanlığı." },
      { step: "6-10 yıl", title: "Uzman / Yüksek Lisans", body: "YL ile uzmanlaşma, bağımsız proje yürütme, yayınlama." },
      { step: "10+ yıl", title: "Akademisyen / Direktör", body: "Doktora ile akademik kariyer veya araştırma kurumlarında direktörlük." }
    ],
    dersOdak: { mat: 50, teorik: 95, uygulamali: 70 },
    zorDersler: ["Sosyolojik Teori", "Araştırma Yöntemleri", "İstatistik (SPSS)", "Sosyolojik Klasikler (Marx/Weber/Durkheim)"],
    calisma: "Lisansta haftalık 25-35 saat. Saha araştırması ve YL döneminde 50+ saat olabilir.",
    ciktilar: ["Saha araştırma raporu", "Anket/görüşme veri analizi", "Akademik makale", "Sosyal politika notu"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "35.000 - 60.000 ₺", kıdemli: "65.000 - 180.000 ₺" },
    global: "Akademik kariyerle yurt dışına geçiş yaygındır. UNDP, Dünya Bankası, AB araştırma fonları gibi uluslararası fırsatlar mevcuttur.",
    faq: [
      { q: "Sosyolog ne iş yapar?", a: "Sosyologlar toplumsal grupları, kurumları, eşitsizlikleri ve değişimleri bilimsel yöntemlerle inceler. Pazar araştırması, kamu politikası ve akademik araştırma başlıca uygulama alanlarıdır." },
      { q: "Sosyoloji bölümü iş bulma açısından nasıl?", a: "Akademik yol haricinde pazar araştırma şirketleri, UX araştırma, STK'lar, belediyeler ve kamu kurumları sosyolog istihdam eder. Niteliksel araştırma becerisi sektörde değer görür." },
      { q: "Sosyolog maaşı 2026?", a: "Başlangıçta 20.000-30.000 ₺, kıdemli akademisyen veya pazar araştırma direktörlerinde 65.000-180.000 ₺ aralığındadır. Uluslararası kuruluşlarda gelir çok daha yüksektir." },
      { q: "Sosyoloji ile psikoloji farkı nedir?", a: "Psikoloji bireyin zihin ve davranışına odaklanır; sosyoloji ise toplumsal grupları, yapıları ve etkileşimleri inceler. Birey-toplum sınırında sıkça birlikte çalışırlar." }
    ],
    ilgiliMeslekler: ["Psikolog", "Antropolog", "Avukat"],
    particles: ["👥", "🌐", "📊", "🔍", "📚", "🗣️"]
  },

  "Antropolog": {
    slug: "antropolog",
    icon: "🗿", color: "#a16207",
    tags: ["Sosyal", "Saha", "Kültür"],
    desc: "Antropologlar; insanı biyolojik, kültürel ve tarihsel boyutlarıyla inceleyen; etnografik saha çalışmaları, kültürel araştırmalar ve müze çalışmalarında uzmanlaşan bilim insanlarıdır.",
    bolumler: ["Antropoloji (4 yıl)", "Sosyoloji (yakın alan)", "Arkeoloji (yan alan)"],
    altDallar: ["Sosyal & Kültürel Antropolog", "Fiziksel/Biyolojik Antropolog", "Adli Antropolog", "Tıbbi Antropolog", "Etnograf (UX Araştırması)", "Müze Antropoloğu", "Halkbilimci"],
    gunlukRutin: "Saha gözlemi, derinlemesine mülakat, etnografik notlar, müze koleksiyon analizi, akademik makale yazımı, fotoğraf/video kaydı arşivleme.",
    sektorler: ["Üniversiteler & araştırma enstitüleri", "Müzeler (devlet & özel)", "Kültür Bakanlığı", "UNESCO, UNDP gibi uluslararası kuruluşlar", "STK'lar (kültürel miras)", "UX/Etnografi araştırma şirketleri"],
    sorumluluklar: "Saha çalışması, etnografik analiz, kültürel miras değerlendirme, müze koleksiyonu sınıflandırma, akademik yayın.",
    hardSkills: [
      { n: "Etnografik Yöntem", v: 92 },
      { n: "Niteliksel Analiz", v: 90 },
      { n: "Müze & Koleksiyon Yönetimi", v: 78 },
      { n: "Adli Antropoloji (Opsiyonel)", v: 70 },
      { n: "Akademik Yazım", v: 88 }
    ],
    softSkills: [
      { n: "Kültürlerarası İletişim", v: 95 },
      { n: "Eleştirel Düşünme", v: 92 },
      { n: "Sabır (Saha)", v: 92 },
      { n: "Etik Duyarlılık", v: 95 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Antropoloji Lisans", body: "Sosyal teori, etnografi, biyolojik antropoloji, saha çalışmaları." },
      { step: "4-6 yıl", title: "Junior Araştırmacı / Müze Asistanı", body: "Kültür Bakanlığı, müze veya bağımsız projeler." },
      { step: "6-10 yıl", title: "Uzman / Doktora", body: "Doktora ile bağımsız saha araştırması ve yayın." },
      { step: "10+ yıl", title: "Akademisyen / Müze Müdürü", body: "Akademik kariyer veya müze yönetimi." }
    ],
    dersOdak: { mat: 30, teorik: 95, uygulamali: 80 },
    zorDersler: ["Antropolojik Teori", "Etnografi", "Biyolojik Antropoloji", "Klasik Antropolojik Eserler"],
    calisma: "Lisansta haftalık 25-35 saat. Saha araştırması döneminde tam zamanlı yerleşim gerektirebilir.",
    ciktilar: ["Etnografik saha raporu", "Müze koleksiyon analizi", "Akademik makale", "Kültürel miras değerlendirme raporu"],
    maaslar: { baslangic: "18.000 - 28.000 ₺", orta: "32.000 - 55.000 ₺", kıdemli: "60.000 - 150.000 ₺" },
    global: "Akademik kariyer dışında UNESCO, UNICEF gibi kuruluşlarda kültürel miras / kalkınma projelerinde uluslararası roller mevcuttur. UX araştırma alanında özel sektör ilgisi artıyor.",
    faq: [
      { q: "Antropolog ne iş yapar?", a: "Antropologlar; geleneksel olarak farklı kültürleri, toplumları ve insan evrimini inceler. Günümüzde müze, kültür bakanlığı, akademi ve özel sektörde UX araştırması alanlarında çalışırlar." },
      { q: "Antropoloji ile sosyoloji farkı nedir?", a: "İkisi de toplumsal/kültürel olguları inceler. Antropoloji daha çok belirli bir grubun derinlemesine kültürel-tarihsel boyutuna ve etnografik yönteme odaklanırken; sosyoloji modern toplumların yapısal analizini yapar." },
      { q: "Antropolog maaşı 2026?", a: "Başlangıçta 18.000-28.000 ₺, kıdemli akademisyen veya müze müdürlerinde 60.000-150.000 ₺ aralığındadır. UX antropoloğu olarak özel sektörde çalışanlar daha yüksek paket alabilir." },
      { q: "Antropoloji bölümünden sonra ne yapılır?", a: "Akademik kariyer (YL/doktora), müze çalışmaları, kültür bakanlığı kadroları, UX/etnografik araştırma firmaları, STK'lar ve uluslararası kalkınma kuruluşları başlıca yollardır." }
    ],
    ilgiliMeslekler: ["Sosyolog", "Psikolog", "Gazeteci"],
    particles: ["🗿", "🏺", "🏛️", "📜", "🌍", "🔍"]
  },

  "Sosyal Hizmet Uzmanı": {
    slug: "sosyal-hizmet-uzmani",
    icon: "🤝", color: "#0d9488",
    tags: ["Sosyal", "Kamu", "Saha"],
    desc: "Sosyal hizmet uzmanları; çocuk koruma, aile danışmanlığı, yaşlı bakımı, engelli hakları ve göçmen destekleri gibi alanlarda dezavantajlı bireylere profesyonel destek sağlar.",
    bolumler: ["Sosyal Hizmet (4 yıl)"],
    altDallar: ["Çocuk Koruma Uzmanı", "Aile Danışmanı", "Engelli Hakları Uzmanı", "Yaşlı Bakım Uzmanı", "Göç & Mülteci Uzmanı", "Madde Bağımlılığı Uzmanı", "Adli Sosyal Hizmet", "Okul Sosyal Hizmet Uzmanı"],
    gunlukRutin: "Vaka değerlendirmesi, ev ziyareti, danışan görüşmesi, kurumlar arası koordinasyon (mahkeme, hastane, okul), sosyal inceleme raporu yazımı.",
    sektorler: ["Aile & Sosyal Hizmetler Bakanlığı", "Çocuk Hizmetleri Genel Müdürlüğü", "Belediyeler (sosyal yardım)", "Hastaneler (medikal sosyal hizmet)", "Adliye (adli sosyal hizmet)", "STK'lar & uluslararası ajanslar (UNICEF)"],
    sorumluluklar: "Vaka yönetimi, sosyal inceleme raporu, krize müdahale, danışmanlık, kaynak bağlama, savunuculuk.",
    hardSkills: [
      { n: "Vaka Yönetimi", v: 92 },
      { n: "Sosyal İnceleme Raporu", v: 90 },
      { n: "Krize Müdahale", v: 85 },
      { n: "Sosyal Politika Bilgisi", v: 85 },
      { n: "Hukuki Mevzuat (Çocuk/Aile)", v: 80 }
    ],
    softSkills: [
      { n: "Empati", v: 95 },
      { n: "Aktif Dinleme", v: 95 },
      { n: "Stres Yönetimi", v: 92 },
      { n: "Etik Karar Verme", v: 95 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Sosyal Hizmet Lisans", body: "Sosyal politika, vaka yönetimi, hukuk, klinik staj." },
      { step: "4-5 yıl", title: "İlk Pozisyon (KPSS)", body: "Bakanlık veya belediyede atama; ya da STK / hastane başlangıcı." },
      { step: "5-10 yıl", title: "Uzman", body: "Belirli bir alanda derinleşme (çocuk koruma, aile, yaşlı), YL." },
      { step: "10+ yıl", title: "Müdür / Akademisyen", body: "Kurumsal yönetim, eğitim sorumluluğu veya akademik kariyer." }
    ],
    dersOdak: { mat: 25, teorik: 85, uygulamali: 90 },
    zorDersler: ["Sosyal Politika", "Vaka Yönetimi", "Aile & Çocuk Hukuku", "Topluluk Çalışması"],
    calisma: "Lisansta haftalık 30-40 saat. Saha staj döneminde 45 saat.",
    ciktilar: ["Sosyal inceleme raporu", "Vaka yönetim planı", "Kriz müdahalesi notu", "Topluluk geliştirme projesi"],
    maaslar: { baslangic: "26.000 - 35.000 ₺", orta: "38.000 - 55.000 ₺", kıdemli: "55.000 - 100.000 ₺" },
    global: "BM ajansları, UNICEF, UNHCR ve Avrupa Konseyi gibi uluslararası kuruluşlarda sosyal hizmet uzmanı talebi vardır. AB ülkelerinde lisans denkliği ile çalışma mümkündür.",
    faq: [
      { q: "Sosyal hizmet uzmanı ne yapar?", a: "Çocuk istismarı, ihmali, aile içi şiddet, yaşlı/engelli bakımı, göçmen desteği gibi durumlarda dezavantajlı kişilere profesyonel destek sağlar; ihtiyaç sahibini doğru kaynaklara bağlar ve sosyal inceleme raporları hazırlar." },
      { q: "Sosyal hizmet uzmanı ile psikolog farkı nedir?", a: "Psikolog bireyin zihinsel süreçlerine odaklanır ve terapi yapar. Sosyal hizmet uzmanı ise bireyin sosyal koşullarına (aile, yoksulluk, hukuki sorun, kaynaklara erişim) müdahale eder." },
      { q: "Sosyal hizmet uzmanı maaşı 2026?", a: "Bakanlıkta başlangıç 26.000-35.000 ₺, kıdemli uzman/müdür düzeyinde 55.000-100.000 ₺ aralığındadır. Uluslararası kuruluşlarda paketler önemli ölçüde daha yüksektir." },
      { q: "Atama olur mu?", a: "Aile & Sosyal Hizmetler Bakanlığı her yıl önemli sayıda KPSS atamasıyla sosyal hizmet uzmanı alır. Bu nedenle atama imkânı görece düzenlidir." }
    ],
    ilgiliMeslekler: ["Psikolog", "Sosyolog", "Hakim & Savcı"],
    particles: ["🤝", "❤️", "👨‍👩‍👧", "🌍", "📋", "🕊️"]
  },

  "Tercüman": {
    slug: "tercuman",
    icon: "🌐", color: "#2563eb",
    tags: ["Dil", "İletişim", "Freelance Friendly"],
    desc: "Tercümanlar; iki veya daha fazla dil arasında yazılı (mütercim) veya sözlü (tercüman) çeviri yapan dil profesyonelleridir.",
    bolumler: ["Mütercim & Tercümanlık (İngilizce/Almanca/Fransızca/Arapça/Rusça/Çince/...)", "Çeviribilim", "Filoloji bölümleri (yan alan)"],
    altDallar: ["Yazılı Çevirmen (Mütercim)", "Ardıl Tercüman", "Simultane Tercüman", "Hukuki Çevirmen", "Tıbbi Çevirmen", "Yeminli Tercüman (Noter)", "Edebi Çevirmen", "Lokalizasyon Uzmanı (Yazılım/Oyun)", "Altyazı Çevirmeni"],
    gunlukRutin: "Belge çevirisi (Trados/MemoQ), terim araştırması, simultane kabin (konferans), redaksiyon, müşteri/etkinlik koordinasyonu.",
    sektorler: ["Çeviri büroları", "Uluslararası kuruluşlar (BM, AB, NATO)", "Yayınevleri", "Hukuk büroları (yeminli çeviri)", "Yazılım & oyun şirketleri (lokalizasyon)", "Konferans & fuar organizasyonu", "Devlet kurumları (Dışişleri)"],
    sorumluluklar: "Doğru ve bağlamına uygun çeviri, terminoloji yönetimi, gizlilik (NDA), tutarlı dil kullanımı, kültürel uyarlamalar.",
    hardSkills: [
      { n: "Hedef Dil Yetkinliği (C1+)", v: 95 },
      { n: "CAT Araçları (Trados/MemoQ)", v: 88 },
      { n: "Simultane Çeviri", v: 80 },
      { n: "Terim Araştırması", v: 90 },
      { n: "Hukuki/Tıbbi Terminoloji", v: 78 }
    ],
    softSkills: [
      { n: "Konsantrasyon", v: 95 },
      { n: "Kültürel Duyarlılık", v: 92 },
      { n: "Hızlı Düşünme (Sözlü)", v: 90 },
      { n: "Detay Odaklılık", v: 92 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Mütercim & Tercümanlık Lisans", body: "Hedef dilde C1+, çeviri kuramı, CAT araçları, simultane atölye." },
      { step: "4-6 yıl", title: "Junior Çevirmen", body: "Çeviri bürosunda redaksiyon ve yazılı çeviri tecrübesi, ilk freelance projeler." },
      { step: "6-10 yıl", title: "Uzman / Yeminli Tercüman", body: "Noter onayı ile yeminli tercümanlık, alan uzmanlığı (hukuki/tıbbi/teknik)." },
      { step: "10+ yıl", title: "Konferans Tercümanı / Çeviri Bürosu Sahibi", body: "Uluslararası konferans simultane veya kendi büro/lokalizasyon ekibi." }
    ],
    dersOdak: { mat: 5, teorik: 70, uygulamali: 95 },
    zorDersler: ["Simultane Çeviri", "Çeviri Kuramı", "Hukuki Çeviri", "Edebi Çeviri"],
    calisma: "Lisansta haftalık 30-40 saat (yoğun dil pratiği). Sözlü çeviri sınavlarına hazırlık döneminde ek 10-15 saat.",
    ciktilar: ["Yazılı çeviri (sözleşme, makale)", "Simultane kabinde konferans tercümesi", "Yeminli onaylı belge çevirisi", "Yazılım/oyun lokalizasyonu"],
    maaslar: { baslangic: "18.000 - 30.000 ₺", orta: "35.000 - 65.000 ₺", kıdemli: "75.000 - 250.000+ ₺" },
    global: "BM, AB, NATO ve büyük lokalizasyon firmalarında küresel talep yüksek. Konferans tercümanları (özellikle simultane) saatlik dolar bazlı ücret alır.",
    faq: [
      { q: "Mütercim ile tercüman arasındaki fark nedir?", a: "Mütercim yazılı çeviri yapar (belge, kitap, sözleşme); tercüman ise sözlü çeviri yapar (konferans, mahkeme, toplantı). Mütercim & Tercümanlık bölümleri ikisini birden öğretir." },
      { q: "Tercüman olmak için üniversite şart mı?", a: "Yeminli tercüman olmak için filoloji, mütercim-tercümanlık veya ilgili dilde lisans şartı vardır. Lisans olmadan da serbest çeviri yapılabilir; ancak resmi/yeminli işler için lisans gerekir." },
      { q: "Tercüman maaşı 2026?", a: "Çeviri bürosunda başlangıç 18.000-30.000 ₺, freelance/konferans tercümanlarında 75.000-250.000+ ₺ aralığında olabilir. Simultane ve hukuki/tıbbi uzmanlık en yüksek ücretli alanlardır." },
      { q: "Yapay zeka çeviri tercümanlığı bitirir mi?", a: "AI çeviri (DeepL, GPT) günlük çevirilerde gelişti; ancak hukuki, tıbbi, edebi ve simultane çeviri gibi yüksek hassasiyet ve kültürel bağlam isteyen alanlarda profesyonel tercümana ihtiyaç sürmektedir. Çevirmenler artık AI çıktılarını redakte eden 'post-editor' rolüne kayıyor." }
    ],
    ilgiliMeslekler: ["Gazeteci", "Avukat", "Antropolog"],
    particles: ["🌐", "💬", "📖", "🎙️", "🗣️", "✍️"]
  },

  "Kimya Mühendisi": {
    slug: "kimya-muhendisi",
    icon: "⚗️", color: "#9333ea",
    tags: ["Mühendislik", "Üretim", "Petrokimya"],
    desc: "Kimya mühendisleri; ham maddeleri petrokimya, ilaç, gıda, kozmetik ve yenilikçi malzemelere dönüştüren süreçleri tasarlayan, optimize eden ve yöneten mühendislerdir.",
    bolumler: ["Kimya Mühendisliği", "Biyomühendislik (yan alan)", "Polimer Mühendisliği"],
    altDallar: ["Petrokimya Süreç Mühendisi", "İlaç (Pharma) Üretim Mühendisi", "Gıda Süreç Mühendisi", "Polimer & Plastik Mühendisi", "Kozmetik Formülasyon Uzmanı", "Çevresel Süreç Mühendisi", "Boya & Kaplama Mühendisi", "Ar-Ge Mühendisi"],
    gunlukRutin: "Süreç akış şeması (P&ID) inceleme, reaktör/distilasyon kolonu izleme, Aspen Plus simülasyonu, kalite & verim raporu, fabrika sahası denetimi.",
    sektorler: ["Petrokimya (TÜPRAŞ, PETKİM)", "İlaç şirketleri (Bilim, Abdi İbrahim, Sanofi)", "Gıda & içecek üretimi", "Kozmetik & deterjan firmaları", "Boya & polimer (Yaşar, BASF)", "Çevre & atık tesisleri", "Ar-Ge merkezleri"],
    sorumluluklar: "Süreç tasarımı, reaktör/ayrıştırma kolon hesabı, ölçek büyütme (lab→pilot→üretim), GMP uyumu, verim/maliyet optimizasyonu.",
    hardSkills: [
      { n: "Süreç Simülasyonu (Aspen Plus)", v: 88 },
      { n: "Termodinamik & Kinetik", v: 90 },
      { n: "Akışkanlar Mekaniği & Isı Transferi", v: 88 },
      { n: "GMP / GLP", v: 80 },
      { n: "Reaktör Tasarımı", v: 85 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 92 },
      { n: "Saha Dayanıklılığı", v: 85 },
      { n: "Problem Çözme", v: 92 },
      { n: "Takım Çalışması", v: 85 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Kimya Müh. Lisans", body: "Termodinamik, transport, kinetik, ayırma süreçleri + 2 staj." },
      { step: "4-7 yıl", title: "Junior Süreç/Üretim Müh.", body: "Petrokimya, ilaç veya gıda fabrikasında saha + ofis tecrübesi." },
      { step: "7-12 yıl", title: "Uzman Süreç / Ar-Ge Müh.", body: "Süreç optimizasyonu, ölçek büyütme, patent çıkışı." },
      { step: "12+ yıl", title: "Tesis Müdürü / Ar-Ge Direktörü", body: "Üretim tesisi yönetimi veya yeni ürün geliştirme liderliği." }
    ],
    dersOdak: { mat: 85, teorik: 75, uygulamali: 85 },
    zorDersler: ["Termodinamik (İleri)", "Kütle & Enerji Transferi", "Reaktör Mühendisliği", "Ayırma Süreçleri"],
    calisma: "Lisansta haftalık 40-50 saat. Tasarım dersleri ve ölçek büyütme projelerinde 50+ saat.",
    ciktilar: ["P&ID süreç akış şeması", "Reaktör/kolon tasarımı", "Pilot tesis test verileri", "GMP süreç dokümantasyonu"],
    maaslar: { baslangic: "22.000 - 32.000 ₺", orta: "45.000 - 80.000 ₺", kıdemli: "100.000 - 230.000+ ₺" },
    global: "Petrokimya (Körfez), ilaç (AB & ABD) ve yarı iletken-malzeme (Avrupa, Tayvan) sektörlerinde yüksek talep. Ar-Ge alanları küresel olarak hareketlidir.",
    faq: [
      { q: "Kimya mühendisi ne iş yapar?", a: "Kimya mühendisleri; ham petrolün benzine, hammaddelerin ilaca, sütün yoğurda, polimerin plastiğe dönüştüğü endüstriyel süreçleri tasarlar, optimize eder ve yönetir. Hem fabrika hem laboratuvarda çalışırlar." },
      { q: "Kimya mühendisliği ile kimya bölümü farklı mı?", a: "Evet. Kimya bölümü temel bilim odaklıdır (akademi, araştırma); kimya mühendisliği ise endüstriyel süreçleri tasarlama, ölçek büyütme ve üretime odaklanır. Mühendislik diploması gerektirir." },
      { q: "Kimya mühendisi maaşı 2026?", a: "Başlangıç düzeyinde 22.000-32.000 ₺, kıdemli süreç/Ar-Ge mühendislerinde 100.000-230.000+ ₺ aralığındadır. Petrokimya ve ilaç sektörü en yüksek paketleri sunar." },
      { q: "Kimya mühendisliği zor mu?", a: "Termodinamik, Reaktör Mühendisliği ve Kütle/Enerji Transferi en zorlu derslerdir. Hem matematik hem kimya bilgisi yoğun gerekir; mühendislikler arasında üst orta seviye zorluktadır." }
    ],
    ilgiliMeslekler: ["Eczacı", "Çevre Mühendisi", "Endüstri Mühendisi"],
    particles: ["⚗️", "🧪", "🔬", "🛢️", "🧫", "🧬"]
  },

  "Biyomedikal Mühendisi": {
    slug: "biyomedikal-muhendisi",
    icon: "🧬", color: "#06b6d4",
    tags: ["Mühendislik", "Sağlık & Teknoloji", "Disiplinlerarası"],
    desc: "Biyomedikal mühendisleri; tıbbi cihazlar, görüntüleme sistemleri, protez ve implantlar, sağlık yazılımları gibi sağlık teknolojilerini tasarlayan ve geliştiren mühendislerdir.",
    bolumler: ["Biyomedikal Mühendisliği", "Biyomühendislik", "Genetik & Biyomühendislik"],
    altDallar: ["Tıbbi Cihaz Tasarım Mühendisi", "Görüntüleme Mühendisi (MR/CT/USG)", "Protez & İmplant Tasarımcısı", "Klinik Mühendis (Hastane)", "Sağlık Yazılımı Geliştirici", "Doku Mühendisliği Uzmanı", "Regülasyon (CE/FDA) Uzmanı"],
    gunlukRutin: "Tıbbi cihaz prototipi geliştirme, hastane saha bakımı (klinik mühendis), CT/MR yazılımı entegrasyonu, regülasyon dokümantasyonu (CE/FDA), test & doğrulama.",
    sektorler: ["Tıbbi cihaz üreticileri (Roche, Siemens Healthineers, Vestel Medikal)", "Hastane biyomedikal birimleri", "Sağlık yazılımı şirketleri", "Ar-Ge merkezleri & TÜBİTAK", "İthalat-ihracat & medikal distribütörler", "Üniversite araştırma laboratuvarları"],
    sorumluluklar: "Cihaz tasarımı, prototip & test, klinik validasyon, ISO 13485 uyumu, hastane cihaz bakım planı, CE/FDA dokümantasyonu.",
    hardSkills: [
      { n: "Sinyal & Görüntü İşleme", v: 88 },
      { n: "MATLAB / Python", v: 85 },
      { n: "ISO 13485 / IEC 60601", v: 82 },
      { n: "CAD & Prototip", v: 78 },
      { n: "Anatomi & Fizyoloji", v: 75 }
    ],
    softSkills: [
      { n: "Disiplinlerarası Çalışma", v: 92 },
      { n: "Detay Odaklılık", v: 90 },
      { n: "İletişim (Hekim-Müh.)", v: 88 },
      { n: "Etik Sorumluluk", v: 90 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Biyomedikal Müh. Lisans", body: "Anatomi, sinyal işleme, biyomalzeme, programlama + 2 staj." },
      { step: "4-7 yıl", title: "Junior Mühendis", body: "Klinik mühendislik (hastane) veya tıbbi cihaz Ar-Ge." },
      { step: "7-12 yıl", title: "Uzman / Ürün Müh.", body: "Cihaz geliştirme liderliği, regülasyon süreçleri, klinik validasyon." },
      { step: "12+ yıl", title: "Ar-Ge Direktörü / Girişimci", body: "Yeni cihaz geliştirme veya MedTech startup kurma." }
    ],
    dersOdak: { mat: 80, teorik: 75, uygulamali: 85 },
    zorDersler: ["Sinyal İşleme", "Biyomekanik", "Tıbbi Görüntüleme", "Biyomalzeme"],
    calisma: "Lisansta haftalık 35-45 saat. Bitirme projesi (cihaz prototipi) döneminde 50+ saat.",
    ciktilar: ["Tıbbi cihaz prototipi", "Sağlık yazılımı modülü", "Hastane cihaz bakım planı", "CE/FDA dosyası"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "38.000 - 70.000 ₺", kıdemli: "85.000 - 220.000+ ₺" },
    global: "Almanya, Hollanda, ABD ve İrlanda (medikal hub) yüksek talep gösteriyor. Türk biyomedikal mühendisleri Avrupa MedTech şirketlerinde sıkça yer alır.",
    faq: [
      { q: "Biyomedikal mühendisi ne iş yapar?", a: "Biyomedikal mühendisleri; MR/CT cihazları, ultrason, dializ makineleri, akıllı protezler, kalp pili, hasta izleme sistemleri ve sağlık yazılımları gibi sağlık teknolojilerini tasarlar, geliştirir ve hastanede bakımını yapar." },
      { q: "Biyomedikal mühendisi iş bulur mu?", a: "Türkiye'de tıbbi cihaz üreticileri sınırlı sayıdadır; hastanelerin biyomedikal birimleri ve medikal distribütörler temel istihdam noktasıdır. Yurt dışı (özellikle AB ve ABD) MedTech sektörü çok daha geniş fırsat sunar." },
      { q: "Biyomedikal maaşı 2026?", a: "Başlangıç 20.000-30.000 ₺, kıdemli mühendislerde 85.000-220.000+ ₺ aralığındadır. Yurt dışı MedTech şirketlerinde gelir Türkiye'nin 3-5 katı olabilir." },
      { q: "Biyomedikal mi yazılım mühendisliği mi?", a: "Yazılım mühendisliği daha geniş iş ağına ve daha yüksek başlangıç maaşına sahiptir. Biyomedikal ise sağlık tutkusu olanlar için disiplinlerarası ve anlamlı bir alandır. Sağlık yazılımı odağında ikisinin kesişimine de geçilebilir." }
    ],
    ilgiliMeslekler: ["Yazılım Mühendisi", "Doktor", "Elektrik-Elektronik Mühendisi"],
    particles: ["🧬", "🩺", "💊", "🦾", "🧠", "⚕️"]
  },

  "Gıda Mühendisi": {
    slug: "gida-muhendisi",
    icon: "🥨", color: "#ca8a04",
    tags: ["Mühendislik", "Üretim", "Sağlık"],
    desc: "Gıda mühendisleri; gıda üretim süreçlerini tasarlayan, kalite ve güvenliği denetleyen, yeni ürün geliştiren ve gıda mevzuatına uyumu sağlayan mühendislerdir.",
    bolumler: ["Gıda Mühendisliği", "Beslenme & Diyetetik (yan alan)", "Ziraat Mühendisliği (yakın alan)"],
    altDallar: ["Üretim Süreç Mühendisi", "Kalite Güvence (KG) Uzmanı", "Yeni Ürün Geliştirme (NPD) Mühendisi", "Gıda Güvenliği & HACCP Sorumlusu", "Süt & Et Ürünleri Uzmanı", "Fermentasyon Uzmanı", "Tarım Bakanlığı Müfettişi", "Ambalaj Mühendisi"],
    gunlukRutin: "Üretim hattı denetimi, mikrobiyolojik laboratuvar testi, raf ömrü çalışması, HACCP/ISO 22000 takibi, yeni ürün formülasyonu, tedarikçi denetimi.",
    sektorler: ["Süt & ürünleri (Sütaş, Pınar)", "Et & ürünleri (Banvit, Pınar Et)", "Atıştırmalık & unlu mamul (Eti, Ülker)", "İçecek (Coca-Cola, Anadolu Efes)", "Tarım & Orman Bakanlığı (denetim)", "Gıda Ar-Ge merkezleri", "Toplu yemek & catering"],
    sorumluluklar: "Üretim hattı verimliliği, gıda güvenliği, ürün geliştirme, raf ömrü testi, mevzuat uyumu (Türk Gıda Kodeksi, ISO 22000).",
    hardSkills: [
      { n: "Gıda Mikrobiyolojisi", v: 88 },
      { n: "HACCP / ISO 22000", v: 92 },
      { n: "Gıda Kimyası", v: 85 },
      { n: "Üretim Süreçleri (UHT, fermentasyon vb.)", v: 82 },
      { n: "Sensoryel Analiz", v: 75 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 92 },
      { n: "Saha Uyumu", v: 85 },
      { n: "Etik Sorumluluk", v: 92 },
      { n: "Problem Çözme", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Gıda Müh. Lisans", body: "Gıda kimyası, mikrobiyoloji, üretim süreçleri, HACCP + 2 staj." },
      { step: "4-7 yıl", title: "Junior Üretim/KG Müh.", body: "Fabrika hatlarında saha tecrübesi, ISO 22000 denetimleri." },
      { step: "7-12 yıl", title: "Uzman NPD / KG Müdürü", body: "Yeni ürün geliştirme liderliği veya kalite müdürlüğü." },
      { step: "12+ yıl", title: "Tesis Müdürü / Ar-Ge Direktörü", body: "Tüm fabrika operasyonu veya ürün portföyünden sorumlu yönetim." }
    ],
    dersOdak: { mat: 65, teorik: 80, uygulamali: 90 },
    zorDersler: ["Gıda Mikrobiyolojisi", "Gıda Kimyası", "Gıda Mühendisliği Süreçleri", "Biyokimya"],
    calisma: "Lisansta haftalık 35-45 saat. Laboratuvar ve fabrika staj dönemlerinde 45-50 saat.",
    ciktilar: ["HACCP plan dokümanı", "Yeni ürün formülasyonu", "Raf ömrü test raporu", "Üretim verimi optimizasyon raporu"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "35.000 - 65.000 ₺", kıdemli: "75.000 - 180.000 ₺" },
    global: "AB ülkelerinde gıda güvenliği denetim yetkisi geniştir; Almanya, Hollanda ve İrlanda'da Türk gıda mühendisi istihdamı yaygındır. FAO/WHO gibi kuruluşlarda da fırsatlar mevcuttur.",
    faq: [
      { q: "Gıda mühendisi ne iş yapar?", a: "Gıda mühendisleri; sütün yoğurda, etin sucuğa, buğdayın ekmeğe dönüştüğü endüstriyel süreçleri tasarlar; gıda güvenliğini ve mevzuata uyumu sağlar; yeni ürün geliştirir ve raf ömrünü test eder." },
      { q: "Gıda mühendisi maaşı 2026?", a: "Başlangıç 20.000-30.000 ₺, kıdemli müdürlerde 75.000-180.000 ₺ aralığındadır. Çokuluslu gıda firmaları (Coca-Cola, Nestle vb.) en yüksek paketleri sunar." },
      { q: "Gıda mühendisi atama olur mu?", a: "Evet, Tarım & Orman Bakanlığı düzenli olarak gıda mühendisi atamaları yapar (gıda denetim, mevzuat). KPSS ile başvurulur." },
      { q: "Gıda mühendisliği zor mu?", a: "Gıda Mikrobiyolojisi, Biyokimya ve Gıda Mühendisliği Süreçleri en zorlu derslerdir. Diğer mühendisliklere göre orta seviye zorluktadır; biyoloji-kimya altyapısı önemlidir." }
    ],
    ilgiliMeslekler: ["Diyetisyen", "Çevre Mühendisi", "Kimya Mühendisi"],
    particles: ["🥨", "🧀", "🥛", "🥖", "🍞", "🌾"]
  },

  "Havacılık & Uzay Mühendisi": {
    slug: "havacilik-uzay-muhendisi",
    icon: "🚀", color: "#1e40af",
    tags: ["Mühendislik", "Savunma & Uzay", "Yüksek Teknoloji"],
    desc: "Havacılık ve uzay mühendisleri; uçak, helikopter, uydu ve roket sistemlerini tasarlayan, üreten ve test eden mühendislerdir.",
    bolumler: ["Uçak ve Uzay Mühendisliği", "Havacılık ve Uzay Mühendisliği", "Uzay Mühendisliği", "Uçak Mühendisliği"],
    altDallar: ["Aerodinamik Mühendisi", "Uçuş Test Mühendisi", "Uydu Sistemleri Mühendisi", "Roket / İtki Mühendisi", "Uçak Yapısal Tasarım Mühendisi", "Aviyonik Mühendisi", "İHA / SİHA Tasarım Mühendisi"],
    gunlukRutin: "CFD simülasyonu (Ansys Fluent), CAD model güncelleme (CATIA), rüzgar tüneli/test verisi analizi, sistem entegrasyon toplantısı, uçuş test izleme.",
    sektorler: ["TUSAŞ (TAI)", "ROKETSAN", "ASELSAN (Aviyonik)", "BAYKAR (İHA/SİHA)", "TEI (Motor)", "ESA / NASA / Avrupa havacılık (yurt dışı)", "Sivil havacılık şirketleri (bakım/Ar-Ge)"],
    sorumluluklar: "Aerodinamik tasarım, yapısal hesap, uçuş kontrol sistemleri, uydu/roket entegrasyonu, sertifikasyon (FAA/EASA), test & doğrulama.",
    hardSkills: [
      { n: "Aerodinamik & CFD", v: 90 },
      { n: "CATIA / SolidWorks", v: 88 },
      { n: "FEA (Yapısal Analiz)", v: 85 },
      { n: "MATLAB / Simulink", v: 88 },
      { n: "Kontrol Sistemleri", v: 80 }
    ],
    softSkills: [
      { n: "Sistemik Düşünme", v: 92 },
      { n: "Disiplinlerarası Çalışma", v: 90 },
      { n: "Detay Odaklılık", v: 92 },
      { n: "Sürekli Öğrenme", v: 90 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Uçak/Uzay Müh. Lisans", body: "Aerodinamik, uçak mukavemeti, itki sistemleri, kontrol + 2 staj." },
      { step: "4-7 yıl", title: "Junior Tasarım/Test Müh.", body: "TUSAŞ, BAYKAR vb. firmalarda saha + ofis tecrübesi." },
      { step: "7-12 yıl", title: "Uzman / Sistem Müh.", body: "Bağımsız tasarım sorumluluğu, sertifikasyon süreçleri, uçuş test liderliği." },
      { step: "12+ yıl", title: "Baş Mühendis / Proje Müdürü", body: "Çok disiplinli proje liderliği veya yurt dışı havacılık şirketinde uzmanlık." }
    ],
    dersOdak: { mat: 95, teorik: 85, uygulamali: 80 },
    zorDersler: ["Aerodinamik (İleri)", "Uçak Performansı", "Uçuş Mekaniği", "Roket İtki Sistemleri"],
    calisma: "Lisansta haftalık 40-55 saat. Bitirme projesi ve tasarım yarışmaları (örn. AIAA) döneminde 60+ saat.",
    ciktilar: ["Aerodinamik tasarım & CFD analizi", "Uçak yapısal hesap raporu", "Uçuş simülasyon modeli", "Sertifikasyon dosyası"],
    maaslar: { baslangic: "25.000 - 38.000 ₺", orta: "50.000 - 90.000 ₺", kıdemli: "110.000 - 250.000+ ₺" },
    global: "ABD (Boeing, SpaceX, Lockheed), Avrupa (Airbus, ESA, Dassault) ve Birleşik Arap Emirlikleri uzay programlarında Türk havacılık mühendislerine talep yüksek.",
    faq: [
      { q: "Havacılık & uzay mühendisi ne iş yapar?", a: "Bu mühendisler; uçakların aerodinamiğini, helikopter rotorlarını, uydu yörüngelerini, roket itki sistemlerini ve insansız hava araçlarını (İHA/SİHA) tasarlar, simüle eder ve test eder. Hem ofis hem laboratuvar/saha çalışması içerir." },
      { q: "Türkiye'de bu alanda iş var mı?", a: "Evet. TUSAŞ, ROKETSAN, BAYKAR, TEI, ASELSAN gibi savunma sanayii kuruluşları her yıl yüzlerce havacılık & uzay mühendisi istihdam ediyor. Türkiye savunma sanayiindeki büyüme bu alandaki istihdamı hızla artırmaktadır." },
      { q: "Maaşı 2026 ne kadar?", a: "Başlangıç 25.000-38.000 ₺, kıdemli sistem mühendislerinde 110.000-250.000+ ₺ aralığındadır. Yurt dışı (özellikle ABD/AB) pozisyonlarında dolar/euro bazlı paketler katlanır." },
      { q: "Uçak Mühendisi ile Uzay Mühendisi farkı nedir?", a: "Uçak mühendisi atmosfer içi araçlara (uçak, helikopter, İHA) odaklanır; uzay mühendisi ise uydu, roket ve uzay araçlarına odaklanır. 'Havacılık ve Uzay Mühendisliği' programları her ikisini birlikte verir." }
    ],
    ilgiliMeslekler: ["Makine Mühendisi", "Elektrik-Elektronik Mühendisi", "Pilot"],
    particles: ["🚀", "✈️", "🛰️", "🌌", "🛸", "⚙️"]
  },

  "Astronom": {
    slug: "astronom",
    icon: "🔭", color: "#1e293b",
    tags: ["Bilim", "Akademi", "Araştırma"],
    desc: "Astronomlar; gezegenleri, yıldızları, galaksileri ve evrenin yapısını gözlem ve teorik modellerle inceleyen, kozmolojik soruları araştıran bilim insanlarıdır.",
    bolumler: ["Astronomi & Uzay Bilimleri", "Astrofizik (Yüksek Lisans)", "Fizik (yan alan)"],
    altDallar: ["Gözlemsel Astronom", "Teorik Astrofizikçi", "Kozmoloji Araştırmacısı", "Gezegen Bilimci (Planetary Science)", "Astrobiyolog", "Veri/Bilgisayarlı Astrofizik", "Bilim İletişimi & Planetaryum Eğitmeni"],
    gunlukRutin: "Teleskop gözlemi (uzaktan kontrol dahil), veri indirme & kalibrasyon, Python/IDL ile veri analizi, makale yazımı, konferans sunumu, ders verme (akademisyen)",
    sektorler: ["Üniversiteler & rasathaneler (TUG, TÜBİTAK)", "ESO, NASA, ESA gibi uluslararası kuruluşlar", "Bilim merkezleri & planetaryumlar", "Bilim iletişimi & yayıncılık", "Veri bilimi (geçişli endüstri)"],
    sorumluluklar: "Gözlem programı tasarımı, veri analizi, model geliştirme, makale yayınlama, öğrenci yönlendirme, popüler bilim iletişimi.",
    hardSkills: [
      { n: "Python / IDL / R", v: 88 },
      { n: "Astrofizik Hesaplamalar", v: 92 },
      { n: "Görüntü/Spektrum Analizi", v: 88 },
      { n: "İstatistik & Veri Analizi", v: 88 },
      { n: "Akademik Yazım (LaTeX)", v: 90 }
    ],
    softSkills: [
      { n: "Merak", v: 98 },
      { n: "Sabır", v: 92 },
      { n: "Eleştirel Düşünme", v: 95 },
      { n: "İletişim (Bilim Anlatımı)", v: 88 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "Astronomi / Fizik Lisans", body: "Klasik mekanik, elektromanyetik, kuantum, astrofizik temelleri." },
      { step: "4-7 yıl", title: "Yüksek Lisans", body: "Astrofizik veya gözlemsel astronomide tez, ilk yayın." },
      { step: "7-12 yıl", title: "Doktora & Postdoc", body: "4-5 yıl doktora + 2-4 yıl postdoc (genelde yurt dışı)." },
      { step: "12+ yıl", title: "Akademisyen / Bilim Direktörü", body: "Üniversitede kadrolu öğretim üyesi veya rasathane/araştırma kurumunda kıdemli bilim insanı." }
    ],
    dersOdak: { mat: 95, teorik: 95, uygulamali: 65 },
    zorDersler: ["Genel Görelilik", "Kuantum Mekaniği", "Yıldız Atmosferleri", "Kozmoloji"],
    calisma: "Lisansta haftalık 35-45 saat. YL/doktora döneminde araştırma + okuma 50-60 saat. Gece gözlemi yoğunluk yaratır.",
    ciktilar: ["Bilimsel makale (peer-reviewed)", "Gözlem programı önerisi", "Veri analiz pipeline'ı", "Konferans sunumu / poster"],
    maaslar: { baslangic: "22.000 - 35.000 ₺", orta: "40.000 - 80.000 ₺", kıdemli: "80.000 - 180.000 ₺" },
    global: "Akademik kariyer yurt dışı odaklıdır: ESO (Şili), NASA/ESA (ABD/AB), Max Planck (Almanya), Cambridge/Caltech gibi kurumlarda Türk astronomlar yer alır. Veri bilimi alanına geçiş de yaygındır.",
    faq: [
      { q: "Astronom ne iş yapar?", a: "Astronomlar gezegen, yıldız, galaksi ve evrenin yapısını teleskoplar ve teorik modellerle inceler. Veri analizi, makale yazımı ve akademik öğretim mesleğin büyük kısmıdır. Pratik 'gece gözlem' kısmı genellikle uzaktan ve sınırlı süreli yapılır." },
      { q: "Astronom maaşı 2026?", a: "Akademik yolda başlangıç 22.000-35.000 ₺, profesör/baş araştırmacı seviyesinde 80.000-180.000 ₺ aralığındadır. Yurt dışı postdoc/araştırmacı pozisyonlarında dolar/euro bazlı paketler çok daha yüksektir." },
      { q: "Astronomi okuyup başka iş yapabilir miyim?", a: "Evet. Astronomi mezunları güçlü matematik, programlama ve veri analizi becerileri kazanır. Veri bilimi, finansal modelleme, makine öğrenmesi ve bilim iletişimi alanlarına geçiş çok yaygındır." },
      { q: "Türkiye'de astronomi bölümleri var mı?", a: "Evet. Ankara Üniversitesi, İstanbul Üniversitesi, Ege Üniversitesi ve Erciyes Üniversitesi astronomi & uzay bilimleri bölümleri en köklüleridir. ODTÜ ve Bilkent gibi üniversitelerin Fizik bölümleri de astrofizik araştırma altyapısı sunar." }
    ],
    ilgiliMeslekler: ["Veri Bilimcisi", "Havacılık & Uzay Mühendisi", "Yazılım Mühendisi"],
    particles: ["🔭", "🌌", "🌠", "🪐", "✨", "🌟"]
  },

  "Moleküler Biyolog": {
    slug: "molekuler-biyolog",
    icon: "🧫", color: "#16a34a",
    tags: ["Bilim", "Sağlık & Ar-Ge", "Lisans + YL"],
    desc: "Moleküler biyologlar ve genetikçiler; hücre, DNA, RNA ve protein düzeyinde yaşamı inceleyen, biyoteknoloji ve genetik mühendisliği alanlarında çalışan bilim insanlarıdır.",
    bolumler: ["Moleküler Biyoloji & Genetik", "Biyoloji", "Biyokimya", "Biyoteknoloji"],
    altDallar: ["Genetik Mühendisi (CRISPR / GMO)", "Biyoinformatikçi", "Tıbbi Genetik Uzmanı", "Klinik Laboratuvar Uzmanı", "Aşı & İlaç Ar-Ge", "Mikrobiyolog", "Adli Genetik (DNA) Uzmanı", "Tarımsal Biyoteknoloji"],
    gunlukRutin: "Hücre kültürü, PCR/qPCR, jel elektroforezi, DNA dizileme, biyoinformatik veri analizi (Python/R), laboratuvar defteri tutma.",
    sektorler: ["İlaç & biyoteknoloji firmaları (Pfizer, Roche, Curevac, MSD)", "TÜBİTAK MAM, Bilkent UNAM", "Tıbbi genetik laboratuvarları (hastane)", "Aşı ve teşhis kitleri üreticileri", "Adli tıp kurumu", "Akademi & Ar-Ge merkezleri", "Tarımsal biyoteknoloji şirketleri"],
    sorumluluklar: "Deney tasarımı, hücre kültürü, moleküler tekniklerin uygulanması, veri analizi, GLP/GMP uyumu, akademik makale yazımı.",
    hardSkills: [
      { n: "PCR / qPCR / Western Blot", v: 92 },
      { n: "Hücre Kültürü", v: 90 },
      { n: "DNA Dizileme & Biyoinformatik", v: 82 },
      { n: "CRISPR / Gen Düzenleme", v: 75 },
      { n: "İstatistik & Veri Analizi (R/Python)", v: 80 }
    ],
    softSkills: [
      { n: "Detay Odaklılık", v: 95 },
      { n: "Sabır (Tekrar Eden Deneyler)", v: 92 },
      { n: "Etik", v: 95 },
      { n: "Bilimsel Merak", v: 95 }
    ],
    roadmap: [
      { step: "0-4 yıl", title: "MBG Lisans", body: "Genetik, moleküler biyoloji, biyokimya, mikrobiyoloji, laboratuvar teknikleri." },
      { step: "4-7 yıl", title: "Junior Araştırmacı / YL", body: "Biyoteknoloji firmasında veya akademik laboratuvarda yüksek lisans." },
      { step: "7-12 yıl", title: "Uzman / Doktora", body: "Doktora ile bağımsız araştırma, ilaç-aşı Ar-Ge'sinde uzman pozisyon." },
      { step: "12+ yıl", title: "Ar-Ge Direktörü / Akademisyen", body: "Yeni ürün geliştirme liderliği, ekip yönetimi veya öğretim üyeliği." }
    ],
    dersOdak: { mat: 50, teorik: 90, uygulamali: 95 },
    zorDersler: ["Moleküler Biyoloji", "Genetik", "Biyokimya", "Hücre Biyolojisi", "Biyoinformatik"],
    calisma: "Lisansta haftalık 35-50 saat. Laboratuvar yoğun dönemlerde (özellikle YL/doktora) 50-60 saat normaldir.",
    ciktilar: ["Deney protokolü & sonuç raporu", "Genetik test/analiz sonucu", "Bilimsel makale", "Ar-Ge ürün geliştirme dosyası"],
    maaslar: { baslangic: "20.000 - 30.000 ₺", orta: "35.000 - 65.000 ₺", kıdemli: "75.000 - 200.000+ ₺" },
    global: "Biyoteknoloji ve mRNA aşı sektörünün büyümesiyle Almanya, ABD ve İsviçre'de yüksek talep. Türk MBG mezunları postdoc ve Ar-Ge pozisyonlarında küresel olarak ilgi görüyor.",
    faq: [
      { q: "MBG mezunu ne iş yapar?", a: "Moleküler biyoloji & genetik mezunları; ilaç-aşı Ar-Ge, tıbbi genetik laboratuvarları, biyoteknoloji firmaları, biyoinformatik, adli genetik ve akademik araştırma alanlarında çalışır. PCR, hücre kültürü ve dizileme klasik becerilerdir." },
      { q: "MBG mezunu doktor olabilir mi?", a: "Hayır, doğrudan olamaz. Ancak Tıp Fakültesi'ne yeniden tercih yaparak veya Genom Bilimi/Tıbbi Biyoloji yüksek lisansı + doktorası ile akademik kariyere yönelebilir. Tıbbi genetik uzmanı olmak için tıp fakültesi mezuniyeti gerekir." },
      { q: "MBG bölümü iş bulma açısından nasıl?", a: "Türkiye'de biyoteknoloji sektörü gelişmekte olan bir alandır. İş bulmak için yüksek lisans + İngilizce ve biyoinformatik becerileri büyük avantajdır. Yurt dışı (özellikle AB ve ABD) postdoc fırsatları geniştir." },
      { q: "MBG maaşı 2026?", a: "Başlangıç 20.000-30.000 ₺, kıdemli Ar-Ge uzmanı veya akademisyen pozisyonlarında 75.000-200.000+ ₺ aralığındadır. İlaç firmalarında ve yurt dışı biyoteknoloji şirketlerinde gelir çok daha yüksektir." }
    ],
    ilgiliMeslekler: ["Eczacı", "Doktor", "Veteriner"],
    particles: ["🧫", "🧬", "🔬", "🦠", "💊", "🧪"]
  }
};
