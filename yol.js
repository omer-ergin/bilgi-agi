// Öğrenme yolunun saf mantığı (DOM yok): Rise seviyeleri sırasıyla, her seviye kendi içinde ön koşul sırasıyla.
// Tarayıcıda düz betik olarak, Node'da `import './yol.js?v=c576a52c4b'` ile yüklenir; ikisinde de globalThis.Yol.
globalThis.Yol = (() => {
  'use strict';

  // seviyeler: [{ dugumler: [id…], … }]; onKosul: [[once, sonra], …].
  // Çıktı: [{ seviye, idler }]. Seviye içi sıralama topolojik ve kararlı: hazır olanlardan özgün sırada ilki seçilir.
  function sirala(seviyeler, onKosul) {
    const goruldu = new Set();
    return seviyeler.map(seviye => {
      const kalan = seviye.dugumler.filter(id => !goruldu.has(id) && goruldu.add(id));
      const icinde = new Set(kalan);
      const bekleyen = new Map(kalan.map(id => [id, 0]));
      const sonra = new Map();
      for (const [a, b] of onKosul) {
        if (a === b || !icinde.has(a) || !icinde.has(b)) continue;
        bekleyen.set(b, bekleyen.get(b) + 1);
        if (!sonra.has(a)) sonra.set(a, []);
        sonra.get(a).push(b);
      }
      const idler = [];
      while (kalan.length) {
        let i = kalan.findIndex(id => bekleyen.get(id) === 0);
        if (i < 0) i = 0; // döngü (doğrulayıcı izin vermez): özgün sırayla kırılır
        const [id] = kalan.splice(i, 1);
        idler.push(id);
        for (const b of sonra.get(id) || []) bekleyen.set(b, bekleyen.get(b) - 1);
      }
      return { seviye, idler };
    });
  }

  // Yol sırasında dersi ve testi olan ilk geçilmemiş düğüm; yoksa null.
  function siradaki(yol, kayit, dugumById) {
    for (const { idler } of yol) {
      for (const id of idler) {
        const d = dugumById.get(id);
        if (d && d.icerik && d.soru_sayisi > 0 && !(kayit[id] && kayit[id].gecti)) return d;
      }
    }
    return null;
  }

  return { sirala, siradaki };
})();
