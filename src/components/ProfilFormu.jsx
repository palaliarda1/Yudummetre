import { useState } from "react";

// Hem ilk açılıştaki karşılama ekranında hem de Profil sekmesinde kullanılan form
export default function ProfilFormu({ baslangic, kaydet, dugmeYazisi }) {
  const [ad, setAd] = useState(baslangic?.ad ?? "");
  const [kilo, setKilo] = useState(baslangic?.kilo ?? "");
  const [yas, setYas] = useState(baslangic?.yas ?? "");
  const [cinsiyet, setCinsiyet] = useState(baslangic?.cinsiyet ?? "kadin");
  const [aktivite, setAktivite] = useState(baslangic?.aktivite ?? "orta");
  const [hata, setHata] = useState("");

  function gonder(e) {
    e.preventDefault();
    const k = Number(kilo);
    const y = Number(yas);
    if (!ad.trim()) return setHata("Adını yaz.");
    if (!(k >= 30 && k <= 250)) return setHata("Kilo 30 ile 250 arasında olmalı.");
    if (!(y >= 10 && y <= 110)) return setHata("Yaş 10 ile 110 arasında olmalı.");
    setHata("");
    kaydet({ ad: ad.trim(), kilo: k, yas: y, cinsiyet, aktivite });
  }

  return (
    <form className="form" onSubmit={gonder}>
      <label>
        Adın
        <input type="text" maxLength="20" value={ad} onChange={(e) => setAd(e.target.value)} placeholder="ör. Efe" />
      </label>
      <div className="iki-sutun">
        <label>
          Kilo (kg)
          <input type="number" min="30" max="250" value={kilo} onChange={(e) => setKilo(e.target.value)} placeholder="ör. 72" />
        </label>
        <label>
          Yaş
          <input type="number" min="10" max="110" value={yas} onChange={(e) => setYas(e.target.value)} placeholder="ör. 22" />
        </label>
      </div>
      <div className="iki-sutun">
        <label>
          Cinsiyet
          <select value={cinsiyet} onChange={(e) => setCinsiyet(e.target.value)}>
            <option value="kadin">Kadın</option>
            <option value="erkek">Erkek</option>
            <option value="belirtilmemis">Belirtmek istemiyorum</option>
          </select>
        </label>
        <label>
          Hareketlilik
          <select value={aktivite} onChange={(e) => setAktivite(e.target.value)}>
            <option value="dusuk">Düşük (çoğunlukla oturarak)</option>
            <option value="orta">Orta (haftada birkaç gün spor)</option>
            <option value="yuksek">Yüksek (her gün spor / ayakta iş)</option>
          </select>
        </label>
      </div>
      <button type="submit" className="buton">{dugmeYazisi}</button>
      {hata && <p className="hata" role="alert">{hata}</p>}
    </form>
  );
}
