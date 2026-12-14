# Yudummetre · Su İçme Takipçisi 💧

**Her yudum sayılır.**
Yudummetre; kilona, yaşına, cinsiyetine ve hareketliliğine göre günlük su hedefini hesaplayan, gün içinde ne kadar su içtiğini takip eden ve haftanın/ayın en çok su içenleri sıralamasıyla bunu eğlenceli hale getiren bir web uygulamasıdır.

Hazırlayan: **Efe Arda Palalı** · Web Geliştirme; Yapay Zeka eğitimi proje çalışması

🔗 **Canlı site:** https://yudummetre-phi.vercel.app

| Bugün | Geçmiş | Sıralama |
|---|---|---|
| ![Bugün ekranı](docs/bugun.jpg) | ![Geçmiş ekranı](docs/gecmis.jpg) | ![Sıralama ekranı](docs/siralama.jpg) |

## Özellikler
| Sekme | Ne yapıyor |
|---|---|
| **Karşılama** | İlk açılışta ad, kilo, yaş, cinsiyet ve hareketlilik sorulur; kişiye özel günlük hedef hesaplanır |
| **Bugün** | Günlük hedefe ne kadar yaklaşıldığını gösteren halka grafik, tek tıkla bardak (200 ml) / kutu (330 ml) / şişe (500 ml) ekleme, farklı miktar girme, bugünkü kayıtları silme. **Çay / kahve** ekleme (🍵 ince belli bardak çay 100 ml, ☕ fincan kahve 150 ml), bugünkü kafein sayacı ve 400 mg'ı geçince uyarı. **Bugün spor 🏃** kartından +15 / +30 / +60 dk spor girilir, o günün hedefi artar |
| **Geçmiş** | Son 7 günün toplamı, kaç gün hedefin tutturulduğu, üst üste hedef tutturulan gün serisi 🔥 ve hedef çizgili çubuk grafik. Spor yapılan günler 🏃 ile işaretlenir |
| **Sıralama** | Haftalık / aylık "en çok su içenler" listesi (çay ve kahve dahil toplam sıvı), madalyalar ve hedef oranı |
| **Profil** | Hedefin nasıl hesaplandığı adım adım, bilgileri düzenleme, denemek için örnek geçmiş ekleme, tüm verileri silme |

- Veriler **LocalStorage**'da (tarayıcının kendi hafızasında) saklanır, sayfa kapanıp açılınca kaybolmaz. Sunucu veya hesap yok.
- Her sekmenin altındaki **🔄 Verileri sil ve baştan başla** butonu, yanlış bilgi girildiyse ya da bilgisayarı başka biri kullanacaksa bütün kayıtları siler ve Hoş geldin ekranına döner (önce onay sorar).
- Telefonda düzgün görünür, bilgisayar karanlık moddaysa otomatik koyu temaya geçer.

### Günlük hedef nasıl hesaplanıyor?
1. Kilo × 33 ml
2. Cinsiyete göre alt sınır: kadın 1.600 ml, erkek 2.000 ml, belirtilmemiş 1.800 ml. İkisinden büyük olan alınır.
3. Hareketlilik eki: düşük +0, orta +350 ml, yüksek +700 ml
4. Sonuç 50 ml'ye yuvarlanır.
5. **Spor eki (sadece o gün için):** her 30 dakika spor için +350 ml, 50 ml'ye yuvarlanır (15 dk → +200 ml, 30 dk → +350 ml, 60 dk → +700 ml). Bu, spor sırasında terle kaybedilen suyu karşılamak için önerilen miktara dayanır.

Örnek: 72 kg, erkek, orta hareketli → 72 × 33 = 2.376 ml → +350 ml → **2.750 ml**. O gün 45 dk spor yaptıysa hedef 2.750 + 550 = **3.300 ml** olur.

**Neden boy sorulmuyor?** Araştırdığım su hesaplama yöntemlerinin hepsi kiloyu kullanıyor, boyu kullanan yaygın bir yöntem bulamadım. Boyun etkisi zaten kilonun içinde var: uzun biri genelde daha ağırdır.
65 yaş üstü için ayrıca "susamayı beklemeden iç" hatırlatması gösterilir.

> Bu hesap genel bir tahmindir, sağlık tavsiyesi değildir.

### Çay ve kahve neden sayılıyor?
"Kafein vücuttan su attırır" yaygın bir inanış ama araştırmalara göre **normal miktarda** çay ve kahve vücuttan su attırmıyor, içindeki su da günlük sıvıya katkı sağlıyor. Bu yüzden çay ve kahve hedefe sayılır. Ancak kafeinin bir sınırı var:
- İnce belli bardak çay (100 ml) ≈ 40 mg, fincan kahve (150 ml) ≈ 90 mg kafein olarak sayılır.
- Yetişkinler için günde **400 mg** güvenli sınır kabul ediliyor. Bu sınır geçilince uygulama "birkaç bardak sade su iyi gelir" uyarısı gösterir.

### Sıralama hakkında
LocalStorage her kullanıcının kendi tarayıcısında durduğu için gerçek kullanıcılar birbirini göremez. Sıralamanın boş kalmaması için **6 hayali (demo) kullanıcı** eklendi. Bu kullanıcıların her günkü miktarı isme ve tarihe göre sabit üretilir, böylece sayfa yenilenince sıralama değişmez. Gerçek kullanıcılar arasında sıralama yapmak için bir sunucu ve veritabanı gerekir; bu, projenin bir sonraki adımı olabilir.

