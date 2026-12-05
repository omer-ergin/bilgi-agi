// Hesap: davet kodlu kayıt, kullanıcı adı + şifre girişi, ilerlemenin Supabase'e bağlanması.
// Kimlik: Supabase Auth e-posta ister; kullanıcı adından yapay bir adres üretilir (doğrulama kapalı, posta gitmez).
// Yetki sunucuda: satır düzeyi güvenlik (supabase/kurulum.sql). Buradaki anahtar herkese açık "publishable" anahtardır.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

export const SUPABASE_URL = 'https://enhbyxjmjubluteuivxp.supabase.co';
export const SUPABASE_ANAHTAR = 'sb_publishable_FPn7Zah3jNzAk722tXOdyA_fFbjmU0E';
export const sb = createClient(SUPABASE_URL, SUPABASE_ANAHTAR);

const AD_RE = /^[a-z0-9_.-]{3,32}$/;
export const eposta = ad => `${ad}@bilgi-agi.invalid`;

const METIN = {
  baslik: 'Mühendis Bilgi Ağı',
  girisSekme: 'Giriş', kayitSekme: 'Davet koduyla kayıt',
  ad: 'Kullanıcı adı', sifre: 'Şifre', sifre2: 'Şifre (tekrar)', davet: 'Davet kodu',
  adIpucu: '3–32 karakter: küçük harf, rakam, nokta, tire, alt çizgi',
  girisDugme: 'Giriş yap', kayitDugme: 'Hesap aç',
  bekle: 'Bekle…', cikis: 'Çıkış', yonetici: 'Yönetici', profil: 'Profilin: geçmişin, kaldığın yer, ilerlemen',
  hata: {
    ad: 'Kullanıcı adı 3–32 karakter olmalı; yalnız küçük harf, rakam, nokta, tire ve alt çizgi.',
    sifre: 'Şifre en az 8 karakter olmalı.',
    eslesme: 'İki şifre aynı değil.',
    davetBos: 'Davet kodunu yaz.',
    yanlis: 'Kullanıcı adı ya da şifre yanlış.',
    davet: 'Davet kodu geçersiz, süresi dolmuş ya da kullanılmış.',
    alinmis: 'Bu kullanıcı adı alınmış.',
    ag: 'Sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.',
    yukle: 'İlerleme yüklenemedi; sayfayı yenile.',
  },
};

function hataMetni(e) {
  const m = String(e?.message || e || '');
  // Tetikleyici hatası istemciye "Database error saving new user" olarak da gelir; ad biçimi önceden denetlendiği için nedeni davet kodudur.
  if (/davet_kodu_gecersiz|database error saving new user/i.test(m)) return METIN.hata.davet;
  if (/already registered|already exists|duplicate/i.test(m)) return METIN.hata.alinmis;
  if (/invalid login credentials/i.test(m)) return METIN.hata.yanlis;
  if (/password/i.test(m)) return METIN.hata.sifre;
  if (/fetch|network/i.test(m)) return METIN.hata.ag;
  return m || METIN.hata.ag;
}

// Aynı düğümde: geçen deneme geçmeyenle ezilmez (bulut.js'teki kuralla aynı).
export function kayitlariTopla(satirlar) {
  const k = {};
  for (const s of satirlar) {
    const o = k[s.dugum_id];
    if (!o || !o.gecti || s.gecti) k[s.dugum_id] = { dogru: s.dogru, toplam: s.toplam, gecti: s.gecti, tarih: s.tarih };
  }
  return k;
}

