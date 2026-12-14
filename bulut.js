'use strict';

const METIN = {
  baslik: 'Mühendis Bilgi Ağı',
  surumDugme: no => `sürüm ${no} · yenilikler`,
  yenilikler: 'Yenilikler',
  yenilikKapat: 'Yenilikleri kapat',
  surumBaslik: (no, tarih, baslik) => `${no} · ${tarih} · ${baslik}`,
  yolDugme: 'Yol',
  yolMenu: 'Öğrenme yolu',
  yolBaslik: 'Öğrenme yolu',
  yolOzet: (seviye, g, n) => `${seviye} — ${g}/${n} ders tamamlandı`,
  yolSiradaki: '▶ sıradaki',
  yolHazirlaniyor: 'hazırlanıyor',
  yolGor: 'Yolu gör',
  buradanBasla: 'Buradan başla',
  siradakiDers: 'Sıradaki ders',
  siradakiBilgi: (paket, seviye, g, n) => `${paket} · ${seviye} · ${g}/${n} ders`,
  hepsiBitti: 'Hazır dersleri bitirdin; yenileri yazılıyor.',
  siradakiDugme: ad => `Sıradaki ders: ${ad}`,
  dersTamamlandi: '✓ Ders tamamlandı',
  tekrarBaslik: 'Bugünün tekrarı',
  tekrarBilgi: (n, m) => `${n} konu · ${m} soru`,
  tekrarDers: ad => `Ders: ${ad}`,
  tekrarPuan: (n, d) => `${n} sorudan ${d} doğru`,
  tekrarYanlislar: 'Takıldığın konular',
  tekrarYarin: 'yarın yeniden sorulacak',
  tekrarHepsi: 'Hepsini hatırladın. Bu konular daha uzun bir aradan sonra yeniden gelecek.',
  profilBaslik: 'Profil',
  profilKim: (rol, tarih) => `${rol}${tarih ? ` · ${tarih} tarihinden beri` : ''}`,
  rol: { yonetici: 'Yönetici', ogrenci: 'Öğrenci' },
  kart: { tamam: 'tamamlanan ders', deneme: 'test denemesi', oran: 'doğru cevap oranı', acilan: 'açılan ders', okuma: 'okuma süresi', gun: 'çalışılan gün', seri: 'günlük seri' },
  kaldigin: 'Kaldığın yer',
  kaldiginYok: 'Henüz ders açmadın.',
  dersDurum: { gecti: '✓ tamamlandı', gecmedi: (d, t) => `son test ${d}/${t}, geçilmedi`, yok: 'testi henüz çözülmedi', soruYok: 'testi hazırlanıyor' },
  derseDon: 'Derse dön',
  testeGec: 'Teste geç',
  basla: 'Başla',
  sonIkiHafta: 'Son 14 gün',
  gunOlay: (g, n) => `${g}: ${n} kayıt`,
  seviyeler: 'Rise seviyeleri',
  alanlar: 'Alanlara göre',
  alanOzet: (g, n) => `${g}/${n}`,
  yenidenDene: 'Yeniden dene',
  yenidenYok: 'Geçemediğin test yok.',
  gecmis: 'Geçmiş',
  gecmisYok: 'Henüz kayıt yok. Bir ders aç ya da test çöz; burada görünür.',
  olayTest: (d, t, g) => `test ${d}/${t} · ${g ? 'geçti' : 'geçmedi'}`,
  olayDers: sure => `ders okundu · ${sure}`,
  dahaFazla: 'Daha fazla göster',
  bugun: 'Bugün',
  dun: 'Dün',
  okumaYerel: 'Ders okuma kayıtların şimdilik yalnız bu tarayıcıda tutuluyor.',
  hesapBolum: 'Hesap',
  sifreYeni: 'Yeni şifre',
  sifreTekrar: 'Yeni şifre (tekrar)',
  sifreDegistir: 'Şifreyi değiştir',
  sifreKisa: 'Şifre en az 8 karakter olmalı.',
  sifreEslesmez: 'İki şifre aynı değil.',
  sifreTamam: 'Şifren değişti.',
  araEtiket: 'Konu ara',
  araYer: 'Ara: konu adı ya da terim',
  sonucYok: 'Eşleşen konu yok',
  gruplar: 'Gruplar',
  hazirDugme: n => (matchMedia('(max-width: 760px)').matches ? `Dersler (${n})` : `Hazır dersler (${n})`),
  dersVar: 'ders',
  seviyeIlk: (n, sa) => `${n} konu · ${sa} sa`,
  seviyeEk: (n, sa) => `+${n} konu · +${sa} sa`,
  kapat: 'Paneli kapat',
  onceBunlar: 'Önce bunları öğren',
  bunuAcar: 'Bundan sonra',
  derinles: 'Konunun devamı',
  iliskili: 'İlgili konular',
  karistirilan: 'Sık karıştırılanlar',
  testeBasla: 'Teste başla',
  dersiAc: 'Dersi aç',
  icerikHazirlaniyor: 'İçerik hazırlanıyor',
  testHazirlaniyor: 'Test hazırlanıyor',
  icerikDurumu: { taslak: 'taslak', incelemede: 'incelemede' },
  taslakNot: 'Taslak içerik: henüz mühendis onayından geçmedi; hata görürsen bildir.',
  gecildi: (d, t) => `✓ Tamamlandı · ${d}/${t}`,
  sonDeneme: (d, t) => `Son deneme ${d}/${t} · geçmek için %80`,
  gecilen: n => `${n} ders tamamlandı`,
  sayfaKapat: 'Kapat ve buluta dön (Esc)',
  testCikis: 'Test yarıda kalacak, cevapların kaydedilmeyecek. Çıkmak istiyor musun?',
  gorselBuyut: 'Görseli büyüt',
  gorselKapat: 'Görseli kapat',
  yukleniyor: 'Yükleniyor…',
  icerikYuklenemedi: 'İçerik yüklenemedi. Bağlantını kontrol edip yeniden dene.',
  yenidenYukle: 'Yeniden dene',
  bildir: 'Hata bildir',
  bildirSoru: 'Bu soruda hata bildir',
  bildirYer: 'Ne yanlış? (ör. cevap anahtarı hatalı, cümle anlaşılmıyor, görsel eksik)',
  bildirGonder: 'Gönder',
  bildirVazgec: 'Vazgeç',
  bildirKisa: 'Birkaç kelimeyle ne gördüğünü yaz.',
  bildirTamam: 'Teşekkürler, bildirimin iletildi.',
  bildirHesapsiz: 'Bildirim için giriş yapmalısın.',
  gorevYaptim: 'Görevi yaptım',
  gorevNotYer: 'İstersen bir satır not: ne yaptın, ne gördün?',
  gorevTamam: (tarih, not) => `Görevi ${tarih} tarihinde yaptın.${not ? ` Notun: ${not}` : ''}`,
  bekleyen: n => `${n} kayıt gönderilemedi; bağlantı gelince kendiliğinden gider.`,
  simdiDene: 'Şimdi dene',
  // İnternetsiz kullanım bölümü (#internetsiz). {menu} ve {paylas} satır içinde simgeye döner.
  internetsiz: {
    baslik: 'İnternetsiz kullanım',
    alt: {
      hazir: 'internetsiz açılır',
      iniyor: (b, t) => `dersler iniyor: ${b} / ${t}`,
      yarida: 'dersler yarıda kaldı',
      yok: 'internetsiz: bu tarayıcıda yok',
      bekle: 'internetsiz: hazırlanıyor',
    },
    hazir: 'Hazırsın: internet olmadan kullanabilirsin',
    degil: 'Henüz hazır değil',
    adim: {
      uygulamaIci: 'Sağ üstteki **⋮** ya da **···** menüsünden **Tarayıcıda aç**’a dokun; uygulamanın içinde indirilenler kalmaz.',
      tarayici: { android: 'Siteyi **Chrome** ile aç.', ios: 'Siteyi **Safari** ile aç.', masaustu: 'Siteyi **Chrome** ya da **Edge** ile aç.' },
      giris: 'İnternet varken giriş yap.',
      girisDugme: 'Giriş yap',
      iniyor: (b, t) => `Dersler iniyor: ${b} / ${t}. Sayfayı kapatma.`,
      basliyor: 'Dersler inmeye başladı. Sayfayı kapatma.',
      internetYok: 'İnternet varken bu sayfayı aç; dersler o zaman iner.',
      yarida: 'Dersler inerken bağlantı koptu.',
      yenidenDene: 'Yeniden dene',
      anaEkran: 'Siteyi ana ekrana ekle: aşağıdaki adımları izle.',
      bekleyen: n => `${n} kaydın internet gelince gönderilir.`,
      gonder: 'Şimdi gönder',
      kur: 'İstersen siteyi telefonuna kur; simgesinden tek dokunuşla açılır.',
      kurDugme: 'Telefona kur',
    },
    durum: {
      indi: 'Dersler bu cihaza indi',
      inmedi: 'Dersler henüz inmedi',
      iniyor: (b, t) => `Dersler iniyor: ${b} / ${t}`,
      yarida: 'Dersler yarıda kaldı',
      giris: 'Bu cihazda giriş yaptın',
      girisYok: 'Bu cihazda giriş yapmadın',
      bekleyenYok: 'Gönderilmeyi bekleyen kaydın yok',
      bekleyen: n => `${n} kaydın gönderilmeyi bekliyor`,
      internet: 'Şu an internet var',
      internetYok: 'Şu an internet yok; dersler ve testler yine açılır',
      kalici: 'Tarayıcı indirilen dersleri silmeyecek',
      kaliciDegil: 'Tarayıcı yer açmak için indirilen dersleri silebilir',
      yer: mb => `Bu site cihazda ${mb} MB yer kullanıyor`,
    },
    tamam: 'Tamam: ',
    eksik: 'Eksik: ',
    ayrinti: 'Ayrıntı',
    buCihaz: ad => `Bu cihazda: ${ad}`,
    baskaCihaz: 'Başka cihaz',
    cihazAd: { android: 'Android telefon', ios: 'iPhone ve iPad', masaustu: 'Bilgisayar' },
    adimlar: {
      android: [
        'Siteyi **Chrome** ile aç ve giriş yap.',
        'Bu bölümde **Hazırsın** yazana dek sayfayı kapatma.',
        'Sağ üstteki {menu} menüsünden **Ana ekrana ekle**’ye ya da **Uygulamayı yükle**’ye dokun.',
        'Siteyi bundan sonra ana ekrandaki simgeden aç.',
      ],
      ios: [
        'Siteyi **Safari** ile aç.',
        'Alttaki {paylas} düğmesine, sonra **Ana Ekrana Ekle**’ye dokun.',
        'Siteyi ana ekrandaki simgeden aç ve giriş yap.',
        '**Hazırsın** yazısını orada bekle; Safari’deki giriş ana ekrandakine geçmez.',
      ],
      masaustu: [
        'Siteyi **Chrome** ya da **Edge** ile normal pencerede aç.',
        'Giriş yap.',
        'Bu bölümde **Hazırsın** yazana dek sayfayı kapatma.',
      ],
    },
    iosNot: 'Ana ekrana eklemezsen Safari, 7 gün açmadığın sitenin indirdiklerini silebilir.',
    menuEtiket: 'üç nokta menüsü',
    paylasEtiket: 'Paylaş',
    kurallarBaslik: 'Her cihazda',
    kurallar: [
      'Hep aynı cihazı ve aynı tarayıcıyı kullan.',
      'Gizli sekme kullanma; kapatınca indirilenler silinir.',
      'Tarayıcı geçmişini silersen gönderilmemiş testlerin de silinir.',
      'İnternet yokken **Çıkış** yapma; yeniden giriş internet ister.',
      'Haftada en az bir kez internet varken aç; çözdüklerin gider, yeni dersler iner.',
    ],
    guncelle: 'Güncelleme ara',
    guncelleSonuc: { yeni: 'Yeni sürüm iniyor; bitince altta haber verilir.', yok: 'En yeni sürüm sende.', ag: 'Sunucuya ulaşılamadı; internet gelince yeniden dene.' },
    gonderiliyor: 'Gönderiliyor…',
    gonderSonuc: { tamam: 'Hepsi gönderildi.', bekliyor: n => `${n} kayıt gönderilemedi; internet gelince kendiliğinden gider.` },
  },
  guncelleme: 'Yeni sürüm indi. Yenileyince açılır.',
  yenile: 'Yenile',
  seriAna: n => `${n} günlük seri`,
  verilerBolum: 'Verilerin',
  verilerAciklama: 'Test denemelerin, ders okuma kayıtların ve hesap bilgilerin.',
  aydinlatma: 'Aydınlatma metni',
  verileriIndir: 'Verilerimi indir (JSON)',
  hesapSil: 'Hesabımı ve verilerimi sil',
  hesapSilOnay: ad => `Silmek geri alınamaz. Onaylamak için kullanıcı adını yaz: ${ad}`,
  hesapSilDugme: 'Kalıcı olarak sil',
  hesapSilYanlis: 'Kullanıcı adı eşleşmedi.',
  gorev: 'Pratik görev',
  testBilgi: (n, g) => `${n} soru · ${g} doğru geçer · her cevaptan sonra açıklama gelir`,
  soruNo: (i, n) => `Soru ${i} / ${n}`,
  cevapla: 'Cevapla',
  bilmiyorum: 'Bilmiyorum',
  sonraki: 'Sonraki soru',
  sonucuGor: 'Sonucu gör',
  dogru: '✓ Doğru',
  yanlis: '✗ Yanlış',
  bilinmedi: 'Bilmiyorum',
  dogruCevap: 'Doğru cevap',
  seninCevabin: 'Senin cevabın',
  aciklama: 'Açıklama',
  aciklamaOrnek: 'Açıklama (aynı yol, başka sayılarla)',
  secimYap: 'Önce bir şık seç.',
  sayiGir: 'Bir sayı yaz (ör. 3,5).',
  cevabin: 'Cevabın',
  isaretDegistir: 'İşaret değiştir',
  yukari: m => `Yukarı taşı: ${m}`,
  asagi: m => `Aşağı taşı: ${m}`,
  tasindi: (m, n) => `${m}: ${n}. sıra`,
  siraIpucu: 'Maddeleri ↑ ve ↓ düğmeleriyle doğru sıraya koy, sonra Cevapla\'ya bas.',
  sonuc: 'Sonuç',
  gectin: 'Geçtin',
  gecemedin: 'Geçemedin',
  gecmeKurali: (g, t) => `Geçmek için ${t} sorudan en az ${g} doğru gerekir.`,
  yanlislar: 'Yanlış yaptığın sorular',
  hepsiDogru: 'Bütün soruları doğru cevapladın.',
  dersiYenidenAc: 'Dersi yeniden aç',
  bulutaDon: 'Buluta dön',
  sayac: (d, a, b) => `${d} konu · ${a} alan · ${b} bağlantı`,
  dokunIpucu: 'Açmak için tekrar dokun',
  ipucu: 'Sürükle: döndür · Tekerlek: yakınlaş · Tıkla: incele · /: ara',
  ipucuDokun: 'Dokun: önizle · Tekrar dokun: aç · İki parmak: yakınlaş',
  ara: 'Ara',
  araKapat: 'Aramayı kapat',
  menu: 'Keşfet',
  menuKapat: 'Menüyü kapat',
  hazirMenu: n => `Hazır dersler (${n})`,
  tutamac: 'Paneli büyüt ya da küçült',
  suzgecKaldir: ad => `${ad}: süzgeci kaldır`,
  webglYok: 'Tarayıcın 3B çizimi desteklemiyor.',
  yuklenemedi: '3B görünüm yüklenemedi; internet bağlantını kontrol et.',
  tur: { kavram: 'Kavram', beceri: 'Beceri', arac: 'Araç', gorev: 'Görev' },
  katman: { temel: 'temel', uygulayici: 'uygulayıcı', uzman: 'uzman' },
  guvenlik: { dikkat: 'Güvenlik: dikkat', gozetim: 'Güvenlik: gözetim altında' },
  sure: dk => (dk < 60 ? `${dk} dk` : `${Math.floor(dk / 60)} sa${dk % 60 ? ` ${dk % 60} dk` : ''}`),
};

// Tam sürüm sabit; three adresleri sayfadaki import map ile tek örneğe bağlanır.
const CDN = {
  grafik: 'https://cdn.jsdelivr.net/npm/3d-force-graph@1.80.3/+esm',
  three: 'https://cdn.jsdelivr.net/npm/three@0.187.0/+esm',
  bloom: 'https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/postprocessing/UnrealBloomPass.js/+esm',
  cikis: 'https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/postprocessing/OutputPass.js/+esm',
};

// Neon ama renk körlüğünde ayrışan altı ton; altın yalnız pakete ayrıldı.
const GRUP_RENK = {
  elektronik: '#3fd8ff',
  'gomulu-ve-sensor': '#52f5b0',
  yazilim: '#ff4fa6',
  'uretim-ve-mekanik': '#ff9440',
  'calisma-kulturu': '#dce8ff',
  'urun-ve-girisim': '#4d6bff',
};
const PAKET_RENK = '#ffc94a';
// Yalnız "tamamlandı" anlamına gelir; başka hiçbir şey bu rengi kullanmaz (bulut.css --gecti ile aynı).
const GECTI_RENK = '#b48cff';
const ZEMIN = '#03060f';
const KENAR_RENK = { on_kosul: '#cfe6ff', devami: '#52f5b0', iliskili: '#7f9cc4', karistirilir: '#ff7a6b', kapsar: '#9fb8ff' };
const SOLUK_KENAR = '#8fb4ff';

const V = window.VERI;
for (const g of V.gruplar) console.assert(GRUP_RENK[g.id], 'GRUP_RENK eksik:', g.id); // renksiz grup başka düğümün rengini alır
const param = new URLSearchParams(location.search);
const SABIT = param.has('sabit') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const UCUS_MS = SABIT ? 0 : 1100;
const $ = id => document.getElementById(id);
// bulut.css'teki (max-width: 760px) ile aynı eşik: telefon yerleşimi.
const dar = () => innerWidth <= 760;

