// Medic-Destek ek verisi (grup 4). Genel bilgi; tanı ve tedavi için doktor/eczacı gerekir.
window.MEDIC = Object.assign(window.MEDIC || {}, {
"Periferik nöropati": {
  en: "Peripheral neuropathy",
  mesh: "Peripheral Nervous System Diseases",
  ozet: "Temel yaklaşım altta yatan nedenin (diyabet, B12 eksikliği, alkol, ilaçlar, tiroid) tedavisidir. Nöropatik ağrıda ilk basamakta gabapentinoidler, SNRI (duloksetin) ve trisiklik antidepresanlar önerilir. Günlük ayak bakımı ve kan şekeri kontrolü ülser ve ilerlemeyi önlemede önemlidir.",
  ilac: [
    ["Pregabalin", "Gabapentinoid (alfa-2-delta ligandı)", "1. basamak nöropatik ağrı", "R"],
    ["Gabapentin", "Gabapentinoid", "1. basamak nöropatik ağrı", "R"],
    ["Duloksetin", "SNRI antidepresan", "1. basamak, özellikle diyabetik nöropati", "R"],
    ["Amitriptilin", "Trisiklik antidepresan", "1. basamak; yaşlıda ve kalp hastasında dikkat", "R"],
    ["Venlafaksin", "SNRI antidepresan", "2. seçenek", "R"],
    ["Lidokain flaster", "Lokal anestezik", "Sınırlı bölgesel ağrıda", "R"],
    ["Kapsaisin yüksek konsantrasyon bant", "TRPV1 agonisti (topikal)", "Lokal ağrıda, klinikte uygulanır", "H"],
    ["Tramadol / Tapentadol", "Opioid analjezik", "2-3. basamak, kısa süreli; bağımlılık riski", "R"],
    ["Siyanokobalamin (B12)", "Vitamin", "Yalnızca B12 eksikliği varsa", "OTC"]
  ],
  yeni: [
    ["Yüksek frekanslı (10 kHz) spinal kord stimülasyonu", "Onaylı", "Ağrılı diyabetik nöropatide RKÇ'de (SENZA-PDN) ağrıda belirgin azalma gösterdi."],
    ["Tapentadol uzun salımlı", "Onaylı", "ABD'de ağrılı diyabetik nöropati endikasyonu var; opioid riskleri geçerli."],
    ["Alfa-lipoik asit", "Araştırma", "Meta-analizlerde duyusal belirtilerde sınırlı iyileşme; kanıt tutarsız."],
    ["NaV1.8 kanal blokerleri (suzetrigin)", "Araştırma", "Akut ağrıda ABD onayı aldı; diyabetik nöropatik ağrıda faz çalışmaları sürüyor."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabetik nedende yüksek", "↑"],
      ["hba1c", "Diyabetik nedende yüksek", "↑"],
      ["b12", "B12 eksikliğine bağlı olguda düşük", "↓"],
      ["tsh", "Hipotiroidi nedeni araştırılır", "~"],
      ["kreatinin", "Üremik nöropati için kontrol", "~"],
      ["Serum protein elektroforezi", "Monoklonal gamopati dışlanır", "~"]
    ],
    idrar: [["i_glukoz", "Kontrolsüz diyabette pozitif olabilir", "+"]],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; radikülopati şüphesinde bel/boyun MR"]],
    diger: [
      ["EMG / sinir iletim çalışması", "Aksonal veya demiyelinizan tutulumu gösterir"],
      ["Monofilament ve titreşim testi", "Ayakta duyu kaybı"],
      ["Deri biyopsisi (küçük lif)", "İntraepidermal sinir lifi yoğunluğu azalır"]
    ]
  },
  gorsel: ["diabetic foot ulcer neuropathy", "nerve conduction study", "peripheral nerve histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshajinkigan (Niu Che Shen Qi Wan)", "Diyabetik nöropatide uyuşma ve soğuklukta Japonya'da kullanılır", "B", "İşlenmiş Aconitum içerir; çarpıntı, ağız uyuşması olursa kesilmeli"],
      ["Shakuyakukanzoto", "Eşlik eden kas kramplarında", "B", "Meyan kökü: potasyum düşer, tansiyon yükselir"]
    ],
    isvec: [
      ["Johannesört (sarı kantaron) yağı, haricen", "Uyuşan bölgeye masaj", "D", "İçten kullanımda birçok ilacın etkisini azaltır; güneşe hassasiyet"],
      ["Bastu (sauna) ve ılık ayak banyosu", "Dolaşım ve gevşeme amaçlı", "D", "Duyu kaybında yanık riski; suyu elle değil termometreyle ölçün"]
    ],
    ortaAsya: [
      ["İbn Sina: ılık yağlarla (susam, papatya) masaj", "El-Kanun'da uyuşmuş uzuvlarda ovma önerilir", "D", ""],
      ["Mumiyo (şilajit)", "Halk tıbbında sinir ve doku onarımı için", "D", "Saflığı belirsiz; ağır metal kontaminasyonu bildirilmiştir"]
    ],
    lokman: [
      ["Sarı kantaron yağı (haricen)", "Ağrılı, uyuşan bölgeye sürülür", "D", "Güneşe hassasiyet; içten kullanım ilaç etkileşimi yapar"],
      ["Zerdeçal", "Antiinflamatuvar etki için", "C", "Kan sulandırıcılarla kanama riski; safra taşında dikkat"]
    ]
  }
},
"Karpal tünel sendromu": {
  en: "Carpal tunnel syndrome",
  mesh: "Carpal Tunnel Syndrome",
  ozet: "Hafif-orta olguda gece bilek ateli ve zorlayıcı el hareketlerinin azaltılması ilk basamaktır. Karpal tünele kortikosteroid enjeksiyonu Cochrane'e göre kısa-orta vadede belirgin rahatlama sağlar. Kalıcı uyuşma, tenar kas erimesi veya ileri EMG bulgusunda cerrahi gevşetme en etkili tedavidir.",
  ilac: [
    ["Metilprednizolon / Triamsinolon enjeksiyonu", "Kortikosteroid (lokal)", "Karpal tünele enjeksiyon; atele yanıtsızlıkta", "H"],
    ["Lidokain", "Lokal anestezik", "Enjeksiyonla birlikte", "H"],
    ["Prednizolon", "Oral kortikosteroid", "Kısa süreli; enjeksiyondan daha az etkili", "R"],
    ["İbuprofen / Naproksen", "NSAİİ", "Semptomatik; KTS'de kanıtı zayıf", "OTC"],
    ["Parasetamol", "Analjezik", "Hafif ağrıda", "OTC"]
  ],
  yeni: [
    ["Endoskopik karpal tünel gevşetme", "Onaylı", "Açık cerrahiyle benzer sonuç; işe dönüş genellikle daha hızlı."],
    ["Ultrason eşliğinde perkütan gevşetme", "Onaylı", "Küçük kesiyle yapılır; uzun dönem karşılaştırmalı veriler sınırlı."],
    ["Ultrason eşliğinde hidrodiseksiyon (dekstroz)", "Araştırma", "Küçük RKÇ'lerde ağrı ve fonksiyonda iyileşme bildirildi."],
    ["Ekstrakorporeal şok dalga tedavisi", "Araştırma", "Hafif-orta olguda küçük çalışmalarda fayda; kanıt orta-düşük."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabet risk faktörü olarak taranır", "~"],
      ["tsh", "Hipotiroidi nedeni araştırılır", "~"],
      ["rf", "Romatoid artrit şüphesinde", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Bilek ultrasonu", "Median sinir kesit alanı artmış (pisiform düzeyinde)"],
      ["Bilek MR", "Nadiren; kitle veya anatomik neden şüphesinde"]
    ],
    diger: [
      ["EMG / sinir iletim çalışması", "Median sinirde bilek düzeyinde yavaşlama"],
      ["Tinel ve Phalen testleri", "Pozitif; parmaklarda karıncalanma"]
    ]
  },
  gorsel: ["carpal tunnel syndrome thenar atrophy", "median nerve ultrasound carpal tunnel", "carpal tunnel anatomy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Akupunktur (hari)", "Japonya'da kas-iskelet ağrısında yaygın", "B", "Küçük RKÇ'lerde atel/ilaç kadar etkili bulunabildi"],
      ["Goshajinkigan", "Uyuşmada halk arasında", "D", "Aconitum içerir; KTS için kanıt yok"]
    ],
    isvec: [
      ["Kallt omslag (soğuk kompres)", "Ağrılı dönemde", "D", ""],
      ["Ergonomi ve mikro-molar (iş yeri düzenlemesi)", "İsveç iş sağlığı uygulamasında tekrarlayan yükü azaltma", "C", ""]
    ],
    ortaAsya: [
      ["İbn Sina: ılık susam veya papatya yağı ile masaj", "Ağrılı, uyuşan ele", "D", ""],
      ["Mumiyo", "Halk tıbbında sinir onarımı için", "D", "Saflığı belirsiz; ağır metal riski"]
    ],
    lokman: [
      ["Sarı kantaron yağı (haricen)", "Bileğe masaj", "D", "Güneşe hassasiyet"],
      ["Zencefil / zerdeçal", "Antiinflamatuvar destek", "C", "Kan sulandırıcılarla kanama riski"]
    ]
  }
},
"Bell felci (Yüz felci)": {
  en: "Bell palsy",
  mesh: "Bell Palsy",
  ozet: "İlk 72 saatte başlanan oral kortikosteroid tam iyileşme oranını artırır (Cochrane). Antiviral tek başına etkisizdir; ağır olguda steroide eklenmesi düşünülebilir. Göz kapanmıyorsa yapay gözyaşı ve gece göz kapatma ile kornea korunmalı; alın tutulmuyorsa veya başka bulgu varsa inme dışlanmalıdır.",
  ilac: [
    ["Prednizolon", "Oral kortikosteroid", "1. basamak; ilk 72 saatte başlanır", "R"],
    ["Valasiklovir", "Antiviral", "Ağır olguda steroide ek olarak", "R"],
    ["Asiklovir", "Antiviral", "Alternatif antiviral", "R"],
    ["Yapay gözyaşı", "Kayganlaştırıcı göz damlası", "Gündüz kornea koruması", "OTC"],
    ["Kayganlaştırıcı göz merhemi", "Göz merhemi", "Gece, göz bandı ile", "OTC"]
  ],
  yeni: [
    ["Botulinum toksini", "Onaylı", "Sekel sinkinezi ve yüz asimetrisinde kullanılır."],
    ["Yüz egzersizleri / mimik rehabilitasyonu", "Araştırma", "Cochrane: düşük kaliteli kanıt; sekelleri azaltabilir."],
    ["Elektrik stimülasyonu", "Araştırma", "Kanıt yetersiz; erken dönemde rutin önerilmez."],
    ["Yüz siniri cerrahi dekompresyonu", "Araştırma", "Tartışmalı; yalnız seçilmiş ağır olgularda."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabet risk faktörü; steroid öncesi kontrol", "~"],
      ["Lyme serolojisi", "Endemik bölgede veya kene öyküsünde pozitif olabilir", "+"],
      ["wbc", "Genellikle normal", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Beyin MR (kontrastlı)", "Tipik olguda gerekmez; atipik/düzelmeyen olguda yüz siniri kontrastlanması, tümör dışlama"],
      ["Beyin BT", "İnme şüphesinde acil"]
    ],
    diger: [
      ["Nörolojik muayene", "Alın dahil yüz yarısının tutulumu periferik tipi gösterir"],
      ["ENoG / EMG", "Ağır olguda iyileşme olasılığını öngörür"]
    ]
  },
  gorsel: ["Bell's palsy face", "facial nerve anatomy", "facial nerve enhancement MRI"],
  derm: false,
  gelenek: {
    kampo: [
      ["Akupunktur (hari)", "Japonya ve Doğu Asya'da yüz felcinde yaygın", "C", "Cochrane: kanıt düşük kaliteli; steroidin yerine geçmez"],
      ["Moksa (yakı)", "Geleneksel ısı uygulaması", "D", "Yanık riski, özellikle his azalmasında"]
    ],
    isvec: [
      ["Ilık kompres ve yüz masajı", "İyileşme döneminde kasları gevşetmek için", "D", ""],
      ["Rüzgârda koruyucu gözlük", "Halk pratiği; gözü kurumaktan korur", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina: lakve için sıcak kompres ve masaj", "El-Kanun'da yüz felci için tarif edilir", "D", "Burna yağ/bitki damlatma tahriş ve aspirasyon riski taşır"]
    ],
    lokman: [
      ["Papatya veya ıhlamur buharı/kompresi", "Yüzü ılık tutmak için", "D", ""],
      ["Hacamat", "Halk arasında uygulanır", "D", "Kanıt yok; enfeksiyon riski; steroid tedavisini geciktirmemeli"]
    ]
  }
},
"Huzursuz bacak sendromu": {
  en: "Restless legs syndrome",
  mesh: "Restless Legs Syndrome",
  ozet: "Önce demir durumu değerlendirilir; ferritin düşükse oral veya IV demir verilir. AASM 2024 kılavuzu ilk basamakta alfa-2-delta ligandlarını önerir; dopamin agonistleri augmentasyon (belirtilerin kötüleşmesi) riski nedeniyle artık rutin önerilmez. Kafein, alkol, sedatif antihistaminikler ve bazı antidepresanlar belirtileri artırabilir.",
  ilac: [
    ["Gabapentin / Gabapentin enakarbil", "Alfa-2-delta ligandı", "1. basamak", "R"],
    ["Pregabalin", "Alfa-2-delta ligandı", "1. basamak", "R"],
    ["Ferröz sülfat", "Oral demir", "Ferritin düşükse", "OTC"],
    ["Ferrik karboksimaltoz", "IV demir", "Ferritin düşük veya oral demire yanıtsız", "H"],
    ["Pramipeksol / Ropinirol / Rotigotin", "Dopamin agonisti", "Kısa süreli; augmentasyon riski", "R"],
    ["Oksikodon-nalokson", "Opioid", "Dirençli olguda, uzman kontrolünde", "R"]
  ],
  yeni: [
    ["Tonik motor aktivasyon cihazı (bacak siniri uyarımı)", "Onaylı", "ABD'de 2023'te onaylandı; RKÇ'de belirtilerde azalma."],
    ["IV ferrik karboksimaltoz", "Onaylı", "AASM 2024'te demir eksikliği olanlarda güçlü öneri."],
    ["Dipiridamol", "Araştırma", "Küçük çalışmalarda adenozin yoluyla belirtilerde azalma."],
    ["Pnömatik kompresyon cihazı", "Araştırma", "Kılavuzda koşullu öneri; küçük çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["ferritin", "Düşük olabilir; düşükse demir önerilir", "↓"],
      ["demir", "Düşük olabilir", "↓"],
      ["Transferrin satürasyonu", "Düşük olabilir", "↓"],
      ["hb", "Genellikle normal", "~"],
      ["kreatinin", "Böbrek yetmezliği ikincil neden olabilir", "~"],
      ["glukoz", "Nöropati ayrımı için", "~"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez"]],
    diger: [
      ["Polisomnografi", "Uykuda periyodik bacak hareketleri"],
      ["Klinik tanı ölçütleri (IRLSSG)", "Dinlenince artan, hareketle azalan, akşam kötüleşen istek"]
    ]
  },
  gorsel: ["restless legs syndrome", "periodic limb movements polysomnography"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shakuyakukanzoto", "Bacak krampları ve huzursuzlukta", "C", "Meyan kökü: potasyum düşer, tansiyon yükselir"],
      ["Yokukansan", "Huzursuzluk ve uykusuzlukta", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Vänderot (kediotu)", "Uyku kalitesi için", "B", "Küçük bir RKÇ'de uyku iyileşti; sedatiflerle birlikte dikkat"],
      ["Bastu veya ılık banyo", "Akşam rahatlama için", "D", ""]
    ],
    ortaAsya: [
      ["Demirden zengin geleneksel besinler (ciğer, kuru kayısı, nar)", "Demir eksikliğinde destek", "C", ""],
      ["İbn Sina: ılık yağ ile bacak masajı", "Rahatlama için", "D", ""]
    ],
    lokman: [
      ["Ilık su ile ayak banyosu ve masaj", "Akşam belirtilerinde", "D", ""],
      ["Dut veya üzüm pekmezi", "Halk arasında kansızlığa karşı", "D", "Demir içeriği düşüktür; eksiklikte ilacın yerine geçmez"]
    ]
  }
},
"Küme (Cluster) baş ağrısı": {
  en: "Cluster headache",
  mesh: "Cluster Headache",
  ozet: "Atakta yüz maskesiyle yüksek akımlı %100 oksijen ve subkutan sumatriptan en hızlı etkili tedavilerdir. Koruyucu tedavide verapamil ilk seçenektir; küme dönemi başında kısa süreli steroid veya büyük oksipital sinir blokajı köprü tedavi olarak kullanılır. Verapamil ve lityum kullanımında EKG ve kan düzeyi takibi gerekir.",
  ilac: [
    ["Oksijen %100 (yüz maskesi)", "Medikal gaz", "Atak tedavisi 1. basamak", "R"],
    ["Sumatriptan (subkutan)", "Triptan", "Atak tedavisi 1. basamak", "R"],
    ["Zolmitriptan (nazal)", "Triptan", "Atak tedavisi alternatifi", "R"],
    ["Verapamil", "Kalsiyum kanal blokeri", "Koruyucu 1. basamak; EKG takibi", "R"],
    ["Prednizolon", "Kortikosteroid", "Köprü tedavi, küme dönemi başında", "R"],
    ["Büyük oksipital sinir blokajı", "Steroid + lokal anestezik enjeksiyonu", "Köprü tedavi", "H"],
    ["Galkanezumab", "CGRP monoklonal antikoru", "Epizodik formda koruyucu", "R"],
    ["Lityum", "Duygudurum düzenleyici", "2. basamak koruyucu; kan düzeyi takibi", "R"],
    ["Topiramat", "Antiepileptik", "2. basamak koruyucu", "R"]
  ],
  yeni: [
    ["Galkanezumab", "Onaylı", "ABD'de epizodik küme baş ağrısında atak sıklığını azalttı."],
    ["Non-invaziv vagus sinir stimülasyonu", "Onaylı", "Epizodik formda atak tedavisinde RKÇ'lerde fayda."],
    ["Sfenopalatin ganglion stimülasyonu", "Araştırma", "Kronik formda çalışmalar sürüyor."],
    ["Psilosibin / LSD türevleri", "Deneysel", "Küçük çalışmalar; kanıt yetersiz ve yasal değil."]
  ],
  tetkik: {
    kan: [
      ["Rutin kan testleri", "Genellikle normal; tanı kliniktir", "~"],
      ["kreatinin", "Lityum/verapamil öncesi böbrek fonksiyonu", "~"],
      ["tsh", "Lityum tedavisinde takip", "~"]
    ],
    idrar: [],
    goruntu: [["Beyin MR (hipofiz dahil)", "Genellikle normal; ikincil nedenleri dışlamak için"]],
    diger: [
      ["EKG", "Verapamil kullanımında PR uzaması takibi"],
      ["Baş ağrısı günlüğü", "Atakların saat ve dönem düzeni"]
    ]
  },
  gorsel: ["cluster headache", "trigeminal autonomic cephalalgia", "hypothalamus MRI"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshuyuto (Wu Zhu Yu Tang)", "Migrende küçük RKÇ'ler var", "C", "Küme baş ağrısı için kanıt yok"],
      ["Kakkonto", "Boyun gerginliği ile baş ağrısında", "D", "Efedra içerir: kalp hastalığı ve hipertansiyonda uygun değil"]
    ],
    isvec: [
      ["Kahve (kaffe) atak başında", "Bazı hastaların deneyimi", "D", "Kanıt yok; oksijen/triptanın yerine geçmez"],
      ["Alkolden uzak durma (küme dönemi)", "Alkol atakları tetikler", "C", ""]
    ],
    ortaAsya: [
      ["İbn Sina: gül yağı ve sirke ile alın kompresi", "El-Kanun'da baş ağrısı için", "D", ""]
    ],
    lokman: [
      ["Ihlamur veya adaçayı çayı", "Atak arası rahatlama", "D", ""],
      ["Hacamat", "Halk arasında baş ağrısında uygulanır", "D", "Kanıt yok; enfeksiyon riski"]
    ]
  }
},
"Panik bozukluk": {
  en: "Panic disorder",
  mesh: "Panic Disorder",
  ozet: "Bilişsel davranışçı terapi (BDT) ve SSRI/SNRI ilk basamak tedavidir; birlikte en iyi sonucu verir. Benzodiazepinler bağımlılık riski nedeniyle yalnızca kısa süreli köprü tedavi olarak kullanılır. İlk atakta kalp, tiroid ve madde kullanımı dışlanmalı; kafein ve uyarıcılardan kaçınmak yardımcıdır.",
  ilac: [
    ["Sertralin", "SSRI antidepresan", "1. basamak", "R"],
    ["Essitalopram", "SSRI antidepresan", "1. basamak", "R"],
    ["Paroksetin", "SSRI antidepresan", "1. basamak", "R"],
    ["Fluoksetin", "SSRI antidepresan", "1. basamak", "R"],
    ["Venlafaksin", "SNRI antidepresan", "1. basamak", "R"],
    ["Klomipramin / İmipramin", "Trisiklik antidepresan", "2. basamak", "R"],
    ["Alprazolam / Klonazepam", "Benzodiazepin", "Kısa süreli köprü; bağımlılık riski", "R"]
  ],
  yeni: [
    ["İnternet tabanlı BDT", "Onaylı", "Meta-analizlerde yüz yüze BDT'ye yakın etki gösterdi."],
    ["Sanal gerçeklik ile maruz bırakma", "Araştırma", "Agorafobi eşliğinde umut verici küçük çalışmalar."],
    ["Transkraniyal manyetik stimülasyon", "Araştırma", "Kanıt sınırlı ve tutarsız."],
    ["D-sikloserin ile güçlendirilmiş maruz bırakma", "Araştırma", "Terapiyi hızlandırabilir; sonuçlar tutarsız."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Hipertiroidi dışlanır", "~"],
      ["glukoz", "Hipoglisemi dışlanır", "~"],
      ["hb", "Anemi dışlanır", "~"],
      ["troponin", "Göğüs ağrısında MI dışlanır", "~"]
    ],
    idrar: [["İdrarda madde taraması", "Uyarıcı kullanımını dışlamak için", "~"]],
    goruntu: [["Görüntüleme", "Genellikle gerekmez"]],
    diger: [
      ["EKG", "Aritmi ve iskemi dışlanır"],
      ["Panik Bozukluğu Şiddet Ölçeği", "Şiddet ve izlem için"]
    ]
  },
  gorsel: ["panic attack", "amygdala fear circuit"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hangekobokuto", "Boğazda düğüm hissi ve kaygıda", "C", ""],
      ["Saikokaryukotsuboreito", "Çarpıntı ve kaygıda Japonya'da kullanılır", "C", "Karaciğer enzimlerinde nadir yükselme"]
    ],
    isvec: [
      ["Rosenrot (Rhodiola rosea)", "Stres ve kaygıda", "B", "Küçük çalışmalar; antidepresanla birlikte doktora danışın"],
      ["Johannesört (sarı kantaron)", "UYARI: panik için kanıt yok", "D", "SSRI/SNRI ile serotonin sendromu; birçok ilacın etkisini azaltır, birlikte kullanılmaz"]
    ],
    ortaAsya: [
      ["İbn Sina: gül ve menekşe kokusu, müzik, sakin ortam", "El-Kanun'da kalbi ferahlatma için", "D", ""]
    ],
    lokman: [
      ["Melisa (oğulotu) çayı", "Kaygı ve çarpıntıda", "B", "Küçük RKÇ'ler; sedatiflerle uyku hali artar"],
      ["Lavanta", "Kaygıda; oral lavanta yağı RKÇ'lerde yaygın anksiyetede etkili", "B", "Sedatiflerle dikkat"],
      ["Sarı kantaron", "UYARI", "D", "Antidepresanlarla serotonin sendromu ve etkileşim; birlikte kullanmayın"]
    ]
  }
},
"DEHB (Dikkat eksikliği ve hiperaktivite)": {
  en: "Attention deficit hyperactivity disorder",
  mesh: "Attention Deficit Disorder with Hyperactivity",
  ozet: "6 yaş üstü çocuk ve erişkinde uyarıcı ilaçlar (metilfenidat, amfetamin türevleri) en etkili tedavidir; atomoksetin, guanfasin ve viloksazin alternatiflerdir. Okul öncesinde ve her yaşta ebeveyn eğitimi, davranışçı terapi ve okul düzenlemeleri temeldir. Tedavide boy-kilo, nabız ve tansiyon izlenir.",
  ilac: [
    ["Metilfenidat", "Merkezi sinir sistemi uyarıcısı", "1. basamak", "R"],
    ["Lisdeksamfetamin", "Amfetamin ön ilacı (uyarıcı)", "1. basamak (ülkeye göre bulunabilirlik)", "R"],
    ["Atomoksetin", "Noradrenalin geri alım inhibitörü", "Uyarıcı olmayan seçenek", "R"],
    ["Guanfasin uzatılmış salım", "Alfa-2A agonisti", "Uyarıcı olmayan seçenek veya ek", "R"],
    ["Viloksazin", "Noradrenalin geri alım inhibitörü", "Uyarıcı olmayan seçenek", "R"],
    ["Klonidin uzatılmış salım", "Alfa-2 agonisti", "Ek tedavi, uyku sorununda", "R"],
    ["Bupropion", "NDRI antidepresan", "Erişkinde endikasyon dışı seçenek", "R"]
  ],
  yeni: [
    ["Viloksazin uzatılmış salım", "Onaylı", "ABD'de 2021'de onaylanan uyarıcı olmayan seçenek."],
    ["Trigeminal sinir stimülasyonu (gece cihazı)", "Onaylı", "ABD'de çocuklarda onaylı; küçük RKÇ'de belirtilerde azalma."],
    ["Dijital terapötik oyun", "Onaylı", "ABD'de çocuklarda dikkat ölçümlerinde küçük iyileşme gösterdi."],
    ["Centanafadin", "Araştırma", "Faz 3 çalışmaları yapılan yeni monoamin geri alım inhibitörü."],
    ["Omega-3 yağ asitleri", "Araştırma", "Meta-analizlerde küçük ve tutarsız etki."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Tiroid hastalığı dışlanır", "~"],
      ["ferritin", "Demir eksikliği dikkat sorununu artırabilir", "~"],
      ["Kan kurşun düzeyi", "Riskli çevrede", "~"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; nörolojik bulgu varsa MR/EEG"]],
    diger: [
      ["Conners / ASRS ölçekleri", "Ev ve okul/iş ortamında belirtiler"],
      ["EKG", "Kalp hastalığı öyküsünde ilaç öncesi"],
      ["Görme ve işitme muayenesi", "Dikkat sorununun başka nedenleri dışlanır"]
    ]
  },
  gorsel: ["attention deficit hyperactivity disorder", "ADHD brain imaging"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan", "Çocukta irritabilite ve hiperaktivitede", "C", "Açık çalışmalar; meyan içerir"]
    ],
    isvec: [
      ["Friluftsliv (doğada vakit geçirme)", "Yeşil alanda oyun dikkati destekler", "C", ""],
      ["Balık yağı (sill, lax)", "Omega-3 kaynağı", "B", "Etkisi küçük; ilacın yerine geçmez"],
      ["Johannesört", "RKÇ'de DEHB'de etkisiz bulundu", "B", "Birçok ilacın etkisini azaltır; antidepresanla serotonin sendromu"]
    ],
    ortaAsya: [
      ["İbn Sina: düzenli uyku, ölçülü egzersiz ve beslenme (riyazet)", "Ruh ve beden dengesi için", "D", ""],
      ["At binme (hipoterapi)", "Bozkır geleneğinde; küçük çalışmalar", "C", ""]
    ],
    lokman: [
      ["Melisa ve kediotu çayı", "Huzursuzluk ve uyku sorununda", "C", "Sedatiflerle dikkat"],
      ["Ceviz ve balık", "Omega-3 kaynağı", "D", ""]
    ]
  }
},
"PKOS (Polikistik over sendromu)": {
  en: "Polycystic ovary syndrome",
  mesh: "Polycystic Ovary Syndrome",
  ozet: "2023 uluslararası PKOS kılavuzuna göre yaşam tarzı (kilo kaybı, egzersiz, beslenme) temeldir. Adet düzensizliği ve hirsutizmde kombine oral kontraseptif, metabolik risklerde metformin kullanılır; gebelik isteyende letrozol ilk basamak ovulasyon indüksiyonudur. Diyabet, lipid, uyku apnesi ve depresyon taraması önerilir.",
  ilac: [
    ["Etinilestradiol + progestin", "Kombine oral kontraseptif", "1. basamak adet düzeni ve hirsutizm", "R"],
    ["Metformin", "Biguanid", "İnsülin direnci ve metabolik risk", "R"],
    ["Letrozol", "Aromataz inhibitörü", "1. basamak ovulasyon indüksiyonu", "R"],
    ["Klomifen sitrat", "SERM", "Ovulasyon indüksiyonu 2. seçenek", "R"],
    ["Spironolakton", "Antiandrojen", "Hirsutizm/akne; gebelikte kullanılmaz", "R"],
    ["Siproteron asetat", "Antiandrojen progestin", "Hirsutizmde", "R"],
    ["Semaglutid / Liraglutid", "GLP-1 reseptör agonisti", "Obezite eşliğinde", "R"],
    ["Eflornitin krem", "Topikal enzim inhibitörü", "Yüz kıllanmasında", "R"],
    ["Miyo-inositol", "Besin takviyesi", "Destek; kanıt sınırlı", "OTC"]
  ],
  yeni: [
    ["GLP-1 reseptör agonistleri", "Onaylı", "Obezitede onaylı; PKOS'ta kilo ve androjen düşüşü sağlar, ayrı PKOS endikasyonu yok."],
    ["Tirzepatid", "Araştırma", "PKOS'ta metabolik ve üreme sonuçları için çalışmalar sürüyor."],
    ["Miyo-inositol", "Araştırma", "2023 kılavuzu: kanıt sınırlı, deneysel kabul edilmeli."],
    ["Laparoskopik over drilling", "Onaylı", "Klomifen/letrozol direncinde ovulasyonu başlatabilir."]
  ],
  tetkik: {
    kan: [
      ["testosteron", "Yüksek olabilir", "↑"],
      ["LH/FSH oranı", "Sıklıkla yüksek", "↑"],
      ["AMH", "Sıklıkla yüksek", "↑"],
      ["glukoz", "Bozulmuş açlık glukozu olabilir", "~"],
      ["hba1c", "Prediyabet taraması", "~"],
      ["tg", "Yüksek olabilir", "↑"],
      ["hdl", "Düşük olabilir", "↓"],
      ["prolaktin", "Hiperprolaktinemi dışlanır", "~"],
      ["tsh", "Tiroid hastalığı dışlanır", "~"],
      ["17-OH progesteron", "Konjenital adrenal hiperplazi dışlanır", "~"]
    ],
    idrar: [],
    goruntu: [["Transvajinal ultrason", "Overde çok sayıda küçük folikül (inci dizisi) veya artmış over hacmi"]],
    diger: [
      ["Ferriman-Gallwey skoru", "Hirsutizm derecesi"],
      ["Oral glukoz tolerans testi", "Bozulmuş glukoz toleransı"]
    ]
  },
  gorsel: ["polycystic ovary ultrasound", "polycystic ovary histology", "hirsutism"],
  derm: true,
  gelenek: {
    kampo: [
      ["Shakuyakukanzoto", "Japonya'da küçük çalışmalarda testosteron düşüşü", "B", "Meyan: potasyum düşer, tansiyon yükselir"],
      ["Unkeito", "Adet düzensizliğinde", "C", ""],
      ["Keishibukuryogan", "Adet sorunlarında", "C", ""]
    ],
    isvec: [
      ["Fysisk aktivitet på recept (egzersiz reçetesi)", "İsveç'te yerleşik uygulama; egzersiz insülin direncini azaltır", "A", ""],
      ["Kanel (tarçın)", "Küçük RKÇ'lerde adet düzenine katkı", "B", "Cassia tarçını kumarin içerir; aşırısı karaciğere zararlı"]
    ],
    ortaAsya: [
      ["Şubat (deve sütü)", "İnsülin direncinde küçük çalışmalar", "C", "Pastörize edilmemişse enfeksiyon riski"],
      ["Çörek otu", "Metabolik destek", "C", "Diyabet ilacıyla hipoglisemi"]
    ],
    lokman: [
      ["Yeşil nane (spearmint) çayı", "Küçük RKÇ'de serbest testosteron düşüşü", "B", ""],
      ["Tarçın", "İnsülin duyarlılığı için", "B", "Kumarin; karaciğer hastalığında dikkat"]
    ]
  }
},
"İnsülin direnci / Prediyabet": {
  en: "Prediabetes and insulin resistance",
  mesh: "Prediabetic State",
  ozet: "Yoğun yaşam tarzı programı (%5-7 kilo kaybı, düzenli egzersiz) diyabete geçişi DPP çalışmasında yaklaşık %58 azalttı. Metformin özellikle 60 yaş altı, ileri obezite veya gestasyonel diyabet öyküsünde önerilebilir. Obezitede GLP-1 temelli ilaçlar hem kilo hem glukoz düzelmesi sağlar; yıllık glukoz/HbA1c takibi yapılır.",
  ilac: [
    ["Metformin", "Biguanid", "1. basamak ilaç (riskli gruplarda)", "R"],
    ["Semaglutid / Liraglutid", "GLP-1 reseptör agonisti", "Obezite eşliğinde", "R"],
    ["Tirzepatid", "GIP/GLP-1 reseptör agonisti", "Obezite eşliğinde", "R"],
    ["Pioglitazon", "Tiyazolidindion", "Çalışmalarda diyabeti önledi; ödem ve kilo artışı", "R"],
    ["Akarboz", "Alfa-glukozidaz inhibitörü", "Alternatif", "R"],
    ["Orlistat", "Lipaz inhibitörü", "Kilo kaybına yardımcı", "OTC"]
  ],
  yeni: [
    ["Tirzepatid", "Onaylı", "Obezitede onaylı; SURMOUNT-1 uzun izlemde prediyabetten diyabete geçişi belirgin azalttı."],
    ["Semaglutid", "Onaylı", "Obezitede onaylı; STEP çalışmalarında normal glukoza dönüş oranı arttı."],
    ["Dijital diyabet önleme programları", "Onaylı", "Uzaktan yaşam tarzı koçluğu yüz yüze programlara yakın sonuç verdi."],
    ["Zaman kısıtlı beslenme", "Araştırma", "Kısa RKÇ'lerde insülin duyarlılığında iyileşme; uzun dönem veri sınırlı."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Açlık glukozu 100-125 aralığında", "↑"],
      ["hba1c", "%5,7-6,4 aralığında", "↑"],
      ["Açlık insülini / HOMA-IR", "Yüksek", "↑"],
      ["tg", "Yüksek olabilir", "↑"],
      ["hdl", "Düşük olabilir", "↓"],
      ["alt", "Yağlı karaciğerde yüksek olabilir", "~"]
    ],
    idrar: [["i_glukoz", "Genellikle negatif", "-"]],
    goruntu: [["Karın ultrasonu", "Karaciğer yağlanması (hepatosteatoz) sık eşlik eder"]],
    diger: [
      ["Oral glukoz tolerans testi", "2. saat glukozu 140-199 aralığında"],
      ["Bel çevresi ve akantozis nigrikans muayenesi", "Merkezi obezite, boyun/koltukta koyu kadifemsi deri"]
    ]
  },
  gorsel: ["acanthosis nigricans", "fatty liver ultrasound", "insulin resistance"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bofutsushosan", "Japonya'da obezite ve metabolik sendromda", "B", "Efedra (mao) içerir: kalp hastalığı/hipertansiyonda uygun değil"],
      ["Daisaikoto", "Metabolik sorunlarda", "C", ""]
    ],
    isvec: [
      ["Havre (yulaf beta-glukanı)", "Kan şekeri yükselmesini azaltır", "A", ""],
      ["Nordik diyet", "Tam tahıl, kanola yağı, balık, orman meyveleri", "B", ""],
      ["Blåbär (yaban mersini)", "İnsülin duyarlılığı için", "C", ""]
    ],
    ortaAsya: [
      ["Şubat (deve sütü)", "Küçük RKÇ'lerde kan şekerinde düşüş", "B", "Diyabet ilacıyla hipoglisemi; çiğ süt enfeksiyon riski"],
      ["Çörek otu", "Meta-analizlerde küçük glukoz düşüşü", "B", "Diyabet ilacıyla hipoglisemi"]
    ],
    lokman: [
      ["Tarçın", "Açlık şekerinde küçük düşüş", "B", "Kumarin; karaciğer hastalığında dikkat"],
      ["Zerdeçal", "İnsülin duyarlılığı için", "B", "Kan sulandırıcılarla kanama riski"]
    ]
  }
},
"B12 vitamini eksikliği": {
  en: "Vitamin B12 deficiency",
  mesh: "Vitamin B 12 Deficiency",
  ozet: "Neden (pernisiyöz anemi, emilim bozukluğu, vegan beslenme, metformin/PPİ kullanımı) araştırılarak tedavi edilir. Kas içi B12 veya yüksek dozlu oral B12 etkilidir; Cochrane 2018'e göre oral ve IM tedavi benzer kan düzeyleri sağlar. Nörolojik bulgu varsa hızlı ve yoğun IM tedavi gerekir; B12 verilmeden folik asit tek başına verilmemelidir.",
  ilac: [
    ["Siyanokobalamin (IM)", "B12 vitamini", "1. basamak; nörolojik tutulumda tercih", "R"],
    ["Hidroksokobalamin (IM)", "B12 vitamini", "IM alternatif", "R"],
    ["Siyanokobalamin (oral, yüksek doz)", "B12 vitamini", "Nörolojik bulgu yoksa IM'ye alternatif", "OTC"],
    ["Metilkobalamin (dilaltı)", "B12 vitamini", "Alternatif form", "OTC"],
    ["Folik asit", "Vitamin", "Eşlik eden folat eksikliğinde, B12 ile birlikte", "OTC"]
  ],
  yeni: [
    ["Yüksek doz oral B12", "Onaylı", "Cochrane 2018: IM ile benzer serum düzeyi; enjeksiyon gereksinimini azaltır."],
    ["Nazal B12 spreyi", "Onaylı", "ABD'de idame tedavide IM'ye alternatif olarak onaylı."],
    ["Metilmalonik asit ile erken tanı", "Onaylı", "Sınırda B12 düzeyinde gerçek eksikliği doğrular."],
    ["Pernisiyöz anemide sadece oral tedavi", "Araştırma", "Yüksek dozda yeterli olabilir; uzun dönem veri sınırlı."]
  ],
  tetkik: {
    kan: [
      ["b12", "Düşük", "↓"],
      ["hb", "Düşük (megaloblastik anemi)", "↓"],
      ["mcv", "Yüksek (makrositoz)", "↑"],
      ["Metilmalonik asit", "Yüksek", "↑"],
      ["Homosistein", "Yüksek", "↑"],
      ["ldh", "Yüksek (inefektif eritropoez)", "↑"],
      ["bilirubin", "İndirekt bilirubin yükselebilir", "↑"],
      ["İntrinsik faktör / parietal hücre antikoru", "Pernisiyöz anemide pozitif", "+"],
      ["folat", "Genellikle normal", "~"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; ağır nörolojik tutulumda servikal MR (dorsal kolonda ters V işareti)"]],
    diger: [
      ["Periferik yayma", "Hipersegmente nötrofil, makroovalosit"],
      ["Gastroskopi", "Atrofik gastrit aranır"]
    ]
  },
  gorsel: ["hypersegmented neutrophil", "megaloblastic anemia blood smear", "subacute combined degeneration MRI"],
  derm: false,
  gelenek: {
    kampo: [
      ["Ninjin'yoeito", "Japonya'da halsizlik ve kansızlıkta", "C", "B12 yerine geçmez"],
      ["Juzentaihoto", "Yorgunluk ve toparlanma döneminde", "C", ""]
    ],
    isvec: [
      ["Sill (ringa), lax (somon), leverpastej", "B12'den zengin geleneksel besinler", "B", "Ciğerde A vitamini fazla; gebelikte sınırlayın"]
    ],
    ortaAsya: [
      ["Kımız ve at eti/ciğeri", "Bozkır mutfağında B12 kaynağı", "C", "Kımız az miktarda alkol içerir"],
      ["Mumiyo", "Halk tıbbında güç verici", "D", "Saflığı belirsiz; ağır metal riski"]
    ],
    lokman: [
      ["Yumurta, peynir, yoğurt", "B12 kaynağı hayvansal besinler", "C", ""],
      ["Pekmez, ısırgan gibi bitkisel kaynaklar", "UYARI: B12 içermez", "D", "Eksiklikte ilaç/takviyenin yerine geçmez"]
    ]
  }
},
"D vitamini eksikliği / Osteomalazi": {
  en: "Vitamin D deficiency and osteomalacia",
  mesh: "Vitamin D Deficiency",
  ozet: "Kolekalsiferol (D3) ile yerine koyma ve yeterli kalsiyum alımı esastır; osteomalazide düzelme aylar sürer. Böbrek ya da karaciğer hastalığında veya ağır emilim bozukluğunda kalsitriol gibi aktif formlar gerekebilir. Sağlıklı erişkinde rutin yüksek doz takviyenin kırık veya kanseri önlediği büyük RKÇ'lerde (VITAL) gösterilmemiştir.",
  ilac: [
    ["Kolekalsiferol (D3)", "D vitamini", "1. basamak yerine koyma", "OTC"],
    ["Ergokalsiferol (D2)", "D vitamini", "Alternatif", "R"],
    ["Kalsiyum karbonat / sitrat", "Mineral takviyesi", "Yetersiz kalsiyum alımında", "OTC"],
    ["Kalsifediol", "25-OH D vitamini", "Emilim bozukluğunda, bazı ülkelerde", "R"],
    ["Kalsitriol", "Aktif D vitamini", "Böbrek yetmezliğinde", "R"],
    ["Alfakalsidol", "Aktif D vitamini analoğu", "Böbrek yetmezliği, hipoparatiroidi", "R"]
  ],
  yeni: [
    ["Kalsifediol", "Onaylı", "Bazı ülkelerde onaylı; kan düzeyini daha hızlı yükseltir."],
    ["Burosumab", "Onaylı", "X'e bağlı hipofosfatemi ve tümöre bağlı osteomalazide FGF23'ü bloke eder."],
    ["Aralıklı çok yüksek bolus dozlar", "Araştırma", "Bazı RKÇ'lerde düşme ve kırıkları artırdı; düzenli dozlar tercih edilir."]
  ],
  tetkik: {
    kan: [
      ["dvit", "25-OH D düşük", "↓"],
      ["ca", "Normal ya da düşük", "↓"],
      ["Fosfor", "Düşük olabilir", "↓"],
      ["alp", "Osteomalazide yüksek", "↑"],
      ["Parathormon (PTH)", "Sekonder hiperparatiroidide yüksek", "↑"],
      ["kreatinin", "Böbrek fonksiyonu kontrolü", "~"]
    ],
    idrar: [["24 saatlik idrar kalsiyumu", "Düşük olabilir", "↓"]],
    goruntu: [
      ["Kemik grafisi", "Looser zonları (psödokırık); çocukta raşitizm bulguları"],
      ["DXA (kemik yoğunluğu)", "Düşük kemik mineral yoğunluğu"]
    ],
    diger: [["Kemik biyopsisi", "Nadiren; mineralize olmayan osteoid artışı"]]
  },
  gorsel: ["Looser zone osteomalacia x-ray", "rickets x-ray", "osteomalacia histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Güneşte kurutulmuş shiitake mantarı", "Japon mutfağında D2 kaynağı", "C", ""],
      ["Hachimijiogan", "Yaşlılıkta kemik ve bel şikayetlerinde", "D", "Aconitum içerir"]
    ],
    isvec: [
      ["Fiskleverolja (morina karaciğer yağı, tran)", "Tarihsel olarak raşitizmi önlemede kullanıldı", "B", "A vitamini fazlası riski; gebelikte doktora danışın"],
      ["Fet fisk (somon, ringa)", "Doğal D vitamini kaynağı", "C", ""]
    ],
    ortaAsya: [
      ["Güneşlenme ve sıcak kum terapisi", "Özbek/Türkmen geleneğinde kemik ağrılarında", "D", "Güneş yanığı ve sıcak çarpması riski"]
    ],
    lokman: [
      ["Güneşlenme", "Deride D vitamini üretimi", "B", "Uzun süreli güneş cilt kanseri riskini artırır"],
      ["Balık ve yumurta sarısı", "D vitamini kaynağı", "C", ""]
    ]
  }
},
"Osteoporoz (Kemik erimesi)": {
  en: "Osteoporosis",
  mesh: "Osteoporosis",
  ozet: "Kırık riski yüksek hastada ilk basamak bifosfonatlardır (alendronat, risedronat, zoledronik asit). Çok yüksek riskte önce anabolik ajanlar (teriparatid, abaloparatid, romosozumab), ardından antirezorptif tedavi önerilir. Kalsiyum, D vitamini, egzersiz, sigara/alkol bırakma ve düşmeyi önleme her hastada temeldir.",
  ilac: [
    ["Alendronat", "Bifosfonat", "1. basamak", "R"],
    ["Risedronat", "Bifosfonat", "1. basamak", "R"],
    ["Zoledronik asit", "IV bifosfonat", "Yıllık infüzyon", "H"],
    ["Denosumab", "RANKL monoklonal antikoru", "Bırakılınca kırık riski artar; ardından bifosfonat gerekir", "R"],
    ["Teriparatid", "PTH analoğu (anabolik)", "Çok yüksek risk", "R"],
    ["Abaloparatid", "PTHrP analoğu (anabolik)", "Çok yüksek risk", "R"],
    ["Romosozumab", "Sklerostin antikoru", "Çok yüksek risk; MI/inme öyküsünde kaçınılır", "R"],
    ["Raloksifen", "SERM", "Omurga kırığı riski; tromboz riski", "R"],
    ["Kalsiyum + D vitamini", "Takviye", "Tüm tedavilere destek", "OTC"]
  ],
  yeni: [
    ["Romosozumab", "Onaylı", "ARCH çalışmasında alendronata göre daha fazla kırık azalması; kardiyovasküler uyarı var."],
    ["Anabolik önce, sonra antirezorptif sıralı tedavi", "Onaylı", "Çok yüksek riskte güncel kılavuzların önerisi."],
    ["Abaloparatid erkekte", "Onaylı", "ABD'de 2022'de erkek osteoporozunda onay aldı."],
    ["Teriparatid biyobenzerleri", "Onaylı", "Maliyeti düşürerek erişimi artırır."]
  ],
  tetkik: {
    kan: [
      ["ca", "Genellikle normal", "~"],
      ["dvit", "Sıklıkla düşük", "↓"],
      ["alp", "Genellikle normal", "~"],
      ["kreatinin", "Bifosfonat öncesi böbrek fonksiyonu", "~"],
      ["tsh", "Hipertiroidi ikincil neden olabilir", "~"],
      ["Parathormon (PTH)", "Hiperparatiroidi dışlanır", "~"],
      ["Serum protein elektroforezi", "Multipl miyelom dışlanır", "~"],
      ["testosteron", "Erkekte düşüklük ikincil neden", "~"]
    ],
    idrar: [["24 saatlik idrar kalsiyumu", "Hiperkalsiüri ikincil neden olabilir", "~"]],
    goruntu: [
      ["DXA (kemik mineral yoğunluğu)", "T skoru -2,5 veya altı"],
      ["Torakolomber grafi", "Vertebra kompresyon kırığı"]
    ],
    diger: [
      ["FRAX", "10 yıllık kırık riski"],
      ["CTX / P1NP", "Kemik döngü belirteçleri; tedavi yanıtı"]
    ]
  },
  gorsel: ["osteoporosis bone histology", "vertebral compression fracture x-ray", "DXA scan"],
  derm: false,
  gelenek: {
    kampo: [
      ["Natto (fermente soya, K2 vitamini)", "Japon kohortlarında kırık riskinde azalma ile ilişkili", "C", "Varfarin ile etkileşir"],
      ["Menatetrenon (K2 vitamini)", "Japonya'da osteoporoz ilacı olarak kullanılır", "B", "Varfarin etkisini azaltır"]
    ],
    isvec: [
      ["Promenad ve direnç egzersizi", "Kemik yoğunluğunu korur, düşmeyi azaltır", "A", ""],
      ["Mjölk och ost (süt ürünleri)", "Kalsiyum kaynağı", "C", "İsveç kohortunda yüksek süt tüketimi kırığı azaltmadı"]
    ],
    ortaAsya: [
      ["Mumiyo", "Halk tıbbında kırık iyileşmesi için", "D", "Saflığı belirsiz; ağır metal riski"],
      ["Kemik suyu (sorpa)", "Geleneksel güçlendirici çorba", "D", ""]
    ],
    lokman: [
      ["Tahin-pekmez, kuru incir", "Kalsiyum içeren geleneksel besinler", "C", ""],
      ["Güneşlenme", "D vitamini üretimi", "B", "Cilt kanseri riskine dikkat"]
    ]
  }
},
"Prostat büyümesi (BPH)": {
  en: "Benign prostatic hyperplasia",
  mesh: "Prostatic Hyperplasia",
  ozet: "Hafif belirtide izlem ve yaşam tarzı (akşam sıvıyı azaltma, kafein/alkol kısıtlama) yeterlidir. Orta-şiddetli belirtide alfa blokerler hızlı rahatlama sağlar; büyük prostatta 5-alfa redüktaz inhibitörü eklenir. İlaca yanıtsız veya komplikasyonlu (idrar tutulması, taş, böbrek hasarı) olguda TURP, HoLEP veya minimal invaziv yöntemler uygulanır.",
  ilac: [
    ["Tamsulosin", "Alfa-1 bloker", "1. basamak", "R"],
    ["Silodosin", "Alfa-1 bloker", "1. basamak alternatif", "R"],
    ["Alfuzosin / Doksazosin", "Alfa-1 bloker", "Alternatif; tansiyon düşmesi", "R"],
    ["Finasterid", "5-alfa redüktaz inhibitörü", "Büyük prostatta; PSA'yı yarıya düşürür", "R"],
    ["Dutasterid", "5-alfa redüktaz inhibitörü", "Büyük prostatta", "R"],
    ["Dutasterid + tamsulosin", "Kombinasyon", "Büyük prostat ve belirgin belirti", "R"],
    ["Tadalafil", "PDE5 inhibitörü", "Erektil disfonksiyon eşliğinde", "R"],
    ["Mirabegron / Solifenasin", "Beta-3 agonist / antimuskarinik", "Sıkışma belirtileri baskınsa", "R"]
  ],
  yeni: [
    ["Prostatik üretral lift", "Onaylı", "Cinsel işlevi koruyan minimal invaziv yöntem."],
    ["Su buharı ile termal tedavi", "Onaylı", "Ayaktan yapılır; RKÇ'de belirtilerde kalıcı iyileşme."],
    ["Prostat arter embolizasyonu", "Onaylı", "Uzman merkezlerde; büyük prostatta cerrahi alternatifi."],
    ["Aquablasyon", "Onaylı", "Robotik su jeti ile doku çıkarma; çok büyük prostatta da uygulanabilir."]
  ],
  tetkik: {
    kan: [
      ["psa", "Normal veya hafif yüksek; kanser ayrımı için", "~"],
      ["kreatinin", "Obstrüksiyonda yükselebilir", "~"],
      ["ure", "Obstrüksiyonda yükselebilir", "~"]
    ],
    idrar: [
      ["i_lokosit", "Enfeksiyon dışlanır", "~"],
      ["i_eritrosit", "Hematüri varsa ileri inceleme", "~"]
    ],
    goruntu: [
      ["Prostat ultrasonu (transabdominal/transrektal)", "Artmış prostat hacmi, işeme sonrası rezidü idrar"],
      ["Böbrek ultrasonu", "İleri olguda hidronefroz"]
    ],
    diger: [
      ["Üroflowmetri", "Azalmış maksimum idrar akımı"],
      ["IPSS skoru", "Belirti şiddeti"],
      ["Parmakla rektal muayene", "Düzgün yüzeyli, büyümüş prostat"]
    ]
  },
  gorsel: ["benign prostatic hyperplasia ultrasound", "prostatic hyperplasia histology", "prostate anatomy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hachimijiogan", "Yaşlı erkekte sık idrara çıkma ve gece idrarında", "C", "Aconitum içerir"],
      ["Goshajinkigan", "Noktüride Japonya'da kullanılır", "C", "Aconitum içerir"]
    ],
    isvec: [
      ["Cernilton (çavdar poleni özütü)", "İsveç'te geliştirilen ürün; Cochrane'de belirtilerde orta düzey iyileşme", "B", "Çalışmalar küçük ve kısa"],
      ["Pumpafrön (kabak çekirdeği)", "Belirtilerde hafif iyileşme", "B", ""]
    ],
    ortaAsya: [
      ["Kabak çekirdeği", "Halk arasında prostat için", "B", ""],
      ["İbn Sina: idrar söktürücü bitkiler", "El-Kanun'da idrar zorluğunda", "D", "Akut idrar tutulmasında tehlikeli; acil başvurun"]
    ],
    lokman: [
      ["Isırgan kökü", "Bazı RKÇ'lerde belirtilerde iyileşme", "B", "Diüretik ve tansiyon ilaçlarıyla dikkat"],
      ["Kabak çekirdeği", "Prostat belirtilerinde", "B", ""]
    ]
  }
},
"Kronik prostatit / Pelvik ağrı sendromu": {
  en: "Chronic prostatitis/chronic pelvic pain syndrome",
  mesh: "Prostatitis",
  ozet: "En sık görülen bakteriyel olmayan formda belirtiye göre çok yönlü (UPOINT) tedavi önerilir: alfa bloker, antiinflamatuvar, pelvik taban fizyoterapisi ve psikolojik destek. Kronik bakteriyel prostatitte kültüre göre florokinolon veya TMP-SMX kullanılır. Antibiyotik, kültür negatif uzun süreli olguda tekrar tekrar verilmemelidir.",
  ilac: [
    ["Tamsulosin / Alfuzosin", "Alfa-1 bloker", "İşeme belirtilerinde 1. basamak", "R"],
    ["Levofloksasin / Siprofloksasin", "Florokinolon antibiyotik", "Bakteriyel formda, kültüre göre", "R"],
    ["Trimetoprim-sulfametoksazol", "Antibiyotik", "Bakteriyel formda alternatif", "R"],
    ["İbuprofen / Naproksen", "NSAİİ", "Ağrıda", "OTC"],
    ["Pregabalin / Amitriptilin", "Nöropatik ağrı ilacı", "Kronik ağrı baskınsa", "R"],
    ["Tadalafil", "PDE5 inhibitörü", "Cinsel işlev bozukluğu eşliğinde", "R"],
    ["Kersetin", "Flavonoid takviye", "Küçük RKÇ'de belirtilerde azalma", "OTC"],
    ["Polen özütü (Cernilton)", "Bitkisel takviye", "Destek", "OTC"]
  ],
  yeni: [
    ["Akupunktur", "Araştırma", "JAMA 2021 RKÇ'sinde belirtilerde anlamlı ve kalıcı iyileşme gösterdi."],
    ["Düşük yoğunluklu şok dalga tedavisi", "Araştırma", "RKÇ'lerde ağrıda kısa-orta vadeli azalma."],
    ["Pelvik taban miyofasyal fizyoterapi", "Onaylı", "Kılavuzlarda önerilen fiziksel tedavi."],
    ["Pelvik taban botulinum toksini", "Araştırma", "Küçük çalışmalarda ağrıda azalma."]
  ],
  tetkik: {
    kan: [
      ["psa", "İnflamasyonda yükselebilir", "~"],
      ["wbc", "Genellikle normal", "~"],
      ["crp", "Genellikle normal", "~"]
    ],
    idrar: [
      ["i_lokosit", "Bakteriyel formda artmış olabilir", "~"],
      ["i_kultur", "Bakteriyel formda prostat masajı sonrası pozitif", "~"],
      ["i_nitrit", "Genellikle negatif", "~"]
    ],
    goruntu: [
      ["Transrektal ultrason", "Kalsifikasyon; apse dışlanır"],
      ["Pelvik MR", "Gerekirse diğer nedenleri dışlamak için"]
    ],
    diger: [
      ["İki veya dört kap testi (Meares-Stamey)", "Prostat sıvısında bakteri/lökosit"],
      ["NIH-CPSI skoru", "Belirti şiddeti ve izlem"],
      ["Semen kültürü", "Etken araştırması"]
    ]
  },
  gorsel: ["prostatitis", "pelvic floor muscles male", "prostatic calcification ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hachimijiogan", "Pelvik rahatsızlık ve işeme belirtilerinde", "C", "Aconitum içerir"],
      ["Ryutanshakanto", "İdrar yolu yanmasında", "C", "UYARI: Aristolochia karışmış ürünler böbreğe zarar verir; güvenilir kaynak şart"]
    ],
    isvec: [
      ["Cernilton (polen özütü)", "RKÇ'de KPPS belirtilerinde iyileşme", "B", ""],
      ["Bastu ve ılık oturma banyosu", "Pelvik kasları gevşetmek için", "C", "Sık sauna sperm üretimini geçici azaltabilir"]
    ],
    ortaAsya: [
      ["İbn Sina: ılık oturma banyosu", "El-Kanun'da mesane ve prostat ağrısında", "D", ""],
      ["Kabak çekirdeği", "Halk arasında", "C", ""]
    ],
    lokman: [
      ["Kersetin içeren besinler (soğan, elma kabuğu)", "Antiinflamatuvar destek", "C", ""],
      ["Isırgan", "Halk arasında prostat ağrısında", "C", "Diüretik ve tansiyon ilaçlarıyla dikkat"]
    ]
  }
},
"Piyelonefrit (Böbrek enfeksiyonu)": {
  en: "Acute pyelonephritis",
  mesh: "Pyelonephritis",
  ozet: "Tedavi öncesi idrar kültürü alınır. Ayaktan tedavide yerel direnç oranlarına göre florokinolon ya da bir doz parenteral seftriakson sonrası kültüre göre oral antibiyotik verilir. Kusma, sepsis bulgusu, gebelik veya taş/obstrüksiyonda hastanede IV tedavi gerekir; 48-72 saatte düzelme yoksa görüntüleme yapılır.",
  ilac: [
    ["Siprofloksasin / Levofloksasin", "Florokinolon antibiyotik", "Ayaktan 1. basamak (direnç düşükse)", "R"],
    ["Seftriakson", "3. kuşak sefalosporin (IV/IM)", "Başlangıç veya hastane tedavisi", "H"],
    ["Trimetoprim-sulfametoksazol", "Antibiyotik", "Kültürde duyarlıysa", "R"],
    ["Sefiksim / Sefpodoksim", "Oral sefalosporin", "Kültüre göre devam", "R"],
    ["Amoksisilin-klavulanat", "Penisilin + beta-laktamaz inhibitörü", "Kültüre göre, gebelikte seçenek", "R"],
    ["Piperasilin-tazobaktam / Karbapenem", "Geniş spektrumlu antibiyotik", "Ağır, dirençli (ESBL) enfeksiyon", "H"],
    ["Parasetamol", "Analjezik-antipiretik", "Ateş ve ağrı", "OTC"]
  ],
  yeni: [
    ["Sefepim-enmetazobaktam", "Onaylı", "2024'te komplike idrar yolu enfeksiyonu ve piyelonefritte onaylandı."],
    ["Sefiderokol", "Onaylı", "Çoklu dirençli gram negatiflerde komplike İYE'de kullanılır."],
    ["Tebipenem pivoksil (oral karbapenem)", "Araştırma", "Komplike İYE/piyelonefritte faz 3 çalışmalarda IV karbapeneme yakın sonuç."],
    ["Seftazidim-avibaktam", "Onaylı", "Karbapenem dirençli enfeksiyonlarda hastanede."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Yüksek", "↑"],
      ["crp", "Yüksek", "↑"],
      ["prokalsitonin", "Yüksek olabilir", "↑"],
      ["kreatinin", "Ağır olguda yükselebilir", "~"],
      ["Kan kültürü", "Ağır olguda pozitif olabilir", "+"]
    ],
    idrar: [
      ["i_lokosit", "Pozitif (piyüri)", "+"],
      ["i_nitrit", "Sıklıkla pozitif", "+"],
      ["i_bakteri", "Pozitif", "+"],
      ["i_kultur", "Pozitif; en sık E. coli", "+"],
      ["i_eritrosit", "Pozitif olabilir", "+"],
      ["Lökosit silendiri", "Böbrek tutulumunu gösterir", "+"]
    ],
    goruntu: [
      ["Böbrek ultrasonu", "Hidronefroz, taş, apse"],
      ["Kontrastlı BT", "Kama şeklinde hipodens alanlar; yanıtsız olguda apse"]
    ],
    diger: [["Kostovertebral açı hassasiyeti", "Pozitif"]]
  },
  gorsel: ["acute pyelonephritis CT", "pyelonephritis histology", "pyelonephritis ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Antibiyotik gerektiren ciddi enfeksiyon", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca iyileşme döneminde destek", "D", ""],
      ["Choreito", "Japonya'da tekrarlayan sistit belirtilerinde", "C", "Piyelonefrit tedavisinde yeri yok"]
    ],
    isvec: [
      ["Lingon / tranbär (kızılcık)", "Tekrarlayan sistiti önlemede", "A", "Cochrane 2023: önlemede fayda; böbrek enfeksiyonunu tedavi etmez; varfarinle dikkat"]
    ],
    ortaAsya: [
      ["Bol sıvı ve ılık tutma", "İyileşme döneminde", "D", "Ateş, kusma, yan ağrısında acilen doktora başvurun"]
    ],
    lokman: [
      ["Mısır püskülü / maydanoz çayı", "Halk arasında idrar söktürücü", "D", "Antibiyotik tedavisini geciktirmemeli"]
    ]
  }
},
"Kronik böbrek hastalığı": {
  en: "Chronic kidney disease",
  mesh: "Renal Insufficiency, Chronic",
  ozet: "Tansiyon ve şeker kontrolü, ACE inhibitörü/ARB ve SGLT2 inhibitörleri ilerlemeyi yavaşlatan temel tedavilerdir (KDIGO 2024). Diyabetik böbrek hastalığında finerenon ve GLP-1 agonisti ek koruma sağlar. Anemi, kemik-mineral bozukluğu, asidoz ve hiperkalemi tedavi edilir; NSAİİ gibi böbreğe zararlı ilaçlardan kaçınılır, ileri evrede diyaliz veya nakil planlanır.",
  ilac: [
    ["Ramipril / Enalapril", "ACE inhibitörü", "Proteinüride 1. basamak", "R"],
    ["Losartan / Valsartan", "ARB", "ACE inhibitörü alternatifi", "R"],
    ["Dapagliflozin / Empagliflozin", "SGLT2 inhibitörü", "Diyabetli ve diyabetsiz KBH'de", "R"],
    ["Finerenon", "Non-steroid mineralokortikoid reseptör antagonisti", "Diyabetik KBH'de", "R"],
    ["Semaglutid", "GLP-1 reseptör agonisti", "Tip 2 diyabet ve KBH'de", "R"],
    ["Atorvastatin", "Statin", "Kardiyovasküler risk", "R"],
    ["Eritropoetin / Darbepoetin", "Eritropoez uyarıcı ajan", "Böbrek anemisinde", "H"],
    ["Sevelamer / Kalsiyum asetat", "Fosfat bağlayıcı", "Yüksek fosforda", "R"],
    ["Sodyum bikarbonat", "Alkali", "Metabolik asidozda", "R"],
    ["Furosemid", "Kıvrım diüretiği", "Ödem ve sıvı yüklenmesinde", "R"]
  ],
  yeni: [
    ["Semaglutid", "Onaylı", "FLOW çalışmasında (2024) diyabetik KBH'de böbrek olaylarını azalttı."],
    ["HIF-PH inhibitörleri (daprodustat, roksadustat)", "Onaylı", "Bazı ülkelerde oral böbrek anemisi tedavisi."],
    ["Patiromer / Sodyum zirkonyum siklosilikat", "Onaylı", "Hiperkalemiyi kontrol ederek koruyucu ilaçların sürdürülmesini sağlar."],
    ["Sparsentan / Atrasentan", "Onaylı", "IgA nefropatisinde proteinüriyi azaltır."],
    ["Domuz böbreği ksenotransplantasyonu", "Deneysel", "İlk insan uygulamaları yapıldı; deneysel aşamada."]
  ],
  tetkik: {
    kan: [
      ["kreatinin", "Yüksek", "↑"],
      ["egfr", "Düşük (evreleme)", "↓"],
      ["ure", "Yüksek", "↑"],
      ["k", "Yüksek olabilir", "↑"],
      ["hb", "Düşük (böbrek anemisi)", "↓"],
      ["ca", "Düşük olabilir", "↓"],
      ["Fosfor", "Yüksek olabilir", "↑"],
      ["Parathormon (PTH)", "Yüksek olabilir", "↑"],
      ["Bikarbonat", "Düşük (asidoz)", "↓"]
    ],
    idrar: [
      ["i_protein", "Pozitif olabilir", "+"],
      ["Albümin/kreatinin oranı", "Yüksek (evreleme)", "↑"],
      ["i_eritrosit", "Glomerülonefritte pozitif", "~"]
    ],
    goruntu: [["Böbrek ultrasonu", "Küçük, ekojenik böbrekler, korteks incelmesi; polikistik böbrek"]],
    diger: [["Böbrek biyopsisi", "Neden belirsizse"]]
  },
  gorsel: ["chronic kidney disease ultrasound", "glomerulosclerosis histology", "polycystic kidney ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Saireito", "Japonya'da bazı böbrek hastalıklarında küçük çalışmalar", "C", "Meyan içerir: potasyum ve tansiyon"],
      ["Aristolochia içeren ürünler", "UYARI: kullanılmamalı", "D", "Aristolochia böbrek yetmezliği ve kansere yol açar"]
    ],
    isvec: [
      ["Björklöv (huş yaprağı) çayı", "Halk tıbbında idrar söktürücü", "D", "KBH'de sıvı/elektrolit dengesini bozabilir; doktora danışın"],
      ["Bastu", "Rahatlama", "D", "İleri KBH ve diyalizde sıvı kaybı ve tansiyon düşmesi riski"]
    ],
    ortaAsya: [
      ["Meyan kökü", "UYARI", "D", "Potasyumu düşürür, sıvı tutar, tansiyonu yükseltir; KBH'de kaçının"],
      ["Şubat (deve sütü)", "Halk arasında güç verici", "D", "Potasyum ve fosfor içeriği; diyetisyene danışın"]
    ],
    lokman: [
      ["Isırgan, mısır püskülü", "Halk arasında böbrek için", "D", "Potasyum ve diüretik etki; doktora danışmadan kullanmayın"],
      ["Yıldız meyvesi (karambola)", "UYARI", "D", "Böbrek hastalarında nörotoksik, ölümcül olabilir"]
    ]
  }
},
"İdrar kaçırma (Stres / Sıkışma tipi)": {
  en: "Urinary incontinence",
  mesh: "Urinary Incontinence",
  ozet: "Stres tipinde denetimli pelvik taban kas egzersizi (Cochrane'de güçlü kanıt) ilk basamaktır; yanıtsızlıkta orta üretral bant veya kolposüspansiyon gibi cerrahiler yapılır. Sıkışma tipinde mesane eğitimi, sıvı ve kafein düzenlemesi, ardından beta-3 agonist veya antimuskarinik kullanılır. Dirençli olguda mesaneye botulinum toksini veya sinir stimülasyonu uygulanır.",
  ilac: [
    ["Mirabegron", "Beta-3 adrenerjik agonist", "Sıkışma tipi 1. basamak ilaç (yaşlıda tercih)", "R"],
    ["Vibegron", "Beta-3 adrenerjik agonist", "Sıkışma tipi", "R"],
    ["Solifenasin / Fesoterodin / Tolterodin", "Antimuskarinik", "Sıkışma tipi", "R"],
    ["Trospiyum", "Antimuskarinik", "Beyne geçişi az", "R"],
    ["Oksibutinin", "Antimuskarinik", "Yaşlıda bilişsel yan etki riski", "R"],
    ["Vajinal östrojen", "Lokal hormon", "Menopozda", "R"],
    ["Duloksetin", "SNRI", "Stres tipinde bazı ülkelerde, ikinci planda", "R"],
    ["OnabotulinumtoksinA (mesane içi)", "Nörotoksin", "Dirençli sıkışma tipi", "H"],
    ["Desmopressin", "Vazopressin analoğu", "Gece idrarı baskınsa; hiponatremi riski", "R"]
  ],
  yeni: [
    ["Vibegron", "Onaylı", "ABD'de 2020'de onaylanan beta-3 agonist."],
    ["İmplante tibial sinir stimülatörleri", "Onaylı", "Sıkışma tipinde yeni implant seçenekleri."],
    ["Sakral nöromodülasyon", "Onaylı", "Dirençli aşırı aktif mesanede etkili."],
    ["Vajinal lazer", "Araştırma", "Kanıt yetersiz; FDA bu amaçla pazarlamaya uyarı yaptı."],
    ["Otolog kas hücresi enjeksiyonu", "Deneysel", "Stres tipinde sfinkter onarımı için çalışmalar sürüyor."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabet poliüri nedeni olabilir", "~"],
      ["kreatinin", "Böbrek fonksiyonu", "~"]
    ],
    idrar: [
      ["i_lokosit", "Enfeksiyon dışlanır", "~"],
      ["i_nitrit", "Genellikle negatif", "-"],
      ["i_glukoz", "Diyabet dışlanır", "~"],
      ["i_eritrosit", "Hematüri varsa ileri inceleme", "~"]
    ],
    goruntu: [
      ["Mesane ultrasonu", "İşeme sonrası rezidü idrar"],
      ["Pelvik taban ultrasonu", "Mesane boynu hipermobilitesi"]
    ],
    diger: [
      ["Mesane günlüğü", "Sıklık, hacim, kaçırma epizotları"],
      ["Öksürük stres testi", "Stres tipinde öksürükle kaçırma"],
      ["Ürodinami", "Cerrahi öncesi veya karışık tipte"]
    ]
  },
  gorsel: ["pelvic floor muscles anatomy", "stress urinary incontinence", "urodynamics"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshajinkigan", "Aşırı aktif mesanede küçük çalışmalar", "B", "Aconitum içerir"],
      ["Hachimijiogan", "Yaşlılıkta sık idrarda", "C", "Aconitum içerir"]
    ],
    isvec: [
      ["Bäckenbottenträning (pelvik taban egzersizi)", "İskandinav fizyoterapi geleneği", "A", ""],
      ["Tät (İsveç'te geliştirilen egzersiz uygulaması)", "RKÇ'de stres tipi kaçırmada iyileşme", "A", ""]
    ],
    ortaAsya: [
      ["Kabak çekirdeği özütü", "Aşırı aktif mesanede küçük çalışmalar", "C", ""],
      ["İbn Sina: ılık oturma banyosu", "Mesane rahatsızlıklarında", "D", ""]
    ],
    lokman: [
      ["Kabak çekirdeği", "Mesane için", "C", ""],
      ["Isırgan, mısır püskülü", "UYARI: idrar söktürücüdür", "D", "Sıkışma ve kaçırmayı artırabilir"]
    ]
  }
},
"Erektil disfonksiyon (Sertleşme sorunu)": {
  en: "Erectile dysfunction",
  mesh: "Erectile Dysfunction",
  ozet: "Diyabet, hipertansiyon, sigara ve obezite gibi risk faktörleri düzeltilmelidir; ED kalp hastalığının erken işareti olabilir. İlk basamak PDE5 inhibitörleridir; nitrat kullananlarda kesinlikle kontrendikedir. Yanıtsızlıkta intrakavernöz alprostadil, vakum cihazı veya penil protez; düşük testosteronda yerine koyma tedavisi uygulanır.",
  ilac: [
    ["Sildenafil", "PDE5 inhibitörü", "1. basamak; nitratla birlikte kullanılmaz", "R"],
    ["Tadalafil", "PDE5 inhibitörü", "1. basamak; uzun etkili", "R"],
    ["Vardenafil", "PDE5 inhibitörü", "1. basamak", "R"],
    ["Avanafil", "PDE5 inhibitörü", "1. basamak; hızlı başlangıç", "R"],
    ["Alprostadil (intrakavernöz/intraüretral)", "Prostaglandin E1", "2. basamak", "R"],
    ["Papaverin + fentolamin (+ alprostadil)", "Vazoaktif enjeksiyon karışımı", "Uzman kontrolünde", "H"],
    ["Testosteron", "Androjen", "Hipogonadizm doğrulanmışsa", "R"]
  ],
  yeni: [
    ["Topikal gliseril trinitrat jel", "Onaylı", "2023'te bazı ülkelerde reçetesiz onay aldı; etkisi PDE5i'den zayıf."],
    ["Düşük yoğunluklu şok dalga tedavisi", "Araştırma", "Meta-analizlerde vaskülojenik ED'de mütevazı iyileşme."],
    ["Trombositten zengin plazma enjeksiyonu", "Araştırma", "Küçük RKÇ'ler; kanıt yetersiz."],
    ["Kök hücre tedavisi", "Deneysel", "Erken faz çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["testosteron", "Sabah ölçümü; düşük olabilir", "~"],
      ["glukoz", "Diyabet taraması", "~"],
      ["hba1c", "Diyabet taraması", "~"],
      ["ldl", "Kardiyovasküler risk", "~"],
      ["prolaktin", "Düşük testosteronda bakılır", "~"],
      ["tsh", "Tiroid hastalığı dışlanır", "~"]
    ],
    idrar: [["i_glukoz", "Kontrolsüz diyabette pozitif", "~"]],
    goruntu: [["Penil Doppler ultrason", "Arteriyel yetmezlik veya venöz kaçak"]],
    diger: [
      ["IIEF-5 skoru", "Şiddet değerlendirmesi"],
      ["Kardiyovasküler risk değerlendirmesi / EKG", "Gizli kalp hastalığı"]
    ]
  },
  gorsel: ["penile doppler ultrasound", "corpus cavernosum histology", "penis anatomy cross section"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kırmızı ginseng (Kōjin)", "Küçük RKÇ'lerde ereksiyon skorlarında iyileşme", "B", "Varfarin ile etkileşim; uykusuzluk yapabilir"],
      ["Hochuekkito", "Yorgunluk ve düşük enerjide", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Fysisk aktivitet (egzersiz)", "Meta-analizlerde ED'de iyileşme", "A", ""],
      ["Rosenrot (Rhodiola)", "Stres ve yorgunlukta", "C", ""]
    ],
    ortaAsya: [
      ["Mumiyo", "Halk tıbbında güç verici", "D", "Saflığı belirsiz; ağır metal riski"],
      ["Çakşır kökü (Ferula)", "Anadolu ve Orta Asya'da afrodizyak", "C", "Kalitesi değişken; yan etkiler bilinmiyor"]
    ],
    lokman: [
      ["Kuvvet macunları", "UYARI", "D", "Piyasadakilerde gizli sildenafil/tadalafil bulunabilir; nitratla ölümcül tansiyon düşmesi"],
      ["Keçiboynuzu", "Halk arasında güç verici", "D", ""]
    ]
  }
},
"Endometriozis": {
  en: "Endometriosis",
  mesh: "Endometriosis",
  ozet: "ESHRE 2022 kılavuzuna göre ağrıda ilk basamak NSAİİ ve hormonal baskılamadır (kombine OKS, dienogest gibi progestinler, LNG-RİA). İkinci basamakta GnRH agonist veya oral GnRH antagonist kombinasyonları kullanılır. Endometrioma, derin endometriozis veya infertilitede laparoskopik cerrahi planlanır; tanı için laparoskopi artık zorunlu değildir.",
  ilac: [
    ["İbuprofen / Naproksen", "NSAİİ", "Ağrıda 1. basamak", "OTC"],
    ["Dienogest", "Progestin", "1. basamak hormonal tedavi", "R"],
    ["Etinilestradiol + progestin", "Kombine oral kontraseptif", "1. basamak hormonal tedavi", "R"],
    ["Levonorgestrel rahim içi araç", "Progestin (lokal)", "Uzun süreli baskılama", "R"],
    ["Noretisteron asetat", "Progestin", "Alternatif", "R"],
    ["Relugoliks + estradiol + noretisteron", "Oral GnRH antagonist kombinasyonu", "2. basamak", "R"],
    ["Elagoliks", "Oral GnRH antagonisti", "2. basamak", "R"],
    ["Löprolid", "GnRH agonisti (add-back ile)", "2. basamak", "R"],
    ["Letrozol", "Aromataz inhibitörü", "Dirençli olguda uzman kontrolünde", "R"]
  ],
  yeni: [
    ["Relugoliks kombinasyon tedavisi", "Onaylı", "SPIRIT çalışmalarında ağrıda belirgin azalma; ABD ve AB'de onaylı."],
    ["Linzagoliks", "Araştırma", "Endometriozis ağrısında faz 3 sonuçları olumlu; AB'de miyomda onaylı."],
    ["Tükürük mikroRNA testi", "Araştırma", "Ameliyatsız tanı için geliştiriliyor; doğrulama çalışmaları sürüyor."],
    ["Laparoskopi olmadan klinik tanı ve tedavi", "Onaylı", "ESHRE 2022: görüntüleme ve klinik bulgu ile tedaviye başlanabilir."]
  ],
  tetkik: {
    kan: [
      ["CA-125", "Yükselebilir (özgül değil)", "↑"],
      ["hb", "Ağır adet kanamasında düşebilir", "~"],
      ["bhcg", "Gebelik dışlanır", "-"]
    ],
    idrar: [["i_eritrosit", "Mesane tutulumunda adet döneminde pozitif olabilir", "~"]],
    goruntu: [
      ["Transvajinal ultrason", "Endometrioma: buzlu cam görünümlü homojen kist"],
      ["Pelvik MR", "Derin infiltratif endometriozis ve bağırsak/mesane tutulumu"]
    ],
    diger: [["Laparoskopi", "Lezyonların doğrudan görülmesi ve biyopsi"]]
  },
  gorsel: ["endometrioma ultrasound", "endometriosis laparoscopy", "endometriosis histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Tokishakuyakusan", "Adet ağrısında Japonya'da yaygın", "B", ""],
      ["Keishibukuryogan", "Pelvik ağrı ve adet sorunlarında", "C", ""],
      ["Shakuyakukanzoto", "Adet krampında", "B", "Meyan: potasyum düşer, tansiyon yükselir"]
    ],
    isvec: [
      ["Värme (sıcak su torbası/ısı yastığı)", "Dismenorede RKÇ'lerde ağrıda azalma", "B", "Yanık riskine dikkat"],
      ["Kamomill (papatya) çayı", "Kramp ve gevşeme", "C", "Papatyagiller alerjisi"]
    ],
    ortaAsya: [
      ["Zencefil", "Dismenorede küçük RKÇ'lerde NSAİİ'ye yakın etki", "B", "Kan sulandırıcılarla dikkat"],
      ["Pelin", "UYARI: halk arasında adet söktürücü", "D", "Gebelikte düşük riski; tuyon içerir, nörotoksik olabilir"]
    ],
    lokman: [
      ["Rezene", "Adet ağrısında küçük RKÇ'ler", "B", "Östrojenik etki; hormon duyarlı hastalıkta dikkat"],
      ["Zerdeçal", "Antiinflamatuvar destek", "C", "Kan sulandırıcılarla kanama riski"]
    ]
  }
},
"Premenstrüel sendrom (PMS)": {
  en: "Premenstrual syndrome",
  mesh: "Premenstrual Syndrome",
  ozet: "Hafif belirtide düzenli egzersiz, uyku, kafein/tuz azaltma ve kalsiyum desteği önerilir. Orta-ağır PMS ve premenstrüel disforik bozuklukta SSRI'lar (sürekli ya da yalnız luteal fazda) ilk basamaktır; drospirenon içeren OKS ikinci seçenektir. BDT de etkilidir; ağır dirençli olguda GnRH agonisti düşünülür.",
  ilac: [
    ["Fluoksetin / Sertralin / Essitalopram / Paroksetin", "SSRI antidepresan", "Orta-ağır PMS ve PMDB'de 1. basamak", "R"],
    ["Drospirenon + etinilestradiol", "Kombine oral kontraseptif", "2. seçenek", "R"],
    ["Kalsiyum karbonat", "Mineral takviyesi", "Hafif belirtide destek", "OTC"],
    ["Hayıt (Vitex agnus-castus) özütü", "Bitkisel ilaç", "Hafif-orta belirtide", "OTC"],
    ["İbuprofen / Naproksen", "NSAİİ", "Ağrı ve kramplarda", "OTC"],
    ["Spironolakton", "Diüretik / antiandrojen", "Şişkinlik ve ödemde", "R"],
    ["GnRH agonisti", "Hormon baskılayıcı", "Ağır, dirençli olguda uzman kontrolünde", "H"]
  ],
  yeni: [
    ["Sepranolon (izoallopregnanolon)", "Araştırma", "İsveç kaynaklı GABA-A modülatörü; PMDB'de faz 2 çalışmalar."],
    ["Ulipristal asetat", "Araştırma", "İsveç'te yapılan RKÇ'de PMDB belirtilerinde azalma gösterdi."],
    ["İnternet tabanlı BDT", "Araştırma", "RKÇ'lerde belirti ve işlevsellikte iyileşme."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Tiroid hastalığı dışlanır", "~"],
      ["hb", "Anemi dışlanır", "~"],
      ["ferritin", "Demir eksikliği yorgunluğu dışlanır", "~"],
      ["Estradiol / progesteron", "Tanı koydurmaz; genellikle normal", "~"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez"]],
    diger: [["Prospektif belirti günlüğü (en az 2 döngü)", "Luteal fazda belirti, adetle rahatlama"]]
  },
  gorsel: ["menstrual cycle hormones", "premenstrual syndrome"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kamishoyosan", "Japonya'da PMS ve sinirlilikte yaygın", "B", ""],
      ["Tokishakuyakusan", "Ödem ve adet ağrısında", "C", ""],
      ["Yokukansan", "İrritabilitede", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Mönkspeppar (hayıt, Vitex)", "Meta-analizlerde PMS belirtilerinde azalma", "B", "Hormonal ilaçlar ve dopaminerjik ilaçlarla etkileşebilir"],
      ["Johannesört (sarı kantaron)", "UYARI", "D", "Doğum kontrol hapının etkisini azaltır; SSRI ile serotonin sendromu"]
    ],
    ortaAsya: [
      ["Safran", "Küçük RKÇ'lerde PMS belirtilerinde azalma", "B", "Yüksek miktar gebelikte sakıncalı"],
      ["Çörek otu", "Halk arasında", "C", ""]
    ],
    lokman: [
      ["Melisa ve ıhlamur çayı", "Gerginlik ve uykusuzlukta", "C", "Sedatiflerle uyku hali"],
      ["Hayıt meyvesi", "Göğüs hassasiyeti ve gerginlikte", "B", "Gebelikte ve hormonal tedavide kullanılmaz"]
    ]
  }
},
"Rahim miyomu": {
  en: "Uterine leiomyoma",
  mesh: "Leiomyoma",
  ozet: "Belirtisiz miyomlar izlenir. Ağır adet kanamasında traneksamik asit, NSAİİ, LNG-RİA ve hormonal tedaviler; ameliyat öncesi küçültme veya menopoza köprü için GnRH agonist/antagonistleri kullanılır. Kesin tedavi seçenekleri miyomektomi (doğurganlık korunarak), uterin arter embolizasyonu, radyofrekans ablasyon ve histerektomidir.",
  ilac: [
    ["Traneksamik asit", "Antifibrinolitik", "Ağır kanamada 1. basamak", "R"],
    ["İbuprofen / Naproksen", "NSAİİ", "Ağrı ve kanamada", "OTC"],
    ["Levonorgestrel rahim içi araç", "Progestin (lokal)", "Kanamada; kaviteyi bozmayan miyomda", "R"],
    ["Etinilestradiol + progestin", "Kombine oral kontraseptif", "Kanama kontrolü", "R"],
    ["Relugoliks + estradiol + noretisteron", "Oral GnRH antagonist kombinasyonu", "Uzun süreli medikal tedavi", "R"],
    ["Linzagoliks", "Oral GnRH antagonisti", "Medikal tedavi (bazı ülkelerde)", "R"],
    ["Löprolid", "GnRH agonisti", "Ameliyat öncesi küçültme", "R"],
    ["Demir preparatları", "Demir", "Eşlik eden anemide", "OTC"],
    ["Ulipristal asetat", "Seçici progesteron reseptör modülatörü", "Karaciğer hasarı riski nedeniyle kısıtlı", "R"]
  ],
  yeni: [
    ["Relugoliks kombinasyonu", "Onaylı", "LIBERTY çalışmalarında kanamayı belirgin azalttı."],
    ["Linzagoliks", "Onaylı", "AB'de 2022'de onaylandı; add-back ile veya olmadan kullanılabilir."],
    ["Radyofrekans ablasyon (laparoskopik/transservikal)", "Onaylı", "Rahmi koruyan minimal invaziv yöntem."],
    ["MR eşliğinde odaklanmış ultrason", "Onaylı", "Kesisiz; seçilmiş hastalarda."],
    ["D vitamini", "Araştırma", "Gözlemsel ve küçük çalışmalarda miyom büyümesini yavaşlatabilir."]
  ],
  tetkik: {
    kan: [
      ["hb", "Ağır kanamada düşük", "↓"],
      ["ferritin", "Demir eksikliğinde düşük", "↓"],
      ["mcv", "Demir eksikliğinde düşük", "↓"],
      ["bhcg", "Gebelik dışlanır", "-"]
    ],
    idrar: [],
    goruntu: [
      ["Transvajinal / pelvik ultrason", "İyi sınırlı, hipoekoik solid kitle"],
      ["Pelvik MR", "Sayı, yerleşim; hızlı büyümede sarkom ayrımı"]
    ],
    diger: [
      ["Histeroskopi", "Submukozal miyom"],
      ["Endometrial biyopsi", "Anormal kanamada, özellikle 45 yaş üstü"]
    ]
  },
  gorsel: ["uterine fibroid ultrasound", "uterine leiomyoma MRI", "uterine leiomyoma gross pathology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishibukuryogan", "Japonya'da miyom belirtilerinde", "C", "Kanamayı artırabilir; gebelikte dikkat"],
      ["Tokishakuyakusan", "Adet ağrısı ve halsizlikte", "C", ""]
    ],
    isvec: [
      ["Järnrik kost (demirden zengin besinler)", "Kanamaya bağlı kansızlıkta", "C", ""],
      ["Kamomill çayı", "Kramp ve gevşeme", "D", ""]
    ],
    ortaAsya: [
      ["Yeşil çay (EGCG)", "Küçük RKÇ'de miyom hacminde azalma", "B", "Yüksek doz özüt karaciğere zarar verebilir"],
      ["Pelin", "UYARI: halk arasında", "D", "Gebelikte düşük riski; nörotoksik olabilir"]
    ],
    lokman: [
      ["Zerdeçal", "Antiinflamatuvar destek", "C", "Kan sulandırıcılarla kanama riski"],
      ["Hacamat", "UYARI", "D", "Kanamaya bağlı anemide kan kaybını artırır"]
    ]
  }
},
"Meme ağrısı / Fibrokistik meme – kitle uyarısı": {
  en: "Mastalgia and fibrocystic breast changes",
  mesh: "Fibrocystic Breast Disease",
  ozet: "Döngüsel meme ağrısı çoğunlukla iyi huyludur; uygun destekleyici sutyen, topikal NSAİİ ve güvence ilk basamaktır. Ağır ve dirençli olguda tamoksifen veya danazol uzman kontrolünde kısa süre kullanılabilir. Her yeni kitle, cilt çekintisi, meme başı akıntısı veya tek taraflı kalıcı ağrı ultrason/mamografi ve gerekirse biyopsi ile değerlendirilmelidir.",
  ilac: [
    ["Diklofenak jel", "Topikal NSAİİ", "1. basamak", "OTC"],
    ["İbuprofen", "NSAİİ", "Ağrıda", "OTC"],
    ["Parasetamol", "Analjezik", "Ağrıda", "OTC"],
    ["Tamoksifen", "SERM", "Ağır dirençli ağrıda uzman kontrolünde", "R"],
    ["Danazol", "Androjen türevi", "Nadiren; yan etkileri fazla", "R"],
    ["Bromokriptin", "Dopamin agonisti", "Artık nadiren kullanılır", "R"]
  ],
  yeni: [
    ["Hayıt (Vitex) özütü", "Araştırma", "Küçük RKÇ'lerde döngüsel meme ağrısında azalma."],
    ["Topikal 4-hidroksitamoksifen jel", "Araştırma", "Sistemik yan etki olmadan meme dokusunda etki amaçlanıyor."],
    ["Yapay zekâ destekli mamografi okuması", "Onaylı", "Kitle ve kanser saptamada radyoloğa destek olarak onaylı sistemler var."]
  ],
  tetkik: {
    kan: [
      ["bhcg", "Gebelik dışlanır", "-"],
      ["prolaktin", "Meme başı akıntısında bakılır", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Meme ultrasonu", "Basit kist (anekoik), fibroadenom; 40 yaş altında ilk tetkik"],
      ["Mamografi", "40 yaş üstünde; BI-RADS sınıflaması"]
    ],
    diger: [
      ["İğne biyopsisi", "Şüpheli kitlede kesin tanı"],
      ["Klinik meme muayenesi", "Kitle, cilt değişikliği, lenf nodu"]
    ]
  },
  gorsel: ["breast cyst ultrasound", "fibrocystic breast histology", "fibroadenoma ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kamishoyosan", "Adet öncesi göğüs gerginliğinde", "C", ""],
      ["Keishibukuryogan", "Döngüsel şikayetlerde", "C", ""]
    ],
    isvec: [
      ["Nattljusolja (çuha çiçeği yağı)", "Yaygın kullanılır; RKÇ'lerde plasebodan farkı gösterilmedi", "B", "Kan sulandırıcılarla dikkat"],
      ["Kallt omslag (soğuk kompres)", "Ağrılı dönemde", "D", ""]
    ],
    ortaAsya: [
      ["Keten tohumu", "Küçük RKÇ'de döngüsel ağrıda azalma", "B", "Bol su ile tüketilmeli"],
      ["Lahana yaprağı kompresi", "Halk arasında meme ağrısında", "D", ""]
    ],
    lokman: [
      ["Hayıt meyvesi", "Döngüsel meme ağrısında", "B", "Gebelikte ve hormonal tedavide kullanılmaz"],
      ["Bitkisel yöntemlerle bekleme", "UYARI", "D", "Ele gelen kitlede zaman kaybetmeden görüntüleme yapılmalı"]
    ]
  }
},
"Bakteriyel vajinozis": {
  en: "Bacterial vaginosis",
  mesh: "Vaginosis, Bacterial",
  ozet: "Belirtili kadınlarda ve belirtili gebelerde oral veya vajinal metronidazol ya da vajinal klindamisin ilk basamaktır. Tekrarlar sıktır; 2025'te yayımlanan bir RKÇ erkek partnerin de tedavi edilmesinin tekrarı azalttığını gösterdi. Vajinal duş yapmamak ve sigarayı bırakmak riski azaltır.",
  ilac: [
    ["Metronidazol (oral)", "Nitroimidazol antibiyotik", "1. basamak; alkolle kullanılmaz", "R"],
    ["Metronidazol vajinal jel", "Nitroimidazol antibiyotik", "1. basamak", "R"],
    ["Klindamisin vajinal krem", "Linkozamid antibiyotik", "1. basamak alternatif; prezervatifi zayıflatabilir", "R"],
    ["Tinidazol", "Nitroimidazol antibiyotik", "Alternatif", "R"],
    ["Seknidazol (oral granül)", "Nitroimidazol antibiyotik", "Alternatif", "R"],
    ["Borik asit vajinal ovül", "Antiseptik", "Tekrarlayan olguda uzman önerisiyle; ağızdan zehirlidir", "R"],
    ["Laktobasil probiyotikler", "Probiyotik", "Destek; kanıt sınırlı", "OTC"]
  ],
  yeni: [
    ["Erkek partnerin eş zamanlı tedavisi", "Araştırma", "2025 NEJM RKÇ'sinde tekrarı belirgin azalttı; kılavuzlara girmesi bekleniyor."],
    ["Lactobacillus crispatus vajinal ürünü", "Araştırma", "Faz 2b'de metronidazol sonrası tekrarı azalttı."],
    ["Astodrimer jel", "Onaylı", "AB ve Avustralya'da tedavi ve tekrar önlemede onaylı."],
    ["Vajinal mikrobiyota nakli", "Deneysel", "Dirençli olgularda küçük ön çalışmalar."]
  ],
  tetkik: {
    kan: [["Kan testleri", "Genellikle gerekmez", "~"]],
    idrar: [["i_lokosit", "Genellikle belirgin değil", "~"]],
    goruntu: [["Görüntüleme", "Gerekmez"]],
    diger: [
      ["Vajinal pH", "4,5'in üzerinde"],
      ["Amin (whiff) testi", "KOH ile balık kokusu: pozitif"],
      ["Gram boyama (Nugent skoru)", "7 ve üzeri"],
      ["Mikroskopi", "İpucu (clue) hücreleri"]
    ]
  },
  gorsel: ["clue cells microscopy", "bacterial vaginosis gram stain", "Gardnerella vaginalis"],
  derm: false,
  gelenek: {
    kampo: [
      ["Ryutanshakanto", "Genital akıntı ve yanmada", "C", "UYARI: Aristolochia karışmış ürünler böbreğe zarar verir"]
    ],
    isvec: [
      ["Mjölksyrabakterier (laktobasil ürünleri)", "Vajinal floranın desteklenmesi", "B", "Tedavinin yerine geçmez"],
      ["Vajinal duştan kaçınma", "Doğal florayı korur", "C", ""]
    ],
    ortaAsya: [
      ["Fermente süt ürünleri (kımız, katık)", "Halk arasında flora desteği", "D", ""],
      ["Çörek otu", "Halk arasında antimikrobiyal", "C", ""]
    ],
    lokman: [
      ["Sarımsak (oral)", "Küçük RKÇ'de belirtilerde azalma", "B", "Kan sulandırıcılarla kanama riski"],
      ["Vajinaya yoğurt, sirke veya bitki uygulama", "UYARI", "D", "Kanıt yok; tahriş ve enfeksiyonu kötüleştirebilir"]
    ]
  }
},
"Rozasea (Gül hastalığı)": {
  en: "Rosacea",
  mesh: "Rosacea",
  ozet: "Tetikleyicilerden kaçınma (güneş, sıcak, alkol, acı baharat) ve günlük güneş koruyucu temeldir. Papülopüstüler tipte topikal ivermektin, metronidazol veya azelaik asit; yaygın olguda düşük doz doksisiklin kullanılır. Kalıcı kızarıklıkta brimonidin veya oksimetazolin, damar genişlemesinde lazer/IPL etkilidir; dirençli olguda izotretinoin uzman kontrolünde verilir.",
  ilac: [
    ["İvermektin krem", "Antiparaziter / antiinflamatuvar", "Papülopüstüler tipte 1. basamak", "R"],
    ["Metronidazol jel/krem", "Nitroimidazol", "Papülopüstüler tipte", "R"],
    ["Azelaik asit", "Dikarboksilik asit", "Papülopüstüler tipte", "R"],
    ["Doksisiklin (modifiye salımlı)", "Tetrasiklin", "Orta-ağır olguda oral", "R"],
    ["Minosiklin köpük", "Tetrasiklin (topikal)", "Papülopüstüler tipte", "R"],
    ["Brimonidin jel", "Alfa-2 agonisti", "Kalıcı yüz kızarıklığında", "R"],
    ["Oksimetazolin krem", "Alfa-1A agonisti", "Kalıcı yüz kızarıklığında", "R"],
    ["Ensapsüle benzoil peroksit", "Antimikrobiyal", "Papülopüstüler tipte", "R"],
    ["İzotretinoin", "Retinoid", "Dirençli olguda; gebelikte kesin kontrendike", "R"]
  ],
  yeni: [
    ["Ensapsüle benzoil peroksit", "Onaylı", "ABD'de 2022'de rozasea için onaylandı; tahrişi azaltan formül."],
    ["Minosiklin köpük", "Onaylı", "ABD'de 2020'de onaylandı."],
    ["Lotilaner göz damlası", "Onaylı", "Demodex blefaritinde onaylı; oküler rozasea ile örtüşür."],
    ["İntradermal botulinum toksini", "Araştırma", "Küçük çalışmalarda kızarıklıkta azalma."]
  ],
  tetkik: {
    kan: [
      ["Kan testleri", "Genellikle gerekmez", "~"],
      ["ana", "Lupus ayrımı gerekirse", "~"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Gerekmez"]],
    diger: [
      ["Dermatoskopi", "Poligonal damar ağı"],
      ["Demodex mikroskopisi", "Artmış akar yoğunluğu"],
      ["Göz muayenesi", "Oküler rozasea: blefarit, kuru göz"]
    ]
  },
  gorsel: ["rosacea face", "papulopustular rosacea", "rhinophyma"],
  derm: true,
  gelenek: {
    kampo: [
      ["Keishibukuryogan", "Yüz kızarıklığı ve sıcak basmasında", "C", ""],
      ["Orengedokuto", "Kızarıklık ve sıcaklık hissinde", "C", "Uzun kullanımda karaciğer enzimlerinde yükselme bildirilmiştir"]
    ],
    isvec: [
      ["Kallt omslag (soğuk kompres)", "Ateş basmasında", "D", ""],
      ["Havre (yulaf) bazlı kremler", "Hassas cildi yatıştırır", "C", ""]
    ],
    ortaAsya: [
      ["Yeşil çay (topikal)", "Küçük çalışmalarda kızarıklıkta azalma", "B", ""],
      ["Meyan kökü özütü (topikal licochalcone)", "Kızarıklık giderici kremlerde", "B", "Haricen; içten kullanım tansiyonu yükseltir"]
    ],
    lokman: [
      ["Soğutulmuş papatya kompresi", "Yatıştırıcı", "C", "Papatyagiller alerjisi"],
      ["Sirke, limon, sıcak hamam", "UYARI", "D", "Tahriş eder ve kızarıklığı tetikler"]
    ]
  }
},
"Mantar enfeksiyonu (Tinea – saçkıran, ayak mantarı, tırnak mantarı)": {
  en: "Dermatophytosis (tinea)",
  mesh: "Tinea",
  ozet: "Sınırlı deri tutulumunda topikal azoller veya allilaminler (terbinafin) yeterlidir. Saç derisi mantarında (tinea capitis) ve yaygın tutulumda oral tedavi gerekir; tırnak mantarında en etkili ilaç oral terbinafindir, hafif olguda antifungal tırnak cilası kullanılır. Terbinafine dirençli Trichophyton indotineae suşları yayılmaktadır.",
  ilac: [
    ["Terbinafin krem", "Allilamin antifungal", "Deri tutulumunda 1. basamak", "OTC"],
    ["Klotrimazol / Mikonazol / Ketokonazol krem", "Azol antifungal", "Deri tutulumunda 1. basamak", "OTC"],
    ["Terbinafin (oral)", "Allilamin antifungal", "Tırnak ve saç derisi; karaciğer takibi", "R"],
    ["İtrakonazol (oral)", "Azol antifungal", "Alternatif; dirençli suşlarda", "R"],
    ["Griseofulvin", "Antifungal", "Çocukta tinea capitis", "R"],
    ["Amorolfin tırnak cilası", "Morfolin antifungal", "Hafif tırnak mantarı", "OTC"],
    ["Siklopiroks", "Antifungal", "Tırnak cilası/krem", "R"],
    ["Efinakonazol", "Triazol (topikal)", "Tırnak mantarı", "R"],
    ["Ketokonazol şampuan", "Azol antifungal", "Tinea capitis'te yardımcı", "OTC"]
  ],
  yeni: [
    ["Dirençli T. indotineae'de itrakonazol", "Araştırma", "Terbinafin direncinde tercih ediliyor; en uygun rejim araştırılıyor."],
    ["Efinakonazol / Tavaborol", "Onaylı", "Tırnağa iyi geçen yeni topikal ajanlar."],
    ["Lazer tedavisi", "Araştırma", "Tırnak mantarında kanıt sınırlı."],
    ["Fotodinamik tedavi", "Araştırma", "Küçük çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["alt", "Oral tedavi öncesi ve sırasında", "~"],
      ["ast", "Oral tedavi öncesi ve sırasında", "~"]
    ],
    idrar: [],
    goruntu: [["Wood lambası", "Bazı Microsporum türlerinde yeşil floresan; görüntüleme genellikle gerekmez"]],
    diger: [
      ["KOH preparatı", "Hifler görülür"],
      ["Mantar kültürü", "Etken türün belirlenmesi"],
      ["Tırnak PAS boyama", "Tırnakta mantar elemanları"]
    ]
  },
  gorsel: ["tinea corporis", "onychomycosis", "tinea capitis"],
  derm: true,
  gelenek: {
    kampo: [
      ["Hinokitiol (Japon servisi yağı)", "Laboratuvarda antifungal etki", "C", "Haricen"],
      ["Yomogi (Japon pelini) banyosu", "Halk arasında ayak banyosu", "D", ""]
    ],
    isvec: [
      ["Tjärtvål (katran sabunu)", "İsveç halk geleneğinde deri sorunlarında", "D", "Tahriş edebilir"],
      ["Ättika (sirke) ayak banyosu", "Halk arasında", "D", "Yara üzerinde tahriş"]
    ],
    ortaAsya: [
      ["Sarımsak (ajoen) haricen", "Küçük bir RKÇ'de ayak mantarında etkili", "B", "Ciltte yanık/tahriş yapabilir"],
      ["Pelin (haricen)", "Halk arasında", "C", ""]
    ],
    lokman: [
      ["Kekik yağı (karvakrol)", "Laboratuvarda güçlü antifungal", "C", "Seyreltilmeden sürülmez; tahriş eder"],
      ["Elma sirkesi", "Halk arasında", "D", "Kanıt yok; tahriş"]
    ]
  }
},
"Uyuz (Skabiyez)": {
  en: "Scabies",
  mesh: "Scabies",
  ozet: "Topikal permetrin ilk basamaktır; aynı evdeki tüm temaslılar belirtisi olmasa da aynı anda tedavi edilmeli, giysi ve çarşaflar sıcak suda yıkanmalı ya da kapalı torbada bekletilmelidir. Oral ivermektin kabuklu (Norveç) uyuz, kurum salgınları veya topikal tedavinin uygulanamadığı durumlarda kullanılır. Kaşıntı tedaviden sonra birkaç hafta sürebilir.",
  ilac: [
    ["Permetrin krem", "Piretroid", "1. basamak; tekrar uygulama gerekir", "R"],
    ["İvermektin (oral)", "Makrosiklik lakton", "Kabuklu uyuz, salgın, dirençli olgu", "R"],
    ["Benzil benzoat losyon", "Akarisit", "Alternatif", "R"],
    ["Kükürtlü merhem", "Akarisit", "Bebek ve gebede alternatif", "OTC"],
    ["Krotamiton", "Akarisit", "Alternatif; etkisi daha düşük", "R"],
    ["Malatiyon losyon", "Organofosfat", "Alternatif", "R"],
    ["Setirizin / Hidroksizin", "Antihistaminik", "Kaşıntıda", "OTC"],
    ["Topikal kortikosteroid", "Kortikosteroid", "Tedavi sonrası kaşıntıda", "R"]
  ],
  yeni: [
    ["Spinosad süspansiyon", "Onaylı", "ABD'de 2021'de uyuzda onaylandı."],
    ["Moksidektin", "Araştırma", "Uzun etkili oral ajan; faz 2/3 çalışmalar sürüyor."],
    ["Toplu ivermektin uygulaması", "Onaylı", "DSÖ'nün yüksek yaygınlıklı bölgeler için önerisi; yaygınlığı belirgin azalttı."]
  ],
  tetkik: {
    kan: [
      ["eozinofil", "Yükselebilir", "↑"],
      ["ige", "Bazen yüksek", "↑"]
    ],
    idrar: [],
    goruntu: [["Görüntüleme", "Gerekmez"]],
    diger: [
      ["Dermatoskopi", "Tünel ucunda deltakanat (jet uçağı) işareti"],
      ["Deri kazıntısı mikroskopisi", "Akar, yumurta veya dışkı"]
    ]
  },
  gorsel: ["scabies burrow", "Sarcoptes scabiei microscopy", "crusted scabies"],
  derm: true,
  gelenek: {
    kampo: [
      ["Shiunko (topikal merhem)", "Japonya'da kaşıntılı, tahriş olmuş deride", "D", "Uyuz akarını öldürmez; permetrinin yerine geçmez"]
    ],
    isvec: [
      ["Svavelsalva (kükürtlü merhem)", "Avrupa ve İsveç'te tarihsel uyuz tedavisi", "B", "Koku ve tahriş; birkaç gün uygulanır"],
      ["Çamaşırları sıcak yıkama, eşyaları torbada bekletme", "Yeniden bulaşmayı önler", "B", ""]
    ],
    ortaAsya: [
      ["Kükürtlü kaplıca ve çamur banyosu", "Halk arasında deri hastalıklarında", "D", "Tek başına yetersiz"],
      ["Katran", "Geleneksel deri merhemi", "D", "Tahriş edebilir"]
    ],
    lokman: [
      ["Kükürt ve zeytinyağı karışımı", "Halk arasında", "C", "Tahriş edebilir; temaslılar da tedavi edilmeli"],
      ["Gazyağı, benzin veya böcek ilacı sürme", "UYARI", "D", "Zehirlenme ve yanığa yol açar; kesinlikle yapılmamalı"]
    ]
  }
},
"Bit (Pedikülozis)": {
  en: "Pediculosis capitis (head lice)",
  mesh: "Lice Infestations",
  ozet: "Pedikülisitler (dimetikon, permetrin, ivermektin losyon, spinosad, malatiyon) ince dişli bit tarağıyla ıslak tarama ile birlikte kullanılır. Permetrine direnç yaygın olduğundan fiziksel etkili dimetikon iyi bir seçenektir; yumurtadan çıkan yeni bitler için çoğu üründe tekrar uygulama gerekir. Ev içi temaslılar kontrol edilir; okuldan uzaklaştırma önerilmez.",
  ilac: [
    ["Dimetikon losyon", "Silikon (fiziksel etki)", "1. basamak; direnç gelişmez", "OTC"],
    ["Permetrin losyon/şampuan", "Piretroid", "Direnç yaygın", "OTC"],
    ["İvermektin losyon", "Makrosiklik lakton", "Tek uygulamada etkili", "R"],
    ["Spinosad süspansiyon", "Spinosin", "Yumurtalara da etkili", "R"],
    ["Malatiyon losyon", "Organofosfat", "Dirençli olguda; yanıcıdır", "R"],
    ["Benzil alkol losyon", "Boğucu ajan", "Alternatif", "R"],
    ["Abametapir losyon", "Metaloproteinaz inhibitörü", "Yumurtalara etkili", "R"],
    ["İvermektin (oral)", "Makrosiklik lakton", "Dirençli olguda uzman kararıyla", "R"]
  ],
  yeni: [
    ["Abametapir losyon", "Onaylı", "ABD'de 2020'de onaylandı; yumurtadan çıkışı engeller."],
    ["İvermektin losyon (reçetesiz)", "Onaylı", "ABD'de 2020'de reçetesiz satışa geçti."],
    ["Kontrollü sıcak hava cihazı", "Onaylı", "Bit ve yumurtaları kurutur; kimyasal içermez."]
  ],
  tetkik: {
    kan: [["Kan testleri", "Gerekmez", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Gerekmez"]],
    diger: [
      ["Islak tarama", "Canlı bit görülmesi tanı koydurur"],
      ["Dermatoskopi", "Dolu ve boş yumurta (sirke) ayrımı"]
    ]
  },
  gorsel: ["head lice", "Pediculus humanus capitis", "nits on hair"],
  derm: true,
  gelenek: {
    kampo: [
      ["Hyakubu (Stemona kökü) haricen", "Doğu Asya geleneğinde bit için", "C", "Yalnızca haricen; ağızdan zehirli olabilir"]
    ],
    isvec: [
      ["Luskam (ince dişli bit tarağı) ile düzenli tarama", "İsveç'te okul sağlığının önerdiği yöntem", "B", ""],
      ["Kokosolja / olivolja ile kaplama", "Bitleri boğmaya yönelik", "C", "Dimetikondan daha az kanıtlı"]
    ],
    ortaAsya: [
      ["Sirke ile durulama", "Halk arasında sirkeleri gevşetmek için", "D", "Bitleri öldürmez"],
      ["Pelin suyu", "Halk arasında", "D", "Göz ve deri tahrişi"]
    ],
    lokman: [
      ["Zeytinyağı ile kaplama ve tarama", "Halk arasında", "C", ""],
      ["Gazyağı, benzin veya tarım ilacı", "UYARI", "D", "Yanık ve zehirlenmeye yol açar; kesinlikle kullanılmamalı"]
    ]
  }
}
});
