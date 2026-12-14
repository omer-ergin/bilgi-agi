// Yönetici sayfası: kullanıcıların ilerlemesi ve davet kodları. Yetki sunucuda (RLS); bu sayfa yalnız gösterir.
import { sb, kayitlariTopla, hepsi } from './hesap.js?v=de4a7c60fd';

const V = window.VERI;
const dugumAdi = new Map(V.dugumler.map(d => [d.id, d.ad]));
const seviyeler = V.paketler.flatMap(p => p.seviyeler.map(s => ({ ad: `${p.ad} ${s.ad}`, dugumler: new Set(s.dugumler) })));
const $ = id => document.getElementById(id);
const tarih = t => (t ? new Date(t).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }) : '–');

function durum(metin, hata = false) {
  $('durum').textContent = metin;
  $('durum').className = hata ? 'durum hata' : 'durum';
}

// Elle tablo: başlıklar ve satırlar düz metin (textContent); veri hiçbir zaman HTML olarak girmez.
function tablo(el, basliklar, satirlar, secilince) {
  el.replaceChildren();
  const thead = el.createTHead().insertRow();
  basliklar.forEach(([b, sayi]) => {
    const th = document.createElement('th');
    th.textContent = b;
    if (sayi) th.className = 'sayi';
    thead.append(th);
  });
  const tb = el.createTBody();
  satirlar.forEach(s => {
    const tr = tb.insertRow();
    s.hucreler.forEach((h, i) => {
      const td = tr.insertCell();
      if (h instanceof Node) td.append(h); else td.textContent = h;
      if (basliklar[i][1]) td.className = 'sayi';
      if (s.sinif?.[i]) td.classList.add(s.sinif[i]);
    });
    if (secilince) {
      tr.className = 'secilebilir';
      tr.tabIndex = 0;
      tr.onclick = () => secilince(s, tr);
      tr.onkeydown = e => { if (e.key === 'Enter') secilince(s, tr); };
    }
  });
}

const dugme = (metin, tikla, sinif = '') => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `dugme ${sinif}`.trim();
  b.textContent = metin;
  b.onclick = tikla;
  return b;
};
const paragraf = (metin, sinif = 'durum') => Object.assign(document.createElement('p'), { className: sinif, textContent: metin });
const sar = t => { const d = document.createElement('div'); d.className = 'tablo-kap'; d.append(t); return d; };
// 05-veri.sql çalıştırılmadıysa RPC ve görünümler yoktur; yönetici ne yapacağını görsün.
const semaYok = e => /PGRST202|PGRST205|42P01|42883|could not find/i.test(`${e?.code} ${e?.message}`);
const semaMetni = e => (semaYok(e) ? 'Sunucuda yok: supabase/05-veri.sql çalıştırılmalı.' : e.message);

async function kullanicilariGoster() {
  const [profiller, denemeler] = await Promise.all([
    hepsi(() => sb.from('profiller').select('id, kullanici_adi, rol, olusturma').order('olusturma')),
    hepsi(() => sb.from('denemeler').select('kullanici_id, dugum_id, dogru, toplam, gecti, tarih').order('tarih')),
  ]);
  const kisiye = new Map(profiller.map(p => [p.id, []]));
  denemeler.forEach(d => kisiye.get(d.kullanici_id)?.push(d));
  const satirlar = profiller.map(p => {
    const ds = kisiye.get(p.id);
    const k = kayitlariTopla(ds);
    const gecilen = Object.values(k).filter(x => x.gecti).length;
    return {
      p, k,
      hucreler: [p.kullanici_adi, p.rol === 'yonetici' ? 'yönetici' : 'öğrenci', gecilen, ds.length, tarih(ds.at(-1)?.tarih), tarih(p.olusturma)],
    };
  });
  tablo($('kullanicilar'),
    [['Kullanıcı'], ['Rol'], ['Tamamlanan ders', 1], ['Deneme', 1], ['Son etkinlik'], ['Kayıt']],
    satirlar,
    (s, tr) => {
      $('kullanicilar').querySelectorAll('tr').forEach(r => r.removeAttribute('aria-selected'));
      tr.setAttribute('aria-selected', 'true');
      detayGoster(s.p, s.k);
    });
  return profiller;
}

