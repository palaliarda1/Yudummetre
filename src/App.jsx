import { useState } from "react";
import { useLocalStorage, hedefHesapla } from "./yardimcilar";
import ProfilFormu from "./components/ProfilFormu";
import Bugun from "./components/Bugun";
import Gecmis from "./components/Gecmis";
import Siralama from "./components/Siralama";
import Profil from "./components/Profil";

const SEKMELER = [
  { id: "bugun", ad: "Bugün" },
  { id: "gecmis", ad: "Geçmiş" },
  { id: "siralama", ad: "Sıralama" },
  { id: "profil", ad: "Profil" },
];

export default function App() {
  const [profil, setProfil] = useLocalStorage("yudummetre_profil", null);
  const [kayitlar, setKayitlar] = useLocalStorage("yudummetre_kayitlar", []);
  // Hangi gün kaç dakika spor yapıldı: { "2026-12-14": 45, ... }
  const [spor, setSpor] = useLocalStorage("yudummetre_spor", {});
  const [sekme, setSekme] = useState("bugun");

  const hedef = profil ? hedefHesapla(profil) : null;

  // Yanlış bilgi girildiyse ya da bilgisayarı başka biri kullanacaksa:
  // Yudummetre'nin LocalStorage kayıtlarını tamamen siler ve sayfayı yeniden yükler (Hoş geldin ekranı açılır)
  function verileriSil() {
    if (!window.confirm("Profilin, tüm su, çay/kahve ve spor kayıtların silinsin mi? Bu işlem geri alınamaz.")) return;
    ["yudummetre_profil", "yudummetre_kayitlar", "yudummetre_spor"].forEach((anahtar) => localStorage.removeItem(anahtar));
    window.location.reload();
  }

  return (
    <div className="kapsayici">
      <header className="ust">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>Yudummetre</h1>
          <p className="slogan">Her yudum sayılır</p>
        </div>
      </header>

      {!profil ? (
        <section className="kart karsilama">
          <h2>Hoş geldin! 💧</h2>
          <p>Sana özel günlük su hedefini hesaplamak için birkaç bilgi lazım. Bilgiler sadece bu tarayıcıda kalır.</p>
          <ProfilFormu dugmeYazisi="Hedefimi hesapla" kaydet={(p) => setProfil(p)} />
        </section>
      ) : (
        <>
          <nav className="sekmeler" role="tablist" aria-label="Bölümler">
            {SEKMELER.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={sekme === s.id}
                className={sekme === s.id ? "sekme aktif" : "sekme"}
                onClick={() => setSekme(s.id)}
              >
                {s.ad}
              </button>
            ))}
          </nav>

          <main>
            {sekme === "bugun" && (
              <Bugun profil={profil} hedef={hedef} kayitlar={kayitlar} setKayitlar={setKayitlar} spor={spor} setSpor={setSpor} />
            )}
            {sekme === "gecmis" && <Gecmis hedef={hedef} kayitlar={kayitlar} spor={spor} />}
            {sekme === "siralama" && <Siralama profil={profil} hedef={hedef} kayitlar={kayitlar} spor={spor} />}
            {sekme === "profil" && (
              <Profil profil={profil} setProfil={setProfil} hedef={hedef} kayitlar={kayitlar} setKayitlar={setKayitlar} verileriSil={verileriSil} />
            )}
          </main>
        </>
      )}

      {profil && (
        <div className="sifirla-alani">
          <button className="sifirla" onClick={verileriSil}>🔄 Verileri sil ve baştan başla</button>
          <p className="kucuk">Yanlış bilgi girdiysen ya da bilgisayarı başka biri kullanacaksa.</p>
        </div>
      )}

      <footer className="alt">
        Efe Arda Palalı · Veriler yalnızca bu tarayıcıda saklanır (LocalStorage) · Hedef genel bir tahmindir, sağlık tavsiyesi değildir.
      </footer>
    </div>
  );
}
