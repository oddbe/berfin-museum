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
    { title: "The Beginning", img: "img/thebegginning.jpg", text: "İki insanın birbirini tanımaya başladığı, ileride bu kadar saçmalayacaklarını henüz bilmedikleri an.", secret: "İlk fotoğrafımız değil biliyorum fakat uzun bir süreçle yakınlaştık bu fotoğrafı kabul edebiliriz diye düşünüyorum." },
    { title: "The First Shared Memory", img: "img/firstsharedmemory.jpg", text: "İlk ortak anımız. Evet bu da ilk anımız değil fakat Cumhuriyetin sayesinde tanıştığımızı unutmamak lazım." },
    { title: "The First Nonsense", img: "img/firstnonsense.jpeg", text: "İlk değil fakat bendeki ilk konuşmamız. O zaman için kocaman olan dertlerimize bakıp gülmek hoşuma gidiyo açıkçası." },
    { title: "The First Crisis", img: "img/firstcrisis.jpg", text: "İlk ortak krizimizi hatırlıyor musun? Birlikte atlattık fakat ben hatırlamıyorum. Müzeye yardımcı ol lütfen.", secret: "Fotoğraf rastgele seçilmiştir." }
  ],

  crimes: [
    { title: "The 3 AM Decision", img: "img/3amdecision.jpg", text: "Gece 3'te alınan, sabah hiçbir mantığı olmayan karar.", secret: "Gece karar almama konusunda bir şeyler öğrendik tabii ki fakat bu müze sana bir şeyler hatırlatmak için var. Düşün bakalım." },
    { title: "The Incident", img: "img/incident.jpeg", text: "Hâlâ konuşulan olay. Detaylar bilerek belirsiz bırakılmıştır.", secret: "Tanıklar susmaya devam ediyor. Zihnini zorla hayatım." },
    { title: "The Voice Note That Changed Nothing", img: "img/voicenote.jpeg", text: "Saatlerce olan konuşmalarımızın bir kısmı. Özeti: 'Neyse boş ver.'" },
    { title: "The Delusion Collection", img: "img/delusioncollection.jpg", text: "Hayal dünyasında yaşanan dönem. Bu eserler sadece uzaktan izlenmelidir.", secret: "Belki bir gün gerçek olur. Belki." },
    { title: "The Photo Nobody Approved", img: "img/photonobodyapproved.jpg", text: "Kimsenin onay vermediği ama herkesin kaydettiği fotoğraf.", secret: "Lisedeki tüm fotoğraflarımız..." }
  ],

  lore: {
    progress: 97,
    remaining: "Kalan %3: Sınırlar, daha çok saçmalamak.",
    levels: [
      { lv: "Level 1", title: "Başlangıç karakteri", img: "img/baslangic.png", text: "Henüz hiçbir şeyden haberi yok." },
      { lv: "Level 5", title: "İlk kaotik dönem", img: "img/ilkkaotikdönem.jpg", text: "Ortaya çıkan ilk büyük saçmalık dönemi. Tabii ki atlatıldı.", secret: "Bence lisenin bu dönemiyle çok bağlantılıydı fakat düşün bakalım." },
      { lv: "Level 10", title: "Yeni özellikler açıldı", img: "img/yenözellikler.jpeg", text: "Üniversite, yeni şehir, yeni Berfin.", secret: "Ayrıldığımız dönemdeki Berfin'i hatırlıyor musun?" },
      { lv: "Level 15", title: "Büyük kriz, karakter gelişimi", img: "img/büyükkriz.jpeg", text: "Zor bir dönem ve ondan nasıl güçlenerek çıktığını düşün." },
      { lv: "Level ???", title: "Henüz yazılmamış hikâye", img: "img/henüzyazılmamışhikâye.jpg", text: "Bu bölüm bilerek boş. Devamı Berfin'in elinde." }
    ]
  },

  // "Kim dedi?" oyunu: who: "you" (sen) veya "her" (Berfin)
  quotes: [
    { q: "'Biz birlikte mükemmeliz askimm'", who: "her" },
    { q: "'Sağlık fest diye halay çekmeye başladilar'", who: "her" },
    { q: "'Avel seni'", who: "you" },
    { q: "'Kalmazsan yerim seni'", who: "her" },
    { q: "'Çeyizimin ilk ve tek üyesi olan kuruyemiş şeyini de getircem'", who: "her" }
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
    letter: "Sevgili Berivan,\n\nHayatıma girdiğin dönemden bugüne kadar birlikte çok şey yaşadık, birçok şeyi atlattık. Önümüzde de daha uzun bir yol olduğunu düşünüyorum.\n\nHayatıma kattıklarını tek tek sayarak başını şişirmek yerine böyle bir şey yapayım dedim.\n\nArkadaşlığınla hayatımdaki büyük bir boşluğu doldurduğun ve yedek arkadaşım olduğun için teşekkür ederim. Umarım karşılığını verebiliyorumdur.\n\nSeni çok seviyorum, iyi ki doğdun. Her şey gönlünce olsun ömrüm.\n\n- Beyza",
    future: [
      "Daha çok piknik yapmak",
      "Birlikte bir konsere gitmek",
      "Maç izlemeye gitmek??"
    ],
    note: "Bu sergi hâlâ güncelleniyor. Çünkü en güzel şeylerin bir kısmı henüz olmadı."
  }
};