// ---------- veri hazırlığı ----------
const alanByKod = new Map(V.alanlar.map(a => [a.kod, a]));
const dugumById = new Map(V.dugumler.map(d => [d.id, d]));
for (const d of V.dugumler) {
  d.grup = alanByKod.get(d.alan).grup;
  d.uzaklik = Math.hypot(d.x, d.y, d.z);
  d.liste = { onceBunlar: [], bunuAcar: [], derinles: [], iliskili: [], karistirilan: [] };
  d.komsular = new Set([d]);
}
const LISTE_TUR = { on_kosul: ['bunuAcar', 'onceBunlar'], devami: ['derinles', null], iliskili: ['iliskili', 'iliskili'], karistirilir: ['karistirilan', 'karistirilan'] };
const baglar = V.kenarlar.map(([tur, a, b]) => {
  const da = dugumById.get(a), db = dugumById.get(b);
  da.komsular.add(db); db.komsular.add(da);
  const [ileri, geri] = LISTE_TUR[tur] || [];
  if (ileri) da.liste[ileri].push(db);
  if (geri) db.liste[geri].push(da);
  return { tur, source: a, target: b };
});
// Ön koşul ya da devam olarak zaten listelenen düğüm "İlgili konular"da tekrar etmez.
for (const d of V.dugumler) {
  const yakin = new Set([...d.liste.onceBunlar, ...d.liste.bunuAcar, ...d.liste.derinles]);
  d.liste.iliskili = d.liste.iliskili.filter(x => !yakin.has(x));
}
const paket = V.paketler[0];
// Öğrenme yolu: Rise seviyeleri sırasıyla, seviye içinde ön koşul sırasıyla (web/yol.js).
const YOL = paket ? Yol.sirala(paket.seviyeler, V.kenarlar.filter(k => k[0] === 'on_kosul').map(k => [k[1], k[2]])) : [];

// ---------- durum ----------
const durum = { hover: null, secili: null, suzgec: null };
let kayitlar = Ilerleme.oku(); // ilerlemeEsle günceller
const gecti = d => !!(kayitlar[d.id] && kayitlar[d.id].gecti);
const siradaki = () => Yol.siradaki(YOL, kayitlar, dugumById);
const odak = () => durum.hover || durum.secili;
// Dokunmatikte üzerine gelme yok: ilk dokunuş önizler (durum.hover + yakınlaşma), ikinci dokunuş açar.
let sonTur = 'mouse';
window.addEventListener('pointerdown', o => { sonTur = o.pointerType; }, true);
const dokunmatik = () => sonTur !== 'mouse';

function suzgecKur(tur, id) {
  if (durum.suzgec && durum.suzgec.tur === tur && durum.suzgec.id === id) { durum.suzgec = null; return; }
  let kume;
  if (tur === 'grup') kume = new Set(V.dugumler.filter(d => d.grup === id).map(d => d.id));
  if (tur === 'alan') kume = new Set(V.dugumler.filter(d => d.alan === id).map(d => d.id));
  if (tur === 'hazir') kume = new Set(V.dugumler.filter(d => d.icerik).map(d => d.id));
  if (tur === 'paket' && paket) {
    const i = paket.seviyeler.findIndex(s => s.id === id);
    if (i < 0) return;
    kume = new Set(paket.seviyeler.slice(0, i + 1).flatMap(s => s.dugumler));
  }
  if (!kume || !kume.size) return;
  durum.suzgec = { tur, id, kume };
}
const pakette = d => !!durum.suzgec && durum.suzgec.tur === 'paket' && durum.suzgec.kume.has(d.id);

// Düğümün hedef görünümü: renk, parlaklık (0–1), ölçek.
function hedef(d) {
  const f = odak();
  let p = 0.9;
  if (f) p = f.komsular.has(d) || d === durum.secili ? 1 : 0.06;
  else if (durum.suzgec) p = durum.suzgec.kume.has(d.id) ? 1 : 0.07;
  let s = pakette(d) ? 1.2 : 1;
  if (gecti(d)) s *= 1.3; // tamamlanan düğüm uzaktan da seçilsin
  if (d === durum.hover) s *= 1.6;
  else if (d === durum.secili) s *= 1.4;
  return { renk: gecti(d) ? GECTI_RENK : pakette(d) ? PAKET_RENK : GRUP_RENK[d.grup], p, s };
}

const ucAd = l => [l.source.id ?? l.source, l.target.id ?? l.target];
function bagGorunur(l) {
  if (l.tur === 'on_kosul' || l.tur === 'devami') return true;
  const f = odak();
  return !!f && ucAd(l).includes(f.id);
}
function bagRenkAlfa(l) {
  const f = odak();
  const [a, b] = ucAd(l);
  if (f) return ucAd(l).includes(f.id) ? [KENAR_RENK[l.tur], 0.9] : [SOLUK_KENAR, 0.018];
  const s = durum.suzgec;
  if (s) {
    if (!(s.kume.has(a) && s.kume.has(b))) return [SOLUK_KENAR, 0.015];
    return s.tur === 'paket' ? [PAKET_RENK, 0.42] : [GRUP_RENK[dugumById.get(a).grup], 0.3];
  }
  return l.tur === 'devami' ? [KENAR_RENK.devami, 0.05] : [SOLUK_KENAR, 0.06];
}
function parcacik(l) {
  const [a, b] = ucAd(l);
  const s = durum.suzgec;
  if (s && s.tur === 'paket' && l.tur === 'on_kosul' && s.kume.has(a) && s.kume.has(b)) return 2;
  const f = odak();
  return f && (l.tur === 'on_kosul' || l.tur === 'devami') && (a === f.id || b === f.id) ? 1 : 0;
}

// ---------- arayüz metinleri ----------
document.querySelectorAll('[data-metin]').forEach(e => { e.textContent = METIN[e.dataset.metin]; });
$('yolDugme').textContent = METIN.yolDugme;
$('ara').placeholder = METIN.araYer;
if (matchMedia('(pointer: coarse)').matches) document.querySelector('.ipucu').textContent = METIN.ipucuDokun;
$('sayac').textContent = METIN.sayac(V.dugumler.length, V.alanlar.length, baglar.length);

// ---------- sahne ----------
let graph = null;
let THREE = null;
const KAMERA_UZAK = V.disR * 3.0;
// Dar (dikey) ekranda bulut sığsın diye kamera geri çekilir.
// Dar ekranda sıradaki ders şeridi görünürken bulut üst şerit ile şeridin arasındaki banda sığacak kadar uzaklaşır
// (geniş ekranda kart sağ altta küçük durur, banda girmez).
const acilis = (k = 1) => {
  // Giriş ekranı açıkken kart CSS ile gizli ve ölçülemez; yüksekliği yaklaşık alınır (şerit + sayaç).
  const bant = innerHeight - (!dar() || $('siradaki').hidden ? 0 : 120) - (!dar() || $('tekrar').hidden ? 0 : 80) - (dar() ? 56 : 68);
  const m = k * Math.max(1, 0.75 / (innerWidth / innerHeight)) * Math.max(1, (0.82 * innerHeight) / bant);
  return { x: KAMERA_UZAK * 0.55 * m, y: KAMERA_UZAK * 0.55 * m, z: KAMERA_UZAK * -0.63 * m };
};
// Sahne merkezi sol liste ile (panel açıksa) sağ panel arasındaki boşluğa kaydırılır.
const SAHNE_KAYMA = { kapali: -110, acik: 60 };
// Dikeyde merkez, üst şeridin altı ile alttaki örtünün (dar ekranda alttan açılan panel ya da sıradaki
// ders şeridi) üstü arasındaki boşluğun ortasına kayar; bulut iki şeridin arasında ortalı durur.
function kaydir() {
  if (!graph) return;
  const acik = document.body.classList.contains('panel-acik');
  const hedefX = dar() ? 0 : SAHNE_KAYMA[acik ? 'acik' : 'kapali'];
  const ust = dar() ? 56 : 68;
  // Kartlar dar ekranda alt alta: en üstteki görünür kartın üstü.
  const kartUst = Math.min(innerHeight + 8, ...[$('siradaki'), $('tekrar')].filter(k => k.getClientRects().length).map(k => k.getBoundingClientRect().top));
  const alt = dar() && acik ? panel.getBoundingClientRect().top : dar() ? kartUst - 8 : innerHeight;
  const k = graph.camera();
  // Kayma her karede hedefe yumuşakça yaklaşır: panel ya da kart açılıp kapanınca bulut zıplamaz.
  const yaklas = (simdi, hedef) => (simdi === undefined || Math.abs(hedef - simdi) < 0.5 ? hedef : simdi + (hedef - simdi) * 0.25);
  const x = yaklas(k.view?.enabled ? k.view.offsetX : undefined, hedefX);
  const y = yaklas(k.view?.enabled ? k.view.offsetY : undefined, Math.round(innerHeight / 2 - (ust + alt) / 2));
  // Kitaplık ilk güncellemede ve boyut değişiminde kaymayı silebiliyor; her karede denetlenir.
  if (k.view && k.view.enabled && k.view.offsetX === x && k.view.offsetY === y && k.view.fullWidth === innerWidth && k.view.fullHeight === innerHeight) return;
  k.setViewOffset(innerWidth, innerHeight, x, y, innerWidth, innerHeight);
}
function webglVar() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

// Belirlenimci rastgele (yıldızlar ve zemin dokusu her açılışta aynı).
let tohum = 7;
const rastgele = () => ((tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0) / 2 ** 32);

function zeminDokusu() {
  const w = 1024, h = 640;
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d');
  g.fillStyle = ZEMIN;
  g.fillRect(0, 0, w, h);
  const leke = (x, y, r, renk) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, renk);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, w, h);
  };
  leke(w * 0.56, h * 0.5, w * 0.48, 'rgba(24, 48, 92, 0.55)');
  leke(w * 0.4, h * 0.36, w * 0.3, 'rgba(18, 96, 120, 0.12)');
  leke(w * 0.72, h * 0.7, w * 0.26, 'rgba(120, 70, 30, 0.06)');
  // Koyu degradede bant görünmesin diye hafif kumlama.
  const im = g.getImageData(0, 0, w, h);
  for (let i = 0; i < im.data.length; i += 4) {
    const n = (rastgele() - 0.5) * 3;
    im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function haleDokusu() {
  const n = 128;
  const c = Object.assign(document.createElement('canvas'), { width: n, height: n });
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  rg.addColorStop(0, 'rgba(255,255,255,1)');
  rg.addColorStop(0.18, 'rgba(255,255,255,0.55)');
  rg.addColorStop(0.45, 'rgba(255,255,255,0.14)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, n, n);
  return new THREE.CanvasTexture(c);
}

function yildizlar() {
  const N = 650;
  const konum = new Float32Array(N * 3);
  const renk = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = rastgele() * 2 - 1, a = rastgele() * Math.PI * 2, r = 900 + rastgele() * 1800;
    const k = Math.sqrt(1 - u * u);
    konum.set([Math.cos(a) * k * r, u * r, Math.sin(a) * k * r], i * 3);
    const p = 0.22 + rastgele() ** 3 * 0.4;
    renk.set([p * 0.8, p * 0.88, p], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(konum, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, fog: false, transparent: true, depthWrite: false }));
}

// Katman yörüngeleri: hafif eğimli, ışıklı ince halkalar.
const yorungeler = [];
function yorungeKur(sahne) {
  const egim = { temel: [0.22, 0.4], uygulayici: [-0.14, 1.6], uzman: [0.3, 2.6] };
  for (const [katman, R] of Object.entries(V.katmanR)) {
    const pts = [];
    for (let i = 0; i < 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0)); }
    const halka = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: '#7fe6ff', transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
    const [x, z] = egim[katman] || [0, 0];
    halka.rotation.set(Math.PI / 2 + x, 0, z, 'ZXY');
    halka.updateMatrixWorld();
    sahne.add(halka);
    const el = document.createElement('div');
    el.className = 'yorunge-etiket';
    el.textContent = METIN.katman[katman];
    etiketKatmani.append(el);
    yorungeler.push({ halka, R, el });
  }
}

const bagMalzemeleri = new Map();
let bagCarpan = 1;
function bagMalzemesi(l) {
  const [renk, a] = bagRenkAlfa(l);
  const anahtar = `${renk}|${a}`;
  let m = bagMalzemeleri.get(anahtar);
  if (!m) {
    m = new THREE.LineBasicMaterial({ color: renk, transparent: true, opacity: a * bagCarpan, blending: THREE.AdditiveBlending, depthWrite: false });
    m.userData.a = a;
    bagMalzemeleri.set(anahtar, m);
  }
  return m;
}

let kivilcim = null;
function kivilcimKur() {
  const geo = new THREE.SphereGeometry(1.1, 8, 6);
  const mk = renk => ({ geometry: geo, material: new THREE.MeshBasicMaterial({ color: renk, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }) });
  kivilcim = { paket: mk('#fff1c4'), odak: mk('#e6fbff') };
}

let ortak = null;
function dugumNesnesi(d) {
  if (!ortak) {
    ortak = {
      kure: new THREE.SphereGeometry(1, 16, 12),
      gorunmez: new THREE.MeshBasicMaterial({ visible: false }),
      hale: haleDokusu(),
    };
  }
  const grup = new THREE.Group();
  const cekirdek = new THREE.Mesh(ortak.kure, new THREE.MeshBasicMaterial({ transparent: true }));
  cekirdek.scale.setScalar(d.r * 0.42);
  // Hale normal karışımlı: üst üste binen haleler beyaz lekeye dönüşmesin.
  const hale = new THREE.Sprite(new THREE.SpriteMaterial({ map: ortak.hale, transparent: true, depthWrite: false }));
  hale.scale.setScalar(d.r * 3.2);
  hale.raycast = () => {};
  const vurus = new THREE.Mesh(ortak.kure, ortak.gorunmez);
  vurus.scale.setScalar(d.r);
  grup.add(hale, cekirdek, vurus);
  const h = hedef(d);
  const g = { grup, cekirdek, hale, hedef: h, renk: new THREE.Color(h.renk), p: h.p, s: h.s, basla: 0, tau: 100, flas: false };
  if (!SABIT) {
    // Açılış: bulut merkezden dışa doğru yanarak belirir.
    g.p = 0; g.s = 0.2; g.flas = true; g.tau = 240;
    g.basla = performance.now() + 250 + (d.uzaklik / V.disR) * 1500;
  }
  d.__g = g;
  uygula(d, g);
  return grup;
}

const beyaz = { r: 1, g: 1, b: 1 };
function uygula(d, g) {
  g.cekirdek.material.color.copy(g.renk).lerp(beyaz, g.hedef.renk === PAKET_RENK || g.hedef.renk === GECTI_RENK ? 0.4 : 0.62);
  g.cekirdek.material.opacity = Math.min(1, g.p);
  g.hale.material.color.copy(g.renk);
  g.hale.material.opacity = Math.min(1, g.p) * 0.5;
  g.grup.scale.setScalar(g.s);
}

let oncekiKare = performance.now();
const hedefRenk = { c: null };
function dugumleriIlerlet(simdi) {
  const dt = Math.min(64, simdi - oncekiKare);
  oncekiKare = simdi;
  if (!THREE) return;
  hedefRenk.c ??= new THREE.Color();
  for (const d of V.dugumler) {
    const g = d.__g;
    if (!g || simdi < g.basla) continue;
    const h = g.hedef;
    if (g.flas) { g.flas = false; g.p = 1.4; g.s = h.s * 1.9; }
    if (g.bitti) continue;
    const k = 1 - Math.exp(-dt / g.tau);
    g.p += (h.p - g.p) * k;
    g.s += (h.s - g.s) * k;
    g.renk.lerp(hedefRenk.c.set(h.renk), k);
    if (Math.abs(g.p - h.p) + Math.abs(g.s - h.s) < 0.003) {
      g.p = h.p; g.s = h.s; g.renk.copy(hedefRenk.c); g.bitti = true;
    }
    uygula(d, g);
  }
}

