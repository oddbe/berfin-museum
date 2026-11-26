/* =====================================================
   BURASI SENİN DÜZENLEYECEĞİN DOSYA.
   "ÖRNEK" yazan her şeyi kendi anılarınla değiştir.
   img: "images/dosya-adi.jpg" (boş "" bırakırsan yer tutucu görünür)
   secret: kartın arkasındaki gizli mesaj (istemezsen sil)
   ===================================================== */
const MUSEUM = {
  name: "Berfin",
  you: "Beyza",                 // quiz'de ikinci seçenek (kendi adın)
  birthday: "27 Kasım 2026",
  age: 22,

  origin: [
    { title: "The Beginning", img: "", text: "ÖRNEK: İki insanın birbirini tanımaya başladığı, ileride bu kadar saçmalayacaklarını henüz bilmedikleri tarihi an.", secret: "ÖRNEK: İlk izlenimim: 'Bu kız çok sakin.' Yanılmışım." },
    { title: "The First Shared Memory", img: "", text: "ÖRNEK: İlk ortak anımız. Nerede, ne yapıyorduk, kim ne dedi?" },
    { title: "The First Nonsense", img: "", text: "ÖRNEK: İlk saçma konuşmamız. Hâlâ neden güldüğümüzü hatırlamıyoruz ama gülüyoruz." },
    { title: "The First Crisis", img: "", text: "ÖRNEK: İlk ortak krizimiz. Birlikte atlattık, bu yüzden müzede." }
  ],

  crimes: [
    { title: "The 3 AM Decision", img: "", text: "ÖRNEK: Gece 3'te alınan, sabah hiçbir mantığı olmayan karar.", secret: "ÖRNEK: Bu kararın sorumlusu hâlâ tartışılıyor." },
    { title: "The Incident", img: "", text: "ÖRNEK: Hâlâ konuşulan olay. Detaylar bilerek belirsiz bırakılmıştır.", secret: "ÖRNEK: Tanıklar susmaya devam ediyor." },
    { title: "The Voice Note That Changed Nothing", img: "", text: "ÖRNEK: 8 dakikalık ses kaydı. Özeti: 'Neyse boş ver.'" },
    { title: "The Delusion Collection", img: "", text: "ÖRNEK: Hayal dünyasında yaşanan dönem. Bu eserler sadece uzaktan izlenmelidir.", secret: "ÖRNEK: Belki bir gün gerçek olur. Belki." },
    { title: "The Photo Nobody Approved", img: "", text: "ÖRNEK: Kimsenin onay vermediği ama herkesin kaydettiği fotoğraf." }
  ],

  lore: {
    progress: 97,
    remaining: "Kalan %3: Mantıklı karar vermeyi öğrenmek.",
    levels: [
      { lv: "Level 1", title: "Başlangıç karakteri", img: "", text: "ÖRNEK: Henüz hiçbir şeyden haberi yok." },
      { lv: "Level 5", title: "İlk kaotik dönem", img: "", text: "ÖRNEK: Ortaya çıkan ilk büyük saçmalık dönemi." },
      { lv: "Level 10", title: "Yeni özellikler açıldı", img: "", text: "ÖRNEK: Üniversite, yeni şehir, yeni Berfin." },
      { lv: "Level 15", title: "Büyük kriz, karakter gelişimi", img: "", text: "ÖRNEK: Zor bir dönem ve ondan nasıl güçlenerek çıktığı." },
      { lv: "Level ???", title: "Henüz yazılmamış hikâye", img: "", text: "Bu bölüm bilerek boş. Devamı Berfin'in elinde." }
    ]
  },

  // "Kim dedi?" oyunu: who: "you" (sen) veya "her" (Berfin)
  quotes: [
    { q: "ÖRNEK: 'Beş dakikaya oradayım.'", who: "her" },
    { q: "ÖRNEK: 'Bu sefer gerçekten erken yatacağım.'", who: "you" },
    { q: "ÖRNEK: 'Ben bunu zaten biliyordum.'", who: "her" },
    { q: "ÖRNEK: 'Bir şey yok, iyiyim.'", who: "you" },
    { q: "ÖRNEK: 'Tamam ama son kez.'", who: "her" },
    { q: "ÖRNEK: 'Kimseye söylemiyoruz tamam mı?'", who: "you" }
  ],

  forbidden: [
    "Bunu yapma dedik.",
    "Tekrar mı bastın?",
    "Müze görevlisi seni izliyor.",
    "Bu buton arızalı. Yine de bas.",
    "Dikkat: Sabır azalıyor.",
    "Berfin kararlı biriymiş, anlaşıldı.",
    "Bu tıklama müze kayıtlarına geçti.",
    "Tamam, son kez. (Yalan.)"
  ],

  final: {
    letter: "Berfin,\n\nÖRNEK: Buraya kendi mektubunu yaz. Kısa olabilir. Ne zaman tanıştık, ne kadar saçmaladık, iyi ki varsın.\n\nİyi ki doğdun.\n\n- Beyza",
    future: [
      "ÖRNEK: Birlikte yapacağımız gezi",
      "ÖRNEK: Ertelenen o plan",
      "ÖRNEK: Daha çok saçmalamak"
    ],
    note: "Bu sergi hâlâ güncelleniyor. Çünkü en güzel şeylerin bir kısmı henüz olmadı."
  }
};
