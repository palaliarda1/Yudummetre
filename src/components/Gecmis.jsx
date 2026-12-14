import { sonGunler, kisaGunAdi, litreYazisi, mlYazisi, bugun, gununHedefi } from "../yardimcilar";

export default function Gecmis({ hedef, kayitlar, spor }) {
  const gunler = sonGunler(7);
  const gunluk = gunler.map((g) => kayitlar.filter((k) => k.tarih === g).reduce((t, k) => t + k.ml, 0));
  // Spor yapılan günlerde o günün hedefi daha yüksek
  const gunHedefleri = gunler.map((g) => gununHedefi(hedef.ml, spor, g));
  const toplam = gunluk.reduce((t, x) => t + x, 0);
  const hedefGunu = gunluk.filter((x, i) => x >= gunHedefleri[i]).length;
  const sporGunu = gunler.filter((g) => spor[g] > 0).length;
  const enYuksek = Math.max(...gunluk, ...gunHedefleri) * 1.2;

  // Seri: bugünden (bugün henüz bitmediyse dünden) geriye doğru, hedefin tutturulduğu ardışık gün sayısı
  const tumGunler = sonGunler(365);
  const gunToplami = (g) => kayitlar.filter((k) => k.tarih === g).reduce((t, k) => t + k.ml, 0);
  let seri = 0;
  for (let i = tumGunler.length - 1; i >= 0; i--) {
    const g = tumGunler[i];
    if (gunToplami(g) >= gununHedefi(hedef.ml, spor, g)) seri++;
    else if (g === bugun()) continue; // bugün henüz bitmedi, seriyi bozmasın
    else break;
  }

  return (
    <section>
      <div className="istatistikler">
        <div className="kart istatistik">
          <span className="buyuk-sayi">{litreYazisi(toplam)}</span>
          <span>son 7 günde</span>
        </div>
        <div className="kart istatistik">
          <span className="buyuk-sayi">{hedefGunu}/7</span>
          <span>gün hedef tuttu</span>
        </div>
        <div className="kart istatistik">
          <span className="buyuk-sayi">{seri} 🔥</span>
          <span>günlük seri</span>
        </div>
      </div>

      <div className="kart">
        <h2>Son 7 gün</h2>
        <div className="grafik" aria-label="Son 7 günde içilen su miktarı">
          <div className="grafik-alan">
            <div className="hedef-cizgisi" style={{ bottom: `${(hedef.ml / enYuksek) * 100}%` }}>
              <span>hedef {litreYazisi(hedef.ml)}</span>
            </div>
            {gunler.map((g, i) => (
              <div className="sutun" key={g}>
                <span className="sutun-deger">
                  {spor[g] > 0 && <span title={`${spor[g]} dk spor`}>🏃 </span>}
                  {gunluk[i] > 0 ? litreYazisi(gunluk[i]) : "–"}
                </span>
                <div className={gunluk[i] >= gunHedefleri[i] ? "sutun-cubuk tamam" : "sutun-cubuk"}
                  style={{ height: `${(gunluk[i] / enYuksek) * 100}%` }}
                  title={`${mlYazisi(gunluk[i])} / hedef ${mlYazisi(gunHedefleri[i])}`} />
              </div>
            ))}
          </div>
          <div className="gun-etiketleri">
            {gunler.map((g) => (
              <span key={g} className={g === bugun() ? "bugun" : ""}>{kisaGunAdi(g)}</span>
            ))}
          </div>
        </div>
        <p className="kucuk">
          Koyu mavi sütunlar hedefin tutturulduğu günler. 🏃 olan günlerde spor yapıldığı için o günün hedefi daha yüksek.
          {sporGunu > 0 && <> Son 7 günde <strong>{sporGunu} gün</strong> spor yaptın.</>}
        </p>
      </div>
    </section>
  );
}