async function sahneKur() {
  if (!webglVar()) { $('webglYok').hidden = false; return; }
  let kitap;
  try {
    kitap = await Promise.all([import(CDN.grafik), import(CDN.three), import(CDN.bloom), import(CDN.cikis)]);
  } catch (hata) {
    console.error(hata);
    $('webglYok').textContent = METIN.yuklenemedi;
    $('webglYok').hidden = false;
    return;
  }
  globalThis.Cevrimdisi?.isit(); // 3B kitaplıkları indi: internetsiz açılış için önbelleğe girsin
  const [{ default: ForceGraph3D }, three, { UnrealBloomPass }, { OutputPass }] = kitap;
  let isaretciOynadi = false;
  $('sahne').addEventListener('pointermove', () => { isaretciOynadi = true; }, { once: true });
  // Sürükleme (basılıyken 4 px'ten fazla hareket) boyunca üzerine gelme yok sayılır; bırakınca son durum uygulanır.
  let basili = null, surukleniyor = false, sonHover = null;
  $('sahne').addEventListener('pointerdown', o => { basili = { x: o.clientX, y: o.clientY }; });
  window.addEventListener('pointermove', o => {
    if (!basili || surukleniyor || Math.hypot(o.clientX - basili.x, o.clientY - basili.y) < 4) return;
    surukleniyor = true;
    if (durum.hover && !dokunmatik()) { durum.hover = null; yenile(); }
  });
  const birak = () => {
    basili = null;
    if (!surukleniyor) return;
    surukleniyor = false;
    if (!dokunmatik() && sonHover !== durum.hover) { durum.hover = sonHover; yenile(); }
  };
  window.addEventListener('pointerup', birak);
  window.addEventListener('pointercancel', birak);
  THREE = three;
  kivilcimKur();

  graph = new ForceGraph3D($('sahne'), { controlType: 'orbit' })
    .backgroundColor(ZEMIN)
    .showNavInfo(false)
    .enableNodeDrag(false)
    .cooldownTicks(0)
    .warmupTicks(0)
    .nodeId('id')
    .nodeLabel(() => '')
    .nodeThreeObject(dugumNesnesi)
    .linkWidth(0)
    // Bağlar tıklanmaz; boşluğa tık çizgiye denk gelse de paneli kapatsın.
    .linkHoverPrecision(0)
    .linkVisibility(bagGorunur)
    .linkMaterial(bagMalzemesi)
    .linkDirectionalParticles(parcacik)
    .linkDirectionalParticleSpeed(l => (l.tur === 'on_kosul' && pakette(dugumById.get(ucAd(l)[0])) ? 0.005 : 0.009))
    .linkDirectionalParticleThreeObject(l => (pakette(dugumById.get(ucAd(l)[0])) ? kivilcim.paket : kivilcim.odak))
    .onNodeHover(d => {
      // İşaretçi hiç kımıldamadan kitaplık (0,0) noktasını sınar; o sahte üzerine gelme yok sayılır.
      if (!isaretciOynadi || dokunmatik()) return;
      sonHover = d || null;
      if (surukleniyor || sonHover === durum.hover) return;
      durum.hover = sonHover;
      if (d) atim(d);
      yenile();
    })
    .onNodeClick(d => {
      if (!dokunmatik() || durum.hover === d || durum.secili === d) { sec(d); return; }
      durum.hover = d;
      atim(d);
      ucus(d);
      yenile();
    })
    .onBackgroundClick(() => {
      if (dokunmatik() && durum.hover) { durum.hover = null; if (!durum.secili) sifirla(); yenile(); return; }
      kapat();
    });

  // Konumlar derlemede hesaplandı; d3 hiç adım atmasın diye sabitlenir.
  for (const d of V.dugumler) { d.fx = d.x; d.fy = d.y; d.fz = d.z; }
  graph.graphData({ nodes: V.dugumler, links: baglar });

  const sahne = graph.scene();
  sahne.onAfterRender = etiketleriYerlestir;
  sahne.background = zeminDokusu();
  sahne.fog = new THREE.Fog(ZEMIN, KAMERA_UZAK - V.disR * 0.45, KAMERA_UZAK + V.disR * 1.0);
  sahne.add(yildizlar());
  yorungeKur(sahne);

  const bilesik = graph.postProcessingComposer();
  bilesik.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.65, 0.4, 0.42));
  bilesik.addPass(new OutputPass());

  const kontrol = graph.controls();
  kontrol.enableDamping = !SABIT;
  kontrol.dampingFactor = 0.08;
  kontrol.autoRotateSpeed = 0.3;
  let etkilesildi = false;
  const dur = () => { etkilesildi = true; kontrol.autoRotate = false; };
  ['pointerdown', 'wheel', 'keydown'].forEach(o => window.addEventListener(o, dur, { once: true, capture: true }));

  kaydir();
  // Kap boyutu değişince (pencere, telefon döndürme) tuval de izlesin.
  new ResizeObserver(() => { graph.width(innerWidth).height(innerHeight); kaydir(); }).observe($('sahne'));
  // Gizli sekmede çizim döngüsü durur.
  // Ders ya da test açıkken bulut çizilmez (arkada kalıyor; pil ve işlemci boşa gitmesin).
  document.addEventListener('visibilitychange', () => (document.hidden || sayfaDurum ? graph.pauseAnimation() : graph.resumeAnimation()));

  if (sayfaDurum) graph.pauseAnimation(); // adresle açılan Yol sayfası
  const ilkDugum = dugumById.get(param.get('dugum')) || hashOku()?.d;
  if (ilkDugum) {
    sec(ilkDugum);
    if (sayfaDurum) graph.pauseAnimation();
    return;
  }
  if (SABIT) { graph.cameraPosition(acilis(), { x: 0, y: 0, z: 0 }, 0); yenile(); return; }
  // Açılış: kamera uzaktan yavaşça yaklaşır, sonra bulut kendi ekseninde döner.
  graph.cameraPosition(acilis(2.2), { x: 0, y: 0, z: 0 }, 0);
  bagCarpan = 0;
  yenile();
  requestAnimationFrame(() => graph.cameraPosition(acilis(), { x: 0, y: 0, z: 0 }, 2800));
  setTimeout(() => { if (!etkilesildi) kontrol.autoRotate = true; }, 2900);
}

function yenile({ dalga = false } = {}) {
  if (graph && THREE) {
    const simdi = performance.now();
    for (const d of V.dugumler) {
      const g = d.__g;
      if (!g) continue;
      g.hedef = hedef(d);
      g.bitti = false;
      if (SABIT) { g.p = g.hedef.p; g.s = g.hedef.s; g.renk.set(g.hedef.renk); uygula(d, g); continue; }
      if (dalga && pakette(d)) {
        // Paket dalgası: düğümler merkezden dışa sırayla yanar.
        g.p = 0.07; uygula(d, g);
        g.basla = simdi + 80 + (d.uzaklik / V.disR) * 1100; g.tau = 200; g.flas = true;
      } else if (g.basla <= simdi) g.tau = 110;
    }
    graph.linkVisibility(bagGorunur).linkMaterial(bagMalzemesi).linkDirectionalParticles(parcacik);
  }
  etiketleriKur();
  arayuzuEsle();
}

// ---------- kamera ----------
function ucus(d) {
  if (!graph) return;
  const k = 1 + 270 / (d.uzaklik || 1);
  graph.cameraPosition({ x: d.x * k, y: d.y * k + 20, z: d.z * k }, { x: d.x, y: d.y, z: d.z }, UCUS_MS);
}
function sifirla() {
  if (graph) graph.cameraPosition(acilis(), { x: 0, y: 0, z: 0 }, UCUS_MS);
}

// ---------- etiketler ----------
const etiketKatmani = $('etiketler');
const alanEtiketleri = V.alanlar.map(a => {
  const e = document.createElement('div');
  e.className = 'alan-etiket';
  e.textContent = a.ad;
  e.style.color = GRUP_RENK[a.grup];
  etiketKatmani.append(e);
  return { el: e, p: a.etiket };
});
let dugumEtiketleri = [];
const secimHalka = document.createElement('div');
secimHalka.className = 'secim-halka';
etiketKatmani.append(secimHalka);
const gecilenHalkalar = new Map(); // dugum_id -> halka öğesi

function etiketleriKur() {
  dugumEtiketleri.forEach(e => e.el.remove());
  dugumEtiketleri = [];
  const f = odak();
  if (!f) return;
  const ekle = (d, ana) => {
    const e = document.createElement('div');
    e.className = `dugum-etiket ${ana ? 'ana' : 'komsu'}`;
    if (ana) {
      e.append(adYaz(el('b'), d), el('span', null, [alanByKod.get(d.alan).ad, METIN.katman[d.katman], METIN.sure(d.sure_dk)].join(' · ')));
      if (dokunmatik() && d === durum.hover) {
        // Küçük düğüme yeniden isabet etmek zor; etiketin kendisi de açar.
        e.append(el('i', 'dokun-ipucu', METIN.dokunIpucu));
        e.classList.add('dokunulur');
        e.addEventListener('click', () => sec(d));
      }
    } else adYaz(e, d);
    etiketKatmani.append(e);
    dugumEtiketleri.push({ el: e, d });
  };
  // En çok açan komşular önce; kalabalıkta etiket yığını olmasın.
  [...f.komsular].filter(d => d !== f && d !== durum.secili).sort((a, b) => b.acar - a.acar).slice(0, dar() ? 8 : 14).forEach(d => ekle(d, false));
  // Dar ekranda panel seçili düğümün adını zaten gösterir; ad kartı komşu etiketlerini örtmesin.
  const panelSoyler = d => dar() && d === durum.secili && !panel.hidden;
  if (durum.secili && durum.secili !== f && !panelSoyler(durum.secili)) ekle(durum.secili, true);
  if (!panelSoyler(f)) ekle(f, true);
}

let kamera, derinlik, odakPx;
function ekranda(x, y, z) {
  const c = graph.graph2ScreenCoords(x, y, z);
  return c;
}
// Ekrandaki yarıçap (px): dünya yarıçapı r, kamera uzayı derinliği z.
const ekranR = (r, z) => (r * odakPx) / -z;

function atim(d) {
  if (SABIT || !graph || !derinlik) return;
  const z = derinlik(d.x, d.y, d.z);
  if (z > -1) return;
  const c = ekranda(d.x, d.y, d.z);
  const r = ekranR(d.r * 0.6 * hedef(d).s, z) + 10;
  const e = document.createElement('div');
  e.className = 'atim';
  Object.assign(e.style, { width: `${2 * r}px`, height: `${2 * r}px`, transform: `translate(${c.x - r}px, ${c.y - r}px)` });
  e.addEventListener('animationend', () => e.remove());
  etiketKatmani.append(e);
}

const geciciV = { v: null };
function kare(simdi) {
  requestAnimationFrame(kare);
  dugumleriIlerlet(simdi);
  if (!graph) return;
  if (bagCarpan < 1 && simdi > 1300) {
    bagCarpan = Math.min(1, bagCarpan + 0.012);
    for (const m of bagMalzemeleri.values()) m.opacity = m.userData.a * bagCarpan;
  }
  kaydir();
}

