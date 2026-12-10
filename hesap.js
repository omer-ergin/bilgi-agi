// Hesap: davet kodlu kayıt, kullanıcı adı + şifre girişi, ilerlemenin Supabase'e bağlanması.
// Kimlik: Supabase Auth e-posta ister; kullanıcı adından yapay bir adres üretilir (doğrulama kapalı, posta gitmez).
// Yetki sunucuda: satır düzeyi güvenlik (supabase/kurulum.sql). Buradaki anahtar herkese açık "publishable" anahtardır.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

export const SUPABASE_URL = 'https://enhbyxjmjubluteuivxp.supabase.co';
export const SUPABASE_ANAHTAR = 'sb_publishable_FPn7Zah3jNzAk722tXOdyA_fFbjmU0E';
export const sb = createClient(SUPABASE_URL, SUPABASE_ANAHTAR);

const AD_RE = /^[a-z0-9_.-]{3,32}$/;
export const eposta = ad => `${ad}@bilgi-agi.invalid`;
// Aydınlatma metninin (aydinlatma.html) yürürlükteki sürümü. null: metin henüz onaylanmadı; kayıtta onay kutusu ve
// girişten sonra onay penceresi çıkmaz. Metni doldurup hukuken onaylatınca buraya metindeki sürümü yaz (ör. '1').
export const AYDINLATMA_SURUMU = null;
// Bu cihazda son giriş yapan hesap ({ uid, profil }): internet yokken sayfa onun buradaki son durumuyla açılır
// (ilerleme.js baglan cevrimdisi). Çıkışta silinir; şifre ve oturum anahtarı burada tutulmaz.
const SON_ANAHTAR = 'muhendis-bilgi-agi.son.v1';
const sonOku = () => { try { return JSON.parse(localStorage.getItem(SON_ANAHTAR)); } catch { return null; } };
const sonYaz = son => { try { localStorage.setItem(SON_ANAHTAR, JSON.stringify(son)); } catch { /* depo kapalı: internetsiz açılış olmaz */ } };
function sonSil() {
  const son = sonOku();
  if (son) globalThis.Ilerleme.anlikSil(son.uid);
  try { localStorage.removeItem(SON_ANAHTAR); } catch { /* yok say */ }
}

// Supabase bir istekte en çok 1000 satır döndürür; sayfa sayfa çeker.
export async function hepsi(sorgu) {
  const satirlar = [];
  for (let bas = 0; ; bas += 1000) {
    const { data, error } = await sorgu().range(bas, bas + 999);
    if (error) throw error;
    satirlar.push(...data);
    if (data.length < 1000) return satirlar;
  }
}

