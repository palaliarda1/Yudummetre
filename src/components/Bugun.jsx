import { useState } from "react";
import {
  bugun, simdikiSaat, yeniId, mlYazisi, sporEki, BARDAKLAR,
  ICECEKLER, TUR_SIMGE, TUR_ADI, KAFEIN_SINIRI, kafeinHesapla,
} from "../yardimcilar";

const SPOR_SURELERI = [15, 30, 60];
const EN_FAZLA_SPOR = 300; // günde en fazla 5 saat girilebilir

export default function Bugun({ profil, hedef, kayitlar, setKayitlar, spor, setSpor }) {
  const [ozel, setOzel] = useState("");
  const bugunku = kayitlar.filter((k) => k.tarih === bugun());
  const icilen = bugunku.reduce((t, k) => t + k.ml, 0);
  // Çay ve kahveden gelen sıvı ile bugünkü toplam kafein
  const cayKahveMl = bugunku.filter((k) => k.tur && k.tur !== "su").reduce((t, k) => t + k.ml, 0);
  const suMl = icilen - cayKahveMl;
  const kafein = bugunku.reduce((t, k) => t + kafeinHesapla(k), 0);

  // Bugünkü hedef = normal hedef + bugünkü sporun eki
  const sporDakika = spor[bugun()] || 0;
  const ekMl = sporEki(sporDakika);
  const bugunHedef = hedef.ml + ekMl;

  const oran = Math.min(icilen / bugunHedef, 1);
  const kalan = Math.max(bugunHedef - icilen, 0);

  function sporEkle(dakika) {
    setSpor({ ...spor, [bugun()]: Math.min(sporDakika + dakika, EN_FAZLA_SPOR) });
  }

  function sporSifirla() {
    const yeni = { ...spor };
    delete yeni[bugun()];
    setSpor(yeni);
  }

  // Halka grafiği için çember hesabı
  const R = 80;
  const CEVRE = 2 * Math.PI * R;

  // tur: "su", "cay" ya da "kahve"
  function ekle(ml, tur = "su") {
    setKayitlar([...kayitlar, { id: yeniId(), tarih: bugun(), saat: simdikiSaat(), ml, tur }]);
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
          aria-label={`Bugün ${mlYazisi(icilen)} içtin, hedef ${mlYazisi(bugunHedef)}`}>
          <circle cx="100" cy="100" r={R} className="halka-zemin" />
          <circle cx="100" cy="100" r={R} className={oran >= 1 ? "halka-dolu tamam" : "halka-dolu"}
            strokeDasharray={CEVRE} strokeDashoffset={CEVRE * (1 - oran)} transform="rotate(-90 100 100)" />
          <text x="100" y="92" textAnchor="middle" className="halka-yuzde">%{Math.round(oran * 100)}</text>
          <text x="100" y="118" textAnchor="middle" className="halka-alt">{mlYazisi(icilen)}</text>
        </svg>
        <div className="halka-bilgi">
          <h2>Merhaba {profil.ad}!</h2>
          <p>Bugünkü hedefin <strong>{mlYazisi(bugunHedef)}</strong>.</p>
          {ekMl > 0 && (
            <p className="kucuk">{mlYazisi(hedef.ml)} + {mlYazisi(ekMl)} spor eki 🏃</p>
          )}
          {cayKahveMl > 0 && (
            <p className="kucuk">💧 {mlYazisi(suMl)} su + 🍵☕ {mlYazisi(cayKahveMl)} çay/kahve</p>
          )}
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
        <h2>Çay / kahve ekle</h2>
        <p className="kucuk">Normal miktarda çay ve kahve vücuttan su attırmaz, içindeki su da günlük sıvına sayılır. Ama kafeinin de bir sınırı var.</p>
        <div className="bardaklar iki">
          {ICECEKLER.map((i) => (
            <button key={i.tur} className="bardak" onClick={() => ekle(i.ml, i.tur)}
              aria-label={`${i.ad} ekle, ${i.ml} mililitre`}>
              <span className="bardak-simge" aria-hidden="true">{i.simge}</span>
              <span>{i.ad} <span className="kucuk">({i.aciklama})</span></span>
              <strong>{i.ml} ml · ~{i.kafein} mg kafein</strong>
            </button>
          ))}
        </div>
        <p className="spor-ozet" role="status">
          Bugünkü kafein: <strong>{kafein} mg</strong> / {KAFEIN_SINIRI} mg
        </p>
        {kafein > KAFEIN_SINIRI && (
          <p className="uyari">⚠️ Bugün çok kafein aldın. Birkaç bardak sade su iyi gelir 💧</p>
        )}
      </div>

      <div className="kart">
        <h2>Bugün spor 🏃</h2>
        <p className="kucuk">Spor yaparken terle su kaybedersin. Her 30 dakika spor için hedefine yaklaşık 350 ml eklenir.</p>
        <div className="spor-satiri">
          {SPOR_SURELERI.map((d) => (
            <button key={d} className="buton ikincil" onClick={() => sporEkle(d)}
              disabled={sporDakika >= EN_FAZLA_SPOR} aria-label={`${d} dakika spor ekle`}>
              +{d} dk
            </button>
          ))}
          {sporDakika > 0 && (
            <button className="tehlike" onClick={sporSifirla}>Sıfırla</button>
          )}
        </div>
        <p className="spor-ozet" role="status">
          {sporDakika > 0
            ? <>Bugün <strong>{sporDakika} dk</strong> spor yaptın → hedefine <strong>+{mlYazisi(ekMl)}</strong> eklendi.</>
            : "Bugün henüz spor girmedin."}
        </p>
      </div>

      <div className="kart">
        <h2>Bugün içtiklerin</h2>
        {bugunku.length === 0 && <p className="kucuk">Henüz bir şey eklemedin. İlk bardakla başla!</p>}
        <ul className="liste">
          {[...bugunku].reverse().map((k) => (
            <li key={k.id}>
              <span>
                <span className="saat">{k.saat}</span> · {TUR_SIMGE[k.tur ?? "su"]} {mlYazisi(k.ml)} {TUR_ADI[k.tur ?? "su"]}
              </span>
              <button className="sil" onClick={() => sil(k.id)} aria-label={`${k.saat} kaydını sil`}>Sil</button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
