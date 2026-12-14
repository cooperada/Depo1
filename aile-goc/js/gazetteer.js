// Yer veritabanı: Türkiye'nin 81 ili, sık geçen ilçeler, Osmanlı'dan kalma Balkan, Kafkas, Kırım
// ve Orta Doğu yer adları, göç edilen Avrupa şehirleri. Biçim: "Ad|enlem|boylam|diğer adlar;...|bayrak"
// Bayraklar: c = haritada yön bulmak için gösterilen büyük şehir, p = il merkezi.
// Koordinatlar yaklaşık şehir merkezidir; listede olmayan yerler OpenStreetMap'ten aranabilir.
(function () {
  const RAW = `
Adana|37.00|35.32||cp
Adıyaman|37.76|38.28||p
Afyonkarahisar|38.76|30.54|Afyon|p
Ağrı|39.72|43.05|Karaköse|p
Amasya|40.65|35.83||p
Ankara|39.93|32.85|Angora|cp
Antalya|36.89|30.71|Adalya|cp
Artvin|41.18|41.82||p
Aydın|37.85|27.85||p
Balıkesir|39.65|27.88|Karesi|p
Bilecik|40.14|29.98||p
Bingöl|38.88|40.50|Çapakçur|p
Bitlis|38.40|42.11||p
Bolu|40.74|31.61||p
Burdur|37.72|30.29||p
Bursa|40.19|29.06|Hüdavendigar;Brusa|cp
Çanakkale|40.15|26.41|Kale-i Sultaniye|p
Çankırı|40.60|33.62||p
Çorum|40.55|34.95||p
Denizli|37.78|29.09||p
Diyarbakır|37.91|40.24|Diyarbekir;Amid|cp
Edirne|41.68|26.56|Adrianopolis|cp
Elazığ|38.68|39.22|Elaziz;Mamuretülaziz;Harput|p
Erzincan|39.75|39.49||p
Erzurum|39.90|41.27||cp
Eskişehir|39.78|30.52||p
Gaziantep|37.07|37.38|Antep;Ayıntab|cp
Giresun|40.91|38.39|Kerasunt|p
Gümüşhane|40.46|39.48||p
Hakkari|37.58|43.74|Hakkâri|p
Hatay|36.20|36.16|Antakya;Antakiya|p
Isparta|37.76|30.55||p
Mersin|36.81|34.64|İçel|p
İstanbul|41.01|28.98|Istanbul;Konstantiniyye;Dersaadet;Constantinople|cp
İzmir|38.42|27.14|Izmir;Smyrna|cp
Kars|40.60|43.10||cp
Kastamonu|41.38|33.78||p
Kayseri|38.73|35.49|Kaisarieh|cp
Kırklareli|41.74|27.22|Kırkkilise|p
Kırşehir|39.15|34.16||p
Kocaeli|40.77|29.92|İzmit;Izmit;Nikomedya|p
Konya|37.87|32.48||cp
Kütahya|39.42|29.98||p
Malatya|38.35|38.31||p
Manisa|38.61|27.43|Saruhan|p
Kahramanmaraş|37.58|36.94|Maraş|p
Mardin|37.31|40.74||p
Muğla|37.22|28.36|Menteşe|p
Muş|38.75|41.51||p
Nevşehir|38.62|34.71||p
Niğde|37.97|34.68||p
Ordu|40.98|37.88||p
Rize|41.03|40.52||p
Sakarya|40.78|30.40|Adapazarı|p
Samsun|41.29|36.33|Canik|cp
Siirt|37.93|41.94||p
Sinop|42.03|35.15||p
Sivas|39.75|37.02||cp
Tekirdağ|40.98|27.51|Rodosto;Tekfurdağı|p
Tokat|40.31|36.55||p
Trabzon|41.00|39.72|Trebizond;Trapezunt|cp
Tunceli|39.11|39.55|Dersim|p
Şanlıurfa|37.17|38.79|Urfa;Ruha|p
Uşak|38.68|29.41||p
Van|38.50|43.38||cp
Yozgat|39.82|34.81||p
Zonguldak|41.45|31.79||p
Aksaray|38.37|34.03||p
Bayburt|40.26|40.23||p
Karaman|37.18|33.22||p
Kırıkkale|39.85|33.51||p
Batman|37.88|41.13||p
Şırnak|37.52|42.46||p
Bartın|41.64|32.34||p
Ardahan|41.11|42.70||p
Iğdır|39.92|44.04||p
Yalova|40.65|29.27||p
Karabük|41.20|32.62||p
Kilis|36.72|37.12||p
Osmaniye|37.07|36.25||p
Düzce|40.84|31.16||p
Kadıköy|40.99|29.03|Kadikoy|
Üsküdar|41.02|29.02||
Beşiktaş|41.04|29.01||
Fatih|41.02|28.94|Eminönü;Sur içi|
Beyoğlu|41.03|28.98|Pera|
Eyüpsultan|41.05|28.93|Eyüp|
Bakırköy|40.98|28.87|Makriköy|
Şişli|41.06|28.99||
Sarıyer|41.17|29.05||
Kartal|40.89|29.19||
Pendik|40.88|29.25||
Maltepe|40.93|29.13||
Ümraniye|41.03|29.11||
Zeytinburnu|40.99|28.90||
Bayrampaşa|41.04|28.91||
Gaziosmanpaşa|41.06|28.91||
Esenler|41.04|28.88||
Bağcılar|41.04|28.86||
Bahçelievler|41.00|28.86||
Küçükçekmece|41.00|28.78||
Büyükçekmece|41.02|28.58||
Avcılar|40.98|28.72||
Esenyurt|41.03|28.67||
Beylikdüzü|40.98|28.64||
Silivri|41.07|28.25||
Çatalca|41.14|28.46||
Beykoz|41.13|29.10||
Adalar|40.87|29.09|Büyükada;Prens Adaları|
Kağıthane|41.08|28.97||
Ataşehir|40.98|29.12||
Tuzla|40.82|29.30||
Sultanbeyli|40.96|29.27||
Sancaktepe|41.00|29.23||
Çekmeköy|41.03|29.18||
Başakşehir|41.09|28.80||
Arnavutköy|41.18|28.74||
Şile|41.18|29.61||
Çankaya|39.92|32.86||
Keçiören|39.98|32.86||
Yenimahalle|39.97|32.81||
Polatlı|39.58|32.15||
Beypazarı|40.17|31.92||
Haymana|39.43|32.50||
Elmadağ|39.92|33.23||
Kalecik|40.10|33.41||
Ayaş|40.02|32.34||
Nallıhan|40.19|31.35||
Çubuk|40.24|33.03||
Kızılcahamam|40.47|32.65||
Karşıyaka|38.46|27.11||
Konak|38.42|27.13||
Bornova|38.47|27.22||
Buca|38.39|27.18||
Bergama|39.12|27.18||
Ödemiş|38.23|27.97||
Tire|38.09|27.73||
Torbalı|38.16|27.36||
Menemen|38.61|27.07||
Çeşme|38.32|26.30||
Urla|38.32|26.76||
Foça|38.67|26.75||
Aliağa|38.80|26.97||
Kemalpaşa|38.43|27.42||
Bayındır|38.22|27.65||
Kınık|39.09|27.38||
Dikili|39.07|26.89||
Seferihisar|38.20|26.84||
Menderes|38.25|27.13|Cumaovası|
Of|40.95|40.26||
Akçaabat|41.02|39.57|Polathane|
Sürmene|40.91|40.11||
Araklı|40.94|40.06||
Maçka|40.81|39.61||
Vakfıkebir|41.05|39.28||
Tonya|40.89|39.29||
Çaykara|40.75|40.24||
Arsin|40.95|39.93||
Yomra|40.95|39.86||
Beşikdüzü|41.05|39.23||
Hayrat|40.89|40.36||
Düzköy|40.87|39.42||
Şalpazarı|40.94|39.19||
Dernekpazarı|40.80|40.24||
Pazar|41.18|40.88|Atina (Rize)|
Çayeli|41.09|40.73||
Ardeşen|41.19|41.00||
Fındıklı|41.27|41.14||
Çamlıhemşin|41.05|41.01|Hemşin|
İkizdere|40.78|40.56||
Kalkandere|40.93|40.44||
Güneysu|40.98|40.61||
Görele|41.03|39.00||
Tirebolu|41.01|38.81||
Espiye|40.95|38.71||
Bulancak|40.94|38.23||
Şebinkarahisar|40.29|38.42|Karahisar-ı Şarki|
Keşap|40.92|38.51||
Ünye|41.13|37.29||
Fatsa|41.03|37.50||
Perşembe|41.07|37.77||
Korgan|40.83|37.35||
Bafra|41.57|35.91||
Çarşamba|41.20|36.72||
Terme|41.21|36.97||
Vezirköprü|41.14|35.45||
Havza|40.97|35.66||
Ladik|40.91|35.90||
Karadeniz Ereğli|41.28|31.42|Ereğli (Zonguldak);Bender Ereğli|
Devrek|41.22|31.96||
Çaycuma|41.43|32.08||
Konya Ereğli|37.51|34.05|Ereğli (Konya)|
Akşehir|38.36|31.42||
Beyşehir|37.68|31.72||
Seydişehir|37.42|31.85||
Ilgın|38.28|31.91||
Cihanbeyli|38.66|32.92||
Kulu|39.09|33.08||
Karapınar|37.72|33.55||
İnegöl|40.08|29.51||
Mudanya|40.38|28.88||
Gemlik|40.43|29.15||
Orhangazi|40.49|29.31||
Yenişehir (Bursa)|40.26|29.65||
Mustafakemalpaşa|40.04|28.41|Kirmasti|
Karacabey|40.21|28.36|Mihaliç|
İznik|40.43|29.72||
Osmangazi|40.20|29.05||
Nilüfer|40.21|28.98||
Yıldırım|40.19|29.10||
Bandırma|40.35|27.97|Pandırma|
Gönen|40.10|27.65||
Edremit|39.60|27.02||
Ayvalık|39.32|26.69|Kydonies|
Burhaniye|39.50|26.97||
Bigadiç|39.39|28.13||
Susurluk|39.91|28.16||
Manyas|40.05|27.97||
Erdek|40.40|27.79||
Dursunbey|39.59|28.63||
Sındırgı|39.24|28.18||
İvrindi|39.57|27.49||
Biga|40.23|27.24||
Çan|40.03|27.05||
Gelibolu|40.41|26.67|Gallipoli|
Ezine|39.79|26.34||
Ayvacık|39.60|26.40||
Bayramiç|39.81|26.61||
Lapseki|40.34|26.69||
Eceabat|40.18|26.36||
Gökçeada|40.20|25.90|İmroz|
Bozcaada|39.83|26.07|Tenedos|
Keşan|40.86|26.63||
Uzunköprü|41.27|26.69||
İpsala|40.92|26.38||
Havsa|41.55|26.82||
Enez|40.72|26.08||
Meriç|41.19|26.42||
Lalapaşa|41.84|26.73||
Süloğlu|41.77|26.91||
Lüleburgaz|41.40|27.36||
Babaeski|41.43|27.09||
Vize|41.57|27.77||
Pınarhisar|41.62|27.52||
Demirköy|41.82|27.76||
Çorlu|41.16|27.80||
Malkara|40.89|26.90||
Şarköy|40.61|27.11||
Hayrabolu|41.21|27.11||
Saray (Tekirdağ)|41.44|27.92||
Çerkezköy|41.29|28.00||
Muratlı|41.17|27.50||
Marmaraereğlisi|40.97|27.96||
Akhisar|38.92|27.84||
Turgutlu|38.50|27.70|Kasaba|
Salihli|38.48|28.14||
Soma|39.19|27.61||
Alaşehir|38.35|28.52||
Kula|38.55|28.65||
Demirci|39.05|28.66||
Gördes|38.93|28.29||
Saruhanlı|38.73|27.57||
Kırkağaç|39.11|27.67||
Nazilli|37.91|28.32||
Söke|37.75|27.41||
Kuşadası|37.86|27.26||
Didim|37.38|27.27||
Germencik|37.87|27.60||
Çine|37.61|28.06||
Bodrum|37.04|27.43||
Fethiye|36.62|29.12|Meğri|
Marmaris|36.85|28.27||
Milas|37.32|27.78||
Ortaca|36.84|28.77||
Köyceğiz|36.97|28.69||
Datça|36.72|27.69||
Acıpayam|37.43|29.35||
Tavas|37.57|29.07||
Çivril|38.30|29.74||
Buldan|38.04|28.83||
Alanya|36.54|31.99|Alaiye|
Manavgat|36.79|31.44||
Serik|36.92|31.10||
Kemer|36.60|30.56||
Kaş|36.20|29.64||
Finike|36.30|30.15||
Elmalı|36.74|29.91||
Korkuteli|37.07|30.20||
Gazipaşa|36.27|32.32||
Tarsus|36.92|34.89||
Silifke|36.38|33.93||
Erdemli|36.61|34.31||
Anamur|36.08|32.84||
Mut|36.64|33.44||
Ceyhan|37.03|35.82||
Kozan|37.45|35.82|Sis|
Kadirli|37.37|36.10||
İskenderun|36.59|36.17|İskenderiye-i Şam;Alexandretta|
Dörtyol|36.84|36.23||
Reyhanlı|36.27|36.57||
Kırıkhan|36.50|36.36||
Samandağ|36.08|35.98||
Nizip|37.01|37.79||
İslahiye|37.03|36.63||
Elbistan|38.21|37.20||
Afşin|38.25|36.92||
Pazarcık (Maraş)|37.49|37.29||
Sarıkamış|40.33|42.59||
Kağızman|40.15|43.13||
Ardanuç|41.13|42.06||
Hopa|41.39|41.43||
Arhavi|41.35|41.30||
Borçka|41.36|41.67||
Şavşat|41.25|42.36||
Yusufeli|40.82|41.54||
Posof|41.51|42.73||
Göle|40.79|42.61||
Oltu|40.55|41.99||
Horasan|40.04|42.17||
Pasinler|39.98|41.68|Hasankale|
İspir|40.48|41.00||
Tortum|40.30|41.55||
Hınıs|39.37|41.70||
Doğubayazıt|39.55|44.08|Bayezid|
Patnos|39.23|42.86||
Erciş|39.03|43.36||
Tatvan|38.50|42.28||
Ahlat|38.75|42.48||
Malazgirt|39.14|42.54|Malazgirt|
Bulanık|39.09|42.27||
Cizre|37.33|42.19||
Silopi|37.25|42.47||
Nusaybin|37.07|41.21||
Midyat|37.42|41.34||
Kızıltepe|37.19|40.59||
Siverek|37.75|39.32||
Viranşehir|37.24|39.76||
Suruç|36.98|38.43||
Birecik|37.03|37.98||
Harran|36.86|39.03||
Ergani|38.27|39.76||
Bismil|37.85|40.67||
Silvan|38.14|41.01|Meyyafarikin|
Gürün|38.72|37.27||
Divriği|39.37|38.11||
Şarkışla|39.35|36.41||
Zara|39.90|37.75||
Suşehri|40.16|38.09||
Kangal|39.23|37.39||
Yıldızeli|39.87|36.60||
Niksar|40.59|36.95||
Turhal|40.39|36.08||
Zile|40.30|35.88||
Erbaa|40.67|36.57||
Merzifon|40.87|35.46||
Suluova|40.83|35.65||
Taşova|40.76|36.32||
Osmancık|40.98|34.80||
Sungurlu|40.17|34.37||
İskilip|40.74|34.47||
Boyabat|41.47|34.77||
Gerze|41.80|35.20||
Tosya|41.01|34.04||
Taşköprü|41.51|34.21||
İnebolu|41.97|33.76||
Cide|41.89|33.00||
Safranbolu|41.25|32.69|Zağfiranbolu|
Amasra|41.75|32.39||
Akçakoca|41.09|31.12||
Gerede|40.80|32.20||
Mudurnu|40.46|31.21||
Göynük|40.40|30.79||
Hendek|40.80|30.75||
Akyazı|40.69|30.62||
Geyve|40.51|30.29||
Karasu|41.10|30.69||
Gebze|40.80|29.43||
Gölcük|40.72|29.82||
Karamürsel|40.69|29.62||
Kandıra|41.07|30.15||
Darıca|40.77|29.38||
Bozüyük|39.91|30.04||
Söğüt|40.02|30.18||
Osmaneli|40.36|30.01|Lefke|
Sivrihisar|39.45|31.54||
Tavşanlı|39.54|29.49||
Simav|39.09|28.98||
Gediz|39.00|29.41||
Emirdağ|39.02|31.15|Aziziye|
Sandıklı|38.47|30.27||
Dinar|38.07|30.17||
Bolvadin|38.71|31.05||
Eğirdir|37.88|30.85||
Yalvaç|38.30|31.18||
Bucak|37.46|30.59||
Develi|38.39|35.49||
Talas|38.69|35.55||
İncesu|38.62|35.18||
Bünyan|38.85|35.86||
Pınarbaşı (Kayseri)|38.72|36.39|Aziziye (Kayseri)|
Ürgüp|38.63|34.91||
Avanos|38.72|34.85||
Bor|37.89|34.56||
Ulukışla|37.55|34.48||
Mucur|39.06|34.38||
Sorgun|39.81|35.19||
Akdağmadeni|39.66|35.88||
Boğazlıyan|39.19|35.25||
Yerköy|39.64|34.47||
Hekimhan|38.82|37.93||
Akçadağ|38.34|37.97||
Darende|38.55|37.51||
Doğanşehir|38.09|37.88||
Keban|38.79|38.74||
Palu|38.69|39.93||
Pertek|38.87|39.32||
Kemah|39.60|39.03||
Refahiye|39.90|38.77||
Tercan|39.78|40.39||
Kelkit|40.13|39.44||
Şiran|40.19|39.12||
Torul|40.56|39.29||
Selanik|40.64|22.94|Thessaloniki;Thessaloníki;Salonika;Salonica;Solun;Θεσσαλονίκη|c
Kavala|40.94|24.41|Kavalla;Καβάλα|c
Drama|41.15|24.15|Δράμα|
Serez|41.09|23.55|Serres;Siroz;Σέρρες|
Yenice-i Vardar|40.80|22.41|Giannitsa;Yenice Vardar|
Karaferye|40.52|22.20|Veria;Veroia;Berroia|
Kesriye|40.52|21.26|Kastoria|
Kozana|40.30|21.79|Kozani|
Kayalar|40.66|21.82|Ptolemaida;Ptolemaida|
Sarışaban|40.98|24.70|Chrysoupoli|
Nevrekop|41.57|23.70|Gotse Delchev|
Gümülcine|41.12|25.41|Komotini|
İskeçe|41.14|24.89|Xanthi;Ksanti|
Dedeağaç|40.85|25.87|Alexandroupoli;Aleksandrupolis|
Dimetoka|41.35|26.50|Didymoteicho|
Manastır|41.03|21.33|Bitola;Monastir|
Üsküp|41.99|21.43|Skopje;Skopye|c
Ohri|41.12|20.80|Ohrid|
Pirlepe|41.35|21.55|Prilep|
Kalkandelen|42.01|20.97|Tetovo|
İştip|41.74|22.20|Štip;Stip|
Köprülü|41.72|21.77|Veles|
Gevgeli|41.14|22.50|Gevgelija|
Doyran|41.19|22.73|Dojran|
Kumanova|42.13|21.71|Kumanovo|
Kırçova|41.51|20.96|Kičevo;Kicevo|
Ustruga|41.18|20.68|Struga|
Priştine|42.66|21.17|Pristina;Prishtina|
Prizren|42.21|20.74||
Mitroviça|42.88|20.87|Mitrovica|
İpek|42.66|20.29|Peja;Peć|
Yanya|39.66|20.85|Ioannina;Yanina|
Preveze|38.96|20.75|Preveza|
Narda|39.16|20.99|Arta|
Golos|39.36|22.94|Volos|
Yenişehir-i Fener|39.64|22.42|Larissa;Larisa|
Tırhala|39.55|21.77|Trikala|
Atina|37.98|23.73|Athens;Athina|c
Kandiye|35.34|25.13|Heraklion;Iraklio;Girit|
Hanya|35.51|24.02|Chania|
Resmo|35.37|24.47|Rethymno|
Midilli|39.11|26.55|Mytilene;Lesbos|
Sakız|38.37|26.14|Chios;Sakız Adası|
Rodos|36.43|28.22|Rhodes|
İstanköy|36.89|27.29|Kos|
Limni|39.88|25.07|Lemnos;Myrina|
Filibe|42.14|24.75|Plovdiv|
Sofya|42.70|23.32|Sofia|c
Varna|43.21|27.91||c
Şumnu|43.27|26.93|Shumen;Şumen|
Rusçuk|43.85|25.97|Ruse|
Razgrad|43.53|26.52|Hezargrad|
Tırnova|43.08|25.63|Veliko Tarnovo;Tarnovo|
Kırcaali|41.64|25.37|Kardzhali;Kırcali|
Eski Zağra|42.43|25.64|Stara Zagora|
Yanbolu|42.48|26.50|Yambol;Yeni Zağra|
Hasköy (Bulgaristan)|41.93|25.56|Haskovo|
Burgaz|42.50|27.47|Burgas|
Silistre|44.12|27.26|Silistra|
Dobriç|43.57|27.83|Dobrich;Hacıoğlu Pazarcık|
Vidin|43.99|22.88||
Tatar Pazarcık|42.19|24.33|Pazardzhik|
Ahiçelebi|41.58|24.70|Smolyan|
Lofça|43.14|24.72|Lovech|
Plevne|43.42|24.62|Pleven|
Cuma-i Bala|42.02|23.10|Blagoevgrad|
Köstendil|42.28|22.69|Kyustendil|
Kızanlık|42.62|25.39|Kazanlak|
Osmanpazarı|43.18|26.21|Omurtag|
Targovişte|43.25|26.57|Eski Cuma;Targovishte|
Niş|43.32|21.90|Nis;Niš|
Belgrad|44.79|20.45|Beograd|c
Saraybosna|43.86|18.41|Sarajevo|c
Mostar|43.34|17.81||
Yeni Pazar (Sancak)|43.14|20.52|Novi Pazar|
Tiran|41.33|19.82|Tirana|
İşkodra|42.07|19.51|Shkodër;Shkoder|
Elbasan|41.11|20.08||
Draç|41.32|19.45|Durrës;Durres|
Avlonya|40.47|19.49|Vlorë;Vlore|
Görice|40.62|20.78|Korçë;Korce|
Köstence|44.18|28.63|Constanța;Constanta|
Mecidiye|44.24|28.27|Medgidia|
Babadağ|44.90|28.71|Babadag|
Tulça|45.18|28.80|Tulcea|
Bükreş|44.43|26.10|Bucharest;Bucuresti|c
Kişinev|47.01|28.86|Chișinău;Chisinau|
Budapeşte|47.50|19.04|Budapest|
Batum|41.64|41.64|Batumi|c
Tiflis|41.72|44.79|Tbilisi|c
Ahıska|41.64|42.98|Akhaltsikhe;Ahalsike|
Ahılkelek|41.41|43.49|Akhalkalaki|
Gence|40.68|46.36|Ganja|
Bakü|40.41|49.87|Baku|c
Nahçıvan|39.21|45.41|Nakhchivan|
Revan|40.18|44.51|Erivan;Yerevan|c
Gümrü|40.79|43.85|Gyumri|
Şuşa|39.76|46.75|Shusha|
Şamahı|40.63|48.64|Shamakhi|
Derbent|42.06|48.29||
Mahaçkale|42.98|47.50|Makhachkala|
Nalçik|43.49|43.62|Nalchik|
Maykop|44.61|40.10|Mıyequape|
Soçi|43.60|39.73|Sochi|
Grozni|43.32|45.69|Grozny|
Vladikavkaz|43.04|44.67||
Sohum|43.00|41.02|Sukhumi;Aqwa|
Akmescit|44.95|34.10|Simferopol;Aqmescit|c
Bahçesaray|44.75|33.86|Bakhchysarai|
Kefe|45.03|35.38|Feodosiya;Kefe|
Gözleve|45.19|33.37|Yevpatoriya;Kezlev|
Yalta|44.50|34.17||
Kerç|45.36|36.47|Kerch|
Karasubazar|45.05|34.60|Bilohirsk|
Sivastopol|44.62|33.52|Sevastopol|
Kırım|45.00|34.10|Crimea|
Kazan|55.80|49.11||
Ufa|54.74|55.97||
Moskova|55.76|37.62|Moscow|c
Kiev|50.45|30.52|Kyiv|c
Odessa|46.48|30.72|Odesa|
Taşkent|41.30|69.24|Tashkent|c
Semerkant|39.65|66.96|Samarkand|
Buhara|39.77|64.42|Bukhara|
Hive|41.38|60.36|Khiva|
Aşkabat|37.95|58.38|Ashgabat|
Bişkek|42.87|74.59|Bishkek|
Almatı|43.24|76.89|Almaty|
Astana|51.17|71.43||
Tebriz|38.08|46.29|Tabriz|c
Tahran|35.69|51.39|Tehran|c
Urmiye|37.55|45.08|Urmia|
Halep|36.20|37.16|Aleppo;Haleb|c
Şam|33.51|36.29|Damascus;Dımaşk|c
Beyrut|33.89|35.50|Beirut|
Musul|36.34|43.13|Mosul|c
Kerkük|35.47|44.39|Kirkuk|
Erbil|36.19|44.01||
Bağdat|33.31|44.36|Baghdad|c
Kudüs|31.78|35.22|Jerusalem|
Hama|35.13|36.75||
Humus|34.73|36.71|Homs|
Lazkiye|35.52|35.78|Latakia|
Rakka|35.95|39.01|Raqqa|
Telafer|36.37|42.45|Tal Afar|
Medine|24.47|39.61|Medina|
Mekke|21.42|39.83|Mecca|
Kahire|30.04|31.24|Cairo|c
İskenderiye|31.20|29.92|Alexandria|
Trablusgarp|32.89|13.19|Tripoli;Trablus|
Bingazi|32.12|20.07|Benghazi|
Tunus|36.81|10.18|Tunis|
Cezayir|36.75|3.06|Algiers|
Lefkoşa|35.18|33.36|Nicosia|c
Girne|35.34|33.32|Kyrenia|
Gazimağusa|35.12|33.94|Mağusa;Famagusta|
Baf|34.77|32.42|Paphos|
Larnaka|34.92|33.63|Larnaca|
Limasol|34.68|33.04|Limassol|
Güzelyurt|35.20|32.99|Morphou|
Berlin|52.52|13.40||c
Hamburg|53.55|9.99||
Münih|48.14|11.58|München;Munich|
Köln|50.94|6.96|Cologne|
Frankfurt|50.11|8.68|Frankfurt am Main|
Stuttgart|48.78|9.18||
Düsseldorf|51.23|6.77||
Duisburg|51.43|6.76||
Dortmund|51.51|7.47||
Essen|51.46|7.01||
Hannover|52.37|9.73||
Nürnberg|49.45|11.08|Nuremberg|
Bremen|53.08|8.80||
Mannheim|49.49|8.47||
Viyana|48.21|16.37|Wien;Vienna|c
Linz|48.31|14.29||
Salzburg|47.81|13.04||
Amsterdam|52.37|4.90||
Rotterdam|51.92|4.48||
Lahey|52.08|4.30|Den Haag;The Hague|
Brüksel|50.85|4.35|Bruxelles;Brussels|
Anvers|51.22|4.40|Antwerpen;Antwerp|
Paris|48.86|2.35||c
Lyon|45.76|4.84||
Strazburg|48.57|7.75|Strasbourg|
Londra|51.51|-0.13|London|c
Stockholm|59.33|18.07||
Kopenhag|55.68|12.57|Copenhagen;København|
Oslo|59.91|10.75||
Zürih|47.37|8.54|Zürich;Zurich|
Basel|47.56|7.59||
Cenevre|46.20|6.14|Genève;Geneva|
Roma|41.90|12.50|Rome|
Madrid|40.42|-3.70||
New York|40.71|-74.01||
Chicago|41.88|-87.63||
Toronto|43.65|-79.38||
Sidney|-33.87|151.21|Sydney|
Melbourne|-37.81|144.96||
`;
  const SEAS = [
    ["Karadeniz", 34.5, 43.0], ["Ege Denizi", 25.0, 39.0], ["Akdeniz", 30.0, 34.4],
    ["Marmara Denizi", 28.2, 40.72, true], ["Adriyatik Denizi", 15.5, 42.8], ["İyon Denizi", 19.0, 38.0],
    ["Hazar Denizi", 50.5, 41.5], ["Azak Denizi", 36.6, 46.1, true], ["Kızıldeniz", 38.5, 20.0],
    ["Basra Körfezi", 51.0, 27.0], ["Kuzey Denizi", 3.0, 56.0], ["Baltık Denizi", 19.0, 57.0],
    ["Atlas Okyanusu", -35, 40], ["Akdeniz", 18.0, 34.5]
  ];

  // Türkçe harfleri sadeleştirip küçük harfe çevirir: "İZMİR" -> "izmir", "Selânik" -> "selanik".
  function norm(s) {
    return String(s || "")
      .replace(/İ/g, "i").replace(/I/g, "ı").toLocaleLowerCase("tr")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/ö/g, "o").replace(/ü/g, "u")
      .replace(/[^a-z0-9α-ωа-я]+/g, " ").trim();
  }

  const PLACES = [], INDEX = new Map();
  RAW.trim().split("\n").forEach((line) => {
    const [n, lat, lon, al, fl] = line.split("|");
    const p = { n, c: [parseFloat(lon), parseFloat(lat)], ctx: (fl || "").includes("c"), prov: (fl || "").includes("p"), aliases: al ? al.split(";") : [] };
    PLACES.push(p);
    const keys = [n, ...p.aliases, n.replace(/\s*\(.*\)$/, "")];
    keys.forEach((k) => {
      const nk = norm(k);
      if (nk && !INDEX.has(nk)) INDEX.set(nk, p);
    });
  });

  // Bir yer yazısını veritabanında bulur. "Of, Trabzon", "Selanik Yunanistan", "TRABZON/OF" gibi yazımları dener.
  function lookup(raw) {
    const n = norm(raw);
    if (!n) return null;
    if (INDEX.has(n)) return INDEX.get(n);
    // Birden çok eşleşmede ilçe/kasaba il merkezinden önce gelir ("Trabzon/Of" -> Of).
    const pick = (list) => list.find((p) => !p.prov) || list[0] || null;
    const parts = String(raw).split(/[,/;()\-–]+/).map(norm).filter(Boolean);
    const hits = parts.filter((p) => INDEX.has(p)).map((p) => INDEX.get(p));
    if (hits.length) return pick(hits);
    // "Selanik Yunanistan" gibi boşlukla ayrılmış: en uzun parçadan başlayarak dener
    const words = n.split(" ");
    for (let len = words.length - 1; len >= 1; len--) {
      const found = [];
      for (let i = 0; i + len <= words.length; i++) {
        const k = words.slice(i, i + len).join(" ");
        if (INDEX.has(k)) found.push(INDEX.get(k));
      }
      if (found.length) return pick(found);
    }
    return null;
  }

  window.GAZ = { PLACES, SEAS, lookup, norm };
})();
