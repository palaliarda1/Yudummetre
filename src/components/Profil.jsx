import { useState } from "react";
import ProfilFormu from "./ProfilFormu";
import { mlYazisi, ornekGecmis, bugun } from "../yardimcilar";

export default function Profil({ profil, setProfil, hedef, kayitlar, setKayitlar, setSpor }) {
  const [mesaj, setMesaj] = useState("");

  function ornekEkle() {
    const eskiGunlerHaric = kayitlar.filter((k) => k.tarih === bugun());
    setKayitlar([...ornekGecmis(hedef.ml), ...eskiGunlerHaric]);
    setMesaj("Son 6 güne örnek kayıtlar eklendi. Geçmiş ve Sıralama sekmelerine bak.");
  }

  function hepsiniSil() {
    if (!window.confirm("Profilin, tüm su ve spor kayıtların silinsin mi? Bu işlem geri alınamaz.")) return;
    setKayitlar([]);
    setSpor({});
    setProfil(null);
  }

  return (
    <section>
      <div className="kart hedef-kart">
        <h2>Günlük hedefin: {mlYazisi(hedef.ml)}</h2>
        <details>
          <summary>Nasıl hesaplandı?</summary>
          <ol>
            {hedef.adimlar.map((a) => <li key={a}>{a}</li>)}
          </ol>
        </details>
        {hedef.ipucu && <p className="ipucu">💡 {hedef.ipucu}</p>}
        <p className="kucuk">Bu genel bir tahmindir, sağlık tavsiyesi değildir. Sıcak havada, hastalıkta ya da hamilelikte ihtiyaç değişir.</p>
      </div>

      <div className="kart">
        <h2>Bilgilerini düzenle</h2>
        <ProfilFormu
          baslangic={profil}
          dugmeYazisi="Kaydet"
          kaydet={(p) => { setProfil(p); setMesaj("Profil kaydedildi, hedef güncellendi."); }}
        />
        {mesaj && <p className="mesaj" role="status">{mesaj}</p>}
      </div>

      <div className="kart">
        <h2>Veriler</h2>
        <p className="kucuk">Uygulamayı denemek için son 6 güne örnek su kayıtları ekleyebilirsin (bugünkü kayıtlar korunur, eski günler değişir).</p>
        <div className="dugme-satiri">
          <button className="buton ikincil" onClick={ornekEkle}>Örnek geçmiş ekle</button>
          <button className="tehlike" onClick={hepsiniSil}>Tüm verileri sil</button>
        </div>
      </div>
    </section>
  );
}
