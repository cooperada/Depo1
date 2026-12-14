// Ailenin yaşadığı yerlere ve yıllara göre seçilen tarih olayları.
// Her olayın bir bölgesi var: kutu [batı, güney, doğu, kuzey] ve/veya ülke kodu (ISO sayısal; 792 = Türkiye).
// "ott" bayrağı: olay Osmanlı topraklarının tamamını ilgilendirir (Türkiye + Balkanlar + Orta Doğu).
// Metinler genel kaynaklarda geçen, tarihi kesin olaylardır; her birinin Vikipedi araması kaynak olarak verilir.
(function () {
  const B = {
    balkan: [13, 36, 30, 47.5], bulgaristan: [22.3, 41.2, 28.7, 44.3], yunanMakedonya: [20.9, 39.8, 24.8, 41.4],
    selanik: [22.3, 40.2, 23.6, 41.2], uskup: [21.0, 41.6, 22.0, 42.4], manastir: [20.6, 40.7, 21.9, 41.5],
    epir: [19.8, 38.9, 21.4, 40.3], edirne: [26.0, 41.2, 27.3, 42.1], girit: [23.4, 34.8, 26.4, 35.7],
    onikiada: [26.5, 35.3, 28.4, 37.6], libya: [9, 19, 26, 34], kafkas: [37.5, 38.6, 50.5, 45.0],
    kirim: [32.4, 44.3, 36.7, 46.3], karadeniz: [27, 40.4, 42.5, 47.2], dogukaradeniz: [38.8, 40.2, 42.0, 41.6],
    karsArdahan: [41.4, 39.9, 44.3, 42.0], erzurum: [40.0, 39.0, 43.0, 40.9], batiAnadolu: [26.0, 37.4, 30.5, 39.9],
    canakkale: [25.8, 39.6, 27.4, 40.7], kibris: [32.2, 34.5, 34.7, 35.8], hatay: [35.7, 35.8, 36.8, 36.9],
    erzincan: [38.0, 39.2, 40.8, 40.3], marmara1999: [28.5, 40.3, 31.6, 41.2], maras2023: [35.4, 35.8, 40.6, 38.7],
    ahiska: [42.4, 41.2, 43.9, 41.9], ortaDogu: [34, 29, 48.5, 38], izmir: [26.7, 38.2, 27.6, 38.7]
  };
  const AVRUPA = [276, 40, 528, 56, 250, 752, 756, 208, 578, 826, 380, 724];
  const q = (s) => "https://tr.wikipedia.org/w/index.php?search=" + encodeURIComponent(s) + "&go=Git";

  // date, chip (kısa), say (anlatım cümlesi), box/countries/ott, scope, wiki (arama terimi), weight
  const EVENTS = [
    { date: "1853-10", chip: "1853 · Kırım Savaşı", say: "1853'te Osmanlı ile Rusya arasında Kırım Savaşı başladı; savaş üç yıl boyunca Karadeniz kıyılarını sarstı.", box: [B.kirim, B.karadeniz], scope: "region", wiki: "Kırım Savaşı" },
    { date: "1864", chip: "1864 · Kafkasya'dan sürgün", say: "1864'te Rusya'nın Kafkasya'daki savaşı sona erdi; yüz binlerce Çerkes ve Kafkasyalı Müslüman yurdundan sürülerek Osmanlı topraklarına geldi.", box: [B.kafkas], scope: "region", wiki: "Çerkes sürgünü" },
    { date: "1876-12-23", chip: "23 Aralık 1876 · Kanun-i Esasi", say: "23 Aralık 1876'da Kanun-i Esasi ilan edildi; Osmanlı'nın ilk anayasasıydı.", ott: true, scope: "country", wiki: "Kanun-i Esasi", w: 0.5 },
    { date: "1877-04-24", chip: "24 Nisan 1877 · 93 Harbi", say: "24 Nisan 1877'de, halk arasında 93 Harbi diye bilinen Osmanlı-Rus Savaşı başladı; savaş hem Tuna boyunu hem Doğu Anadolu'yu yaktı.", box: [B.bulgaristan, B.karsArdahan, B.erzurum], scope: "region", wiki: "93 Harbi" },
    { date: "1878", chip: "1878 · 93 göçü", say: "Savaş boyunca yüz binlerce Müslüman Tuna boyundan ve Rumeli'den Anadolu'ya doğru göç etti.", box: [B.bulgaristan], scope: "region", wiki: "93 Harbi" },
    { date: "1878-07-13", chip: "13 Temmuz 1878 · Berlin Antlaşması", say: "13 Temmuz 1878'de imzalanan Berlin Antlaşması'yla Kars, Ardahan ve Batum Rusya'ya bırakıldı.", box: [B.karsArdahan], scope: "region", wiki: "Berlin Antlaşması 1878" },
    { date: "1878-07-13", chip: "13 Temmuz 1878 · Berlin Antlaşması", say: "13 Temmuz 1878'de imzalanan Berlin Antlaşması'yla Sırbistan, Karadağ ve Romanya bağımsız oldu; Bulgaristan prenslik olarak ayrıldı.", box: [B.bulgaristan, [18.8, 41.8, 23.0, 46.2], [22.0, 43.6, 30.0, 48.3]], scope: "region", wiki: "Berlin Antlaşması 1878" },
    { date: "1878-06-04", chip: "1878 · Kıbrıs İngiliz yönetiminde", say: "1878'de imzalanan Kıbrıs Sözleşmesi'yle ada İngiliz yönetimine bırakıldı.", box: [B.kibris], scope: "region", wiki: "Kıbrıs Sözleşmesi" },
    { date: "1908-07-23", chip: "Temmuz 1908 · II. Meşrutiyet", say: "Temmuz 1908'de II. Meşrutiyet ilan edildi; meclis yeniden açıldı.", ott: true, scope: "country", wiki: "II. Meşrutiyet", w: 0.6 },
    { date: "1908-10-05", chip: "5 Ekim 1908 · Bulgaristan bağımsız", say: "5 Ekim 1908'de Bulgaristan bağımsızlığını ilan etti.", box: [B.bulgaristan], scope: "region", wiki: "Bulgaristan'ın bağımsızlığı" },
    { date: "1911-09-29", chip: "29 Eylül 1911 · Trablusgarp Savaşı", say: "29 Eylül 1911'de İtalya Osmanlı'ya savaş açtı ve Trablusgarp'a asker çıkardı.", box: [B.libya], scope: "region", wiki: "Trablusgarp Savaşı" },
    { date: "1912-05", chip: "Mayıs 1912 · On İki Ada", say: "Mayıs 1912'de İtalya Rodos'u ve On İki Ada'yı işgal etti.", box: [B.onikiada], scope: "region", wiki: "On İki Ada" },
    { date: "1912-10-08", chip: "Ekim 1912 · Balkan Savaşı", say: "Ekim 1912'de Balkan Savaşı başladı; Balkan devletlerinin orduları Osmanlı'nın Rumeli topraklarına girdi.", box: [B.balkan], scope: "region", wiki: "Birinci Balkan Savaşı", w: 1.2 },
    { date: "1912-10-26", chip: "26 Ekim 1912 · Sırp ordusu Üsküp'te", say: "26 Ekim 1912'de Sırp ordusu Üsküp'e girdi.", box: [B.uskup], scope: "region", wiki: "Kumanova Muharebesi" },
    { date: "1912-11-08", chip: "8 Kasım 1912 · Yunan ordusu Selanik'te", say: "8 Kasım 1912'de Yunan ordusu Selanik'e girdi; şehir Osmanlı yönetiminden çıktı.", box: [B.yunanMakedonya], scope: "region", wiki: "Selanik'in teslimi", w: 1.5 },
    { date: "1912-11-19", chip: "Kasım 1912 · Manastır düştü", say: "Kasım 1912'de Sırp ordusu Manastır'ı aldı.", box: [B.manastir], scope: "region", wiki: "Manastır Muharebesi" },
    { date: "1913-03-06", chip: "6 Mart 1913 · Yanya düştü", say: "6 Mart 1913'te Yanya Yunan ordusunun eline geçti.", box: [B.epir], scope: "region", wiki: "Yanya Kuşatması" },
    { date: "1913-03-26", chip: "26 Mart 1913 · Edirne düştü", say: "Aylar süren kuşatmanın ardından Edirne 26 Mart 1913'te düştü; şehir 22 Temmuz 1913'te geri alındı.", box: [B.edirne], scope: "region", wiki: "Edirne Kuşatması (1912-1913)", w: 1.5 },
    { date: "1913", chip: "1912 – 1913 · Rumeli'den göç", say: "Balkan Savaşları boyunca yüz binlerce Rumeli Müslümanı evini bırakıp Anadolu'ya göç etti.", box: [B.balkan], scope: "region", wiki: "Balkan Savaşları", w: 1.2 },
    { date: "1913-12-01", chip: "1913 · Girit Yunanistan'a bağlandı", say: "1913'te Girit resmen Yunanistan'a bağlandı.", box: [B.girit], scope: "region", wiki: "Girit'in Yunanistan'a katılması" },
    { date: "1914-07-28", chip: "Temmuz 1914 · Birinci Dünya Savaşı", say: "Temmuz 1914'te Birinci Dünya Savaşı başladı.", countries: AVRUPA, scope: "world", wiki: "Birinci Dünya Savaşı" },
    { date: "1914-11", chip: "Kasım 1914 · Osmanlı savaşta", say: "Kasım 1914'te Osmanlı Devleti Birinci Dünya Savaşı'na girdi.", ott: true, scope: "world", wiki: "Birinci Dünya Savaşı", w: 1.1 },
    { date: "1914-12-22", chip: "22 Aralık 1914 · Sarıkamış", say: "22 Aralık 1914'te başlayan Sarıkamış Harekâtı'nda on binlerce asker karda ve soğukta hayatını kaybetti.", box: [B.karsArdahan, B.erzurum], scope: "region", wiki: "Sarıkamış Harekâtı", w: 1.4 },
    { date: "1915-03-18", chip: "18 Mart 1915 · Çanakkale", say: "18 Mart 1915'te İtilaf donanması Çanakkale Boğazı'nı geçemedi; kara savaşları yıl sonuna kadar sürdü.", box: [B.canakkale], countries: [792], scope: "country", wiki: "Çanakkale Savaşı", w: 0.8 },
    { date: "1916-02-16", chip: "16 Şubat 1916 · Rus ordusu Erzurum'da", say: "16 Şubat 1916'da Rus ordusu Erzurum'a girdi.", box: [B.erzurum], scope: "region", wiki: "Erzurum Muharebesi (1916)", w: 1.3 },
    { date: "1916-04-18", chip: "18 Nisan 1916 · Rus ordusu Trabzon'da", say: "18 Nisan 1916'da Rus ordusu Trabzon'a girdi; Doğu Karadeniz kıyısı iki yıla yakın Rus işgalinde kaldı.", box: [B.dogukaradeniz], scope: "region", wiki: "Trabzon Muharebesi", w: 1.4 },
    { date: "1918-02-24", chip: "24 Şubat 1918 · Trabzon geri alındı", say: "24 Şubat 1918'de Rus askerleri çekildi ve Trabzon yeniden Osmanlı yönetimine geçti.", box: [B.dogukaradeniz], scope: "region", wiki: "Trabzon'un kurtuluşu" },
    { date: "1918-10-30", chip: "30 Ekim 1918 · Mondros", say: "30 Ekim 1918'de Mondros Ateşkesi imzalandı; Osmanlı savaştan yenik çıktı.", countries: [792], scope: "country", wiki: "Mondros Ateşkes Antlaşması" },
    { date: "1919-05-15", chip: "15 Mayıs 1919 · İzmir'in işgali", say: "15 Mayıs 1919'da Yunan ordusu İzmir'e çıktı.", box: [B.batiAnadolu], scope: "region", wiki: "İzmir'in işgali", w: 1.4 },
    { date: "1919-05-19", chip: "19 Mayıs 1919 · Samsun", say: "19 Mayıs 1919'da Mustafa Kemal Samsun'a çıktı; Kurtuluş Savaşı başlıyordu.", countries: [792], scope: "country", wiki: "Kurtuluş Savaşı", w: 0.9 },
    { date: "1920-04-23", chip: "23 Nisan 1920 · TBMM", say: "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi açıldı.", countries: [792], scope: "country", wiki: "Türkiye Büyük Millet Meclisi", w: 0.6 },
    { date: "1921-10-13", chip: "13 Ekim 1921 · Kars Antlaşması", say: "13 Ekim 1921'de imzalanan Kars Antlaşması'yla Kars ve Ardahan Türkiye'de kaldı, Batum Gürcistan'a bırakıldı.", box: [B.karsArdahan], scope: "region", wiki: "Kars Antlaşması", w: 1.3 },
    { date: "1922-09-09", chip: "9 Eylül 1922 · İzmir", say: "9 Eylül 1922'de Türk ordusu İzmir'e girdi; birkaç gün sonra çıkan büyük yangın şehrin büyük bölümünü yaktı.", box: [B.batiAnadolu], scope: "region", wiki: "İzmir yangını", w: 1.4 },
    { date: "1923-01-30", chip: "30 Ocak 1923 · Mübadele sözleşmesi", say: "30 Ocak 1923'te Lozan'da imzalanan sözleşmeyle Yunanistan'daki Müslümanlar ile Türkiye'deki Rumlar yer değiştirecekti.", countries: [300], box: [B.girit, B.yunanMakedonya, B.epir], scope: "country", wiki: "Türk-Yunan nüfus mübadelesi", w: 1.8 },
    { date: "1924", chip: "1924 · Mübadiller yolda", say: "1924 boyunca yüz binlerce mübadil vapurlarla ve trenlerle Türkiye'ye getirildi.", countries: [300], box: [B.girit, B.yunanMakedonya, B.epir], scope: "country", wiki: "Türk-Yunan nüfus mübadelesi", w: 1.4 },
    { date: "1923-07-24", chip: "24 Temmuz 1923 · Lozan Antlaşması", say: "24 Temmuz 1923'te Lozan Antlaşması imzalandı ve yeni devletin sınırları çizildi.", countries: [792], scope: "country", wiki: "Lozan Antlaşması", w: 0.7 },
    { date: "1923-10-29", chip: "29 Ekim 1923 · Cumhuriyet", say: "29 Ekim 1923'te Cumhuriyet ilan edildi.", countries: [792], scope: "country", wiki: "Cumhuriyetin ilanı", w: 1.0 },
    { date: "1928-11-01", chip: "1 Kasım 1928 · Yeni harfler", say: "1 Kasım 1928'de kabul edilen kanunla Türkiye'de Latin harfleri kullanılmaya başladı.", countries: [792], scope: "country", wiki: "Harf Devrimi", w: 0.7 },
    { date: "1934-06-21", chip: "21 Haziran 1934 · Soyadı Kanunu", say: "21 Haziran 1934'te çıkan Soyadı Kanunu'yla herkes bir soyadı almak zorunda kaldı; ailenin bugünkü soyadı da büyük olasılıkla bu yıllarda alındı.", countries: [792], scope: "country", wiki: "Soyadı Kanunu", w: 1.3 },
    { date: "1934-12-05", chip: "5 Aralık 1934 · Kadınlara seçme hakkı", say: "5 Aralık 1934'te kadınlar milletvekili seçme ve seçilme hakkı kazandı.", countries: [792], scope: "country", wiki: "Türkiye'de kadınların seçme ve seçilme hakkı", w: 0.5 },
    { date: "1938-11-10", chip: "10 Kasım 1938 · Atatürk", say: "10 Kasım 1938'de Atatürk hayatını kaybetti.", countries: [792], scope: "country", wiki: "Mustafa Kemal Atatürk'ün ölümü", w: 0.6 },
    { date: "1939-06-29", chip: "1939 · Hatay Türkiye'de", say: "1939 yazında Hatay Türkiye'ye katıldı.", box: [B.hatay], scope: "region", wiki: "Hatay Devleti", w: 1.4 },
    { date: "1939-09-01", chip: "1 Eylül 1939 · İkinci Dünya Savaşı", say: "1 Eylül 1939'da İkinci Dünya Savaşı başladı. Türkiye savaşın büyük bölümünde tarafsız kaldı.", countries: [792], scope: "world", wiki: "İkinci Dünya Savaşı", w: 0.9 },
    { date: "1939-09-01", chip: "1 Eylül 1939 · İkinci Dünya Savaşı", say: "1 Eylül 1939'da İkinci Dünya Savaşı başladı.", countries: AVRUPA, box: [B.balkan], scope: "world", wiki: "İkinci Dünya Savaşı" },
    { date: "1939-12-27", chip: "27 Aralık 1939 · Erzincan depremi", say: "27 Aralık 1939 gecesi Erzincan'ı yıkan depremde 30 binden fazla kişi öldü.", box: [B.erzincan], scope: "region", wiki: "1939 Erzincan depremi", w: 1.6 },
    { date: "1944-05-18", chip: "18 Mayıs 1944 · Kırım sürgünü", say: "18 Mayıs 1944'te Kırım Tatarları evlerinden toplanıp trenlerle Orta Asya'ya sürüldü.", box: [B.kirim], scope: "region", wiki: "Kırım Tatarlarının sürgünü", w: 1.8 },
    { date: "1944-11", chip: "Kasım 1944 · Ahıska sürgünü", say: "Kasım 1944'te Ahıska Türkleri yurtlarından Orta Asya'ya sürüldü.", box: [B.ahiska], scope: "region", wiki: "Ahıska Türklerinin sürgünü", w: 1.8 },
    { date: "1950-05-14", chip: "14 Mayıs 1950 · Seçim", say: "14 Mayıs 1950 seçimleriyle Türkiye'de iktidar ilk kez seçimle el değiştirdi.", countries: [792], scope: "country", wiki: "1950 Türkiye genel seçimleri", w: 0.5 },
    { date: "1950-08", chip: "1950 – 1951 · Bulgaristan'dan göç", say: "1950 ve 1951'de Bulgaristan'dan 150 binden fazla Türk Türkiye'ye göç etti.", box: [B.bulgaristan], scope: "region", wiki: "1950-1951 Bulgaristan Türklerinin göçü", w: 1.7 },
    { date: "1960-08-16", chip: "1960 · Kıbrıs Cumhuriyeti", say: "16 Ağustos 1960'ta Kıbrıs Cumhuriyeti kuruldu.", box: [B.kibris], scope: "region", wiki: "Kıbrıs Cumhuriyeti" },
    { date: "1961-10-30", chip: "30 Ekim 1961 · Almanya'ya işçi göçü", say: "30 Ekim 1961'de imzalanan anlaşmayla Türkiye'den Almanya'ya işçi göçü başladı.", countries: AVRUPA, scope: "country", wiki: "Türkiye'den Almanya'ya göç", w: 1.6 },
    { date: "1974-07-20", chip: "20 Temmuz 1974 · Kıbrıs", say: "20 Temmuz 1974'te Türkiye Kıbrıs'a asker çıkardı; ada ikiye bölündü.", box: [B.kibris], scope: "region", wiki: "Kıbrıs Barış Harekâtı", w: 1.6 },
    { date: "1980-09-12", chip: "12 Eylül 1980 · Darbe", say: "12 Eylül 1980'de ordu yönetime el koydu.", countries: [792], scope: "country", wiki: "12 Eylül Darbesi", w: 0.4 },
    { date: "1989-06", chip: "1989 · Bulgaristan'dan zorunlu göç", say: "1989 yazında yüz binlerce Türk Bulgaristan'dan Türkiye'ye göç etmek zorunda kaldı.", box: [B.bulgaristan], scope: "region", wiki: "1989 Bulgaristan Türklerinin göçü", w: 1.8 },
    { date: "1999-08-17", chip: "17 Ağustos 1999 · Marmara depremi", say: "17 Ağustos 1999 gecesi Gölcük merkezli deprem Marmara'yı sarstı; 17 binden fazla kişi öldü.", box: [B.marmara1999], scope: "region", wiki: "1999 Gölcük depremi", w: 1.4 },
    { date: "2023-02-06", chip: "6 Şubat 2023 · Depremler", say: "6 Şubat 2023'te Kahramanmaraş merkezli iki büyük deprem 11 ili yıktı; 50 binden fazla kişi hayatını kaybetti.", box: [B.maras2023], scope: "region", wiki: "2023 Kahramanmaraş depremleri", w: 1.5 }
  ];
  EVENTS.forEach((e, i) => { e.id = "w" + i; e.url = q(e.wiki); e.year = parseInt(e.date, 10); });
  const OTT = { box: [B.balkan, B.ortaDogu, B.libya, B.girit], countries: [792] };

  const inBox = (c, b) => c[0] >= b[0] && c[0] <= b[2] && c[1] >= b[1] && c[1] <= b[3];

  // place: {c:[lon,lat], cc: ülke kodu}. Olay bu yeri ilgilendiriyor mu?
  function touches(ev, place) {
    if (!place || !place.c) return false;
    if (ev.ott && (OTT.countries.includes(place.cc) || OTT.box.some((b) => inBox(place.c, b)))) return true;
    if (ev.box && ev.box.some((b) => inBox(place.c, b))) return true;
    if (ev.countries && ev.countries.includes(place.cc)) return true;
    return false;
  }

  window.HISTORY = { EVENTS, touches };
})();