// Sahne çizildikten hemen sonra çağrılır (scene.onAfterRender): etiketler o karenin kamerasını kullanır.
// Ayrı bir rAF'ta yerleştirilince bir kare geriden gelip sürüklerken titriyordu.
function etiketleriYerlestir() {
  kamera = graph.camera();
  const e = kamera.matrixWorldInverse.elements;
  // Kamera uzayında derinlik: z < 0 önde demek.
  derinlik = (x, y, z) => e[2] * x + e[6] * y + e[10] * z + e[14];
  odakPx = innerHeight / 2 / Math.tan((kamera.fov * Math.PI) / 360);
  // Sis kameranın bulut merkezine uzaklığını izler: arka yarı her yakınlıkta zemine karışır.
  const sis = graph.scene().fog;
  const D = kamera.position.length();
  sis.near = D - V.disR * 0.45;
  sis.far = D + V.disR * 1.0;
  const merkezDerinlik = derinlik(0, 0, 0);
  const f = odak();

  // Yörünge etiketi halkanın ekranda en sağdaki noktasında durur.
  geciciV.v ??= new THREE.Vector3();
  for (const y of yorungeler) {
    let enSag = null;
    for (let i = 0; i < 360; i++) {
      const a = (i / 360) * Math.PI * 2;
      const w = y.halka.localToWorld(geciciV.v.set(Math.cos(a) * y.R, Math.sin(a) * y.R, 0));
      if (derinlik(w.x, w.y, w.z) > -1) continue;
      const c = ekranda(w.x, w.y, w.z);
      if (!enSag || c.x > enSag.x) enSag = c;
    }
    y.el.style.display = enSag && !durum.secili ? '' : 'none';
    y.el.style.opacity = 0.55 * bagCarpan;
    y.halka.material.opacity = durum.secili ? 0.05 : f || durum.suzgec ? 0.12 : 0.2;
    if (enSag) y.el.style.transform = `translate(${(enSag.x + 8).toFixed(1)}px, ${(enSag.y - 5).toFixed(1)}px)`;
  }

  const darEkran = dar();
  // Alan etiketleri üst üste binmesin: öndeki (kameraya yakın) önce yerleşir, ona çarpan arkadaki gizlenir.
  // "Sıradaki ders" ve "Bugünün tekrarı" kartları da dolu yer sayılır; yarı saydam kartın arkasından yazı görünmesin.
  const dolu = [];
  for (const kart of [siradakiKart, tekrarKart]) {
    if (kart.getClientRects().length) { const k = kart.getBoundingClientRect(); dolu.push({ x1: k.left, x2: k.right, y1: k.top, y2: k.bottom }); }
  }
  const adaylar = [];
  for (const { el: e2, p } of alanEtiketleri) {
    const z = derinlik(p[0], p[1], p[2]);
    if (z > -1) { e2.style.opacity = 0; continue; }
    adaylar.push({ e2, z, c: ekranda(p[0], p[1], p[2]) });
  }
  adaylar.sort((a, b) => b.z - a.z);
  for (const { e2, z, c } of adaylar) {
    const w = e2._w ||= e2.offsetWidth;
    // Telefonda etiket ekran kenarından taşmasın.
    if (darEkran) { const yw = w / 2 + 6; c.x = Math.min(Math.max(c.x, yw), innerWidth - yw); }
    const k = { x1: c.x - w / 2 - 4, x2: c.x + w / 2 + 4, y1: c.y - 9, y2: c.y + 9 };
    if (dolu.some(o => k.x1 < o.x2 && k.x2 > o.x1 && k.y1 < o.y2 && k.y2 > o.y1)) { e2.style.opacity = 0; continue; }
    dolu.push(k);
    // Bulutun arkasında kalan etiketler soluklaşır: derinlik ipucu.
    const t = Math.max(-1, Math.min(1, (z - merkezDerinlik) / V.disR));
    const op = durum.secili ? 0 : (0.78 + 0.22 * t) * (f || durum.suzgec ? 0.35 : 1) * bagCarpan;
    e2.style.opacity = op.toFixed(2);
    e2.style.transform = `translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px) translate(-50%, -50%)`;
  }

  const s = durum.secili;
  const sz = s ? derinlik(s.x, s.y, s.z) : 0;
  secimHalka.style.display = s && sz < -1 ? '' : 'none';
  if (s && sz < -1) {
    const c = ekranda(s.x, s.y, s.z);
    const r = ekranR(s.r * 0.6 * (s.__g ? s.__g.s : 1), sz) + 9;
    secimHalka.style.width = secimHalka.style.height = `${(2 * r).toFixed(1)}px`;
    secimHalka.style.transform = `translate(${(c.x - r).toFixed(1)}px, ${(c.y - r).toFixed(1)}px)`;
  }
  // Geçilen düğümün ince tam halkası; düğüm soluklaşınca halka da soluklaşır.
  for (const [id, e2] of gecilenHalkalar) {
    const d = dugumById.get(id);
    const z = derinlik(d.x, d.y, d.z);
    if (z > -1 || !d.__g) { e2.style.display = 'none'; continue; }
    const c = ekranda(d.x, d.y, d.z);
    const r = ekranR(d.r * 0.6 * d.__g.s, z) + 3;
    e2.style.display = '';
    e2.style.opacity = Math.min(1, d.__g.p).toFixed(2);
    e2.style.width = e2.style.height = `${(2 * r).toFixed(1)}px`;
    e2.style.transform = `translate(${(c.x - r).toFixed(1)}px, ${(c.y - r).toFixed(1)}px)`;
  }
  // Çakışma: ana etiketler önce yerleşir, komşular önem sırasıyla (en çok açan önce) gelir;
  // önceden yerleşmiş bir etiketle çakışan komşu etiketi bu karede gizlenir.
  const yerlesen = [];
  const sira = [...dugumEtiketleri.filter(e => e.el.classList.contains('ana')), ...dugumEtiketleri.filter(e => !e.el.classList.contains('ana'))];
  for (const { el: e2, d } of sira) {
    const z = derinlik(d.x, d.y, d.z);
    if (z > -1) { e2.style.display = 'none'; continue; }
    e2.style.display = '';
    const c = ekranda(d.x, d.y, d.z);
    // Etiket düğümün ekrandaki yarıçapı kadar sağa itilir, ışımayla çakışmasın.
    const rPx = ekranR(d.r * 0.7 * (d.__g ? d.__g.s : 1), z);
    // Sağdan taşacaksa sola geçer (telefonda düğüm ekran ortasında durur). Genişlik bir kez ölçülür.
    const w = e2._w || (e2._w = e2.offsetWidth);
    let x = c.x + rPx + 8 + w > innerWidth - 8 ? c.x - rPx - 8 - w : c.x + rPx + 8;
    let y = c.y, ty = '-50%';
    // İki yana da sığmıyorsa (dar ekranda yakın düğüm) düğümün altına ortalanır.
    if (x < 8) { x = Math.min(Math.max(8, c.x - w / 2), innerWidth - 8 - w); y = c.y + rPx + 6; ty = '0'; }
    e2.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translateY(${ty})`;
    const h = e2._h || (e2._h = e2.offsetHeight);
    const k = { x1: x - 2, x2: x + w + 2, y1: (ty === '0' ? y : y - h / 2) - 1, y2: (ty === '0' ? y + h : y + h / 2) + 1 };
    const carpar = yerlesen.some(o => k.x1 < o.x2 && k.x2 > o.x1 && k.y1 < o.y2 && k.y2 > o.y1);
    e2.style.visibility = carpar && !e2.classList.contains('ana') ? 'hidden' : '';
    if (!carpar || e2.classList.contains('ana')) yerlesen.push(k);
  }
}

// ---------- seçim ve panel ----------
const panel = $('panel');

function sec(d, uc = true) {
  durum.secili = d;
  durum.hover = null;
  paneliCiz(d);
  if (uc) ucus(d);
  yenile();
}
function kapat() {
  if (!durum.secili) return;
  durum.secili = null;
  panel.hidden = true;
  panel.classList.remove('tam');
  document.body.classList.remove('panel-acik');
  kaydir();
  sifirla();
  yenile();
}

function renkNokta(d) {
  const s = document.createElement('span');
  s.className = 'renk';
  s.style.background = GRUP_RENK[d.grup];
  s.style.boxShadow = `0 0 6px ${GRUP_RENK[d.grup]}`;
  return s;
}
function el(etiket, sinif, metin) {
  const e = document.createElement(etiket);
  if (sinif) e.className = sinif;
  if (metin != null) e.textContent = metin;
  return e;
}
// Düğüm adı; tamamlandıysa başta tamamlandı renginde "✓".
function adYaz(e, d) {
  if (gecti(d)) e.append(el('span', 'tik', '✓ '));
  e.append(d.ad);
  return e;
}
function dugme(sinif, metin, tikla) {
  const b = el('button', sinif ? `dugme ${sinif}` : 'dugme', metin);
  b.type = 'button';
  if (tikla) b.addEventListener('click', tikla);
  return b;
}
const KAPAT_SVG = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.4"/></svg>';
const ARA_SVG = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11.6 11.6L16.5 16.5" stroke="currentColor" stroke-width="1.6"/></svg>';
const MENU_SVG = '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" stroke-width="1.5"/></svg>';

// Dar ekranda panel alttan açılan sayfadır (masaüstünde tutamaç gizli). Tutamaca dokunmak tam/yarım boy arasında geçer;
// yukarı çekmek tam boy, aşağı çekmek yarım boy yapar ya da (yarım boydayken) paneli kapatır.
function tutamacYap() {
  const t = el('button', 'tutamac');
  t.type = 'button';
  t.setAttribute('aria-label', METIN.tutamac);
  const boy = tam => { panel.classList.toggle('tam', tam); t.setAttribute('aria-expanded', String(tam)); };
  boy(panel.classList.contains('tam'));
  let y0 = null, cekildi = false;
  t.addEventListener('pointerdown', o => { y0 = o.clientY; cekildi = false; t.setPointerCapture(o.pointerId); });
  t.addEventListener('pointerup', o => {
    if (y0 === null) return;
    const dy = o.clientY - y0;
    y0 = null;
    if (Math.abs(dy) < 40) return;
    cekildi = true;
    if (dy > 0 && !panel.classList.contains('tam')) kapat(); else boy(dy < 0);
  });
  t.addEventListener('click', () => { if (cekildi) cekildi = false; else boy(!panel.classList.contains('tam')); });
  return t;
}

function paneliCiz(d) {
  panel.replaceChildren();
  const ust = el('div', 'panel-ust');
  const alan = el('div', 'panel-alan');
  alan.append(renkNokta(d), `${d.alan} · ${alanByKod.get(d.alan).ad}`);
  const kapatDugme = el('button', 'kapat');
  kapatDugme.type = 'button';
  kapatDugme.setAttribute('aria-label', METIN.kapat);
  kapatDugme.innerHTML = KAPAT_SVG;
  kapatDugme.addEventListener('click', kapat);
  ust.append(alan, kapatDugme);

  const baslik = el('h2', null, d.ad);
  baslik.id = 'panelBaslik';
  panel.setAttribute('aria-labelledby', 'panelBaslik');

  const rozetler = el('div', 'rozetler');
  rozetler.append(el('span', 'rozet', METIN.tur[d.tur]), el('span', 'rozet', METIN.katman[d.katman]), el('span', 'rozet', METIN.sure(d.sure_dk)));
  if (METIN.guvenlik[d.guvenlik]) rozetler.append(el('span', 'rozet uyari', METIN.guvenlik[d.guvenlik]));
  if (METIN.icerikDurumu[d.icerik_durumu]) rozetler.append(el('span', 'rozet taslak', METIN.icerikDurumu[d.icerik_durumu]));

  panel.append(tutamacYap(), ust, baslik, rozetler, el('p', 'ozet', d.ozet));
  if (d.terimler.length) {
    const t = el('ul', 'terimler');
    d.terimler.forEach(x => t.append(el('li', null, x)));
    panel.append(t);
  }
  const kayit = Ilerleme.oku()[d.id];
  if (kayit) panel.append(el('p', `ilerleme${kayit.gecti ? ' gecti' : ''}`, (kayit.gecti ? METIN.gecildi : METIN.sonDeneme)(kayit.dogru, kayit.toplam)));
  const eylem = el('div', 'eylemler');
  if (d.icerik) {
    const test = dugme(null, d.soru_sayisi ? METIN.testeBasla : METIN.testHazirlaniyor, () => sayfaAc('t', d));
    test.disabled = !d.soru_sayisi;
    eylem.append(dugme('birincil', METIN.dersiAc, () => sayfaAc('d', d)), test);
  } else {
    const yok = dugme(null, METIN.icerikHazirlaniyor);
    yok.disabled = true;
    eylem.append(yok);
  }
  panel.append(eylem);
  for (const anahtar of ['onceBunlar', 'bunuAcar', 'derinles', 'iliskili', 'karistirilan']) {
    const liste = d.liste[anahtar];
    if (!liste.length) continue;
    const bolum = el('section', 'bolum');
    const h = el('h3');
    h.append(el('span', null, METIN[anahtar]), el('span', null, String(liste.length)));
    const ul = el('ul');
    for (const k of [...liste].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'))) {
      const b = el('button');
      b.type = 'button';
      b.append(renkNokta(k), adYaz(el('span', 'ad'), k), el('span', 'katman', METIN.katman[k.katman]));
      b.addEventListener('click', () => sec(k));
      const li = el('li');
      li.append(b);
      ul.append(li);
    }
    bolum.append(h, ul);
    panel.append(bolum);
  }
  panel.hidden = false;
  panel.scrollTop = 0;
  document.body.classList.add('panel-acik');
  kaydir();
}

// ---------- arama ----------
const ara = $('ara');
const sonuclar = $('sonuclar');
let bulunan = [];
let etkin = -1;
const katla = s => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => 'cgiosuaiu'['çğıöşüâîû'.indexOf(c)]);
// "Hazır dersler" süzgeci açıkken boş arama kutusu içeriği hazır düğümlerin tam listesini gösterir.
const hazirListe = () => !!durum.suzgec && durum.suzgec.tur === 'hazir';
const aranacak = V.dugumler.map(d => ({ d, ad: katla(d.ad), terim: d.terimler.map(katla), id: d.id }));

let aramaZamani = null; // sonuçsuz arama olayı: yazmayı bırakınca bir kez
function aramaYap() {
  const q = katla(ara.value.trim());
  bulunan = [];
  if (q) {
    for (const a of aranacak) {
      let puan = 0;
      if (a.ad.startsWith(q)) puan = 4;
      else if (a.ad.includes(q)) puan = 3;
      else if (a.terim.some(t => t.includes(q))) puan = 2;
      else if (a.id.includes(q)) puan = 1;
      if (puan) bulunan.push({ d: a.d, puan });
    }
    bulunan.sort((x, y) => y.puan - x.puan || y.d.icerik - x.d.icerik || y.d.acar - x.d.acar);
    bulunan = bulunan.slice(0, 8).map(x => x.d);
  } else if (hazirListe()) {
    bulunan = V.dugumler.filter(d => d.icerik).sort((x, y) => x.alan.localeCompare(y.alan) || x.ad.localeCompare(y.ad, 'tr'));
  }
  etkin = bulunan.length ? 0 : -1;
  sonuclariCiz(q || hazirListe());
  clearTimeout(aramaZamani);
  if (q.length >= 3 && !bulunan.length) aramaZamani = setTimeout(() => Ilerleme.olayYaz('arama_bos', null, { q: q.slice(0, 60) }), 1500);
}
function sonuclariCiz(q) {
  sonuclar.replaceChildren();
  if (!q) { sonuclar.hidden = true; ara.setAttribute('aria-expanded', 'false'); ara.removeAttribute('aria-activedescendant'); return; }
  if (!bulunan.length) sonuclar.append(el('li', 's-yok', METIN.sonucYok));
  bulunan.forEach((d, i) => {
    const li = el('li');
    li.id = `sonuc-${i}`;
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', String(i === etkin));
    li.append(adYaz(el('span', 's-ad'), d));
    if (d.icerik) li.append(el('span', 's-ders', METIN.dersVar));
    li.append(el('span', 's-alan', alanByKod.get(d.alan).ad));
    li.addEventListener('mousedown', e => { e.preventDefault(); aramaSec(i); });
    sonuclar.append(li);
  });
  sonuclar.hidden = false;
  ara.setAttribute('aria-expanded', 'true');
  if (etkin >= 0) ara.setAttribute('aria-activedescendant', `sonuc-${etkin}`);
}
function aramaSec(i) {
  const d = bulunan[i];
  if (!d) return;
  ara.value = '';
  sonuclariCiz('');
  ara.blur();
  sec(d);
  araKapat();
  panel.focus();
}
ara.addEventListener('input', aramaYap);
// Dar ekrandaki arama katmanında liste klavye kapanınca da açık kalır.
ara.addEventListener('blur', () => { if (!araAcik()) sonuclariCiz(''); });
ara.addEventListener('focus', aramaYap);
ara.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!bulunan.length) return;
    e.preventDefault();
    etkin = (etkin + (e.key === 'ArrowDown' ? 1 : -1) + bulunan.length) % bulunan.length;
    sonuclariCiz(ara.value.trim() || hazirListe());
    $(`sonuc-${etkin}`)?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    aramaSec(etkin);
  } else if (e.key === 'Escape') {
    e.stopPropagation();
    ara.value = '';
    sonuclariCiz('');
    ara.blur();
    araKapat();
  }
});

document.addEventListener('keydown', e => {
  if (yenilikKutusu && yenilikKutusu.open) return; // Esc'yi kutu kendisi işler
  if (sayfaDurum) {
    if (e.key === 'Escape') { e.preventDefault(); sayfaKapat(); }
    return;
  }
  const yaziyor = e.target instanceof HTMLInputElement;
  if ((e.key === '/' && !yaziyor) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) {
    e.preventDefault();
    ara.focus();
    ara.select();
  } else if (e.key === 'Escape' && !yaziyor) {
    if (menuAcik()) menuKapat(); else kapat();
  }
});

// ---------- gruplar ----------
const grupNav = $('gruplar');
grupNav.setAttribute('aria-label', METIN.gruplar);
const hazirSayi = V.dugumler.filter(d => d.icerik).length;
function seviyeDugmesi(s, i) {
  const b = el('button', 'seviye hud');
  b.type = 'button';
  b.dataset.id = s.id;
  b.append(el('b', null, s.ad), el('span', null, (i ? METIN.seviyeEk : METIN.seviyeIlk)(s.dugumler.length, Math.round(s.sure_dk / 60))));
  return b;
}
// Dar ekranda bu liste alttan açılan "Keşfet" menüsüdür: başta hazır dersler ve paket seviyeleri, sonda hesap.
// Masaüstünde .menu-ust gizli; süzgeç düğmeleri aşağıdaki ortak tıklama işleyicisini (data-tur) kullanır.
const menuUst = el('div', 'menu-ust');
const menuBaslik = el('div', 'menu-baslik');
const menuKapatDugme = el('button', 'kapat');
menuKapatDugme.type = 'button';
menuKapatDugme.setAttribute('aria-label', METIN.menuKapat);
menuKapatDugme.innerHTML = KAPAT_SVG;
menuKapatDugme.addEventListener('click', () => menuKapat());
menuBaslik.append(el('span', null, METIN.menu), menuKapatDugme);
menuUst.append(menuBaslik);
if (paket) {
  const b = el('button', 'menu-yol hud', METIN.yolMenu);
  b.type = 'button';
  // Önce sayfa açılır: menü kapanırken geri tuşu koruması (katmanEsle) sayfa için kalsın.
  b.addEventListener('click', () => { sayfaAc('yol'); menuKapat(false); });
  menuUst.append(b);
}
if (hazirSayi) {
  const b = el('button', 'menu-hazir hud', METIN.hazirMenu(hazirSayi));
  b.type = 'button';
  Object.assign(b.dataset, { tur: 'hazir', id: '1' });
  menuUst.append(b);
}
if (paket) {
  menuUst.append(el('h2', null, paket.ad));
  paket.seviyeler.forEach((s, i) => { const b = seviyeDugmesi(s, i); b.dataset.tur = 'paket'; menuUst.append(b); });
}
// Dar ekran menüsünde hesap (ad, profil, çıkış) grup listesinin altında kaybolmasın: listenin üstünde durur.
const menuHesap = el('div');
menuHesap.id = 'menuHesap'; // hesap.js çipi buraya da koyar
grupNav.append(menuUst, menuHesap, el('h2', null, METIN.gruplar));
const grupListe = el('ul');
for (const g of V.gruplar) {
  const li = el('li');
  const b = el('button', 'grup');
  b.type = 'button';
  b.dataset.tur = 'grup';
  b.dataset.id = g.id;
  const renk = el('span', 'renk');
  renk.style.setProperty('--c', GRUP_RENK[g.id]);
  b.append(renk, el('span', null, g.ad), el('span', 'sayi', String(V.dugumler.filter(d => d.grup === g.id).length)));
  const alt = el('ul', 'alanlar');
  for (const kod of g.alanlar) {
    const a = alanByKod.get(kod);
    const ab = el('button', 'alan');
    ab.type = 'button';
    ab.dataset.tur = 'alan';
    ab.dataset.id = kod;
    ab.append(el('span', null, a.ad), el('span', 'sayi', String(V.dugumler.filter(d => d.alan === kod).length)));
    const ali = el('li');
    ali.append(ab);
    alt.append(ali);
  }
  li.append(b, alt);
  grupListe.append(li);
}
grupNav.append(grupListe); // sürüm düğmesi aşağıda (sürüm ve yenilikler) eklenir
grupNav.addEventListener('click', e => {
  const b = e.target.closest('button[data-tur]');
  if (!b) return;
  suzgecKur(b.dataset.tur, b.dataset.id);
  yenile({ dalga: b.dataset.tur === 'paket' && !!durum.suzgec });
  // Menüden seçince bulut görünsün; hazır derslerin listesi klavyesiz arama katmanında açılır.
  if (menuAcik()) { if (hazirListe()) araAc(false); else menuKapat(); }
});

// ---------- paket ----------
const paketDugme = $('paketDugme');
const seviyeKutusu = $('seviyeler');
if (!paket) paketDugme.hidden = true;
else {
  paketDugme.textContent = paket.ad;
  seviyeKutusu.setAttribute('aria-label', paket.ad);
  paket.seviyeler.forEach((s, i) => {
    const b = seviyeDugmesi(s, i);
    b.addEventListener('click', () => {
      suzgecKur('paket', s.id);
      yenile({ dalga: !!durum.suzgec });
    });
    seviyeKutusu.append(b);
  });
  paketDugme.addEventListener('click', () => {
    const ac = seviyeKutusu.hidden;
    seviyeKutusu.hidden = !ac;
    paketDugme.setAttribute('aria-expanded', String(ac));
    if (!ac && durum.suzgec && durum.suzgec.tur === 'paket') { durum.suzgec = null; yenile(); }
  });
}

// ---------- hazır dersler ----------
const hazirDugme = $('hazirDugme');
hazirDugme.hidden = !hazirSayi;
hazirDugme.textContent = METIN.hazirDugme(hazirSayi);
hazirDugme.addEventListener('click', () => {
  suzgecKur('hazir', '1');
  yenile();
  if (hazirListe()) { ara.focus(); aramaYap(); } else sonuclariCiz('');
});

// ---------- sürüm ve yenilikler ----------
// Marka altında, Keşfet menüsünün sonunda ve giriş ekranında (hesap.js) aynı düğme; herkes görür.
const SURUMLER = window.SURUMLER || [];
let yenilikKutusu = null;
function surumDugmesi(sinif) {
  const b = el('button', sinif, SURUMLER.length ? METIN.surumDugme(SURUMLER[0].no) : '');
  b.type = 'button';
  b.hidden = !SURUMLER.length;
  b.setAttribute('aria-haspopup', 'dialog');
  b.addEventListener('click', yenilikleriAc);
  return b;
}
function yenilikleriAc() {
  if (!yenilikKutusu) {
    yenilikKutusu = el('dialog', 'yenilikler');
    yenilikKutusu.setAttribute('aria-labelledby', 'yenilikBaslik');
    const ic = el('div', 'yenilik-ic');
    const ust = el('div', 'yenilik-ust');
    const h = el('h2', null, METIN.yenilikler);
    h.id = 'yenilikBaslik';
    const k = el('button', 'kapat');
    k.type = 'button';
    k.innerHTML = KAPAT_SVG;
    k.setAttribute('aria-label', METIN.yenilikKapat);
    k.addEventListener('click', () => yenilikKutusu.close());
    ust.append(h, k);
    ic.append(ust);
    for (const s of SURUMLER) {
      const tarih = new Date(`${s.tarih}T00:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
      const ul = el('ul');
      s.maddeler.forEach(m => ul.append(el('li', null, m)));
      ic.append(el('h3', null, METIN.surumBaslik(s.no, tarih, s.baslik)), ul);
    }
    yenilikKutusu.append(ic);
    // Arka plana (kutunun dışına) tıklayınca kapanır; iç sarmalayıcı bütün kutuyu doldurur.
    yenilikKutusu.addEventListener('click', e => { if (e.target === yenilikKutusu) yenilikKutusu.close(); });
    document.body.append(yenilikKutusu); // #kok dışında: giriş ekranında da görünür
  }
  yenilikKutusu.showModal();
  yenilikKutusu.scrollTop = 0;
}
$('surumDugme').replaceWith(Object.assign(surumDugmesi('marka-alt surum-dugme'), { id: 'surumDugme' }));
grupNav.append(surumDugmesi('menu-surum'));

// ---------- öğrenme yolu: sıradaki kartı ve Yol sayfası ----------
const yolDugme = $('yolDugme');
yolDugme.hidden = !paket;
yolDugme.addEventListener('click', () => sayfaAc('yol'));
const seviyeKisa = s => s.ad.split(' · ')[0]; // "Seviye 1 · Ortak dil" → "Seviye 1"
// Seviyede dersi olan düğüm sayısı ve bunlardan tamamlananlar.
function seviyeSay(idler) {
  const dersli = idler.map(id => dugumById.get(id)).filter(d => d && d.icerik);
  return { n: dersli.length, g: dersli.filter(gecti).length };
}
function dersAc(d) {
  if (durum.secili !== d) sec(d);
  sayfaAc('d', d);
}

