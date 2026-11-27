# 🌿 Semptom Rehberi (Çevrimdışı)

Semptomlarınızı girdiğinizde olası hastalıkları; nedenleri, risk faktörlerini, tanı yöntemlerini, modern tıp yaklaşımını, korunma ve beslenme önerilerini, **Geleneksel Çin Tıbbı** (sendrom, klasik formüller, bitkiler, akupunktur noktaları) ve **dünyadan bitkisel çözümleri** gösteren, internet gerektirmeyen bir program.

## Kullanım
1. `index.html` dosyasını herhangi bir tarayıcıda açın (kurulum/internet gerekmez). Telefona tek dosya aktarmak için `semptom-rehberi-tek-dosya.html` kullanılabilir.
2. **Profil** (yaş grubu, cinsiyet, gebelik) seçin – cinsiyete özgü hastalıklar filtrelenir, gebelikte kullanılmaması gereken bitkiler ⛔ ile işaretlenir.
3. Semptomları girin: arama kutusu, serbest cümle ("3 gündür ateşim var, boğazım ağrıyor") veya kategori listesi.
4. Sonuçlar uyum yüzdesine göre sıralanır. **"Sonuçları daraltın"** ve **"Sizde bunlar da var mı?"** önerileriyle tek dokunuşla semptom ekleyip olasılıkları netleştirin.
5. Bitki adlarının yanındaki **ℹ️** düğmesi o bitkinin kullanım şekli, doz, yan etki ve ilaç etkileşimlerini açar.
6. **Hastalık Ansiklopedisi** (kategori filtresi + arama) ve **Bitki Rehberi** sekmeleri bağımsız da kullanılabilir.

## İçerik
- **134 hastalık**, **161 semptom** (eş anlamlılarıyla), **69 bitki/yöntem monografisi**
- Kategoriler: Solunum, Kalp-Dolaşım, Sindirim, Baş-Sinir, Ruh sağlığı, Endokrin/Genel, Üriner, Kadın, Erkek, Cilt, Göz-Kulak, Kas-İskelet, Enfeksiyon (KKKA, Bruselloz dahil), Çevresel
- Her hastalıkta: açıklama, neden ve risk faktörleri, tanı testleri, modern tedavi, korunma, beslenme (iyi gelir / kaçının), TÇM sendromu-formül-bitki-akupunktur, dünyadan bitkisel çözümler, uyarılar
- Aciliyet seviyesi (Evde takip / Doktora görünün / ACİL) ve kırmızı bayrak semptomlarında otomatik **112** uyarısı

## Dosyalar
| Dosya | İçerik |
|---|---|
| `js/semptomlar.js`, `js/semptomlar2.js` | Semptom sözlüğü |
| `js/hastaliklar1-9.js` | Hastalık kayıtları (`anahtar` semptomlar 3 puan, `sem` 1 puan) |
| `js/detaylar1-3.js` | İlk 53 hastalığın neden/risk/tanı/korunma/beslenme/akupunktur ekleri |
| `js/bitkiler.js` | Bitki monografileri |
| `js/app.js` | Eşleştirme, puanlama ve arayüz mantığı |

## ⚠️ Feragat
Bu program yalnızca bilgilendirme amaçlıdır, tıbbi tanı koymaz ve doktor muayenesinin yerine geçmez. Bitkisel ürünler ilaçlarla etkileşebilir; gebelik, emzirme, çocuklar ve kronik hastalıklarda mutlaka doktor/eczacıya danışın. Acil durumlarda **112**'yi arayın.