const METIN = {
  baslik: 'Mühendis Bilgi Ağı',
  girisSekme: 'Giriş', kayitSekme: 'Davet koduyla kayıt',
  ad: 'Kullanıcı adı', sifre: 'Şifre', sifre2: 'Şifre (tekrar)', davet: 'Davet kodu',
  adIpucu: '3–32 karakter: küçük harf, rakam, nokta, tire, alt çizgi',
  sifreIpucu: 'En az 8 karakter. Unutursan yöneticin geçici şifre verir.',
  yardim: 'Şifreni unuttuysan ya da davet kodun yoksa yöneticine yaz.',
  onayKutu: 'Kişisel verilerimin işlenmesine ilişkin aydınlatma metnini okudum.',
  onayMetin: 'Aydınlatma metni',
  onayBaslik: 'Aydınlatma metni güncellendi',
  onayAciklama: 'Devam etmek için kişisel verilerinin nasıl işlendiğini anlatan metni oku.',
  onayDugme: 'Okudum',
  girisDugme: 'Giriş yap', kayitDugme: 'Hesap aç',
  bekle: 'Bekle…', cikis: 'Çıkış', yonetici: 'Yönetici', profil: 'Profilin: geçmişin, kaldığın yer, ilerlemen',
  hata: {
    ad: 'Kullanıcı adı 3–32 karakter olmalı; yalnız küçük harf, rakam, nokta, tire ve alt çizgi.',
    sifre: 'Şifre en az 8 karakter olmalı.',
    eslesme: 'İki şifre aynı değil.',
    davetBos: 'Davet kodunu yaz.',
    onay: 'Devam etmek için aydınlatma metnini okuduğunu işaretle.',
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
      <small data-kayit hidden data-m="sifreIpucu"></small>
      <label data-kayit hidden><span data-m="sifre2"></span><input name="sifre2" type="password" autocomplete="new-password"></label>
      <label class="giris-onay" data-kayit data-onay hidden><input name="onay" type="checkbox"><span><span data-m="onayKutu"></span> <a href="aydinlatma.html" target="_blank" rel="noopener" data-m="onayMetin"></a></span></label>
      <p class="giris-hata" role="alert"></p>
      <button class="dugme birincil" type="submit"></button>
      <small class="giris-yardim" data-m="yardim"></small>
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
    f.querySelectorAll('[data-kayit]').forEach(el => { el.hidden = kip !== 'kayit' || (el.hasAttribute('data-onay') && !AYDINLATMA_SURUMU); });
    f.sifre.autocomplete = kip === 'kayit' ? 'new-password' : 'current-password';
    gonder.textContent = kip === 'kayit' ? METIN.kayitDugme : METIN.girisDugme;
  }
  sGiris.onclick = () => { kipSec('giris'); hataYeri.textContent = ''; };
  sKayit.onclick = () => { kipSec('kayit'); hataYeri.textContent = ''; };
  kipSec(location.hash.startsWith('#davet/') ? 'kayit' : 'giris');
  if (kip === 'kayit') {
    const ham = location.hash.slice(7);
    try { f.davet.value = decodeURIComponent(ham); } catch { f.davet.value = ham; } // bozuk % kaçışı sayfayı kırmasın
  }

  f.onsubmit = async ev => {
    ev.preventDefault();
    const ad = f.ad.value.trim().toLowerCase();
    const sifre = f.sifre.value;
    let hata = '';
    if (!AD_RE.test(ad)) hata = METIN.hata.ad;
    else if (sifre.length < 8) hata = METIN.hata.sifre;
    else if (kip === 'kayit' && !f.davet.value.trim()) hata = METIN.hata.davetBos;
    else if (kip === 'kayit' && sifre !== f.sifre2.value) hata = METIN.hata.eslesme;
    else if (kip === 'kayit' && AYDINLATMA_SURUMU && !f.onay.checked) hata = METIN.hata.onay;
    hataYeri.textContent = hata;
    if (hata) return;
    gonder.disabled = true;
    gonder.textContent = METIN.bekle;
    try {
      const { error } = kip === 'kayit'
        ? await sb.auth.signUp({ email: eposta(ad), password: sifre,
            options: { data: { davet_kodu: f.davet.value.trim(), kullanici_adi: ad,
              ...(AYDINLATMA_SURUMU ? { aydinlatma_surumu: AYDINLATMA_SURUMU } : {}) } } })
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
  // local: sunucuya ulaşılamasa da bu cihazdaki oturum silinir (ortak bilgisayar).
  c.onclick = async () => { sonSil(); await sb.auth.signOut({ scope: 'local' }); location.reload(); };
  kap.append(c);
  return kap;
}

// supabase/05-veri.sql çalıştırılmadıysa yeni sütunlar (ayrinti, istemci_kimlik…) ve olay tablosu yoktur.
// Yazıcı o durumda temel sütunlarla yazar, olayları sessizce atar; giriş ve ilerleme bozulmaz.
const SUTUN_YOK = new Set(['PGRST204', '42703', '42P10']);
const TABLO_YOK = new Set(['PGRST205', '42P01']);
function yazici(tablo, temel, uid) {
  let zengin = true;
  return async satirlar => {
    // Kuyruk bu kullanıcınındır; oturum düştüyse ya da başka hesaba geçildiyse gönderme (kayıt kuyrukta kalır).
    const { data } = await sb.auth.getSession();
    if (data.session?.user.id !== uid) throw Object.assign(new Error('oturum bu kullanıcıya ait değil'), { code: '' });
    if (zengin) {
      // istemci_kimlik benzersiz: yarıda kalıp yeniden gönderilen satır ikinci kez yazılmaz.
      const { error } = await sb.from(tablo).upsert(satirlar, { onConflict: 'istemci_kimlik', ignoreDuplicates: true });
      if (!error) return;
      // Kod ya da metin eksik şemayı gösteriyorsa (sürüm farkıyla kod değişebilir) geri düş.
      // 22xxx/23xxx: satırın kendisi hatalı (kısıt ihlali); mesajında "relation" geçse de şema eksikliği değildir.
      const sema = !/^2[23]/.test(error.code || '') && (SUTUN_YOK.has(error.code) || TABLO_YOK.has(error.code) || /column|on conflict|schema cache|relation/i.test(error.message || ''));
      if (!temel && sema) return; // olay tablosu yok: olay atılır
      if (!temel || !sema) throw error;
      zengin = false;
      console.warn(`${tablo}: yeni sütunlar yok (supabase/05-veri.sql çalıştırılmadı); temel sütunlarla yazılıyor.`);
    }
    const { error } = await sb.from(tablo).insert(satirlar.map(s => Object.fromEntries(temel.map(k => [k, s[k]]))));
    if (error) throw error;
  };
}

function onayPenceresi() {
  return new Promise(tamam => {
    const kap = document.createElement('div');
    kap.className = 'giris';
    kap.setAttribute('role', 'dialog');
    kap.setAttribute('aria-modal', 'true');
    kap.setAttribute('aria-labelledby', 'onayBaslik');
    kap.innerHTML = `<div class="giris-kart hud"><h1 id="onayBaslik"></h1><p></p>
      <p><a href="aydinlatma.html" target="_blank" rel="noopener"></a></p>
      <p class="giris-hata" role="alert"></p><button class="dugme birincil" type="button"></button></div>`;
    kap.querySelector('h1').textContent = METIN.onayBaslik;
    kap.querySelector('p').textContent = METIN.onayAciklama;
    kap.querySelector('a').textContent = METIN.onayMetin;
    const d = kap.querySelector('button');
    d.textContent = METIN.onayDugme;
    d.onclick = async () => {
      d.disabled = true;
      const { error } = await sb.rpc('aydinlatma_onayla', { surum: AYDINLATMA_SURUMU });
      d.disabled = false;
      if (error) { kap.querySelector('.giris-hata').textContent = hataMetni(error); return; }
      kap.remove();
      document.body.classList.remove('giris-acik');
      tamam();
    };
    document.body.append(kap);
    document.body.classList.add('giris-acik');
    d.focus();
  });
}

async function oturumuKur(oturum) {
  const uid = oturum.user.id;
  // İnternetsiz açılıştan sonraki eşitlemede: önce bekleyenler gitsin ki aşağıda çekilen kayıtlar onları içersin.
  // shortcut: çekme sürerken (yaklaşık 1 sn) yazılıp gönderilen kayıt sonraki açılışa kadar listede görünmez; sunucuda durur.
  await globalThis.Ilerleme.bosalt();
  const [p, d, o, g] = await Promise.all([
    // '*': 05-veri.sql'in eklediği sütunlar (kurum, aydinlatma_surumu) varsa gelir, yoksa sorgu bozulmaz.
    sb.from('profiller').select('*').eq('id', uid).single(),
    hepsi(() => sb.from('denemeler').select('dugum_id, dogru, toplam, gecti, tarih').eq('kullanici_id', uid).order('tarih')),
    hepsi(() => sb.from('okumalar').select('dugum_id, acilis, sure_sn').eq('kullanici_id', uid).order('acilis'))
      .then(data => ({ data }), error => ({ error })),
    // Pratik görev ve tekrar kayıtları (olay: gorev_tamam, tekrar). Tablo yoksa (05-veri.sql) boş gelir; giriş bozulmaz.
    hepsi(() => sb.from('olaylar').select('tur, dugum_id, veri, zaman, istemci_zamani').eq('kullanici_id', uid).in('tur', ['gorev_tamam', 'tekrar']).order('zaman'))
      .catch(() => []),
  ]);
  if (p.error) throw p.error;
  // Okuma tablosu yoksa (supabase/04-profil.sql çalıştırılmadı) okumalar tarayıcıda bekler; giriş bozulmaz.
  if (o.error) console.warn('Okuma kayıtları sunucudan okunamadı:', o.error.message);
  // Metin yürürlükteyse ve sütun varsa (05-veri.sql), onaylamamış kullanıcı önce onaylar.
  if (AYDINLATMA_SURUMU && 'aydinlatma_surumu' in p.data && p.data.aydinlatma_surumu !== AYDINLATMA_SURUMU) {
    document.getElementById('giris')?.remove();
    await onayPenceresi();
  }
  sonYaz({ uid, profil: p.data });
  hesabiBagla(uid, p.data, { d, o, g });
}

// Hesabı sayfaya bağlar. veri: sunucudan çekilen kayıtlar; null ise hesabın bu cihazdaki son durumu (internetsiz açılış).
// Son durum yoksa false döner ve hiçbir şey bağlanmaz.
function hesabiBagla(uid, profil, veri) {
  const yazicilar = {
    denemeler: yazici('denemeler', ['dugum_id', 'dogru', 'toplam', 'gecti', 'tarih'], uid),
    okumalar: yazici('okumalar', ['dugum_id', 'acilis', 'sure_sn'], uid),
    olaylar: yazici('olaylar', null, uid),
  };
  const onceki = globalThis.Hesap;
  // Profil sayfası (bulut.js) hesap bilgisini buradan okur.
  globalThis.Hesap = {
    profil,
    aydinlatma: AYDINLATMA_SURUMU, // null: metin yürürlükte değil, bağlantısı gösterilmez
    async sifreDegistir(sifre) {
      const { error } = await sb.auth.updateUser({ password: sifre });
      if (error) throw new Error(hataMetni(error));
    },
    // KVKK md. 11: sunucudaki bütün kayıtlar (soru ayrıntısı ve olaylar dahil); tablo yoksa o bölüm boş gelir.
    async verilerim() {
      const al = (t, sira) => hepsi(() => sb.from(t).select('*').eq('kullanici_id', uid).order(sira)).catch(() => null);
      const [denemeler, okumalar, olaylar] = await Promise.all([al('denemeler', 'tarih'), al('okumalar', 'acilis'), al('olaylar', 'zaman')]);
      return { hesap: profil, denemeler, okumalar, olaylar };
    },
    // Hesap ve bütün kayıtlar silinir (supabase/05-veri.sql hesabimi_sil; cascade).
    async hesabiSil() {
      const { error } = await sb.rpc('hesabimi_sil');
      if (error) throw new Error(/hesabimi_sil|PGRST202/i.test(`${error.message} ${error.code}`)
        ? 'Silme sunucuda henüz açık değil; yöneticine yaz.' : hataMetni(error));
      try { Object.keys(localStorage).filter(a => a.endsWith(uid)).forEach(a => localStorage.removeItem(a)); } catch { /* yok say */ }
      sonSil();
      await sb.auth.signOut();
    },
  };
  const baglandi = globalThis.Ilerleme.baglan(veri ? {
    kayitlar: kayitlariTopla(veri.d),
    denemeler: veri.d,
    okumalar: veri.o.error ? null : veri.o.data,
    gorevler: veri.g.filter(x => x.tur === 'gorev_tamam'),
    tekrarlar: veri.g.filter(x => x.tur === 'tekrar'),
    kimlik: uid,
    yazicilar,
  } : { kimlik: uid, yazicilar, cevrimdisi: true });
  if (!baglandi) { globalThis.Hesap = onceki; return false; }
  // Geniş ekranda üst şeritte, dar ekranda Keşfet menüsünün sonunda görünür (bulut.css).
  // Üst şeritte sağ grubun sonuna: [Yol] [Hazır dersler] [Rise] [hesap]. Eşitlemede yeniden bağlanınca eski çip kalkar.
  document.querySelectorAll('.ust .paket .hesap, #menuHesap .hesap').forEach(e => e.remove());
  document.querySelectorAll('.ust .paket, #menuHesap').forEach(y => y.append(hesapCipi(profil)));
  return true;
}

// Yalnız ana sayfada çalışır (yonetici.js bu modülü yalnız sb için içe aktarır).
if (document.getElementById('kok')) {
  globalThis.Cevrimdisi?.isit(); // bu modülün dış kitaplığı da önbelleğe girsin
  let ekran = null;
  let kuruldu = false;
  // Önce yerel: bu cihazda daha önce giriş yapıldıysa sayfa sunucuyu beklemeden buradaki son durumla açılır;
  // internet varsa hemen ardından sunucuyla eşitlenir, yoksa bağlantı gelince (esitle).
  const son = sonOku();
  let yerel = !!son && hesabiBagla(son.uid, son.profil, null); // true: sunucuyla henüz eşitlenmedi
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
      yerel = false;
    } catch (e) {
      kuruldu = false;
      console.error(e);
      if (yerel) return; // sunucuya ulaşılamadı: buradaki son durumla sürer, kayıtlar kuyrukta bekler
      // Kayıtlı oturumla açılışta ekran yoktur; hesapsız sürdürmek sonuçları yalnız tarayıcıya yazar, sonra silinir.
      if (!ekran) { ekran = girisEkrani(); document.body.append(ekran); document.body.classList.add('giris-acik'); }
      ekran.querySelector('.giris-hata').textContent = METIN.hata.yukle;
    }
  };
  let uid = yerel ? son.uid : null;
  // Oturumu doğrular ve sunucudaki kayıtları alır. İnternet yokken süresi dolmuş oturumu yenilemek 30 sn'ye kadar sürer;
  // sayfa yerel durumla açıksa bu arkada kalır.
  const esitle = async () => {
    const { data, error } = await sb.auth.getSession().catch(e => ({ data: { session: null }, error: e }));
    if (yerel && !data.session && (error?.name === 'AuthRetryableFetchError' || !navigator.onLine)) return; // internet yok
    if (yerel && data.session?.user.id !== uid) {
      // Oturum sunucuda kapatılmış (şifre sıfırlama) ya da başka hesaba geçilmiş: yerel durum bu oturumun değil.
      sonSil();
      location.reload();
      return;
    }
    await durumaGore(data.session);
    uid = data.session?.user.id || null;
  };
  await esitle();
  addEventListener('online', () => { if (yerel) esitle(); });
  // 'online' olayı her bağlantıda gelmez (ağ var, internet yokken): sekmeye dönünce de dene.
  document.addEventListener('visibilitychange', () => { if (yerel && !document.hidden) esitle(); });
  sb.auth.onAuthStateChange((olay, oturum) => {
    if (olay === 'SIGNED_OUT') sonSil();
    // Başka sekmede çıkış ya da hesap değişimi: bu sekme eski kullanıcının kuyruğunu yeni oturumla göndermesin.
    if (olay === 'SIGNED_OUT' && uid) { location.reload(); return; }
    if (olay === 'SIGNED_IN' && uid && oturum?.user.id !== uid) { location.reload(); return; }
    if (olay === 'SIGNED_IN') { uid = oturum.user.id; setTimeout(() => durumaGore(oturum)); } // geri çağrı içinde sb çağrısı kilitlenir; sonraya bırak
  });
}