const siradakiKart = $('siradaki');
function siradakiCiz() {
  siradakiKart.hidden = !paket || !hazirSayi;
  if (siradakiKart.hidden) return;
  const d = siradaki();
  const yolGor = dugme(null, METIN.yolGor, () => sayfaAc('yol'));
  const eylem = el('div', 'siradaki-eylem');
  if (!d) {
    const p = el('p', 'siradaki-ad', METIN.hepsiBitti);
    p.id = 'siradakiAd';
    eylem.append(yolGor);
    siradakiKart.replaceChildren(p, eylem);
    return;
  }
  const s = YOL.find(x => x.idler.includes(d.id));
  const { g, n } = seviyeSay(s.idler);
  const ad = el('p', 'siradaki-ad', d.ad);
  ad.id = 'siradakiAd';
  eylem.append(dugme('birincil', METIN.dersiAc, () => dersAc(d)), yolGor);
  const { denemeler, okumalar } = Ilerleme.gecmis();
  const seri = globalThis.Profil ? Profil.ozet(denemeler, okumalar).seri : 0;
  siradakiKart.replaceChildren(
    el('p', 'siradaki-ust', gecilenHalkalar.size ? METIN.siradakiDers : METIN.buradanBasla), ad,
    el('p', 'siradaki-bilgi', `${METIN.siradakiBilgi(paket.ad, seviyeKisa(s.seviye), g, n)} · ${METIN.sure(d.sure_dk)}${seri > 1 ? ` · ${METIN.seriAna(seri)}` : ''}`),
    eylem);
}

// Bugünün tekrarı (web/tekrar.js): geçilen dersler 1, 7, 30 gün sonra kısa tekrara düşer; vadesi gelmemiş derslerin açık
// hataları (en son cevabı yanlış soru) da en çok 2 tane eklenir. İkisi de yoksa kart görünmez.
const tekrarKart = $('tekrar');
// Ağda artık olmayan ya da sorulabilir sorusu kalmayan düğüm sessizce atlanır; oturuma ilk 5 vadeli girer.
// Bugün yapılan hata sorulmaz: doğru cevap az önce görüldü, ertesi gün sormak hatırlamayı ölçer.
function tekrarDugumleri() {
  const sorulur = d => d && d.icerik && d.soru_sayisi > 0;
  const tekrarlar = Ilerleme.tekrarlar();
  const vadeliIdler = Tekrar.vadeliler(Tekrar.durumlar(kayitlar, tekrarlar), Date.now());
  const acik = Tekrar.acikHatalar(kayitlar, Ilerleme.gecmis().denemeler, tekrarlar);
  const bugun = new Date().toDateString();
  for (const [s, t] of acik) if (new Date(t).toDateString() === bugun) acik.delete(s);
  const vadesiz = !Tekrar.vadesizHakki(tekrarlar, Date.now()) ? [] : [...acik].map(([s, t]) => [s.split('/')[0], t]).filter(([id]) => !vadeliIdler.includes(id) && sorulur(dugumById.get(id)))
    .sort((a, b) => Date.parse(a[1]) - Date.parse(b[1])).slice(0, Tekrar.VADESIZ).map(([id]) => id);
  return {
    vadeli: vadeliIdler.map(id => dugumById.get(id)).filter(sorulur).slice(0, Tekrar.OTURUM),
    hatali: [...new Set(vadesiz)].map(id => dugumById.get(id)),
    vadesizHata: vadesiz.length,
    acik,
  };
}
function tekrarCiz() {
  const { vadeli, hatali, vadesizHata } = tekrarDugumleri();
  const konu = vadeli.length + hatali.length;
  tekrarKart.hidden = !konu;
  if (!konu) return;
  const ad = el('p', 'siradaki-ad', METIN.tekrarBaslik);
  ad.id = 'tekrarAd';
  const eylem = el('div', 'siradaki-eylem');
  eylem.append(dugme('birincil', METIN.basla, () => sayfaAc('tekrar')));
  const soru = Math.min(Tekrar.OTURUM, vadeli.reduce((t, d) => t + d.soru_sayisi, vadesizHata)); // soru_sayisi yalnız sorulabilirleri sayar
  tekrarKart.replaceChildren(ad, el('p', 'siradaki-bilgi', METIN.tekrarBilgi(konu, soru)), eylem);
}

function yolCiz() {
  const sira = siradaki();
  const parcalar = YOL.map(({ seviye, idler }) => {
    const { g, n } = seviyeSay(idler);
    const det = el('details', 'yol-seviye');
    det.open = !!sira && idler.includes(sira.id);
    const ozet = el('summary');
    const cubuk = el('span', 'yol-cubuk');
    cubuk.append(el('span'));
    cubuk.firstChild.style.width = `${n ? (g / n) * 100 : 0}%`;
    ozet.append(el('span', null, METIN.yolOzet(seviye.ad, g, n)), cubuk);
    const ol = el('ol', 'yol-liste');
    let oncekiAlan = null;
    idler.forEach((id, i) => {
      const d = dugumById.get(id);
      if (!d) return;
      const satir = el(d.icerik ? 'button' : 'div', 'yol-satir');
      satir.append(el('span', 'yol-no', String(i + 1)), el('span', 'yol-ad', d.ad));
      // Alan adı yalnız alan değişince yazılır; art arda aynı alan satırları kalabalıklaştırmasın.
      if (d.alan !== oncekiAlan) satir.append(el('span', 'yol-alan', alanByKod.get(d.alan).ad));
      oncekiAlan = d.alan;
      if (gecti(d)) satir.append(el('span', 'yol-durum tik', '✓'));
      else if (d === sira) satir.append(el('span', 'yol-durum', METIN.yolSiradaki));
      else if (!d.icerik) satir.append(el('span', 'yol-durum', METIN.yolHazirlaniyor));
      if (d === sira) satir.classList.add('sira');
      if (d.icerik) { satir.type = 'button'; satir.addEventListener('click', () => dersAc(d)); } else satir.classList.add('yok');
      const li = el('li');
      li.append(satir);
      ol.append(li);
    });
    det.append(ozet, ol);
    return det;
  });
  sayfaGovde.replaceChildren(...parcalar);
}

// ---------- profil: kaldığın yer, özet, seviye ve alan ilerlemesi, geçmiş, hesap ----------
const tarihMetni = t => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const saatMetni = t => new Date(t).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
const sureMetni = sn => (sn < 60 ? `${sn} sn` : METIN.sure(Math.round(sn / 60)));
let profilGoster = 30; // geçmişte gösterilen kayıt sayısı; "Daha fazla" artırır

function profilBolum(baslik, ...icerik) {
  const b = el('section', 'profil-bolum');
  b.append(el('h2', null, baslik), ...icerik);
  return b;
}
function cubukSatir(etiket, g, n) {
  const s = el('div', 'profil-cubuk-satir');
  const cubuk = el('span', 'yol-cubuk');
  cubuk.append(el('span'));
  cubuk.firstChild.style.width = `${n ? (g / n) * 100 : 0}%`;
  s.append(el('span', 'profil-cubuk-ad', etiket), cubuk, el('span', 'profil-cubuk-sayi', n ? METIN.alanOzet(g, n) : METIN.yolHazirlaniyor));
  return s;
}
function dersDurumu(d) {
  const k = kayitlar[d.id];
  if (k && k.gecti) return METIN.dersDurum.gecti;
  if (k) return METIN.dersDurum.gecmedi(k.dogru, k.toplam);
  return d.soru_sayisi ? METIN.dersDurum.yok : METIN.dersDurum.soruYok;
}

