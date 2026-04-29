# Proje: KariyerPusulası - Akıllı Meslek ve Üniversite Rehberi (V2)

Bu doküman, Türkiye'deki öğrenciler için geliştirilecek olan, derinlemesine meslek analizi ve üniversite rehberliği sunan platformun güncellenmiş teknik ve içerik gereksinimlerini kapsar.

## 1. Meslek Detay Modülü: "En İnce Ayrıntı" Yapısı
Kullanıcı bir meslek arattığında karşısına çıkacak sayfa şu beş temel sütun üzerine inşa edilecektir:

### A. Meslek Tanımı ve Kapsamı (Nedir? / Hangi Bölümler?)
- **Mesleki Tanım:** Mesleğin literatürdeki yeri ve güncel piyasadaki karşılığı.
- **Akademik Bağlantılar:** Bu mesleği icra etmek için hangi üniversite bölümlerinden (Örn: Yazılım, Bilgisayar, Adli Bilişim vb.) mezun olunabileceği.
- **Alt Dallar:** Mesleğin uzmanlaşabileceği spesifik alanlar.

### B. Profesyonel Yaşam (Ne İş Yapar?)
- **Günlük Rutin:** Bir uzmanın bir gününün nasıl geçtiği, hangi araçları kullandığı.
- **Sektörel Dağılım:** Kamuda, özel sektörde veya freelance çalışma imkanları.
- **Sorumluluklar:** İşin teknik, idari ve sosyal yükümlülükleri.

### C. Yetkinlik Seti (Nelerde Gelişmiş Olmalıyım?)
- **Sert Yetenekler (Hard Skills):** Bilinmesi gereken programlar, diller veya teknik metodolojiler.
- **Yumuşak Yetenekler (Soft Skills):** Analitik düşünme, kriz yönetimi, ekip çalışması gibi karakter özellikleri.
- **Gelişim Yol Haritası:** "Sıfırdan uzmanlığa" hangi aşamalardan geçilmesi gerektiğine dair notlar.

### D. Akademik Analiz (Ders Yoğunluğu)
- **Müfredat Odağı:** Bölümde hangi ders grubunun (Matematik, Teorik, Uygulamalı vb.) daha yoğun olduğu.
- **Zorluk Derecesi:** Mezunların geri bildirimlerine göre en çok zorlayan dersler ve çalışma saatleri.
- **Öğrenim Çıktıları:** Dört yılın sonunda tam olarak hangi teknik donanıma sahip olunacağı.

### E. Gelecek ve Finans
- **Maaş Skalası:** Başlangıç, orta ve kıdemli seviye maaş oranları.
- **Global Vizyon:** Yurt dışı imkanları, denklik durumları ve uluslararası geçerlilik.

## 2. Teknik ve Tasarım Özellikleri

### 🎨 Görsel ve Animasyon Dünyası
- **Dinamik Arka Plan:** Fare hareketlerine (Mouse-tracking) duyarlı, akıcı bir arka plan.
- **Tematik Animasyonlar:** Aranan mesleğe göre değişen görsel efektler. 
    - *Örneğin:* Mühendislik arandığında çark ve devre şemaları, tıp arandığında moleküler bağlar veya nabız animasyonları.
- **Tasarım:** Açık renklerin (Light/Aesthetic) hakim olduğu, modern ve ferah bir UI.

### ⚙️ Akıllı Veri ve Fonksiyonlar
- **Hibrit Veri:** AI üretimi detaylı analizler ile Türkiye verilerinin (YÖK, resmi kurumlar) harmanlanması.
- **Karşılaştırma Motoru:** İki farklı mesleği veya üniversiteyi (devamsızlık kuralları, geçme notu, şehir avantajı) yan yana kıyaslama.
- **Favori ve Kaydet:** Profil sistemi ile kişiselleştirilmiş analizleri daha sonra inceleme imkanı.
- **Meslek Testi:** Kullanıcının yeteneklerini sorgulayan ve ona en uygun 3 mesleği öneren algoritma.

## 3. Kullanıcı Akışı (User Flow)
1. **Giriş:** Basit kullanıcı adı ve şifre paneli.
2. **Keşif:** Arama çubuğu veya meslek testi ile başlangıç.
3. **Derin Bakış:** Meslek detay sayfasında yukarıdaki 5 ana başlığın incelenmesi.
4. **Kıyaslama:** "Bu meslek X üniversitesinde mi yoksa Y üniversitesinde mi daha mantıklı?" sorusunun yanıtı.
5. **Aksiyon:** Favorilere ekleme veya kariyer analizini PDF olarak kaydetme.
