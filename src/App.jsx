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
  const [profil, setProfil] = useLocalStorage("damla_profil", null);
  const [kayitlar, setKayitlar] = useLocalStorage("damla_kayitlar", []);
  const [sekme, setSekme] = useState("bugun");

  const hedef = profil ? hedefHesapla(profil) : null;

  return (
    <div className="kapsayici">
      <header className="ust">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>Damla</h1>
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
            {sekme === "bugun" && <Bugun profil={profil} hedef={hedef} kayitlar={kayitlar} setKayitlar={setKayitlar} />}
            {sekme === "gecmis" && <Gecmis hedef={hedef} kayitlar={kayitlar} />}
            {sekme === "siralama" && <Siralama profil={profil} hedef={hedef} kayitlar={kayitlar} />}
            {sekme === "profil" && (
              <Profil profil={profil} setProfil={setProfil} hedef={hedef} kayitlar={kayitlar} setKayitlar={setKayitlar} />
            )}
          </main>
        </>
      )}

      <footer className="alt">
        Efe Arda Palalı · Veriler yalnızca bu tarayıcıda saklanır (LocalStorage) · Hedef genel bir tahmindir, sağlık tavsiyesi değildir.
      </footer>
    </div>
  );
}
