// Düğüm testinin saf mantığı (DOM yok): soru seçimi, karıştırma, parametre üretimi, formül, denetim, puan.
// Tarayıcıda düz betik olarak, Node'da `import './test_motoru.js?v=7bb0a99ade'` ile yüklenir; ikisinde de globalThis.TestMotoru.
globalThis.TestMotoru = (() => {
  'use strict';
  const SORU_SAYISI = 10; // docs/01 §2.4: varsayılan 10 soru, 8 doğru geçer (≥ %80)

  // Görseli hazır olmayan soru sorulmaz (görsel yalnız hazir: true ise gösterilir); fotograf türü görselsiz sorulamaz.
  const sorulabilir = s => !s.devre_disi && (s.gorsel ? s.gorsel.hazir === true : s.tur !== 'fotograf');

  function karistir(dizi, rnd = Math.random) {
    const a = [...dizi];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Aynı `hedef`i (ölçtüğü fikir) taşıyan sorular bir denemede art arda gelmesin: önce her hedeften bir soru, sonra kalanlar.
  const soruSec = (havuz, n = SORU_SAYISI, rnd = Math.random) => {
    const karisik = karistir(havuz.filter(sorulabilir), rnd), gorulen = new Set();
    const ilk = karisik.filter(s => !s.hedef || (!gorulen.has(s.hedef) && gorulen.add(s.hedef)));
    return [...ilk, ...karisik.filter(s => !ilk.includes(s))].slice(0, n);
  };

  // Formül dili (sema/soru-bicimi.md §4): sayı, parametre adı, + - * / ** ve parantez; işlev çağrısı yok.
  // eval kullanılmaz: küçük özyinelemeli ayrıştırıcı. ** Python'daki gibi sağdan birleşir ve tekli eksiden önce gelir.
  function formulHesapla(formul, degerler) {
    const parca = String(formul).match(/\s+|\d+(?:\.\d+)?|\.\d+|[A-Za-z_]\w*|\*\*|[-+*/()]|./g) || [];
    const t = parca.filter(p => !/^\s+$/.test(p));
    let i = 0;
    const bak = () => t[i];
    const al = beklenen => {
      if (beklenen && t[i] !== beklenen) throw new Error(`formülde '${beklenen}' bekleniyordu: ${formul}`);
      return t[i++];
    };
    function toplam() {
      let v = carpim();
      while (bak() === '+' || bak() === '-') v = al() === '+' ? v + carpim() : v - carpim();
      return v;
    }
    function carpim() {
      let v = tekli();
      while (bak() === '*' || bak() === '/') v = al() === '*' ? v * tekli() : v / tekli();
      return v;
    }
    function tekli() {
      if (bak() === '-') { al(); return -tekli(); }
      if (bak() === '+') { al(); return tekli(); }
      const taban = oge();
      if (bak() === '**') { al(); return taban ** tekli(); }
      return taban;
    }
    function oge() {
      const p = al();
      if (p === '(') { const v = toplam(); al(')'); return v; }
      if (p !== undefined && /^(\d|\.\d)/.test(p)) return Number(p);
      if (p !== undefined && /^[A-Za-z_]/.test(p)) {
        if (!Object.prototype.hasOwnProperty.call(degerler, p)) throw new Error(`tanımsız parametre: ${p}`);
        return Number(degerler[p]);
      }
      throw new Error(`formülde izin verilmeyen öğe: ${p === undefined ? 'son' : p}`);
    }
    if (!t.length) throw new Error('boş formül');
    const v = toplam();
    if (i < t.length) throw new Error(`formülde izin verilmeyen öğe: ${t[i]}`);
    if (!Number.isFinite(v)) throw new Error(`formül sonlu değil: ${formul}`);
    return v;
  }

  const ondalik = x => (String(x).split('.')[1] || '').length;
  // min + k·adim; kayan nokta artığı adımın basamağına yuvarlanır.
  function parametreUret(p, rnd = Math.random) {
    const degerler = {};
    for (const [ad, { min, max, adim }] of Object.entries(p)) {
      const k = Math.floor(rnd() * (Math.floor((max - min) / adim + 1e-9) + 1));
      degerler[ad] = Number((min + k * adim).toFixed(Math.max(ondalik(min), ondalik(adim))));
    }
    return degerler;
  }

  // Düz metinde ondalık virgül (docs/04 §2.5).
  const sayiYaz = x => String(Number(x.toPrecision(12))).replace('.', ',');

  // Cevap toleransın basamağına yuvarlanır (0,005 ve 0,02 → 2 basamak, 0,1 → 1, 0,5 → 0); tolerans 0 ise olduğu gibi.
  const cevapYaz = (x, tol) => (tol > 0 ? x.toFixed(Math.max(0, Math.ceil(-Math.log10(2 * tol) - 1e-9))).replace('.', ',') : sayiYaz(x));

  // Metindeki {ad} parametre değeriyle, {cevap} bu denemenin doğru cevabıyla dolar; parametresiz soruda metin aynen kalır.
  const doldur = (metin, o) => (o.degerler && metin
    ? metin.replace(/\{(\w+)\}/g, (m, ad) => (ad in o.degerler ? sayiYaz(o.degerler[ad])
      : ad === 'cevap' ? cevapYaz(o.dogru, o.soru.tolerans || 0) : m))
    : metin);

  function cakisiyor(soru, degerler, dogru) {
    const v = (soru.neden_yanlis || []).map(m => {
      try { return 'formul' in m ? formulHesapla(m.formul, degerler) : Number(m.cevap); } catch { return NaN; }
    }).filter(Number.isFinite);
    const tol = soru.tolerans || 0;
    return v.some((a, i) => yakin(a, dogru, tol) || v.slice(i + 1).some(b => yakin(a, b, tol)));
  }

  // Bir denemelik soru örneği: şıklar karıştırılmış, parametreler üretilmiş.
  function hazirla(soru, rnd = Math.random) {
    const o = { soru, kok: soru.kok, dogru: soru.dogru };
    if (soru.tur === 'sayisal') {
      if (soru.parametreler) {
        // Yanlış yöntemin doğru sayıyı ya da iki yanlış yöntemin aynı sayıyı verdiği değerler atlanır (en çok 50 deneme).
        for (let k = 0; k < 50; k++) {
          o.degerler = parametreUret(soru.parametreler, rnd);
          o.dogru = formulHesapla(soru.formul, o.degerler);
          if (!cakisiyor(soru, o.degerler, o.dogru)) break;
        }
        o.kok = doldur(soru.kok, o);
        // Açıklama yer tutucusuzsa sabit örnek sayılarla yazılmıştır; öğrencinin sayıları başkaysa bu söylenir.
        o.ornekDisi = !/\{\w+\}/.test(soru.aciklama || '')
          && Object.entries(soru.parametreler).some(([ad, p]) => p.ornek !== undefined && o.degerler[ad] !== p.ornek);
      }
      return o;
    }
    const anahtar = Object.keys(soru.secenekler);
    o.sira = karistir(anahtar, rnd);
    // Sıralama sorusu doğru sırada başlamasın.
    if (soru.tur === 'sirala') while (o.sira.join() === soru.dogru.join()) o.sira = karistir(anahtar, rnd);
    return o;
  }

  // "3,5", "3.5", " 3,5 ", "1.500,5", "1.500.000" kabul; başka biçim null.
  // "1.500" hem binlik (1500) hem ondalık (1,5) okunabilir: iki okuma [1500, 1.5] döner, denetle ikisini de dener.
  function sayiOku(metin) {
    let s = String(metin).trim();
    if (/^[-+]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(s)) {
      if (!s.includes(',') && s.split('.').length === 2) return [Number(s.replace('.', '')), Number(s)];
      s = s.replace(/\./g, '');
    }
    s = s.replace(',', '.');
    return /^[-+]?(\d+(\.\d*)?|\.\d+)$/.test(s) ? Number(s) : null;
  }
  const yakin = (a, b, tol) => Math.abs(a - b) <= tol + 1e-9 * Math.max(1, Math.abs(b));

  // cevap: seçmeli türde harf, sirala'da harf listesi, sayisal'da sayı ya da sayiOku'nun iki okuması; null = bilmiyorum.
  // Döner: { dogru, neden } — neden yalnız yanlış cevabın neden_yanlis karşılığı varsa dolu.
  function denetle(o, cevap) {
    const s = o.soru;
    if (cevap === null || cevap === undefined) return { dogru: false, neden: null };
    if (s.tur === 'sayisal') {
      const adaylar = [].concat(cevap);
      if (adaylar.some(c => yakin(c, o.dogru, s.tolerans))) return { dogru: true, neden: null };
      const m = (s.neden_yanlis || []).find(m => {
        try {
          const h = 'formul' in m ? formulHesapla(m.formul, o.degerler || {}) : m.cevap;
          return adaylar.some(c => yakin(c, h, s.tolerans));
        } catch { return false; }
      });
      return { dogru: false, neden: m ? m.neden : null };
    }
    if (s.tur === 'sirala') {
      if (cevap.join() === s.dogru.join()) return { dogru: true, neden: null };
      const m = (s.neden_yanlis || []).find(m => (m.cevap || []).join() === cevap.join());
      return { dogru: false, neden: m ? m.neden : null };
    }
    if (cevap === s.dogru) return { dogru: true, neden: null };
    return { dogru: false, neden: (s.neden_yanlis || {})[cevap] || null };
  }

  // Geçme: ≥ %80 (tam sayıyla; 8/10 kayan nokta sınırına takılmasın).
  function puanla(sonuclar) {
    const toplam = sonuclar.length;
    const dogru = sonuclar.filter(x => x.dogru).length;
    return { dogru, toplam, gecti: toplam > 0 && dogru * 5 >= toplam * 4 };
  }

  // Deneme kaydı: hangi soru, hangi sürüm, verilen cevap, şık sırası ve üretilen değerler; sonradan yeniden üretilemez.
  function ayrinti(sonuclar) {
    return sonuclar.map(x => ({
      soru: x.o.soru.id, hash: x.o.soru.soru_hash || null, cevap: x.cevap, dogru: x.dogru, sure_ms: x.sure_ms,
      ...(x.o.sira ? { sira: x.o.sira } : {}), ...(x.o.degerler ? { degerler: x.o.degerler } : {}),
    }));
  }

  return { SORU_SAYISI, sorulabilir, karistir, soruSec, formulHesapla, parametreUret, sayiYaz, doldur, cakisiyor, hazirla, sayiOku, denetle, puanla, ayrinti };
})();