## Kullanılan teknolojiler
- **React** (arayüz bileşenleri)
- **Vite** (proje kurulumu ve derleme)
- **Saf CSS** (ekstra kütüphane yok)
- **LocalStorage** (veri saklama)
- **GitHub** (kaynak kod) ve **Vercel** (yayın)

## Kurulum (kendi bilgisayarında çalıştırmak için)
Bilgisayarda [Node.js](https://nodejs.org) kurulu olmalı.

```bash
git clone https://github.com/palaliarda1/yudummetre.git
cd yudummetre
npm install
npm run dev
```

Terminalde çıkan adresi (`http://localhost:5173`) tarayıcıda aç.
Yayına hazır sürümü almak için `npm run build` (çıktı `dist/` klasörüne yazılır).

## Proje yapısı
```
src/
  App.jsx               → başlık, sekmeler, profil ve kayıtların tutulduğu ana bileşen
  yardimcilar.js        → LocalStorage kancası, tarih işlemleri, hedef hesabı, demo kullanıcılar
  components/
    ProfilFormu.jsx     → ad, kilo, yaş, cinsiyet, hareketlilik formu
    Bugun.jsx           → halka grafik ve su ekleme
    Gecmis.jsx          → son 7 gün, seri ve çubuk grafik
    Siralama.jsx        → haftalık / aylık sıralama
    Profil.jsx          → hedef açıklaması, profil düzenleme, veri işlemleri
  index.css             → tüm tasarım (renkler, kartlar, telefon görünümü, karanlık mod)
```

## Yapay zeka nerede ve nasıl kullanıldı?
Geliştirmenin her aşamasında yapay zeka asistanı olarak **Claude** (Claude Code, masaüstü uygulaması) kullanıldı.

| Aşama | Yapay zekadan ne istendi | Benim yaptığım |
|---|---|---|
| **Fikir ve planlama** | İlk olarak bir ders çalışma takipçisi planlandı. Sonra kendi fikrimle su içme takipçisine geçtim ve yapay zekadan bunu planlamasını istedim. Örnek istem: *"Kilo, yaş, cinsiyet ve hareketliliğe göre günlük su hedefi hesaplayan, haftalık/aylık en çok su içenleri gösteren bir React uygulaması planla. Veriler LocalStorage'da kalsın."* | Fikri ben buldum. Yapay zeka sıralamanın LocalStorage ile gerçek kullanıcılar arasında yapılamayacağını söyledi; sunucuyla uğraşmak yerine hayali kullanıcılarla devam etmeye ben karar verdim |
| **Kurulum** | `npm create vite@latest` ile React projesini kurmak, şablon dosyalarını temizlemek | Node.js ve Git kurulumunu onayladım |
| **Bileşen üretimi** | Karşılama formu, Bugün, Geçmiş, Sıralama ve Profil bileşenleri; LocalStorage'a otomatik kaydeden `useLocalStorage` kancası; SVG halka grafik | Her bileşenin ne yaptığını sorup anladım |
| **Hedef formülü** | Basit ve açıklanabilir bir su hedefi formülü önermesi | Formülün uygulamada adım adım gösterilmesini ve "sağlık tavsiyesi değildir" notunu istedim |
| **Araştırma ve yeni özellik** | "Su hesabında boy önemli mi, başka neler eklenebilir?" diye internette araştırma yapması | Boyun kullanılmadığını öğrendim. Önerilen seçenekler arasından (sıcak hava, çay/kahve, hamilelik, spor) **spor** ve **çay/kahve** eklenmesine karar verdim. "Kafein su attırır, daha çok su içmek gerekir" diye düşünüyordum; yapay zeka bunun normal miktarda geçerli olmadığını söyledi, ben de kafein sınırı geçilince uyarı verilmesini istedim |
| **Stil** | Su temasına uygun mavi tonlarda saf CSS, telefon görünümü, karanlık mod | Görünümü kontrol ettim |
| **Hata ayıklama ve test** | Tarayıcıda profil oluşturma, su ekleme, sekmeler arası geçişi denemek. Sıralamadaki "hedefin %90'i" gibi yanlış Türkçe ek bulundu ve "hedef oranı %90" olarak düzeltildi | Uygulamayı kendi bilgisayarımda denedim |
| **Dokümantasyon** | Bu README'nin taslağı | Taslağı okuyup kendi projeme göre düzelttim |

### Yapay zeka çıktısını nasıl kontrol ettim?
- Hedef hesabını elle kontrol ettim: 72 kg, erkek, orta hareketli için 72 × 33 = 2.376, +350 = 2.726 → 50'ye yuvarlanınca 2.750 ml. Uygulama da 2.750 ml gösteriyor.
- 200 + 500 + 500 ml ekleyince halkanın 1.200 ml ve %44 gösterdiğini (1.200 / 2.750) kontrol ettim.
- Sayfayı yenileyince verilerin kaybolmadığını (LocalStorage) kontrol ettim.
- Derleme (`npm run build`) hatasız tamamlandı, tarayıcı konsolunda hata yok.
