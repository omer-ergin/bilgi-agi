// İlerleme deposu. Uygulama yalnız bu arayüzü kullanır.
//   oku()                      → { <dugum_id>: { dogru, toplam, gecti, tarih } }
//   dugumSonucuYaz(id, sonuc)  → kaydeder, dinleyicilere haber verir
//   dinle(fn)                  → fn(oku()) her değişimde; dönen işlev aboneliği bitirir
//   baglan({ kayitlar, yaz })  → hesap girişinden sonra: kayıtlar uzak servisten gelir, yazımlar oraya gider
// Hesap yokken ilerleme bu tarayıcıda (localStorage, yoksa sayfa belleği) tutulur.
globalThis.Ilerleme = (() => {
  'use strict';
  const ANAHTAR = 'stajyer-bilgi-agi.ilerleme.v1';
  let kayit = {};
  let uzakYaz = null;
  try { kayit = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch { kayit = {}; }
  const dinleyiciler = new Set();
  const oku = () => JSON.parse(JSON.stringify(kayit));
  const haberVer = () => { const anlik = oku(); dinleyiciler.forEach(fn => fn(anlik)); };
  return {
    oku,
    dugumSonucuYaz(id, { dogru, toplam, gecti, tarih }) {
      kayit[id] = { dogru, toplam, gecti, tarih };
      if (uzakYaz) {
        uzakYaz(id, kayit[id]).catch(e => console.error('İlerleme sunucuya yazılamadı:', e));
      } else {
        try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch { /* gizli pencere ya da kapalı depo: bellekte kalır */ }
      }
      haberVer();
    },
    dinle(fn) {
      dinleyiciler.add(fn);
      return () => dinleyiciler.delete(fn);
    },
    baglan({ kayitlar, yaz }) {
      kayit = kayitlar;
      uzakYaz = yaz;
      haberVer();
    },
  };
})();