function detayGoster(p, k) {
  const kap = $('detay');
  kap.replaceChildren();
  const h = document.createElement('h2');
  h.textContent = `${p.kullanici_adi}: seviyeler`;
  const sev = document.createElement('table');
  tablo(sev, [['Seviye'], ['Geçilen', 1], ['Toplam', 1], ['%', 1]], seviyeler.map(s => {
    const g = [...s.dugumler].filter(id => k[id]?.gecti).length;
    return { hucreler: [s.ad, g, s.dugumler.size, Math.round((100 * g) / s.dugumler.size)] };
  }));
  const h2 = document.createElement('h2');
  h2.textContent = `${p.kullanici_adi}: dersler`;
  const dt = document.createElement('table');
  const kayitlar = Object.entries(k).sort((a, b) => (a[1].tarih < b[1].tarih ? 1 : -1));
  tablo(dt, [['Ders'], ['Sonuç', 1], ['Durum'], ['Tarih']], kayitlar.map(([id, r]) => ({
    hucreler: [dugumAdi.get(id) || id, `${r.dogru}/${r.toplam}`, r.gecti ? 'geçti' : 'kaldı', tarih(r.tarih)],
    sinif: [null, null, r.gecti ? 'gecti' : 'kalmadi'],
  })));
  kap.append(h, sar(sev), h2, kayitlar.length ? sar(dt) : paragraf('Henüz deneme yok.'));

  // Hesap işlemleri: e-posta yapay olduğu için şifre kurtarma yalnız buradan (05-veri.sql sifre_sifirla).
  const h3 = document.createElement('h2');
  h3.textContent = `${p.kullanici_adi}: hesap`;
  const not = paragraf('');
  not.setAttribute('role', 'status');
  const islem = document.createElement('div');
  islem.className = 'islem';
  islem.append(
    dugme('Geçici şifre ver', async () => {
      if (!confirm(`${p.kullanici_adi} için yeni geçici şifre üretilsin mi? Eski şifresi geçersiz olur.`)) return;
      const sifre = yeniKod() + yeniKod().slice(0, 2);
      const { error } = await sb.rpc('sifre_sifirla', { hedef: p.id, yeni: sifre });
      not.textContent = error ? `Şifre verilemedi: ${semaMetni(error)}`
        : `Geçici şifre: ${sifre}. Kullanıcıya ilet; girişten sonra Profil → Hesap'tan değiştirsin. Bu şifre bir daha gösterilmez.`;
    }),
    dugme('Kullanıcıyı ve verilerini sil', async () => {
      const yaz = prompt(`Geri alınamaz: ${p.kullanici_adi} ve bütün kayıtları silinecek. Onaylamak için kullanıcı adını yaz.`);
      if (yaz !== p.kullanici_adi) { not.textContent = 'Silinmedi.'; return; }
      const { error } = await sb.rpc('kullanici_sil', { hedef: p.id });
      if (error) { not.textContent = `Silinemedi: ${semaMetni(error)}`; return; }
      kap.replaceChildren(paragraf(`${p.kullanici_adi} silindi.`));
      kullanicilariGoster();
    }, 'tehlike'),
  );
  kap.append(h3, islem, not);
}

function yeniKod() {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789'; // karışan harfler (i, l, o, 0, 1) yok
  return Array.from(crypto.getRandomValues(new Uint8Array(10)), b => abc[b % abc.length]).join('');
}

const davetAdresi = kod => new URL(`./#davet/${encodeURIComponent(kod)}`, location.href).href;

async function kodlariGoster() {
  const { data, error } = await sb.from('davet_kodlari').select('*').order('olusturma', { ascending: false });
  if (error) throw error;
  tablo($('kodlar'), [['Kod'], ['Açıklama'], ['Rol'], ['Kalan', 1], ['Son tarih'], ['Bağlantı'], ['']], data.map(k => {
    const kopyala = document.createElement('button');
    kopyala.className = 'dugme';
    kopyala.type = 'button';
    kopyala.textContent = 'Bağlantıyı kopyala';
    kopyala.onclick = async () => {
      try { await navigator.clipboard.writeText(davetAdresi(k.kod)); kopyala.textContent = 'Kopyalandı'; }
      catch { prompt('Bağlantı:', davetAdresi(k.kod)); }
    };
    const kapat = document.createElement('button');
    kapat.className = 'dugme';
    kapat.type = 'button';
    kapat.textContent = 'Kapat';
    kapat.disabled = k.kalan_kullanim < 1;
    kapat.onclick = async () => {
      const { error: e } = await sb.from('davet_kodlari').update({ kalan_kullanim: 0 }).eq('kod', k.kod);
      if (e) { $('davetDurum').textContent = e.message; return; }
      kodlariGoster();
    };
    const kod = document.createElement('code');
    kod.textContent = k.kod;
    return {
      hucreler: [kod, k.aciklama || '', k.rol === 'yonetici' ? 'yönetici' : 'öğrenci', k.kalan_kullanim, k.son_tarih ? tarih(k.son_tarih) : '–', kopyala, kapat],
      sinif: [k.kalan_kullanim < 1 ? 'kalmadi' : null],
    };
  }));
}

