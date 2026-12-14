# ⚕️ Medic-Destek (eski adıyla Semptom Rehberi)

Semptomlarınızı girdiğinizde olası hastalıkları; nedenleri, risk faktörlerini, tanı yöntemlerini, modern tıp yaklaşımını, korunma ve beslenme önerilerini, **Geleneksel Çin Tıbbı** (sendrom, klasik formüller, bitkiler, akupunktur noktaları) ve **dünyadan bitkisel çözümleri** gösteren, internet gerektirmeyen bir program.

## Kullanım
1. `index.html` dosyasını herhangi bir tarayıcıda açın (kurulum/internet gerekmez). Telefona tek dosya aktarmak için `medic-destek-tek-dosya.html` kullanılabilir (`node tools/tek_dosya.js` ile yeniden üretilir).
2. **Profil** (yaş grubu, cinsiyet, gebelik) seçin – cinsiyete özgü hastalıklar filtrelenir, gebelikte kullanılmaması gereken bitkiler ⛔ ile işaretlenir.
3. Semptomları girin: arama kutusu, serbest cümle ("3 gündür ateşim var, boğazım ağrıyor") veya kategori listesi.
4. Sonuçlar uyum yüzdesine göre sıralanır. **"Sonuçları daraltın"** ve **"Sizde bunlar da var mı?"** önerileriyle tek dokunuşla semptom ekleyip olasılıkları netleştirin.
5. Bitki adlarının yanındaki **ℹ️** düğmesi o bitkinin kullanım şekli, doz, yan etki ve ilaç etkileşimlerini açar.
6. **Hastalık Ansiklopedisi** (kategori filtresi + arama) ve **Bitki Rehberi** sekmeleri bağımsız da kullanılabilir.
7. **📖 WikiMed** sekmesi: Türkçe Vikipedi'de makalesi olan yüzlerce hastalığı ad, ICD kodu (ör. `J45`), İngilizce ad, belirti, ilaç veya uzmanlık dalına göre arayın; ICD-10 bölümlerine göre süzün. Hastalık kartlarında da ICD-10/ICD-11 kodu, başvurulacak uzmanlık dalı ve Vikipedi bağlantısı gösterilir.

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
| `js/wikimed.js` | WikiMed verisi (otomatik üretilir) |
| `tools/wikidata_cek.py`, `tools/wikidata_bitki.py` | Wikidata'dan veri çekme (SPARQL) |
| `tools/eslestir.js`, `tools/elle_eslesme.json` | Uygulama hastalıklarını Wikidata kayıtlarıyla eşleştirme |
| `tools/wikimed_derle.js` | `js/wikimed.js` dosyasını üretir |
| `js/app.js` | Eşleştirme, puanlama ve arayüz mantığı |

## Medic-Destek eklemeleri
Her hastalık kartında sekmeler:
- **💊 Tedavi & ilaçlar:** tedavi seçeneklerinin kanıta dayalı özeti, kılavuzlardaki basamak sırasıyla ilaç ve etken maddeler (reçeteli / reçetesiz / hastanede), yenilikçi ve araştırma aşamasındaki yaklaşımlar. Doz verilmez.
- **🧪 Tetkik & görseller:** kan, idrar, görüntüleme (radyoloji) ve diğer test bulguları referans aralıklarıyla; Wikimedia Commons'tan özgür lisanslı karşılaştırma görselleri (yazar ve lisansıyla, canlı yüklenir); Radiopaedia ve DermNet bağlantıları; kendi fotoğrafını cihazda yan yana karşılaştırma.
- **🌏 Geleneksel tıp:** Japon Kampo, İsveç/İskandinav halk tıbbı, Orta Asya (İbn Sina, Kazak, Özbek, Kırgız) ve Lokman Hekim geleneği; her satırda kanıt düzeyi (A–D) ve risk/etkileşim notu.
- **📚 Kaynaklar & makaleler:** MedlinePlus, StatPearls, MSD Manuals, Radiopaedia, DermNet, PubMed, Cochrane Library ve WikiMed (MDWiki) bağlantıları; PubMed'den (yedek: Europe PMC) son 5 yılın sistematik derlemeleri, RKÇ'leri ve Cochrane derlemeleri canlı listelenir.

Yeni **🧪 Tetkik Karşılaştır** sekmesi: tahlil değerlerini girin; referans dışı olanlar işaretlenir ve bu bulguları içeren hastalık kayıtları listelenir.

| Dosya | İçerik |
|---|---|
| `js/medic1-5.js` | Hastalık başına tedavi özeti, ilaçlar, yeni yaklaşımlar, tetkikler, görsel arama terimleri, geleneksel tıp |
| `js/medic-ortak.js` | Laboratuvar referans aralıkları ve kaynak bağlantıları |
| `js/medic-ui.js` | Kart sekmeleri, canlı görsel/makale yükleme, Tetkik Karşılaştır |
| `tools/tek_dosya.js` | Tek dosya sürümünü üretir |

Temel bilgiler internetsiz çalışır; görseller ve makaleler internet bağlantısıyla yüklenir. Bilgiler genel bilgi amaçlıdır; tanı ve tedavi için doktor veya eczacıya başvurun.

## WikiMed verisini güncelleme
İnternet bağlantısı olan bir bilgisayarda:
```
python3 tools/wikidata_cek.py      # hastalıklar
python3 tools/wikidata_bitki.py    # bitkiler
node tools/eslestir.js             # eşleştirme (eksikler elle_eslesme.json ile tamamlanır)
node tools/wikimed_derle.js        # js/wikimed.js üretilir
```
Ardından tek dosya sürümü yeniden üretilebilir. Veri kaynağı: [Wikidata](https://www.wikidata.org) (CC0) ve Türkçe Vikipedi makale bağlantıları.

## ⚠️ Feragat
Bu program yalnızca bilgilendirme amaçlıdır, tıbbi tanı koymaz ve doktor muayenesinin yerine geçmez. Bitkisel ürünler ilaçlarla etkileşebilir; gebelik, emzirme, çocuklar ve kronik hastalıklarda mutlaka doktor/eczacıya danışın. Acil durumlarda **112**'yi arayın.
