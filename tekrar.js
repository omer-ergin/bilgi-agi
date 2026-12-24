// "Bugünün tekrarı"nın saf mantığı (DOM yok): düğüm durumu, vadeliler, oturum seçimi (docs/02 §3'ün en küçük hali).
// Tarayıcıda düz betik olarak, Node'da `import './tekrar.js?v=436f78cd70'` ile yüklenir; ikisinde de globalThis.Tekrar. TestMotoru önce yüklenir.
// Hata önceliği: en son cevabı yanlış olan soru ("açık hata") oturuma önce girer; doğru cevaplanınca kapanır.
// shortcut: FSRS yok, sabit [1, 7, 30] gün basamakları, soru düzeyinde zamanlama yok (açık hata yalnız sıra önceliği);
// kapsar üzerinden örtük tekrar, günlük tavan ayarı, karistirilir çiftleri, "önce görülmemiş soru" tercihi ve yönetici
// görünümü yok (docs/02 §3). Gerçek tekrar verisi birikince FSRS'ye geçilir.
globalThis.Tekrar = (() => {
  'use strict';
  const BASAMAK = [1, 7, 30]; // gün; basamak 3 olunca düğüm bir daha gelmez
  const OTURUM = 5; // günlük oturumda en çok soru
  const VADESIZ = 2; // vadesi gelmemiş derslerin açık hatalarından oturuma en çok bu kadar (tekrar yorgunluğu olmasın)

  // Yerel takvim günü sırası: 22:00'de geçilen ders ertesi sabah vadeli olsun (saat farkı değil gün farkı; yaz saatinden etkilenmez).
  const gunNo = t => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

  // kayit: Ilerleme.oku(); tekrarlar: [{ dugum_id, tarih, dogru, vadesiz? }]. Döner: { <id>: { basamak, son } } (yalnız geçilen düğümler).
  // vadesiz: vadesi gelmemiş dersin açık hatası soruldu; basamağı ilerletmez, sıfırlamaz.
  function durumlar(kayit, tekrarlar) {
    const d = {};
    for (const [id, k] of Object.entries(kayit)) if (k.gecti && k.tarih) d[id] = { basamak: 0, son: k.tarih };
    for (const t of [...tekrarlar].sort((a, b) => Date.parse(a.tarih) - Date.parse(b.tarih))) {
      const x = d[t.dugum_id];
      if (!x || t.vadesiz) continue;
      x.basamak = t.dogru ? Math.min(x.basamak + 1, BASAMAK.length) : 0;
      if (Date.parse(t.tarih) > Date.parse(x.son)) x.son = t.tarih;
    }
    return d;
  }

  // Vadesi bugün ya da daha önce olan düğümler, en eski vade önce.
  function vadeliler(durum, simdi) {
    const bugun = gunNo(simdi);
    return Object.entries(durum)
      .filter(([, x]) => x.basamak < BASAMAK.length)
      .map(([id, x]) => ({ id, vade: gunNo(x.son) + BASAMAK[x.basamak] }))
      .filter(x => x.vade <= bugun)
      .sort((a, b) => a.vade - b.vade)
      .map(x => x.id);
  }

  // Günlük tavan: bugün herhangi bir tekrar yapıldıysa vadesi gelmemiş açık hata bugün bir daha sorulmaz.
  const vadesizHakki = (tekrarlar, simdi) => !tekrarlar.some(t => gunNo(t.tarih) === gunNo(simdi));

  // Açık hata: en son cevabı yanlış olan soru. denemeler: [{ dugum_id, tarih, ayrinti: [{ soru, dogru }] }];
  // tekrarlar: [{ dugum_id, tarih, sonuc: [{ soru, dogru }] }] (sonuc'suz eski tekrar sayılmaz). Yalnız geçilen düğümler.
  // varMi: soru hâlâ sorulabiliyor mu (kaldırılan ya da devre dışı soru kartta sonsuza dek kalmasın).
  // Döner: Map(soruId → son yanlış tarihi).
  function acikHatalar(kayit, denemeler, tekrarlar, varMi = () => true) {
    const acik = new Map();
    const cevaplar = [...denemeler.map(d => [d, d.ayrinti]), ...tekrarlar.map(t => [t, t.sonuc])]
      .filter(([x, s]) => Array.isArray(s) && kayit[x.dugum_id]?.gecti)
      .sort((a, b) => Date.parse(a[0].tarih) - Date.parse(b[0].tarih));
    for (const [x, sonuc] of cevaplar) for (const { soru, dogru } of sonuc) if (dogru) acik.delete(soru); else if (varMi(soru)) acik.set(soru, x.tarih);
    return acik;
  }

  // havuzlar: [{ dugum_id, sorular, vadeli }] vadeli sırasıyla (vadeli: false → vadesi gelmemiş, yalnız açık hatası sorulur);
  // acik: acikHatalar çıktısı. Sıra: vadeli derslerin açık hataları (en eski önce), vadesizlerin açık hataları (en çok
  // VADESIZ), sonra ilk 5 vadeli dersten her birinde bir soru olana dek birer soru, düğüm azsa sırayla ek soru (5'e ya da
  // havuz bitene kadar). Aynı soru iki kez gelmez. Düğüm içi sıra TestMotoru.soruSec'in sırası. Döner: [{ dugum_id, soru }].
  function oturum(havuzlar, acik = new Map(), rnd = Math.random) {
    const sira = havuzlar.map(h => ({ dugum_id: h.dugum_id, vadeli: h.vadeli !== false, s: TestMotoru.soruSec(h.sorular || [], Infinity, rnd) }))
      .filter(h => h.s.length);
    const hatalar = sira.flatMap(h => h.s.filter(s => acik.has(s.id)).map(soru => ({ dugum_id: h.dugum_id, soru, vadeli: h.vadeli })))
      .sort((a, b) => Date.parse(acik.get(a.soru.id)) - Date.parse(acik.get(b.soru.id)));
    const secilen = [...hatalar.filter(x => x.vadeli), ...hatalar.filter(x => !x.vadeli).slice(0, VADESIZ)]
      .slice(0, OTURUM).map(({ dugum_id, soru }) => ({ dugum_id, soru }));
    const alindi = new Set(secilen.map(x => x.soru));
    const vadeli = sira.filter(h => h.vadeli).slice(0, OTURUM);
    for (let tur = 1; secilen.length < OTURUM && vadeli.some(h => h.s.some(s => !alindi.has(s))); tur++) {
      for (const h of vadeli) {
        const soru = h.s.find(s => !alindi.has(s));
        if (!soru || secilen.length >= OTURUM || secilen.filter(x => x.dugum_id === h.dugum_id).length >= tur) continue;
        secilen.push({ dugum_id: h.dugum_id, soru });
        alindi.add(soru);
      }
    }
    return secilen;
  }

  // sonuclar: [{ dugum_id, soru, dogru }] → düğüm başına [{ dugum_id, dogru, sorular, sonuc }]; tek yanlış düğümü yanlış yapar.
  function dugumSonuclari(sonuclar) {
    const m = new Map();
    for (const { dugum_id, soru, dogru } of sonuclar) {
      const x = m.get(dugum_id) || m.set(dugum_id, { dugum_id, dogru: true, sorular: [], sonuc: [] }).get(dugum_id);
      x.dogru = x.dogru && !!dogru;
      x.sorular.push(soru);
      x.sonuc.push({ soru, dogru: !!dogru });
    }
    return [...m.values()];
  }

  return { BASAMAK, OTURUM, VADESIZ, durumlar, vadeliler, vadesizHakki, acikHatalar, oturum, dugumSonuclari };
})();