function profilCiz() {
  const P = globalThis.Profil;
  const h = globalThis.Hesap?.profil;
  const { denemeler, okumalar, okumaSunucuda } = Ilerleme.gecmis();
  const oz = P.ozet(denemeler, okumalar);
  const parcalar = [];
  if (h) parcalar.push(el('p', 'sayfa-bilgi profil-kim', METIN.profilKim(METIN.rol[h.rol] || h.rol, h.olusturma && tarihMetni(h.olusturma))));

  // Kaldığın yer ve sıradaki
  const kal = el('div', 'profil-kal');
  const son = dugumById.get(P.sonDers(okumalar));
  const sira = paket ? siradaki() : null;
  if (son) {
    const eylem = el('div', 'siradaki-eylem');
    eylem.append(dugme('birincil', METIN.derseDon, () => dersAc(son)));
    if (son.soru_sayisi && !gecti(son)) eylem.append(dugme(null, METIN.testeGec, () => sayfaAc('t', son)));
    kal.append(el('p', 'siradaki-ust', METIN.kaldigin), el('p', 'siradaki-ad', son.ad), el('p', 'siradaki-bilgi', dersDurumu(son)), eylem);
  } else kal.append(el('p', 'siradaki-ust', METIN.kaldigin), el('p', 'siradaki-bilgi', METIN.kaldiginYok));
  if (sira && sira !== son) {
    const eylem = el('div', 'siradaki-eylem');
    eylem.append(dugme(son ? null : 'birincil', METIN.basla, () => dersAc(sira)));
    kal.append(el('p', 'siradaki-ust profil-ara', METIN.siradakiDers), el('p', 'siradaki-ad', sira.ad), eylem);
  }
  parcalar.push(kal);

  // Özet kartları
  const hazir = [...dugumById.values()].filter(d => d.icerik && d.soru_sayisi).length;
  const kartlar = el('div', 'profil-kartlar');
  [
    [`${gecilenHalkalar.size}/${hazir}`, METIN.kart.tamam],
    [oz.deneme, METIN.kart.deneme],
    [oz.dogruOrani === null ? '—' : `%${Math.round(oz.dogruOrani * 100)}`, METIN.kart.oran],
    [oz.acilanDers, METIN.kart.acilan],
    [sureMetni(oz.okumaSn), METIN.kart.okuma],
    [oz.gun, METIN.kart.gun],
    [oz.seri, METIN.kart.seri],
  ].forEach(([deger, etiket]) => {
    const k = el('div', 'profil-kart');
    k.append(el('b', null, String(deger)), el('span', null, etiket));
    kartlar.append(k);
  });
  parcalar.push(kartlar);

  // Son 14 gün
  const olaylar = P.akis(denemeler, okumalar);
  const gunler = P.sonGunler(olaylar);
  const enCok = Math.max(1, ...gunler.map(g => g.sayi));
  const serit = el('div', 'profil-gunler');
  for (const g of gunler) {
    const s = el('span', g.sayi ? 'dolu' : null);
    s.style.height = `${8 + (g.sayi / enCok) * 52}px`;
    s.title = METIN.gunOlay(tarihMetni(`${g.gun}T12:00:00`), g.sayi);
    serit.append(s);
  }
  serit.setAttribute('role', 'img');
  serit.setAttribute('aria-label', gunler.map(g => METIN.gunOlay(g.gun, g.sayi)).join(', '));
  parcalar.push(profilBolum(METIN.sonIkiHafta, serit));

  // Rise seviyeleri ve alanlar
  if (paket) parcalar.push(profilBolum(METIN.seviyeler, ...YOL.map(({ seviye, idler }) => { const { g, n } = seviyeSay(idler); return cubukSatir(seviye.ad, g, n); })));
  const alanSay = new Map();
  for (const d of dugumById.values()) {
    if (!d.icerik) continue;
    const s = alanSay.get(d.alan) || { g: 0, n: 0 };
    s.n++;
    if (gecti(d)) s.g++;
    alanSay.set(d.alan, s);
  }
  parcalar.push(profilBolum(METIN.alanlar, ...[...alanSay].sort((a, b) => a[0].localeCompare(b[0]))
    .map(([kod, { g, n }]) => cubukSatir(`${kod} · ${alanByKod.get(kod).ad}`, g, n))));

  // Yeniden dene: son geçerli sonucu "geçmedi" olan dersler
  const kalanlar = Object.entries(kayitlar).filter(([id, k]) => !k.gecti && dugumById.get(id)?.soru_sayisi)
    .sort((a, b) => Date.parse(b[1].tarih) - Date.parse(a[1].tarih));
  const tekrarListe = el('ol', 'yol-liste');
  for (const [id, k] of kalanlar) {
    const d = dugumById.get(id);
    const satir = el('button', 'yol-satir');
    satir.type = 'button';
    satir.append(el('span', 'yol-ad', d.ad), el('span', 'yol-alan', `${k.dogru}/${k.toplam} · ${tarihMetni(k.tarih)}`));
    satir.addEventListener('click', () => sayfaAc('t', d));
    const li = el('li');
    li.append(satir);
    tekrarListe.append(li);
  }
  parcalar.push(profilBolum(METIN.yenidenDene, kalanlar.length ? tekrarListe : el('p', 'sayfa-bilgi', METIN.yenidenYok)));

  // Geçmiş: günlere bölünmüş akış
  const gecmis = profilBolum(METIN.gecmis);
  if (!olaylar.length) gecmis.append(el('p', 'sayfa-bilgi', METIN.gecmisYok));
  const bugun = P.gun(Date.now());
  const dun = P.gun(Date.now() - 864e5);
  let sonGun = null;
  let liste = null;
  for (const o of olaylar.slice(0, profilGoster)) {
    const g = P.gun(o.tarih);
    if (g !== sonGun) {
      sonGun = g;
      gecmis.append(el('h3', 'profil-gun', g === bugun ? METIN.bugun : g === dun ? METIN.dun : tarihMetni(o.tarih)));
      liste = el('ol', 'yol-liste');
      gecmis.append(liste);
    }
    const d = dugumById.get(o.id);
    const satir = el(d && d.icerik ? 'button' : 'div', 'yol-satir');
    const ne = o.tur === 'test' ? METIN.olayTest(o.dogru, o.toplam, o.gecti) : METIN.olayDers(sureMetni(o.sure_sn));
    satir.append(el('span', 'yol-no', saatMetni(o.tarih)), el('span', 'yol-ad', d ? d.ad : o.id), el('span', 'yol-alan', ne));
    if (o.tur === 'test' && o.gecti) satir.append(el('span', 'yol-durum tik', '✓'));
    if (d && d.icerik) { satir.type = 'button'; satir.addEventListener('click', () => dersAc(d)); }
    const li = el('li');
    li.append(satir);
    liste.append(li);
  }
  if (olaylar.length > profilGoster) gecmis.append(dugme(null, METIN.dahaFazla, () => { profilGoster += 30; profilCiz(); }));
  if (!okumaSunucuda && globalThis.Hesap) gecmis.append(el('p', 'sayfa-bilgi', METIN.okumaYerel));
  parcalar.push(gecmis);

  // Hesap: şifre değiştirme
  if (globalThis.Hesap) {
    const f = el('form', 'profil-sifre');
    const alan = (ad, etiket) => {
      const l = el('label', null, etiket);
      const i = el('input');
      Object.assign(i, { type: 'password', name: ad, autocomplete: 'new-password', minLength: 8, required: true });
      l.append(i);
      return l;
    };
    const not = el('p', 'sayfa-bilgi');
    not.setAttribute('role', 'status');
    const gonder = el('button', 'dugme', METIN.sifreDegistir);
    gonder.type = 'submit';
    f.append(alan('s1', METIN.sifreYeni), alan('s2', METIN.sifreTekrar), gonder, not);
    f.addEventListener('submit', async ev => {
      ev.preventDefault();
      const s1 = f.elements.s1.value;
      if (s1.length < 8) { not.textContent = METIN.sifreKisa; return; }
      if (s1 !== f.elements.s2.value) { not.textContent = METIN.sifreEslesmez; return; }
      gonder.disabled = true;
      try {
        await globalThis.Hesap.sifreDegistir(s1);
        f.reset();
        not.textContent = METIN.sifreTamam;
      } catch (e) { not.textContent = e.message; } finally { gonder.disabled = false; }
    });
    parcalar.push(profilBolum(METIN.hesapBolum, f));

    // KVKK md. 11: işlenen veriyi öğrenme ve silinmesini isteme.
    const bilgi = el('p', 'sayfa-bilgi', METIN.verilerAciklama);
    if (globalThis.Hesap.aydinlatma) {
      const a = el('a', null, METIN.aydinlatma);
      Object.assign(a, { href: 'aydinlatma.html', target: '_blank', rel: 'noopener' });
      bilgi.append(' ', a);
    }
    const indir = dugme(null, METIN.verileriIndir, async () => {
      indir.disabled = true;
      // Sunucudaki tam kayıt (soru ayrıntısı, olaylar); sunucuya ulaşılamazsa bu tarayıcıdaki geçmiş.
      const sunucu = await globalThis.Hesap.verilerim?.().catch(() => null);
      indir.disabled = false;
      const veri = { indirme: new Date().toISOString(), ...(sunucu || { hesap: h, ...Ilerleme.gecmis() }) };
      delete veri.okumaSunucuda;
      const url = URL.createObjectURL(new Blob([JSON.stringify(veri, null, 2)], { type: 'application/json' }));
      const l = Object.assign(document.createElement('a'), { href: url, download: `bilgi-agi-verilerim-${P.gun(Date.now())}.json` });
      document.body.append(l);
      l.click();
      l.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    const silKap = el('div', 'profil-sil');
    const silAc = dugme('tehlike', METIN.hesapSil, () => {
      const sf = el('form', 'profil-sifre');
      const l = el('label', null, METIN.hesapSilOnay(h?.kullanici_adi || ''));
      const i = el('input');
      Object.assign(i, { name: 'ad', autocomplete: 'off', spellcheck: false });
      i.setAttribute('autocapitalize', 'none');
      l.append(i);
      const sn = el('p', 'sayfa-bilgi');
      sn.setAttribute('role', 'status');
      const sd = el('button', 'dugme tehlike', METIN.hesapSilDugme);
      sd.type = 'submit';
      sf.append(l, sd, sn);
      sf.addEventListener('submit', async ev => {
        ev.preventDefault();
        if (i.value.trim().toLowerCase() !== h?.kullanici_adi) { sn.textContent = METIN.hesapSilYanlis; return; }
        sd.disabled = true;
        try { await globalThis.Hesap.hesabiSil(); location.reload(); } catch (e) { sn.textContent = e.message; sd.disabled = false; }
      });
      silKap.replaceChildren(sf);
      i.focus();
    });
    silKap.append(silAc);
    const eylem = el('div', 'profil-eylem');
    eylem.append(indir);
    parcalar.push(profilBolum(METIN.verilerBolum, bilgi, eylem, silKap));
  }
  sayfaGovde.replaceChildren(...parcalar);
}

// ---------- dar ekran: arama katmanı, Keşfet menüsü, süzgeç çipi, geri tuşu ----------
// Bir anda tek katman: menü açılınca panel kapanır; arama katmanı hepsinin üstündedir.
const araDugme = $('araDugme');
const menuDugme = $('menuDugme');
const perde = $('perde');
const suzgecCip = $('suzgecCip');
araDugme.innerHTML = ARA_SVG;
araDugme.setAttribute('aria-label', METIN.ara);
menuDugme.innerHTML = MENU_SVG;
menuDugme.append(el('span', null, METIN.menu));
$('araKapat').innerHTML = KAPAT_SVG;
$('araKapat').setAttribute('aria-label', METIN.araKapat);

function araAcik() { return document.body.classList.contains('ara-acik'); }
function menuAcik() { return document.body.classList.contains('menu-acik'); }
// klavye: arama simgesine dokununca evet; hazır ders listesi için hayır (liste klavyesiz gelir).
function araAc(klavye = true) {
  document.body.classList.add('ara-acik');
  menuKapat(false);
  if (klavye) ara.focus(); else { aramaYap(); $('araKapat').focus(); }
  katmanEsle();
}
function araKapat() {
  if (!araAcik()) return;
  document.body.classList.remove('ara-acik');
  ara.value = '';
  sonuclariCiz('');
  araDugme.focus();
  katmanEsle();
}
function menuAc() {
  document.body.classList.add('menu-acik');
  perde.hidden = false;
  menuDugme.setAttribute('aria-expanded', 'true');
  kapat();
  grupNav.scrollTop = 0;
  menuKapatDugme.focus();
  katmanEsle();
}
function menuKapat(odakla = true) {
  if (!menuAcik()) return;
  document.body.classList.remove('menu-acik');
  perde.hidden = true;
  menuDugme.setAttribute('aria-expanded', 'false');
  if (odakla) menuDugme.focus();
  katmanEsle();
}
araDugme.addEventListener('click', () => araAc());
$('araKapat').addEventListener('click', araKapat);
menuDugme.addEventListener('click', () => (menuAcik() ? menuKapat() : menuAc()));
perde.addEventListener('click', () => menuKapat());
suzgecCip.addEventListener('click', () => { durum.suzgec = null; yenile(); });
const suzgecAdi = s => (s.tur === 'grup' ? V.gruplar.find(g => g.id === s.id).ad
  : s.tur === 'alan' ? alanByKod.get(s.id).ad
  : s.tur === 'hazir' ? METIN.hazirMenu(hazirSayi)
  : `${paket.ad} · ${paket.seviyeler.find(x => x.id === s.id).ad}`);

// Telefonda geri tuşu açık katmanı kapatsın (siteden çıkmasın): katman açıkken geçmişte tek bir koruma kaydı durur.
// Katman arayüzden kapanınca koruma kaydı history.back() ile geri alınır; o popstate yok sayılır.
let geriBekle = false;
function katmanEsle() {
  if (!dar()) return;
  const acik = sayfaDurum || araAcik() || menuAcik() || durum.secili;
  const korunuyor = !!(history.state && history.state.katman);
  if (acik && !korunuyor) history.pushState({ katman: 1 }, '');
  else if (!acik && korunuyor && !geriBekle) { geriBekle = true; history.back(); }
}
window.addEventListener('popstate', () => {
  // Görsel büyüteci kendi geçmiş kaydını tutar: geri tuşu önce onu kapatır, dersi değil.
  if (buyutecGeri) { buyutecGeri = false; return; }
  if (!buyutec.hidden) { buyutecGizle(true); return; }
  if (geriBekle) geriBekle = false;
  else if (!dar()) return;
  else if (sayfaDurum) sayfaKapat();
  else if (araAcik()) araKapat();
  else if (menuAcik()) menuKapat();
  else kapat();
  // Geri dönülen kaydın adresi eski durumu taşır (#d/…): adres şimdiki duruma çekilir, gerekirse koruma yeniden kurulur.
  if (hashOku() && !sayfaDurum) hashYaz('');
  arayuzuEsle();
});

// Arayüz ve adres çubuğu aynı durumu göstersin (paylaşılabilir bağlantı).
function arayuzuEsle() {
  const s = durum.suzgec;
  grupNav.querySelectorAll('button[data-tur]').forEach(b => {
    b.setAttribute('aria-pressed', String(!!s && s.tur === b.dataset.tur && s.id === b.dataset.id));
  });
  grupNav.classList.toggle('suzgecli', !!s && s.tur !== 'paket' && s.tur !== 'hazir');
  hazirDugme.setAttribute('aria-pressed', String(!!s && s.tur === 'hazir'));
  seviyeKutusu.querySelectorAll('.seviye').forEach(b => {
    b.setAttribute('aria-pressed', String(!!s && s.tur === 'paket' && s.id === b.dataset.id));
  });
  suzgecCip.hidden = !s;
  if (s) {
    suzgecCip.textContent = `${suzgecAdi(s)}  ✕`;
    suzgecCip.setAttribute('aria-label', METIN.suzgecKaldir(suzgecAdi(s)));
  }
  const p = new URLSearchParams();
  if (param.has('sabit')) p.set('sabit', param.get('sabit'));
  if (durum.secili) p.set('dugum', durum.secili.id);
  if (s) p.set(s.tur, s.id);
  const yeni = `${location.pathname}${p.toString() ? `?${p}` : ''}${location.hash}`;
  // Gömülü çerçevede adres değiştirilemeyebilir; durum yine de çalışır.
  try { if (yeni !== location.pathname + location.search + location.hash) history.replaceState(history.state, '', yeni); } catch { /* yok say */ }
  katmanEsle();
}

// ---------- ders ve test sayfası ----------
// Güvenlik: yalnız ders_html innerHTML ile basılır (derlemede ham HTML kapalı üretildi, betikler/site_derle.py);
// soru kökü, şık ve açıklamalar textContent ile (satirIci yalnız `kod` ve **kalın** parçalarını öğeye çevirir).
const sayfa = $('sayfa');
const sayfaGovde = $('sayfaGovde');
const icerikOnbellek = new Map();
let sayfaDurum = null; // { mod: 'd' | 't', d }
let sayfaNo = 0; // geç gelen fetch eski görünümü ezmesin
let donusOdak = null;
const M = window.TestMotoru;

function hashOku() {
  if (location.hash === '#yol' && paket) return { mod: 'yol', d: null };
  if (location.hash === '#profil') return { mod: 'profil', d: null };
  if (location.hash === '#internetsiz') return { mod: 'internetsiz', d: null };
  const m = location.hash.match(/^#([dt])\/([a-z0-9-]+)$/);
  const d = m && dugumById.get(m[2]);
  return d && d.icerik ? { mod: m[1], d } : null;
}
function hashYaz(h) {
  try { history.replaceState(history.state, '', location.pathname + location.search + h); } catch { /* gömülü çerçeve */ }
}
function icerikGetir(id) {
  if (!icerikOnbellek.has(id)) {
    // no-cache: her açılışta sunucuya sorar (değişmediyse 304); yayından sonra eski ders metni kalmaz.
    const p = fetch(`icerik/${id}.json`, { cache: 'no-cache' }).then(y => { if (!y.ok) throw new Error(`${y.status}`); return y.json(); });
    p.catch(() => icerikOnbellek.delete(id));
    icerikOnbellek.set(id, p);
  }
  return icerikOnbellek.get(id);
}
// Soru metnindeki satır içi Markdown'un yalnız `kod` ve **kalın** kısmı; her parça textContent ile basılır.
// shortcut: *italik* ve [bağlantı](…) düz metin kalır; soru metinlerinde kullanılırsa eklenir.
function satirIci(metin) {
  const f = document.createDocumentFragment();
  String(metin).split(/`([^`]+)`/).forEach((p, i) => {
    if (i % 2) f.append(el('code', null, p));
    else p.split(/\*\*([^*]+)\*\*/).forEach((q, j) => { if (q) f.append(j % 2 ? el('strong', null, q) : q); });
  });
  return f;
}
const satirIciEl = (etiket, sinif, metin) => { const e = el(etiket, sinif); e.append(satirIci(metin)); return e; };
const gerekenDogru = n => Math.ceil((n * 4) / 5);

// Ders okuma süresi: yalnız sekme görünürken sayılır; sekme gizlenince ya da ders sayfasından çıkınca (5 sn'den uzunsa) kaydedilir.
// Telefonda arka plana atılan sekme pagehide almadan kapanabilir; bu yüzden gizlenince yazılır, dönünce yeni kayıt başlar.
let okuma = null; // { id, acilis, bas }
function okumaBitir() {
  if (!okuma) return;
  const sn = Math.round((performance.now() - okuma.bas) / 1000);
  if (sn >= 5) Ilerleme.okumaYaz(okuma.id, okuma.acilis, Math.min(sn, 14400));
  okuma = null;
}
function okumaBasla(d) {
  okumaBitir();
  if (!document.hidden) okuma = { id: d.id, acilis: new Date().toISOString(), bas: performance.now() };
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) okumaBitir();
  else if (sayfaDurum?.mod === 'd') okumaBasla(sayfaDurum.d);
});
window.addEventListener('pagehide', () => { okumaBitir(); testBirak(); });

// Test olayları ve soru düzeyinde kayıt (supabase/05-veri.sql: denemeler.ayrinti, olaylar).
let aktifTest = null;
function testBirak() {
  const t = aktifTest;
  aktifTest = null;
  if (t && !t.tekrar && t.sonuclar.length < t.sorular.length) { // yarıda kalan tekrar oturumu hiçbir şey yazmaz
    Ilerleme.olayYaz('test_birakildi', t.d.id, { cevaplanan: t.sonuclar.length, toplam: t.sorular.length, sure_sn: Math.round((performance.now() - t.basla) / 1000) });
  }
}
const istemciSinifi = () => `${dar() ? 'dar' : 'genis'}-${matchMedia('(pointer: coarse)').matches ? 'dokunmatik' : 'fare'}`;

// Ders ya da soru altında küçük bildirim formu; kayıt olay günlüğüne gider, yönetici sayfasında listelenir.
function bildirimDugmesi(d, soru = null) {
  const kap = el('div', 'bildir');
  const ac = dugme('bildir-ac', soru ? METIN.bildirSoru : METIN.bildir, () => {
    if (!globalThis.Hesap) { kap.replaceChildren(el('p', 'sayfa-bilgi', METIN.bildirHesapsiz)); return; }
    const f = el('form', 'bildir-form');
    const metin = el('textarea');
    Object.assign(metin, { rows: 3, maxLength: 1000, placeholder: METIN.bildirYer });
    metin.setAttribute('aria-label', METIN.bildirYer);
    const not = el('p', 'sayfa-bilgi');
    not.setAttribute('role', 'status');
    const gonder = el('button', 'dugme birincil', METIN.bildirGonder);
    gonder.type = 'submit';
    const eylem = el('div', 'bildir-eylem');
    eylem.append(gonder, dugme(null, METIN.bildirVazgec, () => kap.replaceChildren(ac)));
    f.append(metin, eylem, not);
    f.addEventListener('submit', ev => {
      ev.preventDefault();
      const m = metin.value.trim();
      if (m.length < 3) { not.textContent = METIN.bildirKisa; return; }
      Ilerleme.olayYaz('bildirim', d.id, { metin: m, soru, yer: soru ? 'soru' : 'ders', surum: V.surum || null });
      kap.replaceChildren(el('p', 'sayfa-bilgi', METIN.bildirTamam));
    });
    kap.replaceChildren(f);
    metin.focus();
  });
  kap.append(ac);
  return kap;
}

// Pratik görev kaydı: öğrencinin kendi beyanı (olay: gorev_tamam). Dersin tamamlanması yine teste bağlıdır.
function gorevKaydi(d) {
  const kap = el('div', 'bildir');
  const ciz = () => {
    const k = Ilerleme.gorevler()[d.id];
    if (k) { kap.replaceChildren(el('p', 'sayfa-bilgi', METIN.gorevTamam(tarihMetni(k.tarih), k.not))); return; }
    const f = el('form', 'bildir-form');
    const not = el('input');
    Object.assign(not, { type: 'text', maxLength: 300, placeholder: METIN.gorevNotYer });
    not.setAttribute('aria-label', METIN.gorevNotYer);
    const gonder = el('button', 'dugme birincil', METIN.gorevYaptim);
    gonder.type = 'submit';
    const eylem = el('div', 'bildir-eylem');
    eylem.append(gonder);
    f.append(not, eylem);
    f.addEventListener('submit', ev => { ev.preventDefault(); Ilerleme.gorevYaz(d.id, not.value.trim()); ciz(); });
    kap.replaceChildren(f);
  };
  ciz();
  return kap;
}

const SAYFA_MOD = new Set(['yol', 'profil', 'tekrar', 'internetsiz']); // düğüme bağlı olmayan sayfalar

async function sayfaAc(mod, d = null) {
  if (!SAYFA_MOD.has(mod) && (!d.icerik || (mod === 't' && !d.soru_sayisi))) return;
  okumaBitir();
  testBirak();
  if (!sayfaDurum) {
    donusOdak = document.activeElement;
    sayfa.classList.remove('kapaniyor');
    sayfa.hidden = false;
    document.body.classList.add('sayfa-acik');
    for (const e of $('kok').children) if (e !== sayfa && e.tagName !== 'SCRIPT') e.inert = true;
    if (graph) graph.pauseAnimation();
  }
  sayfaDurum = { mod, d };
  const no = ++sayfaNo;
  hashYaz(SAYFA_MOD.has(mod) ? `#${mod}` : `#${mod}/${d.id}`);
  katmanEsle();
  const alan = $('sayfaAlan');
  if (SAYFA_MOD.has(mod)) {
    alan.replaceChildren();
    $('sayfaBaslik').textContent = mod === 'yol' ? METIN.yolBaslik : mod === 'tekrar' ? METIN.tekrarBaslik
      : mod === 'internetsiz' ? METIN.internetsiz.baslik : globalThis.Hesap?.profil?.kullanici_adi || METIN.profilBaslik;
    if (mod === 'yol') yolCiz(); else if (mod === 'tekrar') tekrarBaslat(no); else if (mod === 'internetsiz') internetsizCiz(); else profilCiz();
    sayfa.scrollTop = 0;
    $('sayfaBaslik').focus();
    return;
  }
  alan.replaceChildren(renkNokta(d), el('span', 'sayfa-alan-ad', `${d.alan} · ${alanByKod.get(d.alan).ad}`));
  if (METIN.icerikDurumu[d.icerik_durumu]) alan.append(el('span', 'rozet taslak', METIN.icerikDurumu[d.icerik_durumu]));
  $('sayfaBaslik').textContent = d.ad;
  sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.yukleniyor));
  sayfa.scrollTop = 0;
  $('sayfaBaslik').focus();
  let c;
  try { c = await icerikGetir(d.id); } catch (hata) {
    console.warn('içerik yüklenemedi', d.id, hata);
    if (no === sayfaNo) {
      sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.icerikYuklenemedi), dugme('birincil', METIN.yenidenYukle, () => sayfaAc(mod, d)));
    }
    return;
  }
  if (no !== sayfaNo) return;
  if (mod === 'd') { dersCiz(d, c); okumaBasla(d); } else testBaslat(d, c);
}

function sayfaKapat() {
  if (!sayfaDurum) return;
  const t = aktifTest;
  if (t && t.sonuclar.length && t.sonuclar.length < t.sorular.length && !confirm(METIN.testCikis)) {
    // Vazgeçildi: geri tuşu ya da adres değişimi gelmiş olabilir; adres ve geri koruması geri kurulur.
    hashYaz(sayfaDurum.d ? `#${sayfaDurum.mod}/${sayfaDurum.d.id}` : `#${sayfaDurum.mod}`);
    katmanEsle();
    return;
  }
  okumaBitir();
  testBirak();
  sayfaDurum = null;
  sayfaNo++;
  // Kısa çıkış geçişi; bu sırada sayfa yeniden açılırsa (sayfaNo değişir) gizlenmez.
  const no = sayfaNo;
  sayfa.classList.add('kapaniyor');
  setTimeout(() => { sayfa.classList.remove('kapaniyor'); if (no === sayfaNo && !sayfaDurum) sayfa.hidden = true; }, SABIT ? 0 : 150);
  document.body.classList.remove('sayfa-acik');
  for (const e of $('kok').children) e.inert = false;
  hashYaz('');
  katmanEsle();
  if (graph && !document.hidden) graph.resumeAnimation();
  if (donusOdak && donusOdak.isConnected && donusOdak !== document.body) donusOdak.focus();
  else if (!panel.hidden) panel.focus();
}
$('sayfaKapat').innerHTML = KAPAT_SVG;
$('sayfaKapat').setAttribute('aria-label', METIN.sayfaKapat);
$('sayfaKapat').addEventListener('click', sayfaKapat);

