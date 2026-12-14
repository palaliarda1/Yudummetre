import { useState } from "react";
import { sonGunler, demoKullanicilar, litreYazisi, gununHedefi } from "../yardimcilar";

const MADALYA = ["🥇", "🥈", "🥉"];

export default function Siralama({ profil, hedef, kayitlar, spor }) {
  const [donem, setDonem] = useState("hafta");
  const gunSayisi = donem === "hafta" ? 7 : 30;
  const gunler = sonGunler(gunSayisi);

  const benimToplam = kayitlar.filter((k) => gunler.includes(k.tarih)).reduce((t, k) => t + k.ml, 0);
  // Benim dönem hedefim: her günün hedefi (spor eki dahil) toplanır
  const benimHedefToplami = gunler.reduce((t, g) => t + gununHedefi(hedef.ml, spor, g), 0);
  const ben = { ad: profil.ad, hedefToplami: benimHedefToplami, toplam: benimToplam, demo: false };

  const liste = [
    ...demoKullanicilar(gunler).map((k) => ({ ...k, hedefToplami: k.hedef * gunSayisi })),
    ben,
  ]
    .map((k) => ({ ...k, yuzde: Math.round((k.toplam / k.hedefToplami) * 100) }))
    .sort((a, b) => b.toplam - a.toplam);
  const benimSiram = liste.findIndex((k) => !k.demo) + 1;

  return (
    <section>
      <div className="kart">
        <div className="siralama-ust">
          <h2>{donem === "hafta" ? "Haftanın" : "Ayın"} en çok su içenleri</h2>
          <div className="donem" role="group" aria-label="Dönem seç">
            <button className={donem === "hafta" ? "aktif" : ""} aria-pressed={donem === "hafta"} onClick={() => setDonem("hafta")}>Haftalık</button>
            <button className={donem === "ay" ? "aktif" : ""} aria-pressed={donem === "ay"} onClick={() => setDonem("ay")}>Aylık</button>
          </div>
        </div>
        <p className="kucuk">Son {gunSayisi} günde içilen toplam sıvı (çay ve kahve dahil). Sen <strong>{benimSiram}.</strong> sıradasın.</p>

        <ol className="siralama">
          {liste.map((k, i) => (
            <li key={k.ad + i} className={k.demo ? "" : "ben"}>
              <span className="sira">{MADALYA[i] ?? `${i + 1}.`}</span>
              <span className="isim">
                {k.ad} {!k.demo && <span className="rozet">Sen</span>}
              </span>
              <span className="miktar">{litreYazisi(k.toplam)}</span>
              <span className="kucuk yuzde">hedef oranı %{k.yuzde}</span>
            </li>
          ))}
        </ol>
        <p className="kucuk not">
          Diğer kullanıcılar demo amaçlı hayali kullanıcılardır. Gerçek kullanıcılar arasında sıralama için bir sunucu ve veritabanı gerekir.
        </p>
      </div>
    </section>
  );
}
