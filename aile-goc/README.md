# Aile Göç Hikâyesi (tarayıcı sürümü)

Soy ağacından aile tarihi raporu ve Türkçe seslendirmeli, animasyonlu göç haritası üreten, tamamen tarayıcıda çalışan bir sayfa. Kurulum gerekmez; GitHub Pages'te ya da herhangi bir statik sunucuda açılır.

Bu sayfa Fatih Kadir Akın'ın [family-migration-story](https://github.com/f/family-migration-story) Claude Code becerisinden uyarlanmıştır (MIT lisansı; özgün lisans metni `ornek/ORIGINAL-LICENSE.txt` içinde). Örnek aile ve veri biçimi özgün projeden alınmıştır.

## Nasıl kullanılır

1. **Soy ağacı:** Örneği yükleyin, GEDCOM (.ged) dosyası ya da e-Devlet "Alt Üst Soy Bilgisi" PDF'i içe aktarın veya tabloya kendiniz girin.
2. **Yerler ve bulgular:** Yer adları yerleşik sözlükten ya da OpenStreetMap (Nominatim) üzerinden konumlanır; Vikipedi'den bağlam alınabilir. Kendi bulgularınızı güven derecesiyle ekleyebilirsiniz.
3. **Rapor:** Kişiler, yerler, zaman çizelgesi, açık sorular ve kaynaklar; HTML olarak indirilebilir veya yazdırılabilir.
4. **Harita videosu:** Sahneler kendiliğinden kurulur, düzenlenebilir. Tarayıcının Türkçe sesiyle okunur; video yatay ya da dikey olarak MP4/WebM kaydedilir, altyazı VTT olarak iner.

## Özgününden farkları

- Yapay zekâ ile kaynak araştırması yoktur; göçler kayıtlardaki doğum, ikamet ve evlilik yerlerinden çıkarılır ve böyle olduğu metinde açıkça söylenir.
- Video Remotion yerine tarayıcı tuvalinde çizilir ve MediaRecorder ile kaydedilir.
- Seslendirme tarayıcının kendi sesidir ve kaydedilen dosyaya girmez. Sesi dosyaya almak için kayıtta mikrofon seçeneği kullanılabilir.
- e-Devlet PDF okuyucusu özgün betiğin aktarımıdır ve henüz gerçek bir belgeyle denenmemiştir.

## Gizlilik

Aile adları hiçbir yere gönderilmez. Dış servislere yalnızca yer adları ve arama sözcükleri gider (Nominatim, tr.wikipedia, Wikimedia Commons). Veriler tarayıcıda (localStorage) saklanır.

## Lisanslar

- Bu uyarlama: MIT, özgün telif Fatih Kadir Akın (2026).
- Harita: world-atlas (Natural Earth, kamu malı) — `lib/world-atlas-LICENSE.txt`
- topojson-client (ISC), pdf.js (Apache 2.0) — `lib/` içindeki lisans dosyaları.