function dersCiz(d, c) {
  const parcalar = [];
  if (METIN.icerikDurumu[c.durum]) parcalar.push(el('p', 'taslak-not', METIN.taslakNot));
  const ders = el('article', 'ders');
  ders.innerHTML = c.ders_html; // derlemede üretilen güvenli HTML (bkz. bölüm başı)
  ders.querySelector('h1')?.remove(); // ad sayfa başlığında
  parcalar.push(ders);
  if (c.gorev_html) {
    const gorev = el('article', 'ders gorev');
    gorev.innerHTML = c.gorev_html;
    gorev.querySelector('h1')?.remove();
    parcalar.push(el('h2', 'gorev-baslik', METIN.gorev), gorev, gorevKaydi(d));
  }
  // Dar ekranda geniş tablo sayfayı değil kendi kutusunu kaydırsın.
  for (const p of parcalar) p.querySelectorAll?.('table').forEach(t => { const k = el('div', 'tablo'); t.replaceWith(k); k.append(t); });
  const son = el('div', 'sayfa-eylem');
  if (d.soru_sayisi) {
    const n = Math.min(M.SORU_SAYISI, d.soru_sayisi);
    son.append(dugme('birincil', METIN.testeBasla, () => sayfaAc('t', d)), el('span', 'sayfa-bilgi', METIN.testBilgi(n, gerekenDogru(n))));
  }
  son.append(dugme(null, METIN.bulutaDon, sayfaKapat));
  sayfaGovde.replaceChildren(...parcalar, son, bildirimDugmesi(d));
}

function cevapMetni(o, cevap) {
  const s = o.soru;
  if (cevap === null) return METIN.bilinmedi;
  if (s.tur === 'sayisal') return s.birim === '%' ? `%${M.sayiYaz(cevap)}` : `${M.sayiYaz(cevap)} ${s.birim}`;
  if (s.tur === 'sirala') return cevap.map(k => s.secenekler[k]).join(' → ');
  return s.secenekler[cevap];
}

function testBaslat(d, c) {
  // Bazı parametre değerlerinde hesaplanamayan soru atlanır; test yine açılır.
  const sorular = M.soruSec(c.sorular).flatMap(s => { try { return [M.hazirla(s)]; } catch (e) { console.warn(s.id, e); return []; } });
  if (!sorular.length) { sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.icerikYuklenemedi)); return; }
  const t = { d, sorular, sonuclar: [], basla: performance.now() };
  aktifTest = t;
  Ilerleme.olayYaz('test_basladi', d.id, { soru: t.sorular.length });
  soruCiz(t);
}

function soruCiz(t) {
  const i = t.sonuclar.length;
  const o = t.sorular[i];
  const s = o.soru;
  const d = o.d || t.d; // tekrar oturumunda her soru kendi dersinden gelir
  const soruBasla = performance.now();
  const kutu = el('div', 'test');
  const ust = el('div', 'test-ust');
  const cubuk = el('div', 'cubuk');
  cubuk.append(el('span'));
  cubuk.firstChild.style.width = `${(i / t.sorular.length) * 100}%`;
  ust.append(el('span', null, METIN.soruNo(i + 1, t.sorular.length)), cubuk);

  const form = el('form', 'soru');
  form.noValidate = true;
  if (t.tekrar) form.append(el('p', 'sayfa-bilgi', METIN.tekrarDers(d.ad)));
  const kok = satirIciEl('p', 'kok', o.kok);
  kok.id = 'soruKok';
  form.append(kok);
  if (s.kod && s.kod.metin) {
    const pre = el('pre', 'kod');
    const code = el('code');
    s.kod.metin.replace(/\n$/, '').split('\n').forEach(satir => code.append(el('span', 'satir', satir)));
    pre.append(code);
    form.append(pre);
  }
  if (s.gorsel && s.gorsel.hazir === true) {
    const img = el('img', 'soru-gorsel');
    img.src = `icerik/${d.id}/${s.gorsel.dosya}`;
    img.alt = s.gorsel.alt;
    form.append(img);
  }

  let cevapOku;
  const duyuru = el('p', 'gizli');
  duyuru.setAttribute('aria-live', 'polite');
  if (s.tur === 'sayisal') {
    const etiket = el('label', 'sayi-alan');
    const girdi = el('input');
    Object.assign(girdi, { type: 'text', inputMode: 'decimal', autocomplete: 'off', spellcheck: false });
    girdi.setAttribute('aria-describedby', 'soruKok');
    // iPhone'un sayı klavyesinde eksi yok; düğme cevap hakkında ipucu vermez, her sayı sorusunda durur.
    const isaret = dugme(null, '±', () => { girdi.value = girdi.value.startsWith('-') ? girdi.value.slice(1) : `-${girdi.value}`; girdi.focus(); });
    isaret.setAttribute('aria-label', METIN.isaretDegistir);
    etiket.append(el('span', 'gizli', METIN.cevabin), girdi, el('span', 'birim', s.birim));
    // Düğme etiketin dışında: içeride olsa adı kutunun adına karışır.
    const alan = el('div', 'sayi-alan');
    alan.append(etiket, isaret);
    form.append(alan);
    cevapOku = () => M.sayiOku(girdi.value) ?? undefined;
  } else if (s.tur === 'sirala') {
    const sira = [...o.sira];
    const liste = el('ol', 'sirala');
    const ciz = (odakAnahtar, odakYon) => {
      liste.replaceChildren();
      sira.forEach((k, n) => {
        const li = el('li');
        li.dataset.anahtar = k;
        const yukari = dugme('ok', '↑', () => tasi(n, -1));
        const asagi = dugme('ok', '↓', () => tasi(n, 1));
        yukari.setAttribute('aria-label', METIN.yukari(s.secenekler[k]));
        asagi.setAttribute('aria-label', METIN.asagi(s.secenekler[k]));
        yukari.disabled = n === 0;
        asagi.disabled = n === sira.length - 1;
        li.append(el('span', 'sira-no', String(n + 1)), satirIciEl('span', 'metin', s.secenekler[k]), yukari, asagi);
        liste.append(li);
        if (k === odakAnahtar) {
          const hedefDugme = odakYon < 0 ? yukari : asagi;
          (hedefDugme.disabled ? (odakYon < 0 ? asagi : yukari) : hedefDugme).focus();
        }
      });
    };
    const tasi = (n, yon) => {
      const m = n + yon;
      if (m < 0 || m >= sira.length) return;
      [sira[n], sira[m]] = [sira[m], sira[n]];
      ciz(sira[m], yon);
      duyuru.textContent = METIN.tasindi(s.secenekler[sira[m]], m + 1);
    };
    ciz();
    liste.setAttribute('aria-describedby', 'soruKok');
    form.append(el('p', 'sayfa-bilgi', METIN.siraIpucu), liste);
    cevapOku = () => [...sira];
  } else {
    const grup = el('fieldset', 'secenekler');
    grup.setAttribute('aria-labelledby', 'soruKok');
    o.sira.forEach((k, n) => {
      const etiket = el('label', 'secenek');
      etiket.dataset.anahtar = k;
      const r = el('input');
      Object.assign(r, { type: 'radio', name: 'cevap', value: k });
      etiket.append(r, el('span', 'harf', String.fromCharCode(65 + n)), satirIciEl('span', 'metin', s.secenekler[k]));
      grup.append(etiket);
    });
    form.append(grup);
    cevapOku = () => form.querySelector('input[name="cevap"]:checked')?.value;
  }

  const geri = el('div', 'geri');
  geri.setAttribute('aria-live', 'polite');
  const eylem = el('div', 'test-eylem');
  const cevapla = el('button', 'dugme birincil', METIN.cevapla);
  cevapla.type = 'submit';
  eylem.append(cevapla, dugme(null, METIN.bilmiyorum, () => cevapIsle(null)));
  form.append(geri, eylem, duyuru); // geri bildirim düğmenin üstünde: önce okunur, sonra geçilir

  form.addEventListener('submit', e => {
    e.preventDefault();
    const cevap = cevapOku();
    if (cevap === undefined) { geri.replaceChildren(el('p', 'uyari', s.tur === 'sayisal' ? METIN.sayiGir : METIN.secimYap)); return; }
    cevapIsle(cevap);
  });

  function cevapIsle(cevap) {
    if (t.sonuclar.length !== i) return; // çift tık
    const sonuc = M.denetle(o, cevap);
    // "1.500" iki okumalı gelir ([1500, 1.5]); kayda ve ekrana doğru sayılan okuma, yoksa ilki girer.
    if (s.tur === 'sayisal' && Array.isArray(cevap)) cevap = cevap.find(c => M.denetle(o, c).dogru) ?? cevap[0];
    t.sonuclar.push({ o, cevap, ...sonuc, sure_ms: Math.round(performance.now() - soruBasla) });
    form.querySelectorAll('input, button').forEach(x => { x.disabled = true; });
    form.querySelectorAll('.secenek').forEach(e => {
      if (e.dataset.anahtar === o.dogru) e.dataset.durum = 'dogru';
      else if (e.dataset.anahtar === cevap) e.dataset.durum = 'yanlis';
    });
    const parca = [el('p', `hukum ${sonuc.dogru ? 'dogru' : 'yanlis'}`, sonuc.dogru ? METIN.dogru : cevap === null ? METIN.bilinmedi : METIN.yanlis)];
    if (sonuc.neden) parca.push(satirIciEl('p', 'neden', M.doldur(sonuc.neden, o)));
    if (!sonuc.dogru) {
      const p = el('p');
      p.append(el('b', null, `${METIN.dogruCevap}: `), satirIci(cevapMetni(o, o.dogru)));
      parca.push(p);
    }
    const aciklama = el('p', 'aciklama');
    aciklama.append(el('b', null, `${o.ornekDisi ? METIN.aciklamaOrnek : METIN.aciklama}: `), satirIci(M.doldur(s.aciklama, o)));
    parca.push(aciklama, bildirimDugmesi(d, s.id));
    geri.replaceChildren(...parca);
    const son = t.sonuclar.length === t.sorular.length;
    if (son) (t.tekrar ? tekrarKaydet : testKaydet)(t); // sonuç ekranı açılmadan sayfa kapanırsa da kayıt gitsin
    const ileri = dugme('birincil', son ? METIN.sonucuGor : METIN.sonraki, () => (son ? (t.tekrar ? tekrarSonucCiz : sonucCiz)(t) : soruCiz(t)));
    eylem.replaceChildren(ileri);
    ileri.focus();
  }

  kutu.append(ust, form);
  sayfaGovde.replaceChildren(kutu);
  sayfa.scrollTop = 0;
  (form.querySelector('input:not(:disabled), .ok:not(:disabled)') || cevapla).focus({ preventScroll: true });
}

function testKaydet(t) {
  const p = M.puanla(t.sonuclar);
  aktifTest = null;
  // Her deneme geçmişe yazılır; geçilmiş düğümün geri kapanmaması kuralı Ilerleme'de.
  // ayrinti: hangi soru, hangi sürüm, verilen cevap, şık sırası ve üretilen değerler; sonradan yeniden üretilemez.
  const ayrinti = t.sonuclar.map(x => ({
    soru: x.o.soru.id, hash: x.o.soru.soru_hash || null, cevap: x.cevap, dogru: x.dogru, sure_ms: x.sure_ms,
    ...(x.o.sira ? { sira: x.o.sira } : {}), ...(x.o.degerler ? { degerler: x.o.degerler } : {}),
  }));
  Ilerleme.dugumSonucuYaz(t.d.id, {
    ...p, tarih: new Date().toISOString(), ayrinti, icerik_surumu: V.surum || null,
    sure_sn: Math.min(86400, Math.round((performance.now() - t.basla) / 1000)), istemci: istemciSinifi(),
  });
}

function sonucCiz(t) {
  const p = M.puanla(t.sonuclar);
  const kutu = el('div', `sonuc ${p.gecti ? 'gecti' : 'gecmedi'}`);
  const baslik = el('h2', null, METIN.sonuc);
  baslik.tabIndex = -1;
  const puan = el('p', 'puan');
  puan.append(el('b', null, `${p.dogru} / ${p.toplam}`), el('span', null, p.gecti ? METIN.gectin : METIN.gecemedin));
  kutu.append(baslik);
  if (p.gecti) kutu.append(el('p', 'tamam-not', METIN.dersTamamlandi));
  kutu.append(puan, el('p', 'sayfa-bilgi', METIN.gecmeKurali(gerekenDogru(p.toplam), p.toplam)));
  const yanlis = t.sonuclar.filter(x => !x.dogru);
  if (yanlis.length) {
    kutu.append(el('h3', null, METIN.yanlislar));
    const ul = el('ol', 'yanlislar');
    for (const x of yanlis) {
      const li = el('li');
      const senin = el('p');
      senin.append(el('b', null, `${METIN.seninCevabin}: `), satirIci(cevapMetni(x.o, x.cevap)));
      const dogru = el('p');
      dogru.append(el('b', null, `${METIN.dogruCevap}: `), satirIci(cevapMetni(x.o, x.o.dogru)));
      li.append(satirIciEl('p', 'kok', x.o.kok), senin, dogru);
      ul.append(li);
    }
    kutu.append(ul);
  } else kutu.append(el('p', null, METIN.hepsiDogru));
  const eylem = el('div', 'sayfa-eylem');
  if (p.gecti) {
    const n = siradaki();
    eylem.append(n ? dugme('birincil', METIN.siradakiDugme(n.ad), () => dersAc(n))
      : dugme('birincil', METIN.yolGor, () => sayfaAc('yol')));
  }
  eylem.append(dugme(p.gecti ? null : 'birincil', METIN.dersiYenidenAc, () => sayfaAc('d', t.d)),
    dugme(null, METIN.yenidenDene, () => sayfaAc('t', t.d)), dugme(null, METIN.bulutaDon, sayfaKapat));
  kutu.append(eylem);
  sayfaGovde.replaceChildren(kutu);
  sayfa.scrollTop = 0;
  baslik.focus();
}

// Tekrar oturumu test arayüzünü (soruCiz) kullanır; dersin geçti durumuna ve deneme geçmişine dokunmaz.
async function tekrarBaslat(no) {
  sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.yukleniyor));
  let havuzlar;
  const { vadeli, hatali, acik } = tekrarDugumleri();
  const yukle = async (d, v) => ({ dugum_id: d.id, vadeli: v, sorular: (await icerikGetir(d.id)).sorular });
  try {
    havuzlar = await Promise.all([...vadeli.map(d => yukle(d, true)), ...hatali.map(d => yukle(d, false))]);
  } catch (hata) {
    console.warn('tekrar içeriği yüklenemedi', hata);
    if (no === sayfaNo) sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.icerikYuklenemedi), dugme('birincil', METIN.yenidenYukle, () => sayfaAc('tekrar')));
    return;
  }
  if (no !== sayfaNo) return;
  // Bazı parametre değerlerinde hesaplanamayan soru atlanır (testBaslat ile aynı).
  const sorular = Tekrar.oturum(havuzlar, acik).flatMap(({ dugum_id, soru }) => {
    try { return [{ ...M.hazirla(soru), d: dugumById.get(dugum_id) }]; } catch (e) { console.warn(soru.id, e); return []; }
  });
  if (!sorular.length) { sayfaGovde.replaceChildren(el('p', 'sayfa-bilgi', METIN.icerikYuklenemedi)); return; }
  aktifTest = { tekrar: true, d: null, vadesiz: new Set(hatali.map(d => d.id)), sorular, sonuclar: [], basla: performance.now() };
  soruCiz(aktifTest);
}

const tekrarSonuclari = t => Tekrar.dugumSonuclari(t.sonuclar.map(x => ({ dugum_id: x.o.d.id, soru: x.o.soru.id, dogru: x.dogru })));
// Düğüm başına bir olay, oturum sonunda; soru başına sonuç açık hataları kapatır ya da açar.
function tekrarKaydet(t) {
  aktifTest = null;
  for (const x of tekrarSonuclari(t)) Ilerleme.tekrarYaz(x.dugum_id, x.dogru, x.sorular, x.sonuc, t.vadesiz.has(x.dugum_id));
  tekrarCiz();
}

function tekrarSonucCiz(t) {
  const kutu = el('div', 'sonuc');
  const baslik = el('h2', null, METIN.sonuc);
  baslik.tabIndex = -1;
  const puan = el('p', 'puan');
  puan.append(el('span', null, METIN.tekrarPuan(t.sonuclar.length, t.sonuclar.filter(x => x.dogru).length)));
  kutu.append(baslik, puan);
  const yanlis = tekrarSonuclari(t).filter(x => !x.dogru);
  if (yanlis.length) {
    kutu.append(el('h3', null, METIN.tekrarYanlislar));
    const ul = el('ul', 'yanlislar');
    for (const x of yanlis) {
      const d = dugumById.get(x.dugum_id);
      const a = el('a', null, d.ad);
      a.href = `#d/${d.id}`; // sayfaGovde tıklama işleyicisi dersi açar
      const li = el('li');
      li.append(a, el('p', null, METIN.tekrarYarin));
      ul.append(li);
    }
    kutu.append(ul);
  } else kutu.append(el('p', null, METIN.tekrarHepsi));
  const eylem = el('div', 'sayfa-eylem');
  eylem.append(dugme('birincil', METIN.bulutaDon, sayfaKapat));
  kutu.append(eylem);
  sayfaGovde.replaceChildren(kutu);
  sayfa.scrollTop = 0;
  baslik.focus();
}

