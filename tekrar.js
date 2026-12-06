// "Bugünün tekrarı"nın saf mantığı (DOM yok): düğüm durumu, vadeliler, oturum seçimi (docs/02 §3'ün en küçük hali).
// Tarayıcıda düz betik olarak, Node'da `import './tekrar.js?v=4d5cd1749c'` ile yüklenir; ikisinde de globalThis.Tekrar. TestMotoru önce yüklenir.
// shortcut: FSRS yok, sabit [1, 7, 30] gün basamakları; kapsar üzerinden örtük tekrar, günlük tavan ayarı, karistirilir çiftleri,
// "önce görülmemiş soru" tercihi ve yönetici görünümü yok (docs/02 §3). Gerçek tekrar verisi birikince FSRS'ye geçilir.
globalThis.Tekrar = (() => {
  'use strict';
  const BASAMAK = [1, 7, 30]; // gün; basamak 3 olunca düğüm bir daha gelmez
  const OTURUM = 5; // günlük oturumda en çok soru

  // Yerel takvim günü sırası: 22:00'de geçilen ders ertesi sabah vadeli olsun (saat farkı değil gün farkı; yaz saatinden etkilenmez).
  const gunNo = t => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

  // kayit: Ilerleme.oku(); tekrarlar: [{ dugum_id, tarih, dogru }]. Döner: { <id>: { basamak, son } } (yalnız geçilen düğümler).
  function durumlar(kayit, tekrarlar) {
    const d = {};
    for (const [id, k] of Object.entries(kayit)) if (k.gecti && k.tarih) d[id] = { basamak: 0, son: k.tarih };
    for (const t of [...tekrarlar].sort((a, b) => Date.parse(a.tarih) - Date.parse(b.tarih))) {
      const x = d[t.dugum_id];
      if (!x) continue;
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

  // havuzlar: [{ dugum_id, sorular }] vadeli sırasıyla. İlk 5 sorulabilir düğümden birer soru; düğüm azsa aynı düğümlerden
  // sırayla ek soru (5'e ya da havuz bitene kadar). Düğüm içi sıra TestMotoru.soruSec'in sırası. Döner: [{ dugum_id, soru }].
  function oturum(havuzlar, rnd = Math.random) {
    const sira = havuzlar.map(h => ({ dugum_id: h.dugum_id, s: TestMotoru.soruSec(h.sorular || [], Infinity, rnd) }))
      .filter(h => h.s.length).slice(0, OTURUM);
    const secilen = [];
    for (let i = 0; secilen.length < OTURUM && sira.some(h => h.s[i]); i++) {
      for (const h of sira) if (h.s[i] && secilen.length < OTURUM) secilen.push({ dugum_id: h.dugum_id, soru: h.s[i] });
    }
    return secilen;
  }

  // sonuclar: [{ dugum_id, soru, dogru }] → düğüm başına [{ dugum_id, dogru, sorular }]; tek yanlış düğümü yanlış yapar.
  function dugumSonuclari(sonuclar) {
    const m = new Map();
    for (const { dugum_id, soru, dogru } of sonuclar) {
      const x = m.get(dugum_id) || m.set(dugum_id, { dugum_id, dogru: true, sorular: [] }).get(dugum_id);
      x.dogru = x.dogru && !!dogru;
      x.sorular.push(soru);
    }
    return [...m.values()];
  }

  return { BASAMAK, OTURUM, durumlar, vadeliler, oturum, dugumSonuclari };
})();
