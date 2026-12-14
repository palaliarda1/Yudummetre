import { useState } from "react";
import { bugun, simdikiSaat, yeniId, mlYazisi, BARDAKLAR } from "../yardimcilar";

export default function Bugun({ profil, hedef, kayitlar, setKayitlar }) {
  const [ozel, setOzel] = useState("");
  const bugunku = kayitlar.filter((k) => k.tarih === bugun());
  const icilen = bugunku.reduce((t, k) => t + k.ml, 0);
  const oran = Math.min(icilen / hedef.ml, 1);
  const kalan = Math.max(hedef.ml - icilen, 0);

  // Halka grafiği için çember hesabı
  const R = 80;
  const CEVRE = 2 * Math.PI * R;

  function ekle(ml) {
    setKayitlar([...kayitlar, { id: yeniId(), tarih: bugun(), saat: simdikiSaat(), ml }]);
  }

  function ozelEkle(e) {
    e.preventDefault();
    const ml = Number(ozel);
    if (ml >= 10 && ml <= 2000) {
      ekle(ml);
      setOzel("");
    }
  }

  function sil(id) {
    setKayitlar(kayitlar.filter((k) => k.id !== id));
  }

  return (
    <section>
      <div className="kart halka-kart">
        <svg className="halka" viewBox="0 0 200 200" role="img"
          aria-label={`Bugün ${mlYazisi(icilen)} içtin, hedef ${mlYazisi(hedef.ml)}`}>
          <circle cx="100" cy="100" r={R} className="halka-zemin" />
          <circle cx="100" cy="100" r={R} className={oran >= 1 ? "halka-dolu tamam" : "halka-dolu"}
            strokeDasharray={CEVRE} strokeDashoffset={CEVRE * (1 - oran)} transform="rotate(-90 100 100)" />
          <text x="100" y="92" textAnchor="middle" className="halka-yuzde">%{Math.round(oran * 100)}</text>
          <text x="100" y="118" textAnchor="middle" className="halka-alt">{mlYazisi(icilen)}</text>
        </svg>
        <div className="halka-bilgi">
          <h2>Merhaba {profil.ad}!</h2>
          <p>Bugünkü hedefin <strong>{mlYazisi(hedef.ml)}</strong>.</p>
          {kalan > 0 ? (
            <p>Hedefe <strong>{mlYazisi(kalan)}</strong> kaldı, yaklaşık <strong>{Math.ceil(kalan / 200)} bardak</strong>.</p>
          ) : (
            <p className="kutlama">Bugünün hedefini tamamladın! 🎉</p>
          )}
        </div>
      </div>

      <div className="kart">
        <h2>Su ekle</h2>
        <div className="bardaklar">
          {BARDAKLAR.map((b) => (
            <button key={b.ml} className="bardak" onClick={() => ekle(b.ml)} aria-label={`${b.ad} ekle, ${b.ml} mililitre`}>
              <span className="bardak-simge" aria-hidden="true">{b.simge}</span>
              <span>{b.ad}</span>
              <strong>{b.ml} ml</strong>
            </button>
          ))}
        </div>
        <form className="ozel-form" onSubmit={ozelEkle}>
          <label htmlFor="ozel-ml" className="kucuk">Farklı miktar (ml)</label>
          <input id="ozel-ml" type="number" min="10" max="2000" placeholder="ör. 150" value={ozel} onChange={(e) => setOzel(e.target.value)} />
          <button type="submit" className="buton">Ekle</button>
        </form>
      </div>

      <div className="kart">
        <h2>Bugün içtiklerin</h2>
        {bugunku.length === 0 && <p className="kucuk">Henüz bir şey eklemedin. İlk bardakla başla!</p>}
        <ul className="liste">
          {[...bugunku].reverse().map((k) => (
            <li key={k.id}>
              <span><span className="saat">{k.saat}</span> · {mlYazisi(k.ml)}</span>
              <button className="sil" onClick={() => sil(k.id)} aria-label={`${k.saat} kaydını sil`}>Sil</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