function girisEkrani() {
  const kap = document.createElement('div');
  kap.id = 'giris';
  kap.className = 'giris';
  kap.setAttribute('role', 'dialog');
  kap.setAttribute('aria-modal', 'true');
  kap.setAttribute('aria-labelledby', 'girisBaslik');
  kap.innerHTML = `
    <form class="giris-kart hud" novalidate>
      <h1 id="girisBaslik"></h1>
      <div class="giris-sekmeler" role="tablist">
        <button type="button" role="tab" data-sekme="giris" aria-selected="true"></button>
        <button type="button" role="tab" data-sekme="kayit" aria-selected="false"></button>
      </div>
      <label data-kayit hidden><span data-m="davet"></span><input name="davet" autocomplete="off" spellcheck="false"></label>
      <label><span data-m="ad"></span><input name="ad" autocomplete="username" spellcheck="false" autocapitalize="none"></label>
      <small data-kayit hidden data-m="adIpucu"></small>
      <label><span data-m="sifre"></span><input name="sifre" type="password" autocomplete="current-password"></label>
      <label data-kayit hidden><span data-m="sifre2"></span><input name="sifre2" type="password" autocomplete="new-password"></label>
      <p class="giris-hata" role="alert"></p>
      <button class="dugme birincil" type="submit"></button>
    </form>`;
  const f = kap.querySelector('form');
  kap.querySelector('#girisBaslik').textContent = METIN.baslik;
  kap.querySelectorAll('[data-m]').forEach(el => { el.textContent = METIN[el.dataset.m]; });
  const [sGiris, sKayit] = kap.querySelectorAll('[role=tab]');
  sGiris.textContent = METIN.girisSekme;
  sKayit.textContent = METIN.kayitSekme;
  // Sürüm notları giriş yapmayana da görünür (düğme ve kutu bulut.js'te).
  const surum = globalThis.bulut?.surumDugmesi?.('giris-surum');
  if (surum) kap.append(surum);
  const gonder = f.querySelector('[type=submit]');
  const hataYeri = f.querySelector('.giris-hata');
  let kip = 'giris';

  function kipSec(yeni) {
    kip = yeni;
    sGiris.setAttribute('aria-selected', String(kip === 'giris'));
    sKayit.setAttribute('aria-selected', String(kip === 'kayit'));
    f.querySelectorAll('[data-kayit]').forEach(el => { el.hidden = kip !== 'kayit'; });
    f.sifre.autocomplete = kip === 'kayit' ? 'new-password' : 'current-password';
    gonder.textContent = kip === 'kayit' ? METIN.kayitDugme : METIN.girisDugme;
  }
  sGiris.onclick = () => { kipSec('giris'); hataYeri.textContent = ''; };
  sKayit.onclick = () => { kipSec('kayit'); hataYeri.textContent = ''; };
  kipSec(location.hash.startsWith('#davet/') ? 'kayit' : 'giris');
  if (kip === 'kayit') f.davet.value = decodeURIComponent(location.hash.slice(7));

  f.onsubmit = async ev => {
    ev.preventDefault();
    const ad = f.ad.value.trim().toLowerCase();
    const sifre = f.sifre.value;
    let hata = '';
    if (!AD_RE.test(ad)) hata = METIN.hata.ad;
    else if (sifre.length < 8) hata = METIN.hata.sifre;
    else if (kip === 'kayit' && !f.davet.value.trim()) hata = METIN.hata.davetBos;
    else if (kip === 'kayit' && sifre !== f.sifre2.value) hata = METIN.hata.eslesme;
    hataYeri.textContent = hata;
    if (hata) return;
    gonder.disabled = true;
    gonder.textContent = METIN.bekle;
    try {
      const { error } = kip === 'kayit'
        ? await sb.auth.signUp({ email: eposta(ad), password: sifre,
            options: { data: { davet_kodu: f.davet.value.trim(), kullanici_adi: ad } } })
        : await sb.auth.signInWithPassword({ email: eposta(ad), password: sifre });
      if (error) throw error;
      if (location.hash.startsWith('#davet/')) history.replaceState(null, '', location.pathname);
    } catch (e) {
      hataYeri.textContent = hataMetni(e);
    } finally {
      gonder.disabled = false;
      kipSec(kip);
    }
  };
  return kap;
}

