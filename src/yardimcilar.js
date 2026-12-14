import { useEffect, useState } from "react";

// ---------- LocalStorage ----------
// useState gibi çalışır ama her değişikliği tarayıcının hafızasına (LocalStorage) yazar.
export function useLocalStorage(anahtar, baslangic) {
  const [deger, setDeger] = useState(() => {
    try {
      const kayitli = localStorage.getItem(anahtar);
      if (kayitli !== null) return JSON.parse(kayitli);
    } catch {
      // bozuk veri varsa başlangıç değerine dön
    }
    return baslangic;
  });

  useEffect(() => {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  }, [anahtar, deger]);

  return [deger, setDeger];
}

// ---------- Tarih ----------
export function tarihYazisi(t) {
  const ay = String(t.getMonth() + 1).padStart(2, "0");
  const gun = String(t.getDate()).padStart(2, "0");
  return `${t.getFullYear()}-${ay}-${gun}`;
}
export const bugun = () => tarihYazisi(new Date());

// Bugün dahil son n gün, eskiden yeniye: ["2026-12-07", ..., "2026-12-13"]
export function sonGunler(n) {
  const gunler = [];
  for (let i = n - 1; i >= 0; i--) {
    const t = new Date();
    t.setDate(t.getDate() - i);
    gunler.push(tarihYazisi(t));
  }
  return gunler;
}

function tarihNesnesi(yazi) {
  const [y, a, g] = yazi.split("-").map(Number);
  return new Date(y, a - 1, g);
}
export const kisaGunAdi = (yazi) => tarihNesnesi(yazi).toLocaleDateString("tr-TR", { weekday: "short" });

export const simdikiSaat = () =>
  new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

export const yeniId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// 1250 -> "1.250 ml", 2.5 L gösterimi için litreYazisi
export const mlYazisi = (ml) => `${Math.round(ml).toLocaleString("tr-TR")} ml`;
export const litreYazisi = (ml) =>
  `${(ml / 1000).toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} L`;

// ---------- Günlük su hedefi ----------
// Basit ve açıklanabilir bir formül (sağlık tavsiyesi değildir):
// 1) Kilo × 33 ml
// 2) Cinsiyete göre alt sınır (kadın 1.600 ml, erkek 2.000 ml, belirtilmemiş 1.800 ml)
// 3) Hareketlilik eki (orta +350 ml, yüksek +700 ml)
const ALT_SINIR = { kadin: 1600, erkek: 2000, belirtilmemis: 1800 };
const CINSIYET_ADI = { kadin: "kadın", erkek: "erkek", belirtilmemis: "belirtilmemiş" };
const AKTIVITE_EKI = { dusuk: 0, orta: 350, yuksek: 700 };
const AKTIVITE_ADI = { dusuk: "düşük", orta: "orta", yuksek: "yüksek" };

export function hedefHesapla(profil) {
  const kiloyaGore = Math.round(profil.kilo * 33);
  const altSinir = ALT_SINIR[profil.cinsiyet] ?? 1800;
  const temel = Math.max(kiloyaGore, altSinir);
  const ek = AKTIVITE_EKI[profil.aktivite] ?? 0;
  const ml = Math.round((temel + ek) / 50) * 50; // 50 ml'ye yuvarla

  const adimlar = [
    `Kilo × 33 ml: ${profil.kilo} × 33 = ${mlYazisi(kiloyaGore)}`,
    `Alt sınır (${CINSIYET_ADI[profil.cinsiyet] ?? "belirtilmemiş"}): ${mlYazisi(altSinir)} → büyük olan alınır: ${mlYazisi(temel)}`,
    `Hareketlilik (${AKTIVITE_ADI[profil.aktivite] ?? "düşük"}): +${mlYazisi(ek)}`,
    `Günlük hedef: ${mlYazisi(ml)} (50 ml'ye yuvarlandı)`,
    `Spor yaptığın günler: her 30 dakika spor için +350 ml (Bugün sekmesinden girilir, sadece o günü etkiler)`,
  ];
  const ipucu = profil.yas >= 65
    ? "65 yaş üstünde susama hissi azalabiliyor. Susamayı beklemeden gün içine yayarak içmeye çalış."
    : profil.yas < 18
      ? "18 yaş altı için bu hesap kaba bir tahmindir."
      : null;
  return { ml, adimlar, ipucu };
}

