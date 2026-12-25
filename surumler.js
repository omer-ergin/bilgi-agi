// Sürüm notları: sitede herkese görünür (giriş ekranı dahil). En yeni sürüm en üstte; ilk kayıt geçerli sürümdür.
// Yazım: kullanıcının gözünden, kısa ve genel. İç ayrıntı (dosya, kod, model adı) yazılmaz. Her sürüm en çok dört madde.
// Yalnız öğrencinin fark edeceği değişiklik girer; yönetici sayfası, altyapı, test seçimi gibi teknik işler yazılmaz.
window.SURUMLER = [
  {
    no: '1.78',
    tarih: '2026-12-25',
    baslik: 'Giriş ve geçmiş',
    maddeler: [
      'Giriş ekranı artık sitenin kendi dosyalarıyla açılıyor; başka bir sitenin yavaşlaması girişi engellemiyor.',
      'Çok sayıda testi olanlarda geçmiş sonuçlar eksiksiz yükleniyor.',
    ],
  },
  {
    no: '1.77',
    tarih: '2026-12-24',
    baslik: 'Telefonda kaynaklar',
    maddeler: [
      'Derslerin sonundaki uzun kaynak adresleri telefonda artık kesilmiyor, alt satıra geçiyor.',
      'Bazı derslerde eksik kalan kaynaklar eklendi, birkaç cümle daha açık yazıldı.',
      'İki çizimde üst üste binen yazılar ayrıldı.',
    ],
  },
  {
    no: '1.76',
    tarih: '2026-12-24',
    baslik: 'Kaynak doğrulaması',
    maddeler: [
      'Derslerde "doğrulanacak" diye işaretli kalan bilgilerin hepsi elden geçti: kaynağı eklendi, düzeltildi ya da çıkarıldı.',
      'Pil saklama, Linux imajı yazma ve ESP32-CAM derslerinde yanlış ya da eksik bilgiler düzeltildi.',
    ],
  },
  {
    no: '1.75',
    tarih: '2026-12-24',
    baslik: 'Ders düzeltmeleri',
    maddeler: [
      'Yayındaki dersler baştan denetlendi; yanlış ya da eksik koşullu bilgiler, sorular ve görseller düzeltildi.',
      'Güvenlik uyarıları netleşti; okuduğun bir derse yeniden göz atmaya değer.',
      'Arama artık birden çok kelimeyi farklı sırada yazınca da buluyor.',
      'İnternet yokken de hesaptan tam olarak çıkılıyor.',
    ],
  },
  {
    no: '1.74',
    tarih: '2026-12-23',
    baslik: 'Yeni alan: siber güvenlik',
    maddeler: [
      'Siber güvenliğin temelleri: 11 yeni ders, Seviye 1\'de.',
      'Hesap ve cihaz: parola yöneticisi, çok adımlı doğrulama, kimlik avı, iş cihazını koruma, zararlı yazılım.',
      'Temel kavramlar: gizlilik, bütünlük ve erişilebilirlik; tehdit, zafiyet ve risk; en az yetki; özet, şifreleme ve imza.',
      'Ağ ve sınırlar: Wi-Fi güvenliği, güvenlik denemesinde yetki ve yasal sınır.',
    ],
  },
  {
    no: '1.73',
    tarih: '2026-12-16',
    baslik: '14 yeni ders',
    maddeler: [
      'Gömülü: MOSFET ile PWM yük sürme, servo ve buzzer sürme, zamanlayıcı, PWM ve watchdog, mikrodenetleyici üzerinde web arayüzü, enkoder okuma.',
      'Ölçüm ve enerji: uyku akımı ölçme, fotovoltaik panel ve MPPT, rüzgâr türbini, yenilikçi enerji teknolojileri.',
      'Ses: dengeli ve dengesiz hat, mikrofon datasheet okuma, titreşim yalıtımı, uğultu ve toprak döngüsü.',
      'Yapay zekâ ile çalışma: istem enjeksiyonu ve güvenlik.',
    ],
  },
  {
    no: '1.72',
    tarih: '2026-12-16',
    baslik: '16 yeni ders',
    maddeler: [
      'Gömülü ve haberleşme: kablolu arayüz seçimi, register haritasından sensör sürme, lojik analizör ve debugger, Python ile seri port, Wi-Fi ve HTTP isteği, systemd servis dosyası.',
      'Ölçüm ve sensör: ölçümde sık hatalar, doğrusallaştırma ve çok noktalı kalibrasyon, FSR ile kuvvet ölçme, ses için örnekleme hızı ve bit derinliği.',
      'RFID: 13,56 MHz okuyucu çipi, kumaşa ve gövdeye gömülü etiket. Enerji ve mekanik: enerji depolama yöntemleri, soğutucu metalleri.',
      'Yapay zekâ ile çalışma: kodlama asistanına görev tanımlama, ajan izinleri ve inceleme.',
    ],
  },
  {
    no: '1.71',
    tarih: '2026-12-16',
    baslik: '11 yeni ders, düzeltmeler',
    maddeler: [
      'Haberleşme: I2C, SPI, 1-Wire (DS18B20), RS-232/RS-485 ve Modbus, CAN/USB/I2S, osiloskopla haberleşme hattına bakma.',
      'Kart ve montaj: atölye için tek katman tasarım, EDA kütüphane yönetimi, yüksek gerilim yalıtım mesafesi, sıcak hava ile söküm, montaj sonrası kontrol ve temizlik.',
      'Altı derste teknik düzeltme: hücreleri paralel bağlama, seviye dönüştürme, optokuplör, yol çizme, ölçüm belirsizliği, örnekleme.',
    ],
  },
  {
    no: '1.70',
    tarih: '2026-12-16',
    baslik: '21 yeni ders',
    maddeler: [
      'Sensörler ve ölçüm: sıcaklık sensörleri, basınç ve akış sensörleri, iki nokta kalibrasyon, örnekleme teoremi ve aliasing, RC alçak geçiren filtre, yazılım filtreleri, sinyal kaydetme ve çizdirme, ölçüm belirsizliği.',
      'Elektronik ve malzeme: regülatör türleri, seviye dönüştürme, Zener, çığ ve TVS, GaN ve SiC, hücreleri seri ve paralel bağlama, konformal kaplama, kontak ve konnektör kaplamaları, sıvı metaller, ısı aktarımının üç yolu.',
      'Git ve diğerleri: Git çakışma ve stash, GitHub ile çalışma, RFID okuma mesafesini etkileyenler, iletken iplik ve dikiş.',
      'Yeni sürüm inerken alt şeritte küçük bir yükleme çizgisi görünür; bitince Yenile düğmesi çıkar.',
    ],
  },
  {
    no: '1.69',
    tarih: '2026-12-16',
    baslik: '26 yeni ders',
    maddeler: [
      'Devre ve kart tasarımı: flyback diyodu, optokuplör ve yalıtım, yük anahtarı, yük anahtarlama seçimi, dekuplaj yerleşimi, kristal ve anten çevresi, sembol ve footprint oluşturma, yol çizme ilkeleri.',
      'Bilgisayar temelleri ve atölye: boru hattı ve önbellek, makine dili ve assembly, pointer aritmetiği, yonga üzerinde sistem (SoC), SMD el lehimi, nozül tıkanması ve yazıcı bakımı.',
      'Gömülü sistemler: ESP32 ADC kalibrasyonu, ESP32 boot modu, geliştirme ortamları, gömülü Linux temeli, MicroPython, Raspberry Pi ve Orange Pi.',
      'Python, ağ ve RFID: matplotlib, NumPy, pandas, kimlik doğrulama ve token, TLS ve sertifika, ISO standartları ve MIFARE.',
    ],
  },
  {
    no: '1.68',
    tarih: '2026-12-16',
    baslik: '26 yeni ders',
    maddeler: [
      'Elektronik: lityum pil temelleri, seramik kondansatör sınıfları, sinyal üreteci, diyot aileleri, LC rezonans, röle kontağında ark, buton ve debounce.',
      'Bilgisayar ve ağ: TCP ve UDP, veri hızı birimleri ve darboğaz, DRAM aileleri, bulut temeli, HTTPS, tanımadığın kod tabanına girme.',
      'Düşünme ve çalışma: taban oranı yanılgısı, seçilim yanlılığı, ortalamaya dönüş, insan hatasını önleme, teknik sunum, devir notu, tela ile sabitleme.',
      'İş ve girişim: başa baş adedi, ilk müşteri ve pilot, iş modeli kanvası, önceliklendirme, pazar ve rakip analizi, devam et ya da bırak.',
    ],
  },
  {
    no: '1.67',
    tarih: '2026-12-15',
    baslik: '14 ders yenilendi',
    maddeler: [
      'Elektronik başlangıç dersleri yenilendi: Ohm yasası, breadboard, pull-up direnci, yüzen giriş, sembol ve footprint, solder mask.',
      'Düşünme ve iş dersleri yenilendi: koşullu olasılık, mertebe tahmini, planla ya da hızlı dene, sistemi parçalara bölme, müşteriyle konuşma, değer önerisi, kur-ölç-öğren.',
      'PATH ortam değişkeni dersi yenilendi.',
      'Yenilenen derslere yeni çizimler ve sorular eklendi.',
    ],
  },
  {
    no: '1.66',
    tarih: '2026-12-15',
    baslik: 'Güvenlik derslerinde net sınırlar',
    maddeler: [
      'Lityum pil dersi yenilendi: duman çıkaran ya da alev alan pile dokunulmaz, alan boşaltılıp yardım çağrılır; ısınan ya da şişen pil yalnız güvenliyse koruyucuyla taşınır.',
      'Şebeke gerilimi ve multimetre derslerinde canlı ölçümün koşulları açıkça yazıldı: mentorun yanında olmak tek başına yetmez, eğitim, iş yerinin yetkisi ve yazılı prosedür de gerekir.',
      'Gizlilik dersi düzeltildi: yerel model kullanmak verinin dışarı hiç çıkmayacağı anlamına gelmez; bu, uygulamanın ayarlarına bağlıdır.',
      'Kod içeren sorularda satırlar ve girintiler artık doğru görünüyor; derleyici ve bilişsel yanılgılar dersleri de yenilendi.',
    ],
  },
  {
    no: '1.65',
    tarih: '2026-12-15',
    baslik: '260 ders yeniden yazıldı',
    maddeler: [
      '260 ders daha sade bir dille baştan yazıldı; çoğuna konuyu gösteren yeni çizimler eklendi.',
      'Bu derslerin testleri de yenilendi: sorular yeni dersle uyumlu, her biri bağımsız bir denetimden geçti.',
      'Derslerin sonundaki ödev ve uygulama görevleri kaldırıldı; dersler bilgi ve düşünce deneyleriyle ilerliyor.',
      'Geçtiğin dersler ve ilerlemen olduğu gibi duruyor; yenilenen bir derse girdiğinde yeni hâlini görürsün.',
    ],
  },
  {
    no: '1.55',
    tarih: '2026-12-14',
    baslik: 'Açıklamadaki cevap istenen basamakla',
    maddeler: [
      'Sayı sorularının açıklamasında cevap artık sorunun istediği basamakla yazılıyor (2,12132034356 yerine 2,12).',
    ],
  },
  {
    no: '1.54',
    tarih: '2026-12-14',
    baslik: 'Sayı sorularında açıklama senin sayılarınla',
    maddeler: [
      'Sayıları her denemede değişen sorularda açıklama artık senin gördüğün sayılarla yazılıyor; örnek sayılarla yazılmışsa bu açıkça belirtiliyor.',
      'Yanlış bir yolun da doğru sayıyı verdiği ya da iki farklı hatanın aynı sayıya çıktığı değerler artık sorulmuyor; yanlış cevapta gösterilen neden yaptığın hatayla eşleşiyor.',
      'Birkaç sorudaki kaynak işaretleri temizlendi; marj dersinin hatırlatma kutusu düzeltildi.',
    ],
  },
  {
    no: '1.53',
    tarih: '2026-12-14',
    baslik: 'PETG dersine güneş, su ve mutfak',
    maddeler: [
      'PETG dersinde yeni bölüm: dış mekânda kullanım, makaranın nem çekmesi ve basılmış parçanın neden yemek kabı olmadığı; testte bu yönleri soran iki yeni soru var.',
      'PoE dersinin güvenlik notu netleşti: kartı yakan gerilimi sormadan basan pasif enjektördür.',
    ],
  },
  {
    no: '1.52',
    tarih: '2026-12-14',
    baslik: 'Tekrar önce hatalarını soruyor',
    maddeler: [
      'Bugünün tekrarı önce yanlış yaptığın soruları getiriyor; doğru cevaplayınca o hata kapanıyor. Sayılar her seferinde değişiyor, ezber işe yaramıyor.',
      'Vadesi gelmemiş derslerdeki hatalardan da günde en çok iki soru geliyor; bugün yaptığın hata bugün sorulmuyor.',
      '25 dersin testinde aynı bilgiyi tekrar tekrar soran sorular değişti: PLA, PETG, NFC, ADC, PCIe, MOSFET ve diğerleri artık konunun farklı yönlerini soruyor.',
    ],
  },
  {
    no: '1.51',
    tarih: '2026-12-14',
    baslik: 'Sayı cevapları ve küçük düzeltmeler',
    maddeler: [
      'Sayı sorularında "1.500" gibi binlik noktalı cevap artık doğru okunuyor; kutunun yanındaki ± düğmesiyle eksi işareti de yazılabiliyor.',
      'Aramada â, î, û harfli konular bulunuyor ("rüzgar türbini" gibi); Ürün ve girişimcilik konuları bulutta kendi renginde.',
      'Telefonda uygulamadan çıkınca okuma süren kaybolmuyor; bağlantı kısa süre kesilince sonuçların kaydı kaybolmuyor.',
      'İnternetsizken "Verilerimi indir" cihazdaki kayıtları veriyor; aynı şifreyi yeniden girince doğru uyarı çıkıyor.',
    ],
  },
  {
    no: '1.5',
    tarih: '2026-12-14',
    baslik: 'İkinci seviyeye 32 yeni ders',
    maddeler: [
      'İkinci seviyeden 32 yeni ders ve testleri: konnektör türleri, Ethernet kablosu ve PoE, ağ katmanları, PCIe ve SSD seçimi, bellek türleri, CNC ve G-code, asitle aşındırma ve maske aktarma.',
      'Kondansatör ve pil kimyaları, Shore sertliği, yapıştırıcı seçimi, RMS değer, karakter kodlama, KVKK, RAG; SWOT, Scrum, Kanban, birim maliyet ve fikri mülkiyet dersleri de açıldı.',
    ],
  },
  {
    no: '1.4',
    tarih: '2026-12-10',
    baslik: 'İnternetsiz kullanım',
    maddeler: [
      'Siteyi internet varken bir kez açıp giriş yapman yeter; alt şeritte "internetsiz açılır" yazınca dersler ve testler internet olmadan da açılır.',
      'İnternetsizken çözdüğün testler ve okuduğun dersler bu cihazda saklanır; bağlantı gelince kendiliğinden gönderilir.',
      'Yeni dersler ve düzeltmeler bağlantı gelince kendiliğinden iner; çıkan "Yenile" düğmesine basman yeter.',
      'Alt şeritteki "internetsiz" yazısına dokun: telefonun hazır mı, ne yapman gerektiğini adım adım görürsün; siteyi telefonuna da kurabilirsin.',
    ],
  },
  {
    no: '1.31',
    tarih: '2026-12-06',
    baslik: 'Birinci seviye tamam',
    maddeler: [
      'Birinci seviyenin son 6 dersi ve testleri: yenilenebilir ve yenilenemez enerji kaynakları, ses seviyeleri, algılanan ses yüksekliği, sesin yayılımı, soğurma ve yalıtım.',
      'Şebeke, verim, LED ve desibel derslerinin dili sadeleştirildi; bazı bilgiler ve test şıkları düzeltildi.',
    ],
  },
  {
    no: '1.3',
    tarih: '2026-12-06',
    baslik: 'Birinci seviyeye 61 yeni ders',
    maddeler: [
      'Girişimcilik (MVP, müşteriyle konuşma, kur-ölç-öğren), akıl yürütme (olasılık, Bayes, düşünme tuzakları), malzeme ve kimya, enerji, ses ve kablosuz temelleri dersleri ve testleri açıldı.',
    ],
  },
  {
    no: '1.23',
    tarih: '2026-12-06',
    baslik: 'Bütün konular öğrenme yolunda',
    maddeler: [
      'Sonradan eklenen konular da artık seviyelere dağıldı: girişimcilik, akıl yürütme, malzeme ve kimya, enerji ve ısı, ses ve akustik.',
      'Birinci seviyeye 67 yeni konu girdi; dersleri yazılıyor.',
    ],
  },
  {
    no: '1.22',
    tarih: '2026-12-06',
    baslik: 'Temel dersler elden geçti',
    maddeler: [
      'Temel seviyedeki 89 dersin dili sadeleştirildi: cümleler ilk okumada anlaşılacak biçimde yeniden yazıldı.',
      'Kaynağı kontrol edilen bilgiler düzeltildi; inandırıcı olmayan ya da iki doğrusu olan test şıkları değiştirildi.',
    ],
  },
  {
    no: '1.21',
    tarih: '2026-12-06',
    baslik: 'Yeni başlık: Ürün ve girişimcilik',
    maddeler: [
      'Bilgi haritasına 23 konuluk yeni bir başlık geldi: MVP ve kavram kanıtı, müşteriden doğru geri bildirim, maliyet ve fiyat, SWOT, Scrum ve Kanban, fikre âşık olmadan karar verme. Dersleri yazılıyor.',
    ],
  },
  {
    no: '1.2',
    tarih: '2026-12-06',
    baslik: 'İkinci seviyeden 57 ders',
    maddeler: [
      'Öğrenme yolunun ikinci seviyesinden 57 yeni ders ve testleri: osiloskop, gerilim bölücü, MOSFET, KiCad ve EasyEDA, pointer, Git dalları ve daha fazlası.',
      'Daha önce açılan 48 dersin dili sadeleştirildi; bazı bilgi hataları ve test soruları düzeltildi.',
    ],
  },
  {
    no: '1.11',
    tarih: '2026-12-05',
    baslik: 'Daha adil sorular',
    maddeler: [
      'Kırka yakın test sorusunda cevabı ele veren ya da iki doğru şıkkı olan seçenekler düzeltildi.',
    ],
  },
  {
    no: '1.1',
    tarih: '2026-12-05',
    baslik: 'Bugünün tekrarı',
    maddeler: [
      'Geçtiğin dersler 1 gün, 1 hafta ve 1 ay sonra kısa bir tekrara düşer: ana ekrandaki "Bugünün tekrarı" kartında en çok 5 soru.',
      'Derslerdeki çizimler telefon ekranına göre yeniden çizildi; yazılar artık rahat okunuyor.',
      'Fotoğrafı bekleyen sorular artık çizimle soruluyor.',
    ],
  },
  {
    no: '1.02',
    tarih: '2026-12-05',
    baslik: 'Pratik görevini işaretle',
    maddeler: [
      'Pratik görevin sonunda "Görevi yaptım" düğmesi: yaptığını işaretle, istersen bir satır not bırak.',
      'Testlerde doğru cevap artık şıkların uzunluğundan belli olmuyor; aynı fikri ölçen sorular art arda gelmiyor.',
    ],
  },
  {
    no: '1.01',
    tarih: '2026-12-05',
    baslik: 'Daha anlaşılır Türkçe',
    maddeler: [
      'Temel derslerin ve soruların dili baştan sona elden geçti; bazı bilgi hataları düzeltildi.',
      'Konu panelinde daha açık başlıklar: Önce bunları öğren, Bundan sonra, Konunun devamı, İlgili konular.',
      'Yeni ders: lehim alaşımı ve flux. Öğrenme yolu artık ortak dil dersleriyle başlıyor.',
    ],
  },
  {
    no: '1.0',
    tarih: '2026-12-05',
    baslik: 'Rise 1. seviye tamam',
    maddeler: [
      'Rise paketinin 1. seviyesindeki bütün derslerin içeriği ve soruları hazır.',
      'Sıradaki ders kartı geniş ekranda sağ altta küçük duruyor; bulut ekranın ortasında, üst şerit ile kartın arasında açılıyor.',
      'Ders sayfası artık yana kaymıyor; görsele dokununca büyüyor, iki parmakla yakınlaşıp kaydırılabiliyor.',
      'Telefonda yumuşak sayfa geçişleri, sabit ders başlığı ve panel düğmeleri; yarıda bırakılan test için onay sorusu.',
    ],
  },
  {
    no: '0.9',
    tarih: '2026-12-05',
    baslik: 'Akıl yürütme ve arıza bulma',
    maddeler: [
      'Yeni alan: olasılık ve Bayes, korelasyon ile nedensellik, küçük örneklemin tuzakları, kontrol grubu ve deney tasarımı.',
      'Hızlı ve yavaş düşünme, sık düşünme tuzakları, gözlemi yorumdan ayırma, bir iddiayı doğrulama.',
      'Arıza bulma: elektronik kartta hangi sırayla bakılır, kodda hata nasıl daraltılır, ara sıra olan arıza nasıl yakalanır.',
      'Ölçüm ve insan hataları, kontrol listesi ve hata önleyici tasarım; tekniker, mühendis ve mimar bakışı.',
    ],
  },
  {
    no: '0.8',
    tarih: '2026-12-05',
    baslik: 'Üç yeni alan',
    maddeler: [
      'Elektronik malzemeleri ve kimya: yarı iletkenler, GaN ve SiC, LED, kondansatör ve direnç yapısı, kontak kaplamaları, korozyon, ark, sıvı metaller.',
      'Enerji dönüşümü ve ısı: verim, yenilenebilir ve yenilenemez kaynaklar, depolama, soğutucu, ısı borusu, termal macun ve sıvı soğutma.',
      'Ses ve akustik: mikrofon türleri, yükselteçler, uğultu ve toprak döngüsü, ses için desibel, oda akustiği.',
      'Yeni konular: işlemcinin iç yapısı ve SoC, sinyal üreteci, laboratuvar aletleri haritası, yüksek gerilimde yalıtım mesafesi.',
    ],
  },
  {
    no: '0.7',
    tarih: '2026-12-05',
    baslik: 'Kayıt güvencesi ve hata bildirimi',
    maddeler: [
      'Bağlantın koparsa test sonucun kaybolmaz; bağlantı gelince kendiliğinden kaydedilir.',
      'Ders sonunda ve her sorunun açıklamasında "Hata bildir": gördüğün yanlışı birkaç kelimeyle yaz.',
      'Profilde verilerini indirebilir, istersen hesabını ve bütün kayıtlarını silebilirsin.',
      'Şifreni unutursan yöneticin sana geçici şifre verir.',
    ],
  },
  {
    no: '0.6',
    tarih: '2026-12-05',
    baslik: 'Profil',
    maddeler: [
      'Kullanıcı adına dokun, profilin açılsın: kaldığın ders ve sıradaki adım tek yerde.',
      'Tamamladığın dersler, doğru cevap oranın, okuma süren ve kaç gündür aralıksız çalıştığın.',
      'Geçmişin gün gün: hangi dersi okudun, hangi testi çözdün, kaç aldın.',
      'Geçemediğin testler bir listede; şifreni de buradan değiştirirsin.',
    ],
  },
  {
    no: '0.5',
    tarih: '2026-12-05',
    baslik: 'Yeni ad: Mühendis Bilgi Ağı',
    maddeler: [
      'Site yeni adıyla: Mühendis Bilgi Ağı. Buradaki her ders mühendisin işinden çıkar.',
      'Rise seviyeleri yeni adlarıyla: Ortak dil, Genç mühendis, Mühendis, Kıdemli mühendis.',
    ],
  },
  {
    no: '0.4',
    tarih: '2026-12-05',
    baslik: 'Öğrenme yolu',
    maddeler: [
      'Nereden başlayacağın belli: sıradaki dersin ana ekranda seni bekliyor.',
      'Yol sayfası bütün dersleri sırasıyla gösterir; nerede olduğunu bir bakışta görürsün.',
      'Tamamladığın dersler bulutta kendi renginde parlar, listelerde tik alır.',
      'Testi geçince tek dokunuşla sıradaki derse geçersin.',
    ],
  },
  {
    no: '0.3',
    tarih: '2026-12-05',
    baslik: 'Telefonda rahat kullanım',
    maddeler: [
      'Telefon için yeni düzen: Keşfet menüsü, tam ekran arama, alttan açılan ders kartı.',
      'Bulutta bir konuya dokununca önce ne olduğunu görürsün; ikinci dokunuş açar.',
      'Dersler yeni bir anlatımla yazılıyor: gerçek bir durumla başlar, örnekle ilerler, sıradaki derse bağlanır.',
    ],
  },
  {
    no: '0.2',
    tarih: '2026-12-04',
    baslik: 'Hesap ve ilerleme',
    maddeler: [
      'Davet koduyla hesap açılır; ilerlemen hesabına kaydedilir ve her cihazda seninle gelir.',
      'Hazır dersler tek listede: yazılmış bütün dersleri bir tıkla görürsün.',
    ],
  },
  {
    no: '0.1',
    tarih: '2026-12-04',
    baslik: 'İlk sürüm',
    maddeler: [
      'Bilgi bulutu: bütün konular ve aralarındaki bağlar tek bir haritada.',
      'Her konuda bir ders ve bir test; testi yüzde 80 ile geçince konu tamamlanır.',
      'Rise seviyeleri: ortak dilden kıdemli mühendisliğe uzanan dört basamak.',
    ],
  },
];