$('davetForm').onsubmit = async ev => {
  ev.preventDefault();
  const f = ev.target;
  const satir = {
    kod: yeniKod(),
    aciklama: f.aciklama.value.trim() || null,
    kalan_kullanim: Math.max(1, Math.min(500, Number(f.kullanim.value) || 1)),
    rol: f.rol.value,
    ...(f.kurum.value.trim() ? { kurum: f.kurum.value.trim() } : {}),
    son_tarih: f.son.value ? new Date(`${f.son.value}T23:59:59`).toISOString() : null,
  };
  const { error } = await sb.from('davet_kodlari').insert(satir);
  $('davetDurum').textContent = error ? `Kod üretilemedi: ${satir.kurum && /kurum/.test(error.message) ? semaMetni({ code: 'PGRST205' }) : error.message}` : `Yeni kod: ${satir.kod}`;
  if (!error) kodlariGoster();
};

// İçgörü: soru düzeyindeki kayıtlardan (denemeler.ayrinti) en çok yanlış yapılan sorular ve en zor düğümler.
const icerikOnbellek = new Map();
const icerikGetir = id => {
  if (!icerikOnbellek.has(id)) icerikOnbellek.set(id, fetch(`icerik/${id}.json`).then(c => (c.ok ? c.json() : null)).catch(() => null));
  return icerikOnbellek.get(id);
};
const kisalt = (m, n = 90) => { m = typeof m === 'string' ? m : ''; return m.length > n ? `${m.slice(0, n - 1)}…` : m; };

async function icgoruGoster() {
  const kap = $('icgoru');
  const [sorular, dugumler] = await Promise.all([
    sb.from('soru_istatistigi').select('*').gte('cevap', 5).order('dogru_orani').limit(20),
    sb.from('dugum_istatistigi').select('*').gte('deneme', 3).order('ort_oran').limit(15),
  ]);
  if (sorular.error || dugumler.error) { kap.replaceChildren(paragraf(semaMetni(sorular.error || dugumler.error))); return; }
  kap.replaceChildren();
  const h1 = document.createElement('h3');
  h1.textContent = 'En çok yanlış yapılan sorular (en az 5 cevap)';
  const t1 = document.createElement('table');
  const satirlar = await Promise.all(sorular.data.map(async r => {
    const c = await icerikGetir(r.dugum_id);
    const s = c?.sorular.find(x => x.id === r.soru_id);
    const k = r.sik_yanlis == null ? null : String(r.sik_yanlis);
    // Şık anahtarı istemciden gelir: yalnız sorunun gerçekten sahip olduğu anahtar metne çevrilir.
    const yanlis = k === null ? '–' : s?.secenekler && Object.hasOwn(s.secenekler, k) ? `${k}: ${kisalt(s.secenekler[k], 50)}` : k;
    // 05-veri.sql soru_istatistigi: satır bir soru sürümüdür; metni sonradan değişen sorunun eski cevapları ayrı görünür.
    const eski = r.soru_hash && s?.soru_hash && r.soru_hash !== s.soru_hash ? ' (eski sürüm)' : '';
    return { hucreler: [dugumAdi.get(r.dugum_id) || r.dugum_id, (kisalt(s?.kok) || r.soru_id) + eski, r.cevap, `%${Math.round(r.dogru_orani * 100)}`, yanlis, r.bilmiyorum, r.ort_sure_sn ?? '–'] };
  }));
  tablo(t1, [['Ders'], ['Soru'], ['Cevap', 1], ['Doğru', 1], ['En sık yanlış'], ['Bilmiyorum', 1], ['Ort. sn', 1]], satirlar);
  const h2 = document.createElement('h3');
  h2.textContent = 'En zor dersler (en az 3 deneme)';
  const t2 = document.createElement('table');
  tablo(t2, [['Ders'], ['Deneme', 1], ['Kişi', 1], ['Geçen', 1], ['Ort. doğru', 1]], dugumler.data.map(r => ({
    hucreler: [dugumAdi.get(r.dugum_id) || r.dugum_id, r.deneme, r.kisi, r.gecen, `%${Math.round(r.ort_oran * 100)}`],
  })));
  kap.append(h1, sorular.data.length ? sar(t1) : paragraf('Henüz yeterli soru düzeyinde kayıt yok; testler çözüldükçe dolar.'),
    h2, dugumler.data.length ? sar(t2) : paragraf('Henüz yeterli deneme yok.'));
}

