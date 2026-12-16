// Çevrimdışı kullanım: servis çalışanını (sw.js; yalnız derlenmiş sitede vardır) kaydeder, dış kitaplıkları önbelleğe
// aldırır, indirme ilerlemesini ve yeni sürümü haber verir.
//   isit()     → sayfanın yüklediği dış adresleri servis çalışanına bildirir (kitaplıklar yüklendikten sonra çağrılır)
//   dinle(fn)  → fn({ destek, hazir, guncelleme, iniyor, yarida }); destek: tarayıcı internetsiz açılışı destekler,
//                hazir: site internetsiz açılabilir, guncelleme: yeni sürüm indi, yenileme bekliyor,
//                iniyor: { bitti, toplam } indirme sürerken (hazir da true ise yeni sürüm iniyor), yarida: indirme yarıda kaldı (yenileyince sürer)
//   guncelle() → yeni sürüm arar; true: yeni sürüm iniyor, false: yok, null: sunucuya ulaşılamadı
//   ortam(ua, kurulu, dokunmatik) → { cihaz: 'android' | 'ios' | 'masaustu', uygulamaIci, kurulu } (DOM'suz; web/cevrimdisi.test.mjs)
globalThis.Cevrimdisi = (() => {
  'use strict';
  // Uygulama içi tarayıcı: Instagram, Facebook, TikTok… kendi adını ekler; Android WebView "; wv)" taşır; iOS'ta
  // uygulama içi görünümde "Safari/" sürüm parçası yoktur. iPadOS Safari masaüstü (Macintosh) adıyla gelir: dokunmatik
  // ekranlı Mac olmadığı için dokunmatik + Macintosh iPad sayılır.
  // shortcut: WhatsApp bağlantıyı Android'de Chrome sekmesinde, iOS'ta Safari görünümünde açar; adı geçmez, ayırt edilemez.
  function ortam(ua = '', kurulu = false, dokunmatik = false) {
    const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && dokunmatik);
    const android = !ios && /Android/.test(ua);
    const uygulamaIci = !kurulu && (/Instagram|FBAN|FBAV|FB_IAB|FBIOS|WhatsApp|Snapchat|TikTok|musical_ly|BytedanceWebview|Line\//.test(ua)
      || (android && /; wv\)/.test(ua)) || (ios && !/Safari\//.test(ua)));
    return { cihaz: ios ? 'ios' : android ? 'android' : 'masaustu', uygulamaIci, kurulu };
  }

  const sw = globalThis.navigator?.serviceWorker;
  const destek = !!sw && /^https?:$/.test(globalThis.location?.protocol);
  const durum = { destek, hazir: false, guncelleme: false, iniyor: null, yarida: false };
  const dinleyiciler = new Set();
  const dinle = fn => { dinleyiciler.add(fn); fn({ ...durum }); };
  if (!destek) return { isit() {}, dinle, guncelle: async () => null, ortam };
  const degisti = d => { Object.assign(durum, d); dinleyiciler.forEach(fn => fn({ ...durum })); };

  let denetimli = !!sw.controller; // false: ilk kurulum; devralma güncelleme sayılmaz
  let kayit = null;
  sw.register('sw.js').then(k => {
    kayit = k;
    // Yeni sürüm inmeye başladı (ilk kurulum değil): alt şerit ilk ilerleme mesajını beklemeden gösterir.
    k.addEventListener('updatefound', () => { if (denetimli) degisti({ iniyor: { bitti: 0, toplam: 0 }, yarida: false }); });
  }, e => console.warn('Çevrimdışı kullanım kurulamadı:', e));
  // Tarayıcı yer açmak için önbelleği kendiliğinden silmesin (izin verilmezse de çalışır).
  navigator.storage?.persist?.().catch(() => {});
  // Kurulum ilerlemesi (sw.js install): { indirme: { bitti, toplam, hata } }.
  sw.addEventListener('message', e => {
    const i = e.data?.indirme;
    if (i) degisti(i.hata ? { iniyor: null, yarida: true } : { iniyor: { bitti: i.bitti, toplam: i.toplam }, yarida: false });
  });
  sw.startMessages?.();

  // Servis çalışanı sayfayı ilk yüklemede denetlemez: o sırada inen dış dosyalar bildirilir, o da önbelleğe alır.
  const isit = () => sw.ready.then(k => new Promise(coz => {
    const kanal = new MessageChannel();
    kanal.port1.onmessage = e => coz(e.data);
    k.active.postMessage({ isit: performance.getEntriesByType('resource').map(g => g.name) }, [kanal.port2]);
  })).then(tamam => degisti({ hazir: tamam === true, iniyor: null, yarida: false }));
  addEventListener('load', isit);

  // Güncelleme: bağlantı gelince ve sekmeye dönünce yeni sürüm aranır; yeni servis çalışanı devralınca sayfa eskidir.
  const guncelle = () => (kayit ? kayit.update().then(() => !!(kayit.installing || kayit.waiting), () => null) : Promise.resolve(null));
  addEventListener('online', guncelle);
  document.addEventListener('visibilitychange', () => document.hidden || guncelle());
  sw.addEventListener('controllerchange', () => { if (denetimli) degisti({ guncelleme: true, iniyor: null }); denetimli = true; });

  return { isit, dinle, guncelle, ortam };
})();
