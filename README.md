# 🌿 Semptom Rehberi (Çevrimdışı)

Semptomlarınızı girdiğinizde olası hastalıkları, modern tıp yaklaşımını, **Geleneksel Çin Tıbbı** (sendrom, klasik formüller, bitkiler) ve **dünyadan bitkisel çözümleri** öneren, internet gerektirmeyen bir program.

## Kullanım
1. Klasörü bilgisayarınıza / telefonunuza indirin.
2. `index.html` dosyasını herhangi bir tarayıcıda açın (Chrome, Firefox, Safari, Edge). Kurulum veya internet gerekmez. Telefona tek dosya aktarmak için `semptom-rehberi-tek-dosya.html` kullanılabilir.
3. Semptomları üç yoldan girebilirsiniz:
   - Arama kutusuna yazıp öneriden seçerek (ok tuşları + Enter),
   - Şikâyetinizi cümle olarak yazıp **"Metinden semptomları bul"** düğmesiyle,
   - Kategori listesinden tıklayarak.
4. Sonuçlar uyum yüzdesine göre sıralanır; her kartta açıklama, tedavi, TÇM ve bitkisel öneriler ile uyarılar bulunur. Acil durum ihtimalinde kırmızı uyarı çıkar.
5. **Hastalık Ansiklopedisi** sekmesinde hastalık ya da bitki adına göre arama yapabilirsiniz (ör. "zencefil").

## İçerik
- 53 hastalık, 77 semptom (eş anlamlılarıyla)
- Aciliyet seviyesi: Evde takip / Doktora görünün / ACİL

## Veriyi genişletme
- `js/semptomlar.js` – semptom sözlüğü
- `js/hastaliklar1-3.js` – hastalık kayıtları (`anahtar` semptomlar 3 puan, `sem` 1 puan)
- `js/app.js` – eşleştirme ve arayüz mantığı

## ⚠️ Feragat
Bu program yalnızca bilgilendirme amaçlıdır, tıbbi tanı koymaz ve doktor muayenesinin yerine geçmez. Bitkisel ürünler ilaçlarla etkileşebilir; gebelik, emzirme, çocuklar ve kronik hastalıklarda mutlaka doktor/eczacıya danışın. Acil durumlarda **112**'yi arayın.