function hesapCipi(profil) {
  const kap = document.createElement('div');
  kap.className = 'hesap';
  // Kullanıcı adı profil sayfasını açar (bulut.js).
  const ad = document.createElement('button');
  ad.type = 'button';
  ad.className = 'hesap-ad';
  ad.textContent = profil.kullanici_adi;
  ad.title = METIN.profil;
  ad.onclick = () => window.bulut?.profilAc();
  kap.append(ad);
  if (profil.rol === 'yonetici') {
    const a = document.createElement('a');
    a.href = 'yonetici.html';
    a.textContent = METIN.yonetici;
    kap.append(a);
  }
  const c = document.createElement('button');
  c.type = 'button';
  c.textContent = METIN.cikis;
  c.onclick = async () => { await sb.auth.signOut(); location.reload(); };
  kap.append(c);
  return kap;
}

async function oturumuKur(oturum) {
  const uid = oturum.user.id;
  const [p, d, o] = await Promise.all([
    sb.from('profiller').select('kullanici_adi, rol, olusturma').eq('id', uid).single(),
    sb.from('denemeler').select('dugum_id, dogru, toplam, gecti, tarih').eq('kullanici_id', uid).order('tarih'),
    sb.from('okumalar').select('dugum_id, acilis, sure_sn').eq('kullanici_id', uid).order('acilis'),
  ]);
  if (p.error || d.error) throw p.error || d.error;
  // Okuma tablosu yoksa (supabase/04-profil.sql çalıştırılmadı) okumalar tarayıcıda tutulur; giriş bozulmaz.
  if (o.error) console.warn('Okuma kayıtları sunucudan okunamadı:', o.error.message);
  // Profil sayfası (bulut.js) hesap bilgisini buradan okur.
  globalThis.Hesap = {
    profil: p.data,
    async sifreDegistir(sifre) {
      const { error } = await sb.auth.updateUser({ password: sifre });
      if (error) throw new Error(hataMetni(error));
    },
  };
  globalThis.Ilerleme.baglan({
    kayitlar: kayitlariTopla(d.data),
    denemeler: d.data,
    yaz: async (dugum_id, s) => {
      const { error } = await sb.from('denemeler').insert({ dugum_id, dogru: s.dogru, toplam: s.toplam, gecti: s.gecti, tarih: s.tarih });
      if (error) throw error;
    },
    okumalar: o.error ? null : o.data,
    okumaYaz: async satirlar => {
      const { error } = await sb.from('okumalar').insert(satirlar);
      if (error) throw error;
    },
    kimlik: uid,
  });
  // Geniş ekranda üst şeritte, dar ekranda Keşfet menüsünün sonunda görünür (bulut.css).
  // Üst şeritte sağ grubun sonuna: [Yol] [Hazır dersler] [Rise] [hesap].
  document.querySelectorAll('.ust .paket, #menuHesap').forEach(y => y.append(hesapCipi(p.data)));
}

// Yalnız ana sayfada çalışır (yonetici.js bu modülü yalnız sb için içe aktarır).
if (document.getElementById('kok')) {
  let ekran = null;
  let kuruldu = false;
  const durumaGore = async oturum => {
    if (!oturum) {
      if (!ekran) { ekran = girisEkrani(); document.body.append(ekran); document.body.classList.add('giris-acik'); }
      // Dokunmatik ya da dar ekranda kendiliğinden odak yok: klavye açılıp sayfa yakınlaşmasın.
      if (!matchMedia('(max-width: 760px), (pointer: coarse)').matches) ekran.querySelector('input[name=ad]').focus();
      return;
    }
    if (kuruldu) return;
    kuruldu = true;
    try {
      await oturumuKur(oturum);
      ekran?.remove();
      ekran = null;
      document.body.classList.remove('giris-acik');
    } catch (e) {
      kuruldu = false;
      console.error(e);
      if (ekran) ekran.querySelector('.giris-hata').textContent = METIN.hata.yukle;
    }
  };
  const { data } = await sb.auth.getSession();
  await durumaGore(data.session);
  sb.auth.onAuthStateChange((olay, oturum) => {
    if (olay === 'SIGNED_IN') setTimeout(() => durumaGore(oturum)); // geri çağrı içinde sb çağrısı kilitlenir; sonraya bırak
  });
}
