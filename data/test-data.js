const TEST_QUESTIONS = [
  {
    q: "Boş zamanını nasıl değerlendirmeyi seversin?",
    opts: [
      { t: "Kod yazar veya teknoloji projeleri yaparım", k: "tech" },
      { t: "İnsanlarla konuşur veya yardım ederim", k: "social" },
      { t: "Analiz eder veya araştırma yaparım", k: "analytical" },
      { t: "Yaratıcı projeler / sanat yaparım", k: "creative" }
    ]
  },
  {
    q: "Hangi tür sorunları çözmek seni heyecanlandırır?",
    opts: [
      { t: "Teknik ve algoritmik sorunlar", k: "tech" },
      { t: "İnsan ilişkileri ve duygusal sorunlar", k: "social" },
      { t: "Sayısal ve istatistiksel problemler", k: "analytical" },
      { t: "Tasarım ve estetik sorunlar", k: "creative" }
    ]
  },
  {
    q: "Tercih ettiğin çalışma ortamı?",
    opts: [
      { t: "Bilgisayar başında, odaklı", k: "tech" },
      { t: "İnsanlarla yüz yüze", k: "social" },
      { t: "Verilerle, sessiz ortamda", k: "analytical" },
      { t: "Atölye veya stüdyoda", k: "creative" }
    ]
  },
  {
    q: "Okuldaki en sevdiğin ders türü?",
    opts: [
      { t: "Matematik ve Fizik", k: "tech" },
      { t: "Edebiyat ve Sosyal Bilimler", k: "social" },
      { t: "İstatistik ve Kimya", k: "analytical" },
      { t: "Resim, Müzik, Tasarım", k: "creative" }
    ]
  },
  {
    q: "Bir projeye başlarken ne yaparsın?",
    opts: [
      { t: "Sistemi modüllere ayırır, kodlarım", k: "tech" },
      { t: "Paydaşlarla konuşur, ihtiyaçları öğrenirim", k: "social" },
      { t: "Veri toplar, analiz yaparım", k: "analytical" },
      { t: "Taslak çizer, moodboard yaparım", k: "creative" }
    ]
  },
  {
    q: "Uzun vadeli kariyer hedefin?",
    opts: [
      { t: "Bir teknoloji şirketi kurmak", k: "tech" },
      { t: "İnsanların hayatına dokunmak", k: "social" },
      { t: "Araştırma yapıp yayınlamak", k: "analytical" },
      { t: "Eserleriyle anılmak", k: "creative" }
    ]
  },
  {
    q: "Stresle nasıl başa çıkarsın?",
    opts: [
      { t: "Koda odaklanırım", k: "tech" },
      { t: "Arkadaşlarımla konuşurum", k: "social" },
      { t: "Problemi analiz ederim", k: "analytical" },
      { t: "Bir şeyler üretirim", k: "creative" }
    ]
  },
  {
    q: "Hangisi seni en iyi tanımlar?",
    opts: [
      { t: "Mantıklı ve sistematik", k: "tech" },
      { t: "Empatik ve sabırlı", k: "social" },
      { t: "Meraklı ve detaycı", k: "analytical" },
      { t: "Yaratıcı ve özgün", k: "creative" }
    ]
  }
];

const TEST_RESULTS = {
  tech:       ["Yazılım Mühendisi", "Elektrik-Elektronik Mühendisi", "Havacılık & Uzay Mühendisi", "Veri Bilimcisi", "Biyomedikal Mühendisi", "Makine Mühendisi", "Pilot", "Odyolog"],
  social:     ["Psikolog", "Sosyal Hizmet Uzmanı", "Öğretmen", "Hemşire", "Ebe", "Sosyolog", "Doktor", "Veteriner"],
  analytical: ["Veri Bilimcisi", "İktisatçı", "Astronom", "Moleküler Biyolog", "Mali Müşavir", "Endüstri Mühendisi", "Hakim & Savcı", "Antropolog"],
  creative:   ["Mimar", "Grafik Tasarımcı", "Şehir Plancısı", "Kimya Mühendisi", "Gıda Mühendisi", "Tercüman", "Aşçı", "Yazılım Mühendisi"]
};