// ---------- Spor ----------
// Spor sırasında terle su kaybedilir. Her 30 dakika spor için yaklaşık 350 ml ekstra su önerilir.
// Sonuç 50 ml'ye yuvarlanır: 15 dk → 200 ml, 30 dk → 350 ml, 60 dk → 700 ml
export const sporEki = (dakika) => Math.round(((dakika || 0) / 30) * 350 / 50) * 50;

// Bir günün hedefi = normal hedef + o gün yapılan sporun eki
export const gununHedefi = (hedefMl, spor, tarih) => hedefMl + sporEki(spor[tarih]);

// ---------- Hayali (demo) kullanıcılar ----------
// Sıralamanın boş kalmaması için. Gerçek bir sıralama için sunucu ve veritabanı gerekir.
const DEMO_KULLANICILAR = [
  { ad: "Zeynep", hedef: 2100 },
  { ad: "Mert", hedef: 2700 },
  { ad: "Elif", hedef: 1900 },
  { ad: "Can", hedef: 2900 },
  { ad: "Ayşe", hedef: 2000 },
  { ad: "Burak", hedef: 2500 },
];

// Aynı isim + gün için hep aynı "rastgele" sayıyı üretir (sayfa yenilenince sıralama değişmesin diye)
function sabitRastgele(metin) {
  let h = 2166136261;
  for (let i = 0; i < metin.length; i++) {
    h ^= metin.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

export function demoKullanicilar(gunler) {
  return DEMO_KULLANICILAR.map((k) => {
    const toplam = gunler.reduce((t, g) => {
      const oran = 0.55 + sabitRastgele(k.ad + g) * 0.65; // hedefin %55'i ile %120'si arası
      return t + Math.round((k.hedef * oran) / 50) * 50;
    }, 0);
    return { ad: k.ad, hedef: k.hedef, toplam, demo: true };
  });
}

// Profil sekmesindeki "örnek geçmiş ekle" butonu için: son 6 güne örnek kayıtlar
export function ornekGecmis(hedef) {
  const kayitlar = [];
  sonGunler(7).slice(0, 6).forEach((g) => {
    let kalan = Math.round((hedef * (0.6 + sabitRastgele("ben" + g) * 0.6)) / 50) * 50;
    let saat = 8;
    while (kalan > 0) {
      const ml = Math.min(kalan, [200, 330, 500][Math.floor(sabitRastgele(g + saat) * 3)]);
      kayitlar.push({ id: yeniId() + saat, tarih: g, saat: `${String(saat).padStart(2, "0")}:00`, ml });
      kalan -= ml;
      saat += 2;
    }
  });
  return kayitlar;
}

export const BARDAKLAR = [
  { ml: 200, ad: "Bardak", simge: "🥛" },
  { ml: 330, ad: "Kutu", simge: "🥤" },
  { ml: 500, ad: "Şişe", simge: "🧴" },
];

// ---------- Çay ve kahve ----------
// Normal miktarda çay ve kahve vücuttan su attırmaz, içindeki su da günlük sıvıya sayılır.
// Kafein: ince belli bardak çay (100 ml) ~40 mg, fincan kahve (150 ml) ~90 mg.
export const ICECEKLER = [
  { tur: "cay", ml: 100, ad: "Çay", aciklama: "ince belli bardak", simge: "🍵", kafein: 40 },
  { tur: "kahve", ml: 150, ad: "Kahve", aciklama: "fincan", simge: "☕", kafein: 90 },
];
export const TUR_SIMGE = { su: "💧", cay: "🍵", kahve: "☕" };
export const TUR_ADI = { su: "su", cay: "çay", kahve: "kahve" };

// Yetişkinler için günde 400 mg kafein güvenli sınır olarak kabul ediliyor
export const KAFEIN_SINIRI = 400;

// Bir kaydın kafeini, içeceğin ml'sine göre orantılı hesaplanır (eski kayıtlarda tür yoksa sudur)
export function kafeinHesapla(kayit) {
  const icecek = ICECEKLER.find((i) => i.tur === kayit.tur);
  return icecek ? Math.round((kayit.ml / icecek.ml) * icecek.kafein) : 0;
}
