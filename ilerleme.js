// İlerleme deposu. Uygulama yalnız bu arayüzü kullanır.
//   oku()                          → { <dugum_id>: { dogru, toplam, gecti, tarih } } (düğüm başına geçerli sonuç)
//   dugumSonucuYaz(id, sonuc)      → her denemeyi geçmişe ve sunucuya yazar, dinleyicilere haber verir
//                                    sonuc: { dogru, toplam, gecti, tarih, ayrinti?, icerik_surumu?, sure_sn?, istemci? }
//   okumaYaz(id, acilis, sure_sn)  → ders okuma kaydı (profil: kaldığın yer, okuma süresi)
//   olayYaz(tur, dugum_id, veri)   → olay günlüğü (yalnız hesapla; supabase/05-veri.sql)
//   gorevYaz(dugum_id, not)        → pratik görev "yaptım" kaydı (olay: gorev_tamam; hesapsızken bu tarayıcıda)
//   gorevler()                     → { <dugum_id>: { tarih, not } }
//   tekrarYaz(dugum_id, dogru, sorular, sonuc?, vadesiz?) → "Bugünün tekrarı" sonucu (olay: tekrar; hesapsızken bu tarayıcıda)
//   tekrarlar()                    → [{ dugum_id, tarih, dogru, sonuc?, vadesiz? }]
//   gecmis()                       → { denemeler: [...], okumalar: [...], okumaSunucuda }
//   dinle(fn)                      → fn(oku()) her değişimde; dönen işlev aboneliği bitirir
//   bekleyenDinle(fn)              → fn(n): sunucuya gönderilemeyip bekleyen kayıt sayısı (gönderim denemesinden sonra)
//   bosalt()                       → bekleyenleri yeniden göndermeyi dener
//   baglan({ kayitlar, denemeler, okumalar, gorevler, tekrarlar, kimlik, yazicilar: { denemeler, okumalar, olaylar } }) → hesap girişinden sonra
//   baglan({ kimlik, yazicilar, cevrimdisi: true }) → sunucuya ulaşılamadan: hesabın bu cihazdaki son durumuyla açar; durum yoksa false
//   anlikSil(kimlik)               → hesabın bu cihazdaki son durumunu siler (çıkışta; gönderilmemiş kuyruk kalır)
// Hesap yokken ilerleme bu tarayıcıda (localStorage, yoksa sayfa belleği) tutulur.
// Hesapla her kayıt önce kullanıcıya özel bir kuyruğa (localStorage) yazılır, sonra sunucuya gönderilir. Ağ yoksa ya da
// sekme kapanırken istek yarıda kalırsa kayıt kuyrukta kalır; sonraki girişte ya da bağlantı gelince gönderilir.
// Her satırın istemci_kimlik'i var: yarıda kalıp yeniden gönderilen satır sunucuda iki kez yazılmaz.
// Okuma tablosu yoksa (okumalar: null; 04-profil.sql çalıştırılmamış) okumalar kuyrukta bekler, tablo gelince gider.
globalThis.Ilerleme = (() => {
  'use strict';
  const ANAHTAR = 'stajyer-bilgi-agi.ilerleme.v1';
  const OKUMA_ANAHTAR = 'muhendis-bilgi-agi.okumalar.v1';
  const KUYRUK_ANAHTAR = 'muhendis-bilgi-agi.kuyruk.v1';
  const GOREV_ANAHTAR = 'muhendis-bilgi-agi.gorevler.v1';
  const TEKRAR_ANAHTAR = 'muhendis-bilgi-agi.tekrarlar.v1';
  const ANLIK_ANAHTAR = 'muhendis-bilgi-agi.anlik.v1';
  const KUYRUK_SINIR = 2000;
  const PARTI = 200;
  const TABLOLAR = ['denemeler', 'okumalar', 'olaylar'];
  const yerelOku = (a, bos) => { try { return JSON.parse(localStorage.getItem(a)) || bos; } catch { return bos; } };
  const yerelYaz = (a, v) => { try { localStorage.setItem(a, JSON.stringify(v)); } catch { /* gizli pencere ya da kapalı depo: bellekte kalır */ } };
  const yerelSil = a => { try { localStorage.removeItem(a); } catch { /* yok say */ } };
  // randomUUID yoksa (eski iOS) getRandomValues ile v4 kimlik; null kimlik sunucuda çift kayıt bırakır.
  const kimlikUret = () => globalThis.crypto?.randomUUID?.()
    ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16));
  // Yalnız veri ve kısıt hataları (SQLSTATE 22xxx, 23xxx) kalıcıdır: satırın kendisi bozuk, yeniden göndermek düzeltmez.
  // Geri kalan her şey geçicidir ve satır kuyrukta kalır: ağ, oturum düşmesi (42501), zaman aşımı, PGRST…
  const kalici = e => typeof e?.code === 'string' && /^2[23][0-9A-Z]{3}$/.test(e.code);

  let kayit = yerelOku(ANAHTAR, {});
  // Hesapsız geçmiş yalnız düğüm başına son sonuçtan ibarettir.
  let denemeler = Object.entries(kayit).map(([dugum_id, k]) => ({ dugum_id, ...k }));
  let okumaAnahtari = OKUMA_ANAHTAR;
  let okumalar = yerelOku(okumaAnahtari, []);
  let gorevler = yerelOku(GOREV_ANAHTAR, {});
  const gorevIsle = (dugum_id, tarih, not) => { if (dugum_id) gorevler[dugum_id] = { tarih, not: not || '' }; };
  let tekrarlar = yerelOku(TEKRAR_ANAHTAR, []);
  // sonuc: soru başına sonuç (açık hata hesabı, web/tekrar.js); eski olaylarda yok.
  const tekrarSatiri = (dugum_id, tarih, veri) => ({
    dugum_id, tarih, dogru: !!veri?.dogru, ...(veri?.sonuc && { sonuc: veri.sonuc }), ...(veri?.vadesiz && { vadesiz: true }),
  });
  let yazicilar = null;
  let kuyrukAnahtari = null;
  let kuyruk = []; // [{ tablo, satir }]
  // Hesabın bu cihazdaki son durumu (sunucudan gelen + burada yazılan): internet yokken sayfa bununla açılır.
  // shortcut: her kayıtta bütün geçmiş yeniden yazılır ve iki sekmede son yazan kazanır; localStorage sınırına
  // (yaklaşık 5 MB, on binlerce deneme) yaklaşılırsa IndexedDB'ye taşı.
  let anlikAnahtari = null;
  const anlikYaz = () => {
    if (anlikAnahtari) yerelYaz(anlikAnahtari, { kayit, denemeler, okumalar, gorevler, tekrarlar, okumaSunucuda: !!yazicilar?.okumalar });
  };
  let bosaltiliyor = null;
  let yeniGeldi = false;
  const gonderilen = new Set(); // bu sekmenin sunucuya yazdığı istemci_kimlik'ler
  // Aynı hesap iki sekmede açıksa ikisi de aynı kuyruğu yazar: yazmadan önce depodakiyle birleştir, gönderileni çıkar.
  const anahtarOf = k => k.satir.istemci_kimlik || JSON.stringify(k);
  function kuyrukKaydet() {
    const bilinen = new Set(kuyruk.map(anahtarOf));
    const disari = yerelOku(kuyrukAnahtari, []).filter(k => !bilinen.has(anahtarOf(k)) && !gonderilen.has(anahtarOf(k)));
    kuyruk = kuyruk.concat(disari);
    if (kuyruk.length > KUYRUK_SINIR) kuyruk = kuyruk.slice(-KUYRUK_SINIR);
    yerelYaz(kuyrukAnahtari, kuyruk);
  }
  const dinleyiciler = new Set();
  const bekleyenDinleyiciler = new Set();
  const kopya = v => JSON.parse(JSON.stringify(v));
  const oku = () => kopya(kayit);
  const haberVer = () => { const anlik = oku(); dinleyiciler.forEach(fn => fn(anlik)); };
  // Kullanıcıya yalnız kendi kayıtları (deneme, okuma) sayılır; olaylar sayılmaz. Yazıcısı olmayan tablo
  // (okuma tablosu yok) "gönderilemedi" sayılmaz; bilerek bekletiliyor.
  const bekleyen = () => kuyruk.filter(k => k.tablo !== 'olaylar' && yazicilar?.[k.tablo]).length;
  let sonBekleyen = 0; // son bildirilen sayı
  const bekleyenHaber = () => { const n = sonBekleyen = bekleyen(); bekleyenDinleyiciler.forEach(fn => fn(n)); };

  // ayrinti burada yalnız soru ve doğru olarak tutulur (açık hata hesabı, web/tekrar.js); tamamı sunucuya gider.
  const kisaAyrinti = a => a?.map(({ soru, dogru }) => ({ soru, dogru }));
  const gecmisSatiri = s => ({ dugum_id: s.dugum_id, dogru: s.dogru, toplam: s.toplam, gecti: s.gecti, tarih: s.tarih, ayrinti: kisaAyrinti(s.ayrinti) });
  // Geçilmiş düğüm sonraki kötü denemeyle geri kapanmaz (docs/01 §2.4 kural 5; hesap.js kayitlariTopla aynı kural).
  // Hesapsız geçmiş kayit'tan kurulur; ayrinti bu yüzden kayit'ta da durur.
  function kayitIsle(s) {
    const o = kayit[s.dugum_id];
    if (!o || !o.gecti || s.gecti) kayit[s.dugum_id] = { dogru: s.dogru, toplam: s.toplam, gecti: s.gecti, tarih: s.tarih, ayrinti: kisaAyrinti(s.ayrinti) };
  }

  function kuyrugaEkle(tablo, satir) {
    kuyruk.push({ tablo, satir: { istemci_kimlik: kimlikUret(), ...satir } });
    kuyrukKaydet();
    yeniGeldi = true;
    // Gönderim sürüyor ve bekleyen zaten görünüyorsa sayı hemen artar: internetsiz ve oturum süresi dolmuşken
    // gönderim, supabase-js oturum yenilemeyi denedikçe dakikalarca bitmeyebilir.
    if (bosaltiliyor && sonBekleyen) bekleyenHaber();
    bosalt();
  }

  async function gonder(tablo, ogeler) {
    try {
      await yazicilar[tablo](ogeler.map(k => k.satir));
      return ogeler;
    } catch (e) {
      if (!kalici(e)) { console.error(`${tablo}: sunucuya yazılamadı, kuyrukta bekliyor:`, e); return []; }
      // Partide tek bozuk satır bütün partiyi düşürmesin: teker teker dene, yalnız reddedileni at.
      if (ogeler.length > 1) {
        const biten = [];
        for (const k of ogeler) biten.push(...await gonder(tablo, [k]));
        return biten;
      }
      console.error(`${tablo}: sunucu kaydı reddetti, atıldı:`, e, ogeler[0].satir);
      return ogeler;
    }
  }

  function bosalt() {
    if (bosaltiliyor) return bosaltiliyor;
    if (!yazicilar || !kuyruk.length) return Promise.resolve();
    bosaltiliyor = (async () => {
      let hata = false;
      do {
        yeniGeldi = false; // gönderim sürerken eklenen kayıt bunu yeniden açar
        for (const tablo of TABLOLAR) {
          if (!yazicilar[tablo]) continue;
          const parti = kuyruk.filter(k => k.tablo === tablo).slice(0, PARTI);
          if (!parti.length) continue;
          const biten = new Set(await gonder(tablo, parti));
          if (biten.size) {
            biten.forEach(k => gonderilen.add(anahtarOf(k)));
            kuyruk = kuyruk.filter(k => !gonderilen.has(anahtarOf(k))); // kimlikle: baglan araya girip kuyruğu yeniden yüklemiş olabilir
            // Depodan, bu sekmenin gönderdiklerini de sil (kuyrukKaydet yalnız eklemez, gönderileni de ayıklar).
            yerelYaz(kuyrukAnahtari, yerelOku(kuyrukAnahtari, []).filter(k => !gonderilen.has(anahtarOf(k))));
            kuyrukKaydet();
          }
          if (biten.size < parti.length) hata = true; // geçici hata: bir sonraki tetiklemeye kadar bekle
          else if (kuyruk.some(k => k.tablo === tablo)) yeniGeldi = true; // parti sınırı: kalanı da gönder
        }
      } while (yeniGeldi && !hata);
    })().finally(() => { bosaltiliyor = null; bekleyenHaber(); });
    return bosaltiliyor;
  }
  globalThis.addEventListener?.('online', () => bosalt());
  // 'online' olayı her bağlantıda gelmez (ağ var, internet yokken): sekmeye dönünce de dene.
  globalThis.document?.addEventListener('visibilitychange', () => document.hidden || bosalt());

  return {
    oku,
    gecmis: () => ({ denemeler: kopya(denemeler), okumalar: kopya(okumalar), okumaSunucuda: !!yazicilar?.okumalar }),
    dugumSonucuYaz(id, sonuc) {
      const satir = { ...sonuc, dugum_id: id };
      denemeler.push(gecmisSatiri(satir));
      kayitIsle(satir);
      if (yazicilar) { kuyrugaEkle('denemeler', satir); anlikYaz(); }
      else yerelYaz(ANAHTAR, kayit);
      haberVer();
    },
    okumaYaz(dugum_id, acilis, sure_sn) {
      const o = { dugum_id, acilis, sure_sn };
      okumalar.push(o);
      if (yazicilar) { kuyrugaEkle('okumalar', o); anlikYaz(); }
      else yerelYaz(okumaAnahtari, okumalar.slice(-1000));
    },
    olayYaz(tur, dugum_id = null, veri = null) {
      if (yazicilar) kuyrugaEkle('olaylar', { tur, dugum_id, veri, istemci_zamani: new Date().toISOString() });
    },
    gorevYaz(dugum_id, not = '') {
      const tarih = new Date().toISOString();
      gorevIsle(dugum_id, tarih, not);
      if (yazicilar) { kuyrugaEkle('olaylar', { tur: 'gorev_tamam', dugum_id, veri: { not }, istemci_zamani: tarih }); anlikYaz(); }
      else yerelYaz(GOREV_ANAHTAR, gorevler);
    },
    gorevler: () => kopya(gorevler),
    tekrarYaz(dugum_id, dogru, sorular = [], sonuc = null, vadesiz = false) {
      const tarih = new Date().toISOString();
      const veri = { dogru, soru: sorular, ...(sonuc && { sonuc }), ...(vadesiz && { vadesiz }) };
      tekrarlar.push(tekrarSatiri(dugum_id, tarih, veri));
      if (yazicilar) { kuyrugaEkle('olaylar', { tur: 'tekrar', dugum_id, veri, istemci_zamani: tarih }); anlikYaz(); }
      else yerelYaz(TEKRAR_ANAHTAR, tekrarlar);
    },
    tekrarlar: () => kopya(tekrarlar),
    dinle(fn) {
      dinleyiciler.add(fn);
      return () => dinleyiciler.delete(fn);
    },
    bekleyenDinle(fn) {
      bekleyenDinleyiciler.add(fn);
      return () => bekleyenDinleyiciler.delete(fn);
    },
    bosalt,
    anlikSil: kimlik => yerelSil(`${ANLIK_ANAHTAR}.${kimlik}`),
    baglan({ kayitlar, denemeler: dn = [], okumalar: ok = null, gorevler: gv = [], tekrarlar: tk = [], kimlik = 'yerel', yazicilar: y = {}, cevrimdisi = false }) {
      const anlik = cevrimdisi ? yerelOku(`${ANLIK_ANAHTAR}.${kimlik}`, null) : null;
      if (cevrimdisi && !anlik) return false;
      yazicilar = { denemeler: y.denemeler || null, okumalar: (anlik ? anlik.okumaSunucuda : ok) ? y.okumalar || null : null, olaylar: y.olaylar || null };
      anlikAnahtari = `${ANLIK_ANAHTAR}.${kimlik}`;
      kuyrukAnahtari = `${KUYRUK_ANAHTAR}.${kimlik}`;
      kuyruk = yerelOku(kuyrukAnahtari, []);
      // Önceki sürüm, okuma tablosu yokken okumaları ayrı anahtarda tutuyordu: kuyruğa taşı.
      okumaAnahtari = `${OKUMA_ANAHTAR}.${kimlik}`;
      const eski = yerelOku(okumaAnahtari, []);
      if (eski.length) {
        eski.forEach(o => kuyruk.push({ tablo: 'okumalar', satir: { istemci_kimlik: kimlikUret(), ...o } }));
        yerelYaz(kuyrukAnahtari, kuyruk);
        yerelSil(okumaAnahtari);
      }
      if (anlik) {
        // Son durum kuyruktaki kayıtları zaten içerir; kuyruk yalnız gönderilmek için yüklenir.
        kayit = anlik.kayit || {};
        denemeler = anlik.denemeler || [];
        okumalar = anlik.okumalar || [];
        gorevler = anlik.gorevler || {};
        tekrarlar = anlik.tekrarlar || [];
        haberVer();
        bekleyenHaber(); // önceki açılıştan kalanlar gönderilemedi; gönderim denemesini beklemeden görünsün
        bosalt();
        return true;
      }
      kayit = kayitlar;
      denemeler = dn.map(gecmisSatiri); // sunucunun tam ayrinti'si bu cihazın son durumunu şişirmesin
      okumalar = ok || [];
      gorevler = {};
      for (const g of gv) gorevIsle(g.dugum_id, g.zaman, g.veri?.not); // sunucudaki gorev_tamam olayları (zaman sırasıyla)
      // İstemci zamanı: çevrimdışı yapılıp sonradan gönderilen tekrar, vadeyi sunucuya varış gününe kaydırmasın.
      tekrarlar = tk.map(t => tekrarSatiri(t.dugum_id, t.istemci_zamani || t.zaman, t.veri));
      // Gönderilmemiş kayıtlar da sayılır: ağ hatasında geçilen test, sayfa yenilenince geri kapanmaz.
      for (const { tablo, satir } of kuyruk) {
        if (tablo === 'olaylar' && satir.tur === 'gorev_tamam') gorevIsle(satir.dugum_id, satir.istemci_zamani, satir.veri?.not);
        if (tablo === 'olaylar' && satir.tur === 'tekrar') tekrarlar.push(tekrarSatiri(satir.dugum_id, satir.istemci_zamani, satir.veri));
        if (tablo === 'denemeler') { denemeler.push(gecmisSatiri(satir)); kayitIsle(satir); }
        if (tablo === 'okumalar') okumalar.push({ dugum_id: satir.dugum_id, acilis: satir.acilis, sure_sn: satir.sure_sn });
      }
      anlikYaz();
      haberVer();
      bosalt();
      return true;
    },
  };
})();
