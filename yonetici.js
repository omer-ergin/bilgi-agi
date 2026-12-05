// Yönetici sayfası: kullanıcıların ilerlemesi ve davet kodları. Yetki sunucuda (RLS); bu sayfa yalnız gösterir.
import { sb, kayitlariTopla } from './hesap.js?v=67e847984a';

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

async function hepsi(sorgu) {
  // Supabase bir istekte en çok 1000 satır döndürür.
  const satirlar = [];
  for (let bas = 0; ; bas += 1000) {
    const { data, error } = await sorgu().range(bas, bas + 999);
    if (error) throw error;
    satirlar.push(...data);
    if (data.length < 1000) return satirlar;
  }
}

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
    [['Kullanıcı'], ['Rol'], ['Geçilen düğüm', 1], ['Deneme', 1], ['Son etkinlik'], ['Kayıt']],
    satirlar,
    (s, tr) => {
      $('kullanicilar').querySelectorAll('tr').forEach(r => r.removeAttribute('aria-selected'));
      tr.setAttribute('aria-selected', 'true');
      detayGoster(s.p, s.k);
    });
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
  h2.textContent = `${p.kullanici_adi}: düğümler`;
  const dt = document.createElement('table');
  const kayitlar = Object.entries(k).sort((a, b) => (a[1].tarih < b[1].tarih ? 1 : -1));
  tablo(dt, [['Düğüm'], ['Sonuç', 1], ['Durum'], ['Tarih']], kayitlar.map(([id, r]) => ({
    hucreler: [dugumAdi.get(id) || id, `${r.dogru}/${r.toplam}`, r.gecti ? 'geçti' : 'kaldı', tarih(r.tarih)],
    sinif: [null, null, r.gecti ? 'gecti' : 'kalmadi'],
  })));
  const sar = t => { const d = document.createElement('div'); d.className = 'tablo-kap'; d.append(t); return d; };
  kap.append(h, sar(sev), h2, kayitlar.length ? sar(dt) : Object.assign(document.createElement('p'), { className: 'durum', textContent: 'Henüz deneme yok.' }));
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
    son_tarih: f.son.value ? new Date(`${f.son.value}T23:59:59`).toISOString() : null,
  };
  const { error } = await sb.from('davet_kodlari').insert(satir);
  $('davetDurum').textContent = error ? `Kod üretilemedi: ${error.message}` : `Yeni kod: ${satir.kod}`;
  if (!error) kodlariGoster();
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
      await kullanicilariGoster();
      $('icerik').hidden = false;
      durum('');
      await kodlariGoster().catch(e => { $('davetDurum').textContent = `Kodlar okunamadı (supabase/02-yonetici.sql çalıştırıldı mı?): ${e.message}`; });
    } catch (e) {
      durum(`Yüklenemedi: ${e.message}`, true);
    }
  }
}
