// Profil sayfasının saf hesapları (DOM yok). Tarayıcıda düz betik, Node'da `import './profil.js?v=b2623575da'`; ikisinde de globalThis.Profil.
//   denemeler: [{ dugum_id, dogru, toplam, gecti, tarih }]   okumalar: [{ dugum_id, acilis, sure_sn }]
globalThis.Profil = (() => {
  'use strict';
  const zaman = t => Date.parse(t);
  // Yerel takvim günü: "YYYY-MM-DD".
  const gun = t => {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  // Bugünden (bugün çalışılmadıysa dünden) geriye kesintisiz çalışılan gün sayısı.
  function seri(gunler, simdi) {
    const kume = new Set(gunler);
    const d = new Date(simdi);
    if (!kume.has(gun(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (kume.has(gun(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function ozet(denemeler, okumalar, simdi = Date.now()) {
    const dogru = denemeler.reduce((s, x) => s + x.dogru, 0);
    const toplam = denemeler.reduce((s, x) => s + x.toplam, 0);
    const gunler = [...new Set([...denemeler.map(x => gun(x.tarih)), ...okumalar.map(x => gun(x.acilis))])];
    return {
      deneme: denemeler.length,
      dogruOrani: toplam ? dogru / toplam : null,
      gun: gunler.length,
      seri: seri(gunler, simdi),
      okumaSn: okumalar.reduce((s, x) => s + x.sure_sn, 0),
      acilanDers: new Set(okumalar.map(x => x.dugum_id)).size,
    };
  }

  // Deneme ve okumalar tek akışta, yeniden eskiye.
  function akis(denemeler, okumalar) {
    return [
      ...denemeler.map(x => ({ tur: 'test', id: x.dugum_id, tarih: x.tarih, dogru: x.dogru, toplam: x.toplam, gecti: x.gecti })),
      ...okumalar.map(x => ({ tur: 'ders', id: x.dugum_id, tarih: x.acilis, sure_sn: x.sure_sn })),
    ].sort((a, b) => zaman(b.tarih) - zaman(a.tarih));
  }

  // Son n günün her biri için olay sayısı (eskiden yeniye; son öğe bugün).
  function sonGunler(olaylar, simdi = Date.now(), n = 14) {
    const say = new Map();
    for (const o of olaylar) say.set(gun(o.tarih), (say.get(gun(o.tarih)) || 0) + 1);
    const d = new Date(simdi);
    d.setDate(d.getDate() - (n - 1));
    return Array.from({ length: n }, () => {
      const g = gun(d);
      d.setDate(d.getDate() + 1);
      return { gun: g, sayi: say.get(g) || 0 };
    });
  }

  // En son açılan dersin kimliği; hiç yoksa null.
  function sonDers(okumalar) {
    let son = null;
    for (const o of okumalar) if (!son || zaman(o.acilis) > zaman(son.acilis)) son = o;
    return son ? son.dugum_id : null;
  }

  return { gun, seri, ozet, akis, sonGunler, sonDers };
})();