async function bildirimleriGoster(profiller) {
  const ad = new Map(profiller.map(p => [p.id, p.kullanici_adi]));
  const { data, error } = await sb.from('olaylar').select('kullanici_id, dugum_id, veri, zaman').eq('tur', 'bildirim')
    .order('zaman', { ascending: false }).limit(100);
  if (error) { $('bildirimler').replaceChildren(paragraf(semaMetni(error))); return; }
  if (!data.length) { $('bildirimler').replaceChildren(paragraf('Bildirim yok.')); return; }
  const t = document.createElement('table');
  tablo(t, [['Zaman'], ['Kullanıcı'], ['Ders'], ['Yer'], ['Bildirim']], data.map(b => {
    const m = document.createElement('span');
    m.className = 'serbest';
    m.textContent = b.veri?.metin || '';
    return { hucreler: [tarih(b.zaman), ad.get(b.kullanici_id) || '–', dugumAdi.get(b.dugum_id) || b.dugum_id || '–', b.veri?.soru || b.veri?.yer || '', m] };
  }));
  const d = document.createElement('div');
  d.className = 'tablo-kap';
  d.append(t);
  $('bildirimler').replaceChildren(d);
}

// Pratik görev kayıtları: öğrencinin "Görevi yaptım" beyanı ve notu (olay: gorev_tamam).
async function gorevleriGoster(profiller) {
  const ad = new Map(profiller.map(p => [p.id, p.kullanici_adi]));
  const { data, error } = await sb.from('olaylar').select('kullanici_id, dugum_id, veri, zaman').eq('tur', 'gorev_tamam')
    .order('zaman', { ascending: false }).limit(200);
  if (error) { $('gorevler').replaceChildren(paragraf(semaMetni(error))); return; }
  if (!data.length) { $('gorevler').replaceChildren(paragraf('Henüz tamamlanan görev yok.')); return; }
  const t = document.createElement('table');
  tablo(t, [['Zaman'], ['Kullanıcı'], ['Ders'], ['Not']], data.map(g => {
    const m = document.createElement('span');
    m.className = 'serbest';
    m.textContent = g.veri?.not || '';
    return { hucreler: [tarih(g.zaman), ad.get(g.kullanici_id) || '–', dugumAdi.get(g.dugum_id) || g.dugum_id || '–', m] };
  }));
  $('gorevler').replaceChildren(sar(t));
}

// Yedek: Free planda Supabase yedeği yok (DURUM karar 17). RLS yöneticiye bütün satırları gösterir; auth.users buradan okunamaz.
// Sayfalama sırası birincil anahtarla sabit; yoksa range() sayfaları arasında satır kayabilir.
const YEDEK_TABLOLARI = [['profiller', 'id'], ['denemeler', 'id'], ['okumalar', 'id'], ['olaylar', 'id'], ['davet_kodlari', 'kod']];
$('yedekDugme').onclick = async () => {
  $('yedekDugme').disabled = true;
  $('yedekDurum').textContent = 'Hazırlanıyor…';
  const yedek = { olusturma: new Date().toISOString(), tablolar: {}, hatalar: {} };
  await Promise.all(YEDEK_TABLOLARI.map(([ad, anahtar]) =>
    hepsi(() => sb.from(ad).select('*').order(anahtar))
      .then(s => { yedek.tablolar[ad] = s; })
      .catch(e => { yedek.hatalar[ad] = semaMetni(e); })));
  $('yedekDugme').disabled = false;
  const url = URL.createObjectURL(new Blob([JSON.stringify(yedek)], { type: 'application/json' }));
  const l = Object.assign(document.createElement('a'), { href: url, download: `bilgi-agi-yedek-${yedek.olusturma.slice(0, 10)}.json` });
  document.body.append(l);
  l.click();
  l.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const sayilar = Object.entries(yedek.tablolar).map(([ad, s]) => `${ad} ${s.length}`).join(', ');
  const hatali = Object.keys(yedek.hatalar);
  $('yedekDurum').textContent = `İndirildi: ${sayilar}.` + (hatali.length ? ` Okunamayan: ${hatali.join(', ')} (ayrıntı dosyada).` : '');
};

const { data: { session } } = await sb.auth.getSession();
if (!session) {
  durum('Önce bilgi bulutundan giriş yap.', true);
} else {
  const { data: p } = await sb.from('profiller').select('rol').eq('id', session.user.id).single();
  if (p?.rol !== 'yonetici') {
    durum('Bu sayfa yalnız yöneticiler içindir.', true);
  } else {
    try {
      const profiller = await kullanicilariGoster();
      $('icerik').hidden = false;
      durum('');
      icgoruGoster().catch(e => $('icgoru').replaceChildren(paragraf(e.message)));
      bildirimleriGoster(profiller).catch(e => $('bildirimler').replaceChildren(paragraf(e.message)));
      gorevleriGoster(profiller).catch(e => $('gorevler').replaceChildren(paragraf(e.message)));
      sb.rpc('eski_olaylari_temizle').then(({ error }) => { if (error && !semaYok(error)) console.warn('olay temizliği:', error.message); });
      await kodlariGoster().catch(e => { $('davetDurum').textContent = `Kodlar okunamadı (supabase/02-yonetici.sql çalıştırıldı mı?): ${e.message}`; });
    } catch (e) {
      durum(`Yüklenemedi: ${e.message}`, true);
    }
  }
}