// İlerleme: halka, sayaç ve açık panel tek kaynaktan.
function ilerlemeEsle(kayit) {
  for (const [id, e] of gecilenHalkalar) if (!kayit[id] || !kayit[id].gecti) { e.remove(); gecilenHalkalar.delete(id); }
  for (const [id, k] of Object.entries(kayit)) {
    if (!k.gecti || gecilenHalkalar.has(id) || !dugumById.has(id)) continue;
    const e = el('div', 'gecti-halka');
    e.style.display = 'none';
    etiketKatmani.append(e);
    gecilenHalkalar.set(id, e);
  }
  kayitlar = kayit;
  $('gecilen').replaceChildren(el('span', 'ayrac', ' · '), el('span', 'tik', METIN.gecilen(gecilenHalkalar.size)));
  if (durum.secili) paneliCiz(durum.secili);
  siradakiCiz();
  tekrarCiz();
  if (sayfaDurum?.mod === 'profil') profilCiz(); // giriş sonrası sunucu kayıtları geldi
  if (sayfaDurum?.mod === 'internetsiz') internetsizYenile(); // hesap bağlandı
  if (graph) yenile(); // tamamlanan düğüm rengi ve etiketteki ✓
}
Ilerleme.dinle(ilerlemeEsle);
ilerlemeEsle(Ilerleme.oku());
// Sunucuya gönderilemeyen kayıt varsa alt bant; kayıt kuyrukta güvende, kullanıcı yalnız bilgilendirilir.
const bekleyenBant = el('div', 'bekleyen-bant');
bekleyenBant.setAttribute('role', 'status');
bekleyenBant.hidden = true;
document.body.append(bekleyenBant);
// Aynı bant yeni sürümü de duyurur (cevrimdisi.js); yenileme bekleyen kayıtları silmez, bant sonra geri gelir.
let bekleyenSayi = 0;
let guncellemeVar = false;
function bantCiz() {
  bekleyenBant.hidden = !guncellemeVar && !bekleyenSayi;
  bekleyenBant.classList.toggle('guncelleme', guncellemeVar);
  if (guncellemeVar) bekleyenBant.replaceChildren(el('span', null, METIN.guncelleme), dugme(null, METIN.yenile, () => location.reload()));
  else if (bekleyenSayi) bekleyenBant.replaceChildren(el('span', null, METIN.bekleyen(bekleyenSayi)), dugme(null, METIN.simdiDene, () => Ilerleme.bosalt()));
}
Ilerleme.bekleyenDinle(n => { bekleyenSayi = n; bantCiz(); internetsizYenile(); });

// ---------- internetsiz kullanım (#internetsiz) ----------
// Alt şeritte her zaman görünen düğme ve bölüm: en üstte tek hüküm ve tek sıradaki adım, altında durum, bu cihazın adımları.
const NI = METIN.internetsiz;
const kurulu = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ORTAM = globalThis.Cevrimdisi?.ortam(navigator.userAgent, kurulu(), navigator.maxTouchPoints > 1)
  || { cihaz: 'masaustu', uygulamaIci: false, kurulu: false };
let cevrimdisi = { destek: false, hazir: false, guncelleme: false, iniyor: null, yarida: false };
let kurIstegi = null; // Android Chrome: siteyi kurma isteği (beforeinstallprompt)
let depoBilgi = null; // { kalici, mb }
let internetsizCanli = null; // bölümün durumla değişen kısmı
const altDugme = el('button', 'alt-dugme');
altDugme.type = 'button';
altDugme.addEventListener('click', () => sayfaAc('internetsiz'));
$('gecilen').after(' · ', altDugme);
const menuInternetsiz = el('button', 'menu-surum', NI.baslik);
menuInternetsiz.type = 'button';
menuInternetsiz.addEventListener('click', () => { sayfaAc('internetsiz'); menuKapat(false); }); // önce sayfa: geri koruması ona kalsın (Yol satırı gibi)
grupNav.querySelector('.menu-surum').before(menuInternetsiz);

function altDugmeCiz() {
  const d = cevrimdisi;
  altDugme.textContent = !d.destek ? NI.alt.yok : d.hazir ? NI.alt.hazir : d.yarida ? NI.alt.yarida
    : d.iniyor ? NI.alt.iniyor(d.iniyor.bitti, d.iniyor.toplam) : NI.alt.bekle;
  altDugme.classList.toggle('hazir', d.destek && d.hazir);
}
// Hüküm ve tek sıradaki adım: { hazir, adim, metin, dugme: [metin, işlev] }. Sıra önemlidir: ilk eksik kazanır.
function hukum() {
  const d = cevrimdisi;
  const A = NI.adim;
  if (ORTAM.uygulamaIci) return { hazir: false, adim: 'uygulamaIci', metin: A.uygulamaIci };
  if (!d.destek) return { hazir: false, adim: 'tarayici', metin: A.tarayici[ORTAM.cihaz] };
  if (!globalThis.Hesap) return { hazir: false, adim: 'giris', metin: A.giris, dugme: [A.girisDugme, () => location.reload()] };
  if (!d.hazir && d.yarida) return { hazir: false, adim: 'yarida', metin: A.yarida, dugme: [A.yenidenDene, () => location.reload()] };
  if (!d.hazir) {
    const metin = d.iniyor ? A.iniyor(d.iniyor.bitti, d.iniyor.toplam) : navigator.onLine ? A.basliyor : A.internetYok;
    return { hazir: false, adim: 'indir', metin };
  }
  if (ORTAM.cihaz === 'ios' && !ORTAM.kurulu) return { hazir: false, adim: 'anaEkran', metin: A.anaEkran };
  if (bekleyenSayi) return { hazir: true, adim: 'gonder', metin: A.bekleyen(bekleyenSayi), dugme: [A.gonder, gonderDene] };
  if (kurIstegi && ORTAM.cihaz === 'android') return { hazir: true, adim: 'kur', metin: A.kur, dugme: [A.kurDugme, kur] };
  return { hazir: true, adim: 'yok' };
}
const isaretli = (etiket, tamam, metin) => {
  const e = el(etiket, tamam ? 'tamam' : 'eksik');
  e.append(el('span', 'isaret', tamam ? '✓' : '!'), el('span', 'gizli', tamam ? NI.tamam : NI.eksik), el('span', null, metin));
  e.firstChild.setAttribute('aria-hidden', 'true');
  return e;
};
function internetsizCanliCiz() {
  const d = cevrimdisi;
  const h = hukum();
  const odak = document.activeElement?.dataset?.odak;
  const kart = el('section', `internetsiz-hukum hud ${h.hazir ? 'hazir' : 'degil'}`);
  Object.assign(kart.dataset, { hukum: h.hazir ? 'hazir' : 'degil', adim: h.adim });
  kart.append(isaretli('p', h.hazir, h.hazir ? NI.hazir : NI.degil));
  kart.firstChild.classList.add('internetsiz-karar');
  if (h.metin) kart.append(satirIciEl('p', 'internetsiz-adim', h.metin));
  if (h.dugme) {
    const b = dugme('birincil', h.dugme[0], h.dugme[1]);
    b.dataset.odak = h.adim;
    const eylem = el('div', 'sayfa-eylem');
    eylem.append(b);
    kart.append(eylem);
  }
  const satir = (ad, tamam, metin) => { const e = isaretli('li', tamam, metin); e.dataset.satir = ad; return e; };
  const liste = el('ul', 'internetsiz-durum');
  liste.append(
    satir('indi', d.hazir, d.hazir ? NI.durum.indi : d.yarida ? NI.durum.yarida : d.iniyor ? NI.durum.iniyor(d.iniyor.bitti, d.iniyor.toplam) : NI.durum.inmedi),
    satir('giris', !!globalThis.Hesap, globalThis.Hesap ? NI.durum.giris : NI.durum.girisYok),
    satir('bekleyen', !bekleyenSayi, bekleyenSayi ? NI.durum.bekleyen(bekleyenSayi) : NI.durum.bekleyenYok),
    satir('baglanti', navigator.onLine, navigator.onLine ? NI.durum.internet : NI.durum.internetYok),
  );
  const parcalar = [kart, liste];
  if (depoBilgi) {
    const ayrinti = el('details', 'internetsiz-ayrinti');
    ayrinti.open = !!internetsizCanli?.querySelector('details[open]');
    const ic = el('ul', 'internetsiz-durum');
    ic.append(satir('kalici', depoBilgi.kalici, depoBilgi.kalici ? NI.durum.kalici : NI.durum.kaliciDegil));
    if (depoBilgi.mb !== null) ic.append(el('li', 'bilgi', NI.durum.yer(depoBilgi.mb)));
    ayrinti.append(el('summary', null, NI.ayrinti), ic);
    parcalar.push(ayrinti);
  }
  internetsizCanli.replaceChildren(...parcalar);
  if (odak) internetsizCanli.querySelector(`[data-odak="${odak}"]`)?.focus();
}
function internetsizYenile() {
  if (sayfaDurum?.mod === 'internetsiz' && internetsizCanli?.isConnected) internetsizCanliCiz();
}
// Adım metni: **kalın** ve satır içi simgeler ({menu}: ⋮, {paylas}: iOS paylaş simgesi).
const PAYLAS_SVG = '<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M8 1v11M4 5l4-4 4 4M3 8H1v9h14V8h-2" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>';
function adimEl(metin) {
  const li = el('li');
  metin.split(/\{(menu|paylas)\}/).forEach((p, i) => {
    if (!(i % 2)) { li.append(satirIci(p)); return; }
    const s = el('span', 'simge-ic');
    s.setAttribute('role', 'img');
    if (p === 'menu') { s.textContent = '⋮'; s.setAttribute('aria-label', NI.menuEtiket); } else { s.innerHTML = PAYLAS_SVG; s.setAttribute('aria-label', NI.paylasEtiket); }
    li.append(s);
  });
  return li;
}
function cihazAdimlari(cihaz) {
  const ol = el('ol', 'internetsiz-adimlar');
  ol.dataset.cihaz = cihaz;
  NI.adimlar[cihaz].forEach(a => ol.append(adimEl(a)));
  return cihaz === 'ios' ? [ol, el('p', 'internetsiz-not', NI.iosNot)] : [ol];
}
function internetsizCiz() {
  internetsizCanli = el('div', 'internetsiz-canli');
  internetsizCanliCiz();
  const baska = el('details', 'internetsiz-ayrinti');
  baska.append(el('summary', null, NI.baskaCihaz));
  for (const c of ['android', 'ios', 'masaustu']) if (c !== ORTAM.cihaz) baska.append(el('h3', null, NI.cihazAd[c]), ...cihazAdimlari(c));
  const kurallar = el('ul', 'internetsiz-kurallar');
  NI.kurallar.forEach(k => kurallar.append(satirIciEl('li', null, k)));
  const not = el('p', 'internetsiz-not');
  not.setAttribute('role', 'status');
  const ara = dugme(null, NI.guncelle, async () => {
    ara.disabled = true;
    const sonuc = await (globalThis.Cevrimdisi?.guncelle() ?? null);
    ara.disabled = false;
    not.textContent = sonuc === true ? NI.guncelleSonuc.yeni : sonuc === false ? NI.guncelleSonuc.yok : NI.guncelleSonuc.ag;
  });
  const eylem = el('div', 'sayfa-eylem');
  eylem.append(ara);
  sayfaGovde.replaceChildren(internetsizCanli, profilBolum(NI.buCihaz(NI.cihazAd[ORTAM.cihaz]), ...cihazAdimlari(ORTAM.cihaz)), baska,
    profilBolum(NI.kurallarBaslik, kurallar), eylem, not);
  // Ayrıntı: tarayıcının indirilenleri silmeme sözü ve kullanılan yer (destek yoksa satır çıkmaz).
  const st = navigator.storage;
  if (st?.persisted) {
    Promise.all([st.persisted(), st.estimate?.().catch(() => null)]).then(([kalici, t]) => {
      depoBilgi = { kalici, mb: t?.usage != null ? Math.round(t.usage / 1e6) : null };
      internetsizYenile();
    }, () => {});
  }
}
async function gonderDene() {
  const n = bekleyenSayi;
  internetsizCanli.querySelector('.internetsiz-adim').textContent = NI.gonderiliyor;
  // Oturum süresi dolmuşken internetsiz gönderim uzun sürebilir: en çok 10 sn beklenir, kayıtlar kuyrukta kalır.
  await Promise.race([Ilerleme.bosalt(), new Promise(c => setTimeout(c, 10000))]);
  if (bekleyenSayi === n) internetsizYenile(); // sayı değişmediyse bekleyenDinle çağrılmamış olabilir
}
async function kur() {
  const k = kurIstegi;
  kurIstegi = null;
  await k?.prompt();
  internetsizYenile();
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurIstegi = e; internetsizYenile(); });
addEventListener('appinstalled', () => { kurIstegi = null; internetsizYenile(); });
addEventListener('online', internetsizYenile);
addEventListener('offline', internetsizYenile);
globalThis.Cevrimdisi?.dinle(d => {
  cevrimdisi = d;
  guncellemeVar = d.guncelleme;
  bantCiz();
  altDugmeCiz();
  internetsizYenile();
});
altDugmeCiz();
// Ders içindeki [[id]] bağlantısı adres gezinmesi yapmadan açılır: dar ekranda gezinme, geri tuşu
// korumasına (popstate) takılıp dersi kapatıyordu.
// Ders görseline dokununca büyüteç açılır: görsel ekrana sığar; dokununca gerçek boyutuna büyür ve iki yönde
// kaydırılır. İki parmakla yakınlaşma da çalışır. Geri tuşu ve Esc büyüteci kapatır, dersi değil.
const buyutec = el('div', 'buyutec');
buyutec.hidden = true;
buyutec.setAttribute('role', 'dialog');
buyutec.setAttribute('aria-modal', 'true');
buyutec.setAttribute('aria-label', METIN.gorselBuyut);
const buyutecKapat = el('button', 'kapat');
buyutecKapat.type = 'button';
buyutecKapat.innerHTML = KAPAT_SVG;
buyutecKapat.setAttribute('aria-label', METIN.gorselKapat);
buyutec.tabIndex = -1; // görsele tıklayınca odak büyüteçte kalsın, Esc dersi kapatmasın
document.body.append(buyutec);
let buyutecDonus = null;
let buyutecGeri = false; // büyüteci arayüzden kapatınca yapılan history.back(); o popstate yok sayılır
function buyutecAc(img) {
  const kopya = el('img');
  kopya.src = img.currentSrc || img.src;
  kopya.alt = img.alt;
  // Gerçek boyut ekrandan küçükse büyütülmüş hali ekranın iki katı genişlikte gösterilir.
  buyutec.style.setProperty('--w', Math.max(img.naturalWidth || 0, innerWidth * 2));
  buyutec.classList.remove('buyuk');
  buyutec.replaceChildren(kopya, buyutecKapat);
  buyutec.hidden = false;
  buyutecDonus = img;
  history.pushState({ buyutec: 1 }, '');
  buyutecKapat.focus();
}
function buyutecGizle(geriden = false) {
  if (buyutec.hidden) return;
  buyutec.hidden = true;
  buyutec.replaceChildren();
  if (!geriden && history.state?.buyutec) { buyutecGeri = true; history.back(); }
  buyutecDonus?.focus?.();
}
buyutec.addEventListener('click', o => {
  if (o.target === buyutec || o.target.closest('.kapat')) { buyutecGizle(); return; }
  if (o.target.tagName !== 'IMG') return;
  // Büyütülen noktayı ekranın ortasında tut.
  const r = o.target.getBoundingClientRect();
  const fx = (o.clientX - r.left) / r.width, fy = (o.clientY - r.top) / r.height;
  buyutec.classList.toggle('buyuk');
  if (buyutec.classList.contains('buyuk')) {
    const b = o.target.getBoundingClientRect();
    buyutec.scrollTo(b.width * fx - innerWidth / 2 + 12, b.height * fy - innerHeight / 2 + 12);
  }
});
buyutec.addEventListener('keydown', o => { if (o.key === 'Escape') { o.stopPropagation(); o.preventDefault(); buyutecGizle(); } });
sayfaGovde.addEventListener('click', o => {
  const img = o.target.closest('.ders img');
  if (img) { buyutecAc(img); return; }
  const a = o.target.closest('a[href^="#d/"]');
  const d = a && dugumById.get(a.getAttribute('href').slice(3));
  if (!d) return;
  o.preventDefault();
  if (sayfaDurum?.d) Ilerleme.olayYaz('ders_bag', sayfaDurum.d.id, { hedef: d.id });
  if (d.icerik) dersAc(d); else { sayfaKapat(); sec(d); }
});
window.addEventListener('hashchange', () => {
  const h = hashOku();
  if (!h) {
    // Ders içindeki bağlantı içeriği olmayan düğüme gidiyorsa (#d/<id>) sayfa kapanır, düğümün paneli açılır.
    const d = dugumById.get((location.hash.match(/^#d\/([a-z0-9-]+)$/) || [])[1]);
    sayfaKapat();
    if (d) { hashYaz(''); sec(d); }
    return;
  }
  if (h.d && durum.secili !== h.d) sec(h.d);
  sayfaAc(h.mod, h.d);
});

// ---------- adres durumu ----------
for (const tur of ['grup', 'alan', 'paket', 'hazir']) {
  if (param.has(tur)) suzgecKur(tur, param.get(tur));
}
if (durum.suzgec && durum.suzgec.tur === 'paket') { seviyeKutusu.hidden = false; paketDugme.setAttribute('aria-expanded', 'true'); }
arayuzuEsle();
// Konsoldan inceleme ve otomatik deneme için.
// surumDugmesi: hesap.js giriş ekranına aynı "yenilikler" düğmesini koyar.
// profilAc: hesap.js kullanıcı adına bağlar. Adres (#profil) atamak dar ekranda geri tuşu korumasına takılır; doğrudan açılır.
window.bulut = { durum, dugumById, surumDugmesi, profilAc: () => { menuKapat(false); sayfaAc('profil'); }, get graph() { return graph; } };
const ilkSayfa = hashOku();
if (ilkSayfa) sayfaAc(ilkSayfa.mod, ilkSayfa.d);
sahneKur().then(() => {
  // WebGL yoksa da adresteki düğümün paneli açılsın.
  const ilk = dugumById.get(param.get('dugum')) || ilkSayfa?.d;
  if (!graph && ilk) paneliCiz(ilk);
});
requestAnimationFrame(kare);
