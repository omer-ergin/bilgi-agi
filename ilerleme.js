// İlerleme deposu. Uygulama yalnız bu arayüzü kullanır.
//   oku()                          → { <dugum_id>: { dogru, toplam, gecti, tarih } } (düğüm başına geçerli sonuç)
//   dugumSonucuYaz(id, sonuc)      → her denemeyi geçmişe ve sunucuya yazar, dinleyicilere haber verir
//   okumaYaz(id, acilis, sure_sn)  → ders okuma kaydı (profil: kaldığın yer, okuma süresi)
//   gecmis()                       → { denemeler: [...], okumalar: [...], okumaSunucuda }
//   dinle(fn)                      → fn(oku()) her değişimde; dönen işlev aboneliği bitirir
//   baglan({ kayitlar, yaz, denemeler, okumalar, okumaYaz, kimlik }) → hesap girişinden sonra
// Hesap yokken ilerleme bu tarayıcıda (localStorage, yoksa sayfa belleği) tutulur.
// Sunucuda okuma tablosu yoksa (okumalar: null; supabase/04-profil.sql çalıştırılmamış) okumalar
// kullanıcıya özel anahtarla tarayıcıda tutulur; tablo gelince ilk girişte sunucuya taşınır.
globalThis.Ilerleme = (() => {
  'use strict';
  const ANAHTAR = 'stajyer-bilgi-agi.ilerleme.v1';
  const OKUMA_ANAHTAR = 'muhendis-bilgi-agi.okumalar.v1';
  const yerelOku = (a, bos) => { try { return JSON.parse(localStorage.getItem(a)) || bos; } catch { return bos; } };
  const yerelYaz = (a, v) => { try { localStorage.setItem(a, JSON.stringify(v)); } catch { /* gizli pencere ya da kapalı depo: bellekte kalır */ } };
  let kayit = yerelOku(ANAHTAR, {});
  // Hesapsız geçmiş yalnız düğüm başına son sonuçtan ibarettir.
  let denemeler = Object.entries(kayit).map(([dugum_id, k]) => ({ dugum_id, ...k }));
  let okumaAnahtari = OKUMA_ANAHTAR;
  let okumalar = yerelOku(okumaAnahtari, []);
  let uzakYaz = null;
  let uzakOkumaYaz = null;
  const dinleyiciler = new Set();
  const kopya = v => JSON.parse(JSON.stringify(v));
  const oku = () => kopya(kayit);
  const haberVer = () => { const anlik = oku(); dinleyiciler.forEach(fn => fn(anlik)); };
  return {
    oku,
    gecmis: () => ({ denemeler: kopya(denemeler), okumalar: kopya(okumalar), okumaSunucuda: !!uzakOkumaYaz }),
    dugumSonucuYaz(id, { dogru, toplam, gecti, tarih }) {
      denemeler.push({ dugum_id: id, dogru, toplam, gecti, tarih });
      const o = kayit[id];
      // Geçilmiş düğüm sonraki kötü denemeyle geri kapanmaz (docs/01 §2.4 kural 5; hesap.js kayitlariTopla aynı kural).
      if (!o || !o.gecti || gecti) kayit[id] = { dogru, toplam, gecti, tarih };
      if (uzakYaz) uzakYaz(id, { dogru, toplam, gecti, tarih }).catch(e => console.error('İlerleme sunucuya yazılamadı:', e));
      else yerelYaz(ANAHTAR, kayit);
      haberVer();
    },
    okumaYaz(dugum_id, acilis, sure_sn) {
      const o = { dugum_id, acilis, sure_sn };
      okumalar.push(o);
      if (uzakOkumaYaz) uzakOkumaYaz([o]).catch(e => console.error('Okuma kaydı sunucuya yazılamadı:', e));
      else yerelYaz(okumaAnahtari, okumalar.slice(-1000));
    },
    dinle(fn) {
      dinleyiciler.add(fn);
      return () => dinleyiciler.delete(fn);
    },
    baglan({ kayitlar, yaz, denemeler: dn = [], okumalar: ok = null, okumaYaz = null, kimlik = 'yerel' }) {
      kayit = kayitlar;
      uzakYaz = yaz;
      denemeler = dn;
      okumaAnahtari = `${OKUMA_ANAHTAR}.${kimlik}`;
      const bekleyen = yerelOku(okumaAnahtari, []);
      if (ok && okumaYaz) {
        uzakOkumaYaz = okumaYaz;
        okumalar = ok.concat(bekleyen);
        if (bekleyen.length) {
          okumaYaz(bekleyen).then(() => { try { localStorage.removeItem(okumaAnahtari); } catch { /* yok say */ } },
            e => console.error('Tarayıcıdaki okuma kayıtları sunucuya taşınamadı:', e));
        }
      } else {
        uzakOkumaYaz = null;
        okumalar = bekleyen;
      }
      haberVer();
    },
  };
})();
