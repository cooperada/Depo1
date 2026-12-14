// Medic-Destek ek verisi (grup 1). Genel bilgi; tanı ve tedavi için doktor/eczacı gerekir.
window.MEDIC = Object.assign(window.MEDIC || {}, {
"Soğuk algınlığı (Nezle)": {
  en: "Common cold",
  mesh: "Common Cold",
  ozet: "Tedavi destekleyicidir; virüse karşı antibiyotik etkisizdir. Cochrane derlemelerine göre analjezikler, dekonjestan-antihistamin kombinasyonları ve burun yıkama belirtileri hafifletebilir. Çinko pastilleri süreyi bir miktar kısaltabilir ancak kanıt heterojendir. Küçük çocuklarda öksürük-soğuk algınlığı ilaçları önerilmez.",
  ilac: [
    ["Parasetamol", "Analjezik-antipiretik", "1. basamak: ateş ve ağrı", "OTC"],
    ["İbuprofen", "NSAİİ", "Ağrı ve ateş; mide/böbrek sorunu olanlarda dikkat", "OTC"],
    ["İzotonik/hipertonik tuzlu su", "Burun yıkama solüsyonu", "Tıkanıklık ve akıntıda destek", "OTC"],
    ["Oksimetazolin / Ksilometazolin", "Topikal nazal dekonjestan", "Kısa süreli; uzun kullanımda rebound tıkanıklık", "OTC"],
    ["Psödoefedrin", "Oral dekonjestan", "Genellikle antihistaminle kombine; hipertansiyonda dikkat", "OTC"],
    ["İpratropyum bromür (nazal)", "Antikolinerjik", "Belirgin burun akıntısında", "R"],
    ["Dekstrometorfan", "Öksürük kesici", "Uykuyu bozan kuru öksürükte; küçük çocuklarda önerilmez", "OTC"],
    ["Çinko asetat/glukonat pastil", "Mineral takviye", "İlk gün başlanırsa süreyi kısaltabilir", "OTC"]
  ],
  yeni: [
    ["Çinko pastilleri", "Araştırma", "Cochrane derlemeleri süreyi kısaltabileceğini gösterir; form ve doz farklılıkları nedeniyle kanıt kesinliği düşük-orta."],
    ["Probiyotikler", "Araştırma", "Cochrane derlemesine göre üst solunum yolu enfeksiyonu sıklığını azaltabilir; kanıt kalitesi düşük."],
    ["D vitamini takviyesi", "Araştırma", "Meta-analizler özellikle eksikliği olanlarda solunum enfeksiyonu riskinde küçük azalma bildirir."],
    ["Karragenan içeren burun spreyleri", "Araştırma", "Antiviral bariyer etkisi; küçük RKÇ'lerde belirti süresinde azalma sinyali var."]
  ],
  tetkik: {
    kan: [["wbc", "Genellikle normal", "~"], ["crp", "Normal veya hafif artmış", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; sinüzit veya pnömoni şüphesinde istenir"]],
    diger: [["Klinik tanı", "Öykü ve muayene yeterlidir"], ["Solunum virüs PCR paneli", "Genellikle gerekmez; ayırıcı tanıda"]]
  },
  gorsel: ["rhinovirus electron micrograph", "common cold nasal congestion", "rhinovirus structure"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kakkonto (Ge Gen Tang)", "Erken dönemde terlemesiz üşüme ve ense sertliğinde", "B", "Efedra içerir; kalp hastalığı ve hipertansiyonda uygun değil"],
      ["Kososan (Xiang Su San)", "Hafif, yaşlı veya zayıf bünyede soğuk algınlığı", "D", ""]
    ],
    isvec: [
      ["Fläder (mürver) çiçeği çayı/şurubu", "Terletici sıcak içecek", "B", "Çiğ mürver meyvesi, yaprağı ve kabuğu toksiktir"],
      ["Tallknoppar (çam tomurcuğu) şurubu", "Öksürük ve boğaz için geleneksel şurup", "D", ""],
      ["Bastu (sauna)", "Düzenli saunanın enfeksiyon sıklığını azaltabileceğine dair gözlemsel veri", "C", "Ateşli dönemde ve kalp hastalığında önerilmez"]
    ],
    ortaAsya: [
      ["İbn Sina rejimi: sıcak içecek, buhar ve dinlenme", "El-Kanun'da nezle için önerilen bakım", "D", ""],
      ["Deniz iğdesi (oblepiha) şurubu", "C vitamini kaynağı, destekleyici", "C", ""]
    ],
    lokman: [
      ["Ihlamur çayı + bal", "Terletici ve boğaz yatıştırıcı; bal çocuk öksürüğünde Cochrane'e göre yararlı olabilir", "B", "Bal 1 yaş altına verilmez"],
      ["Zencefil-tarçın-limon", "Üşüme ve boğaz için sıcak içecek", "C", "Zencefil kan sulandırıcılarla dikkat"]
    ]
  }
},
"Grip (İnfluenza)": {
  en: "Influenza",
  mesh: "Influenza, Human",
  ozet: "Sağlıklı erişkinlerin çoğunda destek tedavisi yeterlidir. Yüksek riskli veya hastanede yatan hastalarda belirtilerin ilk 48 saatinde başlanan antiviral (oseltamivir, baloksavir) önerilir. Cochrane derlemesine göre oseltamivir belirti süresini yaklaşık bir gün kısaltır. Korunmada yıllık aşı temeldir; çocuk ve gençlerde aspirin Reye sendromu riski nedeniyle verilmez.",
  ilac: [
    ["Oseltamivir", "Nöraminidaz inhibitörü antiviral", "1. basamak antiviral; risk grubu, erken dönem", "R"],
    ["Baloksavir marboksil", "Cap-bağımlı endonükleaz inhibitörü", "Tek doz antiviral; komplike olmayan grip (her ülkede yok)", "R"],
    ["Zanamivir", "İnhale nöraminidaz inhibitörü", "Astım/KOAH'ta bronkospazm riski", "R"],
    ["Peramivir", "IV nöraminidaz inhibitörü", "Ağızdan alamayan, hastanede yatan hastalar", "H"],
    ["Parasetamol", "Analjezik-antipiretik", "Ateş ve ağrı", "OTC"],
    ["İbuprofen", "NSAİİ", "Ateş ve kas ağrısı", "OTC"],
    ["İnfluenza aşısı", "İnaktive/rekombinan aşı", "Yıllık korunma; risk gruplarına öncelik", "R"]
  ],
  yeni: [
    ["Baloksavir marboksil", "Onaylı", "Tek dozluk yeni sınıf antiviral; RKÇ'lerde oseltamivire benzer belirti süresi ve daha hızlı viral yük düşüşü."],
    ["mRNA influenza aşıları", "Araştırma", "Faz 3 çalışmalarda klasik aşılara benzer veya daha güçlü bağışıklık yanıtı inceleniyor."],
    ["Evrensel grip aşısı (hemaglutinin sap bölgesi)", "Deneysel", "Mevsimsel suşlardan bağımsız koruma hedefleyen aşı adayları erken faz çalışmalarda."],
    ["Ağır olguda kombine antiviral", "Araştırma", "Hastanede yatanlarda farklı sınıf antiviral kombinasyonları çalışılıyor; rutin öneri yok."]
  ],
  tetkik: {
    kan: [["wbc", "Normal veya düşük", "~"], ["lenfosit", "Düşük olabilir", "↓"], ["crp", "Hafif artış; belirgin artış bakteriyel ek enfeksiyon düşündürür", "↑"], ["ck", "Kas ağrısında (miyozit) artabilir", "↑"]],
    idrar: [],
    goruntu: [["Akciğer grafisi", "Genellikle normal; pnömoni gelişirse infiltrasyon"]],
    diger: [["Hızlı antijen testi / RT-PCR (burun-boğaz sürüntüsü)", "İnfluenza A/B'yi doğrular; PCR daha duyarlı"]]
  },
  gorsel: ["influenza virus electron micrograph", "influenza pneumonia chest x-ray", "influenza virion structure"],
  derm: false,
  gelenek: {
    kampo: [
      ["Maoto (Ma Huang Tang)", "Erken dönem yüksek ateş, terlemesiz; Japonya'da küçük karşılaştırmalı çalışmalar var", "B", "Efedra içerir; kalp hastalığı, hipertansiyon ve yaşlılarda uygun değil"],
      ["Kakkonto (Ge Gen Tang)", "Erken dönem üşüme, ense-sırt ağrısında", "C", "Efedra içerir"]
    ],
    isvec: [
      ["Fläder (mürver) ekstresi", "Küçük RKÇ'lerde belirti süresini kısaltabileceği bildirildi", "B", "Yalnızca hazır ürün; çiğ bitki toksik"],
      ["Nyponsoppa (kuşburnu çorbası)", "Geleneksel İsveç içeceği; C vitamini", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina rejimi: istirahat, ılık sıvılar, hafif yemek", "Ateşli hastalık (hummâ) için önerilen bakım", "D", ""],
      ["Kımız / şubat", "İyileşme döneminde besleyici içecek", "D", "Pastörize olmayanında enfeksiyon riski"]
    ],
    lokman: [
      ["Kuşburnu ve ıhlamur çayı", "Ateş ve halsizlikte sıvı desteği", "D", ""],
      ["Kekik çayı", "Öksürük ve boğaz için", "C", ""]
    ]
  }
},
"COVID-19": {
  en: "COVID-19",
  mesh: "COVID-19",
  ozet: "Hafif olgularda evde destek tedavisi yeterlidir. Ağır hastalık riski yüksek kişilerde belirtilerin ilk 5 günü içinde nirmatrelvir/ritonavir veya remdesivir önerilir. Oksijen ihtiyacı olan hastanede yatan hastalarda deksametazon, hızla kötüleşenlerde tosilizumab veya barisitinib eklenir. Aşılama ağır hastalığı ve ölümü azaltır.",
  ilac: [
    ["Nirmatrelvir + ritonavir", "Proteaz inhibitörü antiviral", "Risk grubunda erken dönem; çok sayıda ilaç etkileşimi", "R"],
    ["Remdesivir", "RNA polimeraz inhibitörü", "Risk grubunda kısa IV kür veya hastanede yatanlarda", "H"],
    ["Molnupiravir", "Nükleozid analoğu antiviral", "Diğer seçenekler uygun değilse; gebelikte kullanılmaz", "R"],
    ["Deksametazon", "Kortikosteroid", "Oksijen ihtiyacı olan hastanede yatan hastalar", "H"],
    ["Tosilizumab", "IL-6 reseptör antikoru", "Hızla kötüleşen ağır hastalık", "H"],
    ["Barisitinib", "JAK inhibitörü", "Ağır hastalıkta deksametazona ek", "H"],
    ["Enoksaparin (heparin)", "Antikoagülan", "Hastanede yatanlarda tromboz profilaksisi", "H"],
    ["Parasetamol", "Analjezik-antipiretik", "Hafif olguda ateş ve ağrı", "OTC"]
  ],
  yeni: [
    ["Ensitrelvir", "Onaylı", "Japonya'da onaylı oral 3CL proteaz inhibitörü; ritonavir gerektirmez, başka endikasyonları araştırılıyor."],
    ["Güncellenmiş varyant aşıları", "Onaylı", "Dolaşımdaki varyantlara göre güncellenen mRNA ve protein aşıları."],
    ["Pemivibart (profilaktik monoklonal antikor)", "Onaylı", "ABD'de bağışıklığı baskılanmış kişilerde acil kullanım izniyle temas öncesi korunma."],
    ["Uzun COVID tedavileri", "Araştırma", "Antiviral, immünomodülatör ve rehabilitasyon yaklaşımları RKÇ'lerde inceleniyor; kanıtlanmış ilaç yok."]
  ],
  tetkik: {
    kan: [["lenfosit", "Lenfopeni sık", "↓"], ["crp", "Ağır olguda artar", "↑"], ["ddimer", "Ağır olguda artar; tromboz riski", "↑"], ["ferritin", "Hiperinflamasyonda artar", "↑"], ["ldh", "Yaygın akciğer tutulumunda artar", "↑"], ["troponin", "Miyokard tutulumunda artabilir", "↑"]],
    idrar: [],
    goruntu: [["Toraks BT", "Periferik, iki taraflı buzlu cam opasiteleri, arnavut kaldırımı görünümü"], ["Akciğer grafisi", "Hafif olguda normal; ağırda iki taraflı periferik infiltrasyon"]],
    diger: [["RT-PCR / antijen testi", "Tanıyı doğrular"], ["Nabız oksimetresi", "SpO2 düşüşü ağır hastalık göstergesidir"]]
  },
  gorsel: ["COVID-19 CT ground glass opacity", "SARS-CoV-2 electron micrograph", "COVID-19 pneumonia chest x-ray"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kakkonto + Shosaikotokakikyosekko", "Japonya'da hafif-orta COVID-19'da çalışmalarda denendi; kanıt sınırlı", "C", "Efedra içerir; kalp hastalığında uygun değil"],
      ["Hochuekkito", "İyileşme dönemi halsizliğinde geleneksel kullanım", "D", ""]
    ],
    isvec: [
      ["Bastu och kallbad (sauna, soğuk banyo)", "Akut dönemde önerilmez; iyileşmede dikkatli", "D", "Ateş, nefes darlığı ve kalp tutulumunda uzak durun"],
      ["Rosenrot (Rhodiola)", "İyileşme döneminde yorgunluk için geleneksel kullanım", "C", "Bipolar bozuklukta ve antidepresanlarla dikkat"]
    ],
    ortaAsya: [
      ["Mumiyo (şilacit)", "Halk arasında güçlenme için", "D", "Saflığı belirsiz ürünlerde ağır metal riski"],
      ["Deniz iğdesi (oblepiha)", "Besleyici destek", "C", ""]
    ],
    lokman: [
      ["Uyarı", "Belirgin nefes darlığı acil durumdur; geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Bal-zencefil-ıhlamur", "Hafif olguda boğaz ve öksürük desteği", "C", "Diyabette bal miktarına dikkat"],
      ["Çörek otu (Nigella sativa)", "Küçük çalışmalarda araştırıldı; kanıt yetersiz", "C", "Kan sulandırıcı ve şeker ilaçlarıyla etkileşebilir"]
    ]
  }
},
"Akut bronşit": {
  en: "Acute bronchitis",
  mesh: "Bronchitis",
  ozet: "Çoğunlukla viraldir ve birkaç haftada kendiliğinden iyileşir. Cochrane derlemesine göre antibiyotiklerin yararı çok küçüktür ve yan etkiler bu yararı dengeler; rutin önerilmez. Tedavi semptomatiktir; hırıltı varsa bronkodilatör kullanılabilir. Boğmaca şüphesinde makrolid verilir.",
  ilac: [
    ["Parasetamol / İbuprofen", "Analjezik-antipiretik", "Ateş ve göğüs ağrısı", "OTC"],
    ["Bal", "Doğal yatıştırıcı", "1 yaş üstünde öksürükte (çocuklarda Cochrane desteği)", "OTC"],
    ["Dekstrometorfan", "Öksürük kesici", "Uykuyu bozan kuru öksürükte; kanıt sınırlı", "OTC"],
    ["Guaifenesin", "Ekspektoran", "Balgam söktürücü; kanıt sınırlı", "OTC"],
    ["Salbutamol (inhaler)", "Kısa etkili beta-2 agonist", "Yalnızca hırıltı/bronkospazm varsa", "R"],
    ["Azitromisin / Klaritromisin", "Makrolid antibiyotik", "Yalnızca boğmaca (Bordetella pertussis) şüphesinde", "R"],
    ["Pelargonium sidoides ekstresi", "Bitkisel ilaç", "Bazı RKÇ'lerde belirti azalması; kanıt düşük kesinlikte", "OTC"]
  ],
  yeni: [
    ["Pelargonium sidoides (EPs 7630)", "Onaylı", "Bazı Avrupa ülkelerinde ruhsatlı; Cochrane derlemesi düşük kesinlikte belirti azalması bildirir."],
    ["Prokalsitonin rehberli antibiyotik kararı", "Onaylı", "Cochrane derlemesine göre solunum enfeksiyonlarında antibiyotik kullanımını azaltır, mortaliteyi artırmaz."],
    ["Hasta başı CRP testi", "Onaylı", "Birinci basamakta antibiyotik reçetesini azalttığı RKÇ'lerle gösterildi."]
  ],
  tetkik: {
    kan: [["wbc", "Genellikle normal", "~"], ["crp", "Normal veya hafif artmış; yüksekse pnömoni araştırılır", "~"], ["prokalsitonin", "Genellikle düşük/normal", "~"]],
    idrar: [],
    goruntu: [["Akciğer grafisi", "Genellikle normal; ateş, hızlı solunum veya anormal muayenede pnömoniyi dışlamak için"]],
    diger: [["Fizik muayene", "Ronküs, hırıltı olabilir; konsolidasyon bulgusu yok"], ["Boğmaca PCR", "Uzun, nöbet tarzı öksürükte"]]
  },
  gorsel: ["acute bronchitis illustration", "bronchitis bronchial mucosa histology", "normal chest x-ray PA"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bakumondoto (Mai Men Dong Tang)", "Kuru, inatçı öksürükte; Japonya'da küçük RKÇ'ler var", "B", ""],
      ["Shoseiryuto (Xiao Qing Long Tang)", "Sulu balgam ve burun akıntılı öksürükte", "C", "Efedra içerir; kalp hastalığında uygun değil"]
    ],
    isvec: [
      ["Islandslav (İzlanda yosunu)", "Pastil/şurup; boğazı kaplayıcı, öksürük yatıştırıcı", "C", ""],
      ["Tallknoppar (çam tomurcuğu) şurubu", "Geleneksel balgam söktürücü", "D", ""]
    ],
    ortaAsya: [
      ["Meyan kökü (İbn Sina)", "Öksürük ve göğüs yumuşatıcı olarak", "C", "Potasyumu düşürür, tansiyonu yükseltir; uzun kullanmayın"],
      ["Ardıç/çam buharı", "Kazak-Kırgız halk tıbbında soluk açıcı", "D", "Astımda bronkospazmı tetikleyebilir"]
    ],
    lokman: [
      ["Ebegümeci çayı", "Öksürüğü yumuşatıcı müsilaj etkisi", "D", ""],
      ["Kekik (+ sarmaşık) ve bal", "Öksürükte; kekik-sarmaşık kombinasyonunda RKÇ var", "B", "Bal 1 yaş altına verilmez"]
    ]
  }
},
"Zatürre (Pnömoni)": {
  en: "Community-acquired pneumonia",
  mesh: "Pneumonia",
  ozet: "Tedavi, hastalığın şiddetine (CURB-65 gibi skorlar) ve risk faktörlerine göre ayaktan veya hastanede ampirik antibiyotikle yapılır. Ayaktan sağlıklı erişkinde amoksisilin ya da doksisiklin, eşlik eden hastalıkta beta-laktam + makrolid veya solunum florokinolonu önerilir. Hastanede yatan ağır olgularda IV kombinasyon, oksijen ve sıvı desteği gerekir; yoğun bakımdaki ağır olgularda hidrokortizon yarar sağlayabilir.",
  ilac: [
    ["Amoksisilin", "Penisilin grubu antibiyotik", "1. basamak: eşlik eden hastalığı olmayan ayaktan erişkin", "R"],
    ["Doksisiklin", "Tetrasiklin grubu", "Ayaktan alternatif", "R"],
    ["Amoksisilin-klavulanat", "Beta-laktam/beta-laktamaz inhibitörü", "Eşlik eden hastalıkta, makrolidle birlikte", "R"],
    ["Azitromisin / Klaritromisin", "Makrolid", "Atipik etkenler; beta-laktama ek", "R"],
    ["Levofloksasin / Moksifloksasin", "Solunum florokinolonu", "Beta-laktam kullanılamıyorsa; yan etkiler nedeniyle sınırlı", "R"],
    ["Seftriakson", "3. kuşak sefalosporin", "Hastanede yatan hastada makrolidle", "H"],
    ["Piperasilin-tazobaktam / Vankomisin", "Geniş spektrum", "Pseudomonas veya MRSA riski olan ağır olgu", "H"],
    ["Hidrokortizon", "Kortikosteroid", "Yoğun bakımdaki ağır toplum kökenli pnömoni", "H"]
  ],
  yeni: [
    ["Ağır pnömonide hidrokortizon", "Onaylı", "CAPE COD RKÇ'sinde (2023) yoğun bakımdaki ağır toplum kökenli pnömonide mortaliteyi azalttı."],
    ["Lefamulin", "Onaylı", "Pleuromutilin sınıfı yeni antibiyotik; faz 3 çalışmalarda moksifloksasine eşdeğer bulundu."],
    ["Omadasiklin", "Onaylı", "Yeni tetrasiklin türevi; toplum kökenli pnömonide moksifloksasine eşdeğer bulundu."],
    ["Kısa süreli antibiyotik tedavisi", "Onaylı", "Klinik olarak stabil olgularda kısa sürenin uzun süreye eşdeğer olduğu RKÇ'lerle gösterildi."],
    ["Prokalsitonin rehberli tedavi", "Onaylı", "Cochrane derlemesine göre antibiyotik maruziyetini azaltır."]
  ],
  tetkik: {
    kan: [["wbc", "Bakteriyelde artmış (lökositoz)", "↑"], ["notrofil", "Artmış", "↑"], ["crp", "Belirgin artmış", "↑"], ["prokalsitonin", "Bakteriyelde artmış", "↑"], ["ure", "Artış CURB-65 puanını yükseltir", "↑"], ["na", "Legionella'da düşük olabilir", "↓"]],
    idrar: [["Legionella/pnömokok idrar antijeni", "Pozitif olabilir", "+"]],
    goruntu: [["Akciğer grafisi", "Lober veya segmental konsolidasyon, hava bronkogramı; plevral efüzyon olabilir"], ["Toraks BT", "Grafi belirsizse; apse, ampiyem değerlendirmesi"], ["Akciğer ultrasonu", "Konsolidasyon, B çizgileri"]],
    diger: [["Balgam kültürü ve Gram boyama", "Etkeni gösterebilir"], ["Kan kültürü", "Hastanede yatan ağır olguda"], ["Nabız oksimetresi / kan gazı", "Hipoksemi"]]
  },
  gorsel: ["lobar pneumonia chest x-ray", "pneumonia CT consolidation air bronchogram", "pneumonia histopathology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Uyarı", "Bakteriyel pnömoni antibiyotik gerektirir; geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Hochuekkito (Bu Zhong Yi Qi Tang)", "İyileşme döneminde halsizlik ve iştahsızlıkta, özellikle yaşlılarda", "C", ""]
    ],
    isvec: [
      ["Uyarı", "Ateşli dönemde bastu ve kallbad uygun değil", "D", ""],
      ["Nyponsoppa (kuşburnu çorbası)", "İyileşmede besleyici destek", "D", ""]
    ],
    ortaAsya: [
      ["Şubat (deve sütü) ve et suyu", "Kazak geleneğinde iyileşme döneminde besleyici", "D", "Pastörize olmayanında bruselloz riski"],
      ["İbn Sina: zatülcenp bakımı", "El-Kanun'da diyet ve istirahat; bugün antibiyotiğin yerini tutmaz", "D", ""]
    ],
    lokman: [
      ["Uyarı", "Hacamat ve terletme uygulamaları antibiyotiğin yerine geçmez", "D", ""],
      ["Ihlamur, kuşburnu, bal", "İyileşme döneminde sıvı ve destek", "D", ""]
    ]
  }
},
"Sinüzit": {
  en: "Acute rhinosinusitis",
  mesh: "Sinusitis",
  ozet: "Akut sinüzitin büyük çoğunluğu viraldir; burun yıkama, analjezik ve intranazal kortikosteroid temel tedavidir. Belirtiler 10 günden uzun sürerse, çok şiddetliyse ya da iyileşip yeniden kötüleşirse bakteriyel sinüzit düşünülür ve amoksisilin(-klavulanat) önerilir. Kronik sinüzitte nazal steroid ve salin yıkama; polipli ağır olgularda biyolojik ilaçlar veya endoskopik cerrahi gündeme gelir.",
  ilac: [
    ["İzotonik/hipertonik salin", "Burun yıkama", "1. basamak, akut ve kronik", "OTC"],
    ["Mometazon / Flutikazon (nazal)", "İntranazal kortikosteroid", "Akut ve kronik sinüzitte", "R"],
    ["Parasetamol / İbuprofen", "Analjezik", "Ağrı ve ateş", "OTC"],
    ["Amoksisilin", "Penisilin grubu", "Bakteriyel sinüzit kriterleri varsa 1. seçenek", "R"],
    ["Amoksisilin-klavulanat", "Beta-laktam/beta-laktamaz inhibitörü", "Risk faktörü veya tedavi yanıtsızlığında", "R"],
    ["Doksisiklin", "Tetrasiklin grubu", "Penisilin alerjisinde", "R"],
    ["Oksimetazolin", "Topikal dekonjestan", "Birkaç günle sınırlı", "OTC"],
    ["Dupilumab / Mepolizumab / Omalizumab", "Biyolojik (monoklonal antikor)", "Nazal polipli ağır kronik sinüzit", "H"]
  ],
  yeni: [
    ["Biyolojik tedaviler (dupilumab, mepolizumab, omalizumab)", "Onaylı", "Nazal polipli kronik rinosinüzitte faz 3 RKÇ'lerde polip boyutunu ve cerrahi ihtiyacını azalttı."],
    ["Steroid salınımlı sinüs implantları", "Onaylı", "Ameliyat sonrası veya polip tekrarında lokal steroid salar."],
    ["Tezepelumab", "Araştırma", "Polipli kronik sinüzitte faz 3 çalışmada olumlu sonuçlar bildirildi."]
  ],
  tetkik: {
    kan: [["wbc", "Genellikle normal; bakteriyelde artabilir", "~"], ["crp", "Bakteriyelde artabilir", "↑"], ["eozinofil", "Polipli kronik sinüzitte artabilir", "↑"]],
    idrar: [],
    goruntu: [["Paranazal sinüs BT", "Akut komplike olmayan olguda gerekmez; kronik olguda mukozal kalınlaşma, hava-sıvı seviyesi"], ["Sinüs/orbita MR", "Orbita veya kafa içi komplikasyon şüphesinde"]],
    diger: [["Nazal endoskopi", "Pürülan akıntı, polip"]]
  },
  gorsel: ["maxillary sinusitis CT air-fluid level", "chronic rhinosinusitis CT", "nasal polyps endoscopy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kakkontokasenkyushin'i", "Burun tıkanıklığı ve sinüzitte Japonya'da reçeteyle", "C", "Efedra içerir; kalp hastalığı ve hipertansiyonda uygun değil"],
      ["Shin'iseihaito", "Kronik sinüzit ve burun tıkanıklığında", "C", ""]
    ],
    isvec: [
      ["Ångbad (buhar) + kamomill", "Sıcak buhar inhalasyonu", "C", "Haşlanma riskine dikkat; küçük çocuklarda önerilmez"],
      ["Pepparrot (yaban turpu)", "Halk arasında burun açıcı; Almanya'da latin çiçeğiyle kombine ürünü var", "C", "Mide tahrişi yapabilir"]
    ],
    ortaAsya: [
      ["İbn Sina: buhar ve başı sıcak tutma", "Nezle-sinüs akıntısı için", "D", ""],
      ["Çörek otu yağı", "Küçük çalışmalarda burun tıkanıklığı için denendi", "C", "Burna yağ damlatmak aspirasyon riski taşır"]
    ],
    lokman: [
      ["Tuzlu su ile burun yıkama", "Geleneksel ve bilimsel olarak desteklenen uygulama", "A", "Kaynatılıp soğutulmuş veya steril su kullanın"],
      ["Okaliptüs/kekik buharı", "Geleneksel burun açıcı", "C", "Okaliptüs yağı küçük çocuklarda solunum sorununa yol açabilir"]
    ]
  }
},
"Alerjik rinit (Saman nezlesi)": {
  en: "Allergic rhinitis",
  mesh: "Rhinitis, Allergic",
  ozet: "Tedavi alerjenden kaçınma, burun yıkama ve basamaklı ilaç tedavisinden oluşur. Orta-ağır olgularda en etkili ilaçlar intranazal kortikosteroidlerdir; yeni kuşak antihistaminikler ek veya alternatiftir. Uzun süreli kontrol ve hastalığın seyrini değiştirmek için seçilmiş hastalarda alerjen immünoterapisi (deri altı veya dil altı) önerilir.",
  ilac: [
    ["Mometazon / Flutikazon / Budesonid (nazal)", "İntranazal kortikosteroid", "1. basamak orta-ağır", "R"],
    ["Setirizin / Levosetirizin", "2. kuşak antihistaminik", "Hafif-aralıklı veya ek tedavi", "OTC"],
    ["Feksofenadin / Desloratadin / Bilastin", "2. kuşak antihistaminik", "Sedasyonu az", "OTC"],
    ["Azelastin + Flutikazon (nazal)", "Antihistaminik + steroid kombinasyonu", "Tek ilaçla kontrol edilemeyenlerde", "R"],
    ["Montelukast", "Lökotrien reseptör antagonisti", "Astımla birlikte; nöropsikiyatrik yan etki uyarısı", "R"],
    ["Kromoglisat (nazal/göz)", "Mast hücre stabilizatörü", "Önleyici, hafif olgular", "OTC"],
    ["Salin burun yıkama", "İzotonik/hipertonik", "Destekleyici", "OTC"],
    ["Alerjen immünoterapisi (SLIT/SCIT)", "Hastalık modifiye edici", "Polen/akar alerjisinde uzman kontrolünde", "H"]
  ],
  yeni: [
    ["Dil altı alerjen tabletleri (çimen, akar, ambrosia)", "Onaylı", "RKÇ'ler ve Cochrane derlemelerinde belirti ve ilaç ihtiyacını azalttığı gösterildi."],
    ["Omalizumab (anti-IgE)", "Onaylı", "Japonya'da ağır mevsimsel alerjik rinitte onaylı; diğer ülkelerde astım/polip endikasyonuyla."],
    ["Peptid ve rekombinan alerjen aşıları", "Deneysel", "Daha kısa ve güvenli immünoterapi için geliştirilen adaylar."],
    ["Probiyotikler", "Araştırma", "Meta-analizlerde belirtilerde küçük iyileşme sinyali; kanıt heterojen."]
  ],
  tetkik: {
    kan: [["eozinofil", "Artabilir", "↑"], ["ige", "Total IgE artmış olabilir", "↑"], ["Spesifik IgE", "Sorumlu alerjene karşı pozitif", "+"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; komplikasyon veya kronik sinüzit şüphesinde sinüs BT"]],
    diger: [["Deri prick testi", "Sorumlu alerjeni gösterir"], ["Nazal sitoloji", "Eozinofil artışı"]]
  },
  gorsel: ["allergic rhinitis pale nasal mucosa", "skin prick test", "allergic shiners"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shoseiryuto (Xiao Qing Long Tang)", "Sulu burun akıntısı ve hapşırıkta; Japonya'da çift kör çalışma var", "B", "Efedra içerir; kalp hastalığı ve hipertansiyonda uygun değil"],
      ["Tencha (tatlı çay, Rubus suavissimus)", "Japon halk kullanımında polen alerjisinde", "C", ""]
    ],
    isvec: [
      ["Saltvattensköljning (tuzlu su burun yıkaması)", "İsveç'te yaygın ev uygulaması", "A", ""],
      ["Brännässla (ısırgan) çayı", "Geleneksel kullanım; küçük çalışmalar", "C", ""],
      ["Lokal honung (yerel bal)", "Halk arasında polen alerjisine karşı; kanıt zayıf", "C", "Polen alerjisinde nadiren reaksiyon yapabilir"]
    ],
    ortaAsya: [
      ["Çörek otu yağı", "Küçük RKÇ'lerde burun belirtilerinde azalma", "B", "Kan sulandırıcılarla dikkat"],
      ["Kımız", "Kazak/Kırgız geleneğinde bağışıklık desteği", "D", ""]
    ],
    lokman: [
      ["Isırgan otu çayı", "Halk arasında alerji için", "C", ""],
      ["Ebegümeci buharı / çayı", "Burun ve boğaz yatıştırıcı", "D", ""]
    ]
  }
},
"Astım": {
  en: "Asthma",
  mesh: "Asthma",
  ozet: "GINA kılavuzuna göre tedavinin temeli inhale kortikosteroiddir; erişkinlerde semptom giderici olarak yalnız kısa etkili beta agonist yerine düşük doz budesonid-formoterol önerilir. Basamaklı tedavide uzun etkili beta agonist, uzun etkili antimuskarinik ve montelukast eklenir; ağır astımda fenotipe göre biyolojik ilaçlar kullanılır. Atakta kısa etkili bronkodilatör, oksijen ve sistemik steroid verilir.",
  ilac: [
    ["Budesonid-formoterol", "İKS + hızlı başlangıçlı LABA", "GINA tercih edilen yol: gerektiğinde ve idame (MART)", "R"],
    ["Salbutamol", "Kısa etkili beta-2 agonist (SABA)", "Kurtarıcı; tek başına düzenli kullanım önerilmez", "R"],
    ["Flutikazon / Beklometazon / Budesonid", "İnhale kortikosteroid (İKS)", "Kontrol edici temel ilaç", "R"],
    ["Salmeterol / Vilanterol", "Uzun etkili beta agonist (LABA)", "Her zaman İKS ile birlikte", "R"],
    ["Tiotropyum", "Uzun etkili antimuskarinik (LAMA)", "İleri basamakta ek tedavi", "R"],
    ["Montelukast", "Lökotrien reseptör antagonisti", "Ek tedavi; nöropsikiyatrik yan etki uyarısı", "R"],
    ["Prednizolon / Metilprednizolon", "Sistemik kortikosteroid", "Atak tedavisinde kısa süreli", "R"],
    ["Omalizumab / Mepolizumab / Benralizumab / Dupilumab / Tezepelumab", "Biyolojik ilaçlar", "Ağır astımda fenotipe göre", "H"]
  ],
  yeni: [
    ["Gerektiğinde İKS-formoterol", "Onaylı", "SYGMA ve Novel START çalışmalarına dayanarak GINA'nın yalnız SABA yerine tercih ettiği yaklaşım."],
    ["Tezepelumab (anti-TSLP)", "Onaylı", "Eozinofil düzeyinden bağımsız ağır astımda faz 3 çalışmalarda atakları azalttı."],
    ["Bronşiyal termoplasti", "Onaylı", "Ağır astımda havayolu düz kasını azaltan endoskopik işlem; seçilmiş hastalarda, uzun dönem verisi sınırlı."],
    ["Depemokimab", "Araştırma", "Yılda iki enjeksiyonla uygulanan uzun etkili anti-IL-5; faz 3'te atakları azalttı."]
  ],
  tetkik: {
    kan: [["eozinofil", "Tip 2 astımda artmış", "↑"], ["ige", "Alerjik astımda artmış", "↑"], ["Arter kan gazı", "Ağır atakta normal veya yüksek PaCO2 tehlike işaretidir", "~"]],
    idrar: [],
    goruntu: [["Akciğer grafisi", "Genellikle normal; atakta hiperinflasyon; pnömotoraks ve pnömoni dışlanır"], ["Toraks BT", "Ağır veya atipik olguda bronşektazi, ABPA ayrımı"]],
    diger: [["Spirometri + bronkodilatör testi", "Geri dönüşlü obstrüksiyon (FEV1'de anlamlı artış)"], ["FeNO", "Tip 2 inflamasyonda yüksek"], ["PEF takibi", "Günlük değişkenlik artmış"]]
  },
  gorsel: ["asthma spirometry flow volume loop", "asthma chest x-ray hyperinflation", "asthma bronchial histopathology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Saibokuto", "Japonya'da astımda steroid ihtiyacını azaltmak amacıyla kullanılır; küçük çalışmalar", "C", "Nadir pnömonit ve karaciğer yan etkisi bildirildi"],
      ["Maoto / Shoseiryuto", "Efedra içerikli bronş açıcı formüller", "C", "Kalp hastalığı, hipertansiyon ve beta agonistlerle birlikte riskli"]
    ],
    isvec: [
      ["Andningsövningar (nefes egzersizleri)", "İsveç'te fizyoterapistlerce önerilir; Cochrane'e göre yaşam kalitesini artırabilir", "B", ""],
      ["Uyarı: kallbad / bastu", "Soğuk hava ve sıcak buhar bazı hastalarda atağı tetikleyebilir", "D", "Kurtarıcı inhaleri yanınızda bulundurun"]
    ],
    ortaAsya: [
      ["Tuz mağarası (speleoterapi/haloterapi)", "Kırgızistan ve Orta Asya'da yaygın; Cochrane derlemesi kanıtı yetersiz buldu", "C", ""],
      ["Dağ havası tedavisi", "Kırgız yüksek rakım klinikleri", "C", "Ağır astımda yüksek rakım riskli olabilir"]
    ],
    lokman: [
      ["Uyarı", "İnhaler tedaviyi bırakmayın; bitkisel buharlar ve tütsüler atağı tetikleyebilir", "D", ""],
      ["Zerdeçal", "Antiinflamatuvar; küçük çalışmalar", "C", "Kan sulandırıcılarla kanama riski"]
    ]
  }
},
"Farenjit / Tonsillit (Boğaz enfeksiyonu)": {
  en: "Streptococcal pharyngitis",
  mesh: "Pharyngitis",
  ozet: "Boğaz enfeksiyonlarının çoğu viraldir ve destek tedavisiyle geçer. Centor/McIsaac skoru yüksek olanlarda hızlı strep testi veya kültür yapılır; A grubu streptokok kanıtlanırsa penisilin V ya da amoksisilin 1. seçenektir ve akut romatizmal ateş riskini azaltır. Cochrane'e göre şiddetli ağrıda tek doz kortikosteroid ağrıyı daha hızlı azaltabilir.",
  ilac: [
    ["Penisilin V (fenoksimetilpenisilin)", "Penisilin", "1. basamak strep tonsillitte", "R"],
    ["Amoksisilin", "Penisilin grubu", "1. basamak alternatif (özellikle çocuk)", "R"],
    ["Benzatin penisilin G", "Depo penisilin (IM)", "Tek enjeksiyon; uyum sorunu varsa", "R"],
    ["Sefaleksin / Sefadroksil", "1. kuşak sefalosporin", "Anafilaktik olmayan penisilin alerjisinde", "R"],
    ["Klindamisin / Azitromisin", "Linkozamid / Makrolid", "Ciddi penisilin alerjisinde; makrolid direncine dikkat", "R"],
    ["İbuprofen / Parasetamol", "Analjezik", "Ağrı ve ateş", "OTC"],
    ["Flurbiprofen / Benzidamin pastil-sprey", "Lokal antiinflamatuvar", "Lokal ağrı kesici", "OTC"],
    ["Deksametazon", "Kortikosteroid", "Şiddetli ağrıda tek doz, hekim kararıyla", "R"]
  ],
  yeni: [
    ["Tek doz kortikosteroid", "Onaylı", "Cochrane derlemesinde ağrının daha hızlı geçtiği gösterildi; rutin değil, seçilmiş olgularda."],
    ["Hızlı moleküler (PCR) strep testleri", "Onaylı", "Kısa sürede yüksek duyarlılıkla sonuç verir; kültür ihtiyacını azaltır."],
    ["Kısa süreli penisilin V rejimi", "Araştırma", "İsveç'te yapılan bir RKÇ'de standart süreye eşdeğer bulundu; ülke kılavuzlarına göre değişir."],
    ["A grubu streptokok aşısı", "Deneysel", "Romatizmal kalp hastalığını önlemeye yönelik aşı adayları erken faz çalışmalarda."]
  ],
  tetkik: {
    kan: [["wbc", "Bakteriyelde artabilir", "↑"], ["crp", "Bakteriyelde artabilir", "↑"], ["ASO (antistreptolizin O)", "Geçirilmiş strep enfeksiyonunu gösterir; akut tanıda kullanılmaz", "↑"], ["Monospot / EBV serolojisi", "Enfeksiyöz mononükleozda pozitif", "+"]],
    idrar: [["i_eritrosit", "Poststreptokokal glomerülonefrit gelişirse pozitif", "+"], ["i_protein", "Glomerülonefrit gelişirse pozitif", "+"]],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; peritonsiller/retrofaringeal apse şüphesinde boyun BT veya ultrason"]],
    diger: [["Hızlı strep antijen testi", "A grubu streptokoku gösterir"], ["Boğaz kültürü", "Altın standart"], ["Centor/McIsaac skoru", "Test kararı için"]]
  },
  gorsel: ["streptococcal pharyngitis tonsillar exudate", "strep throat palatal petechiae", "peritonsillar abscess CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kikyoto (Jie Geng Tang)", "Boğaz ağrısında gargara veya içerek", "C", "Meyan içerir; potasyum düşüşüne dikkat"],
      ["Shosaikotokakikyosekko", "Tonsillit ve boğaz iltihabında Japonya'da reçeteyle", "C", ""]
    ],
    isvec: [
      ["Salvia (adaçayı) gargarası", "Boğaz yatıştırıcı", "C", ""],
      ["Honung och ingefära (bal ve zencefil)", "Sıcak içecek; ağrıyı hafifletir", "D", "Bal 1 yaş altına verilmez"]
    ],
    ortaAsya: [
      ["Nar kabuğu kaynatması gargarası", "Özbek halk tıbbında büzücü gargara", "C", ""],
      ["Meyan kökü (İbn Sina)", "Boğaz yumuşatıcı", "C", "Potasyumu düşürür, tansiyonu yükseltir"]
    ],
    lokman: [
      ["Adaçayı + tuzlu su gargarası", "Boğaz ağrısında", "C", ""],
      ["Uyarı", "Kanıtlanmış strep tonsillitte antibiyotiği bitkisel yöntemlerle değiştirmeyin", "D", ""]
    ]
  }
},
"Orta kulak iltihabı (Otitis media)": {
  en: "Acute otitis media",
  mesh: "Otitis Media",
  ozet: "Akut orta kulak iltihabı çocuklarda sıktır ve çoğu kendiliğinden düzelir. Ağrı kontrolü temel tedavidir; 2 yaş üstü, hafif ve tek taraflı olgularda kısa süreli bekle-gör yaklaşımı uygundur. Ağır, iki taraflı, akıntılı olgularda ve küçük bebeklerde amoksisilin 1. seçenektir. Sık tekrarlayan veya kalıcı sıvılı olgularda ventilasyon tüpü düşünülebilir.",
  ilac: [
    ["Parasetamol / İbuprofen", "Analjezik", "1. basamak: ağrı ve ateş", "OTC"],
    ["Amoksisilin", "Penisilin grubu", "Antibiyotik gerekirse 1. seçenek", "R"],
    ["Amoksisilin-klavulanat", "Beta-laktam/beta-laktamaz inhibitörü", "Yakın zamanda amoksisilin almış veya tedavi yanıtsız", "R"],
    ["Sefdinir / Sefuroksim aksetil", "Sefalosporin", "Anafilaktik olmayan penisilin alerjisinde", "R"],
    ["Seftriakson", "3. kuşak sefalosporin (IM)", "Ağızdan alamayanlarda", "R"],
    ["Siprofloksasin-deksametazon kulak damlası", "Topikal kinolon + steroid", "Tüplü veya delik kulak zarında akıntıda", "R"],
    ["Pnömokok ve grip aşıları", "Aşı", "Korunmada", "R"]
  ],
  yeni: [
    ["Bekle-gör (gecikmeli reçete)", "Onaylı", "Cochrane derlemesine göre seçilmiş çocuklarda antibiyotik kullanımını azaltır, sonuçları kötüleştirmez."],
    ["Yapay zeka destekli otoskopi", "Araştırma", "Akıllı telefon otoskopları ve yapay zeka ile tanı doğruluğu çalışmalarda artırıldı."],
    ["Ksilitol", "Araştırma", "Cochrane derlemesine göre sağlıklı çocuklarda otit sıklığını azaltabilir; kanıt orta-düşük kesinlikte."],
    ["Probiyotikler", "Araştırma", "Tekrarlayan otitin önlenmesinde çelişkili sonuçlar."]
  ],
  tetkik: {
    kan: [["Kan tetkiki", "Genellikle gerekmez", "~"], ["crp", "Komplike olguda (mastoidit) artar", "↑"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; mastoidit veya kafa içi komplikasyonda temporal kemik BT/MR"]],
    diger: [["Otoskopi", "Kulak zarında bombeleşme, kızarıklık, akıntı"], ["Timpanometri", "Orta kulakta sıvı (tip B eğri)"]]
  },
  gorsel: ["acute otitis media bulging tympanic membrane", "otoscopy otitis media with effusion", "mastoiditis CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Juzentaihoto", "Japonya'da tekrarlayan otitli çocuklarda küçük RKÇ'de atak sıklığını azalttığı bildirildi", "B", ""],
      ["Kakkonto", "Erken dönem soğuk algınlığı eşlik ediyorsa", "C", "Efedra içerir"]
    ],
    isvec: [
      ["Värmekudde (ılık kompres)", "Kulak arkasına; ağrıyı hafifletir", "D", ""],
      ["Ljummen olja (ılık yağ damlası)", "Halk arasında ağrı için", "D", "Kulak zarı delikse veya akıntı varsa kulağa hiçbir şey damlatmayın"]
    ],
    ortaAsya: [
      ["Ilık tuz/kum torbası", "Kazak-Özbek halk tıbbında kulağa dıştan sıcak uygulama", "D", "Yanık riskine dikkat"],
      ["İbn Sina: ılık yağlar", "El-Kanun'da kulak ağrısı için", "D", "Kulak zarı delikse uygulanmaz"]
    ],
    lokman: [
      ["Sarımsaklı zeytinyağı damlası", "Halk arasında; bitkisel kulak damlaları küçük çalışmalarda ağrıda denendi", "C", "Kulak zarı delikse kullanılmaz"],
      ["Ilık soğan kompresi (dıştan)", "Geleneksel ağrı kesici uygulama", "D", ""]
    ]
  }
},
"Gastroenterit (Mide-bağırsak enfeksiyonu)": {
  en: "Acute gastroenteritis",
  mesh: "Gastroenteritis",
  ozet: "Tedavinin temeli sıvı-elektrolit kaybının yerine konmasıdır; hafif-orta dehidratasyonda oral rehidratasyon solüsyonu (ORS) IV sıvı kadar etkilidir. Çocuklarda kusmada ondansetron ORS'ye uyumu artırır; DSÖ çocuk ishalinde çinko önerir. Antibiyotik yalnızca ağır, kanlı ishal veya seçilmiş bakteriyel etkenlerde gerekir.",
  ilac: [
    ["Oral rehidratasyon solüsyonu (ORS)", "Elektrolit-glukoz solüsyonu", "1. basamak, tüm yaşlar", "OTC"],
    ["Ondansetron", "5-HT3 antagonisti antiemetik", "Kusmada; çocuklarda ORS'ye uyumu artırır", "R"],
    ["Loperamid", "Antidiyareik", "Ateşsiz, kansız erişkin ishalinde; küçük çocuklarda kullanılmaz", "OTC"],
    ["Rasekadotril", "Enkefalinaz inhibitörü", "İshal miktarını azaltır", "R"],
    ["Çinko", "Mineral", "Çocuk ishalinde (DSÖ önerisi)", "OTC"],
    ["Saccharomyces boulardii / Lactobacillus rhamnosus GG", "Probiyotik", "Kanıt çelişkili", "OTC"],
    ["Azitromisin / Siprofloksasin", "Antibiyotik", "Ağır, kanlı ishal veya kanıtlanmış bakteriyel etken", "R"],
    ["İzotonik IV sıvı", "Sıvı tedavisi", "Ağır dehidratasyon", "H"]
  ],
  yeni: [
    ["Rotavirüs aşıları", "Onaylı", "Çocuklarda ağır rotavirüs gastroenteritini ve hastaneye yatışı belirgin azalttı."],
    ["Multipleks PCR dışkı panelleri", "Onaylı", "Etkeni hızlı belirler; seçilmiş ağır olgularda kullanılır."],
    ["Probiyotikler", "Araştırma", "Güncel Cochrane derlemesi ishal süresine etkisinin belirsiz olduğunu bildirdi."],
    ["Norovirüs aşıları", "Deneysel", "Faz 2-3 çalışmalarda değerlendiriliyor."]
  ],
  tetkik: {
    kan: [["na", "Dehidratasyonda yüksek veya düşük olabilir", "~"], ["k", "Kayıpla düşebilir", "↓"], ["ure", "Dehidratasyonda artar", "↑"], ["kreatinin", "Ağır dehidratasyonda artabilir", "↑"], ["wbc", "Bakteriyelde artabilir", "~"]],
    idrar: [["i_dansite", "Dehidratasyonda yüksek", "↑"], ["i_keton", "Açlık ve kusmada pozitif", "+"]],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; akut karın şüphesinde batın ultrasonu veya BT"]],
    diger: [["Dışkı kültürü / PCR paneli", "Kanlı ishal, ağır olgu veya salgında"], ["Dışkıda lökosit / kalprotektin", "İnflamatuvar ishal"]]
  },
  gorsel: ["rotavirus electron micrograph", "norovirus electron micrograph", "dehydration signs child"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goreisan (Wu Ling San)", "Japonya'da kusma-ishalli çocuklarda sıvı dengesizliğinde kullanılır; küçük çalışmalar", "C", ""],
      ["Hangeshashinto", "İshal ve mide rahatsızlığında", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Blåbärssoppa (kuru yaban mersini çorbası)", "İsveç'te ishalde geleneksel", "C", ""],
      ["Vätskeersättning (sıvı-tuz yerine koyma)", "Klasik rehidratasyon; hazır ORS tercih edilir", "A", "Ev yapımında ölçü hatası tehlikelidir"]
    ],
    ortaAsya: [
      ["Kuru nar kabuğu kaynatması", "Özbek-Türkmen halk tıbbında ishalde büzücü", "C", ""],
      ["Kımız ve fermente süt ürünleri", "İyileşme döneminde", "D", "Akut dönemde kımızın laksatif etkisi olabilir"]
    ],
    lokman: [
      ["Keçiboynuzu tozu", "Çocuk ishalinde küçük RKÇ'lerde süreyi kısalttığı bildirildi", "B", ""],
      ["Pirinç suyu, haşlanmış patates, yoğurt", "Hafif diyet", "D", ""]
    ]
  }
},
"Gastrit": {
  en: "Gastritis",
  mesh: "Gastritis",
  ozet: "Tedavi nedene yöneliktir: H. pylori varsa eradikasyon, NSAİİ ilişkiliyse ilacın kesilmesi ve PPI. Maastricht VI uzlaşı raporu klaritromisin direncinin yüksek olduğu bölgelerde bizmutlu dörtlü tedaviyi öne çıkarır ve tedavi sonrası eradikasyonun doğrulanmasını önerir. Alkol ve sigaranın bırakılması iyileşmeyi destekler.",
  ilac: [
    ["Omeprazol / Lansoprazol / Pantoprazol / Esomeprazol", "Proton pompası inhibitörü (PPI)", "1. basamak asit baskılama", "R"],
    ["Bizmut + tetrasiklin + metronidazol + PPI", "H. pylori bizmutlu dörtlü tedavi", "Klaritromisin direnci yüksek bölgelerde (Türkiye dahil) 1. seçenek", "R"],
    ["Amoksisilin + klaritromisin + PPI", "Üçlü tedavi", "Yalnızca klaritromisin direnci düşük bölgelerde", "R"],
    ["Vonoprazan", "Potasyum-kompetitif asit blokeri (P-CAB)", "H. pylori tedavisinde ve asit baskılamada", "R"],
    ["Famotidin", "H2 reseptör blokeri", "Hafif belirtilerde", "OTC"],
    ["Alüminyum/magnezyum hidroksit, Aljinat", "Antasit", "Belirti rahatlatma", "OTC"],
    ["Sukralfat", "Mukoza koruyucu", "Seçilmiş olgularda", "R"]
  ],
  yeni: [
    ["Vonoprazan bazlı ikili/üçlü tedavi", "Onaylı", "ABD ve Japonya'da onaylı; RKÇ'lerde PPI bazlı üçlü tedaviye üstün eradikasyon oranları."],
    ["Direnç testine göre kişiselleştirilmiş tedavi", "Araştırma", "Dışkı/biyopsi PCR ile klaritromisin direncine göre seçim; meta-analizlerde başarıyı artırıyor."],
    ["Probiyotik eklenmesi", "Araştırma", "Meta-analizler yan etkileri azaltabileceğini ve eradikasyonu hafif artırabileceğini gösterir."]
  ],
  tetkik: {
    kan: [["hb", "Kronik kanamada düşebilir", "↓"], ["ferritin", "Demir eksikliğinde düşük", "↓"], ["b12", "Otoimmün (atrofik) gastritte düşük", "↓"], ["H. pylori serolojisi", "Geçirilmiş enfeksiyonu gösterir; aktif enfeksiyon için uygun değil", "+"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; perforasyon veya komplikasyon şüphesinde batın BT"]],
    diger: [["Üre nefes testi", "Aktif H. pylori tanısı ve tedavi sonrası kontrol"], ["Dışkıda H. pylori antijeni", "Aktif enfeksiyon"], ["Endoskopi + biyopsi", "Alarm bulgusunda veya ileri yaşta yeni başlangıçta"]]
  },
  gorsel: ["gastritis endoscopy", "Helicobacter pylori histology", "atrophic gastritis histopathology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Rikkunshito", "Fonksiyonel dispepsi ve mide şikayetlerinde; Japonya'da RKÇ'leri var", "A", "Meyan içerir; potasyum düşüşüne dikkat"],
      ["Hangeshashinto", "Mide yanması ve bulantıda", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Kamomillte (papatya çayı)", "Mideyi yatıştırıcı geleneksel çay", "C", ""],
      ["Linfröslem (keten tohumu jölesi)", "Mukoza kaplayıcı halk uygulaması", "D", ""]
    ],
    ortaAsya: [
      ["Mumiyo", "Kazak-Kırgız halk tıbbında ülser/gastritte", "C", "Saflığı belirsiz ürünlerde ağır metal riski"],
      ["Deniz iğdesi (oblepiha) yağı", "Mukoza onarımı için; hayvan çalışmaları", "C", ""]
    ],
    lokman: [
      ["Meyan kökü (glisirizinsiz DGL formu)", "Mide koruyucu; DGL formu daha güvenli", "C", "Normal meyan potasyumu düşürür, tansiyonu yükseltir"],
      ["Ebegümeci, keten tohumu", "Mukoza kaplayıcı", "D", ""],
      ["Bal", "H. pylori üzerine laboratuvar verisi", "C", "Diyabette miktara dikkat"]
    ]
  }
},
"Reflü (GÖRH)": {
  en: "Gastroesophageal reflux disease",
  mesh: "Gastroesophageal Reflux",
  ozet: "Kilo verme, yatağın baş tarafını yükseltme ve yatmadan önce yemekten kaçınma gibi yaşam tarzı değişiklikleri ilk adımdır. Tipik belirtilerde PPI denemesi yapılır; yanıtsız veya alarm bulgulu olgularda endoskopi gerekir. Uzun süreli kullanımda en düşük etkili PPI dozu hedeflenir. Seçilmiş hastalarda laparoskopik fundoplikasyon veya manyetik sfinkter güçlendirme uygulanır.",
  ilac: [
    ["Omeprazol / Esomeprazol / Pantoprazol / Lansoprazol", "Proton pompası inhibitörü (PPI)", "1. basamak; eroziv özofajit", "R"],
    ["Vonoprazan", "Potasyum-kompetitif asit blokeri (P-CAB)", "Eroziv özofajitte iyileşme ve idame", "R"],
    ["Famotidin", "H2 reseptör blokeri", "Hafif ve gece belirtilerinde", "OTC"],
    ["Sodyum aljinat", "Reflü bariyeri", "Yemek sonrası belirtilerde", "OTC"],
    ["Mg/Al hidroksit, kalsiyum karbonat", "Antasit", "Ara sıra belirtilerde", "OTC"],
    ["Baklofen", "GABA-B agonisti", "Seçilmiş dirençli olgularda, uzman kontrolünde", "R"],
    ["Metoklopramid / Domperidon", "Prokinetik", "Gastroparezi eşlik ederse; yan etkiler nedeniyle sınırlı", "R"]
  ],
  yeni: [
    ["Vonoprazan", "Onaylı", "Eroziv özofajitte faz 3 çalışmada iyileşme ve idamede lansoprazolden üstün bulundu."],
    ["Manyetik sfinkter güçlendirme (LINX)", "Onaylı", "Alt özofagus sfinkterine yerleştirilen manyetik halka; seçilmiş hastalarda PPI ihtiyacını azaltır."],
    ["Transoral insizyonsuz fundoplikasyon (TIF)", "Onaylı", "Endoskopik reflü önleyici işlem; uzun dönem verisi sınırlı."],
    ["Tegoprazan, fexuprazan", "Araştırma", "Güney Kore'de kullanılan diğer P-CAB'lar; başka ülkelerde çalışmalar sürüyor."]
  ],
  tetkik: {
    kan: [["hb", "Eroziv özofajitte kronik kanamayla düşebilir", "↓"], ["b12", "Uzun süreli PPI kullanımında düşebilir", "↓"]],
    idrar: [],
    goruntu: [["Baryumlu özofagus grafisi", "Hiatal herni, darlık; tanıda rutin değil"]],
    diger: [["Üst GİS endoskopisi", "Özofajit (LA sınıflaması), Barrett özofagusu"], ["24 saat pH-empedans", "PPI yanıtsız olguda veya cerrahi öncesi"], ["Özofagus manometrisi", "Cerrahi öncesi motilite değerlendirmesi"]]
  },
  gorsel: ["reflux esophagitis endoscopy", "Barrett esophagus endoscopy", "hiatal hernia barium swallow"],
  derm: false,
  gelenek: {
    kampo: [
      ["Rikkunshito", "PPI'ya yanıtsız reflüde ek tedavi olarak Japonya'da RKÇ var", "B", "Meyan içerir"],
      ["Hangeshashinto", "Mide yanması ve bulantıda", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Höjd sänggavel (yatak başını yükseltme)", "İsveç'te önerilen yaşam tarzı önlemi", "B", ""],
      ["Kamomill / linfrö", "Yatıştırıcı içecekler", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina: az ve sık yemek, yemekten hemen sonra yatmama", "Mide rejimi", "D", ""],
      ["Meyan kökü", "Mide yatıştırıcı", "C", "Potasyumu düşürür, tansiyonu yükseltir"]
    ],
    lokman: [
      ["Rezene ve papatya çayı", "Hazımsızlıkta", "C", "Nane çayı reflüyü artırabilir"],
      ["Keçiboynuzu", "Bebeklerde reflüde mama koyulaştırıcı olarak kullanılır", "B", "Bebeklerde yalnızca hekim önerisiyle"]
    ]
  }
},
"İrritabl bağırsak sendromu (İBS)": {
  en: "Irritable bowel syndrome",
  mesh: "Irritable Bowel Syndrome",
  ozet: "Tedavi baskın belirtiye (ishal, kabızlık, karışık) göre kişiselleştirilir. Düşük FODMAP diyeti, çözünür lif (psyllium), düzenli egzersiz ve psikolojik tedaviler (BDT, bağırsak odaklı hipnoterapi) kanıta dayalıdır. Ağrıda antispazmodikler, nane yağı ve düşük doz trisiklik antidepresanlar; kabızlıkta linaklotid gibi sekretagoglar, ishalde rifaksimin veya eluksadolin kullanılabilir.",
  ilac: [
    ["Psyllium (ispagula)", "Çözünür lif", "1. basamak, özellikle kabızlık baskın", "OTC"],
    ["Mebeverin / Otilonyum / Hiyosin butilbromür", "Antispazmodik", "Ağrı ve kramp", "R"],
    ["Nane yağı (enterik kaplı kapsül)", "Bitkisel antispazmodik", "RKÇ'lerle desteklenir", "OTC"],
    ["Amitriptilin (düşük doz)", "Trisiklik antidepresan (nöromodülatör)", "Ağrı baskın; ATLANTIS RKÇ'si destekler", "R"],
    ["Linaklotid", "Guanilat siklaz-C agonisti", "Kabızlık baskın İBS", "R"],
    ["Loperamid", "Antidiyareik", "İshal baskın, semptomatik", "OTC"],
    ["Rifaksimin", "Emilmeyen antibiyotik", "İshal baskın İBS", "R"],
    ["Eluksadolin", "Karışık opioid reseptör ligandı", "İshal baskın; safra kesesi olmayanlarda kullanılmaz", "R"]
  ],
  yeni: [
    ["Birinci basamakta düşük doz amitriptilin", "Onaylı", "ATLANTIS (2023) RKÇ'sinde birinci basamakta etkili ve güvenli bulundu."],
    ["Bağırsak odaklı hipnoterapi ve dijital BDT", "Onaylı", "RKÇ'lerde belirtilerde kalıcı iyileşme; uygulama tabanlı programlar geliştiriliyor."],
    ["Tenapanor", "Onaylı", "NHE3 inhibitörü; kabızlık baskın İBS'de ABD'de onaylı."],
    ["Fekal mikrobiyota nakli", "Araştırma", "RKÇ sonuçları çelişkili; rutin önerilmez."]
  ],
  tetkik: {
    kan: [["hb", "Normal olmalı; düşükse başka tanı araştırılır", "~"], ["crp", "Normal", "~"], ["Doku transglutaminaz IgA", "Çölyakı dışlamak için; negatif olmalı", "-"], ["tsh", "Tiroid hastalığını dışlamak için; normal", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; alarm bulgusunda kolonoskopi veya BT"]],
    diger: [["Fekal kalprotektin", "İnflamatuvar bağırsak hastalığını dışlamak için normal olmalı"], ["Roma IV kriterleri", "Tanı belirti tabanlıdır"], ["Kolonoskopi", "Alarm bulgusunda veya ileri yaşta"]]
  },
  gorsel: ["irritable bowel syndrome illustration", "normal colonoscopy", "Bristol stool chart"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishikashakuyakuto", "Karın ağrısı ve şişkinlikte; Japonya'da İBS'de kullanılır", "C", ""],
      ["Daikenchuto", "Karında soğukluk, gaz ve kabızlıkta; karın ameliyatları sonrası RKÇ'leri var", "B", ""]
    ],
    isvec: [
      ["Pepparmyntolja (nane yağı kapsülü)", "İsveç eczanelerinde yaygın; RKÇ desteği var", "A", "Reflüyü artırabilir"],
      ["Linfrö (keten tohumu)", "Kabızlık baskında lif kaynağı", "C", "Bol su ile alınmalı"]
    ],
    ortaAsya: [
      ["Kımız ve fermente süt ürünleri", "Bağırsak florası için geleneksel", "C", ""],
      ["Kimyon / rezene (İbn Sina)", "Gaz söktürücü", "C", ""]
    ],
    lokman: [
      ["Rezene, anason, kimyon çayı", "Gaz ve krampta", "C", ""],
      ["Zerdeçal", "Küçük çalışmalarda karışık sonuçlar", "C", "Kan sulandırıcılarla kanama riski; safra taşında dikkat"]
    ]
  }
},
"Kabızlık (Fonksiyonel)": {
  en: "Functional constipation",
  mesh: "Constipation",
  ozet: "Önce lif ve sıvı alımı artırılır, fiziksel aktivite ve tuvalet alışkanlığı düzenlenir. Yanıt yoksa ozmotik laksatifler (özellikle polietilen glikol) 1. basamak ilaçtır; gerekirse uyarıcı laksatifler eklenir. Dirençli kronik olgularda prukaloprid ve linaklotid gibi ilaçlar, pelvik taban bozukluğunda biyofeedback tedavisi önerilir.",
  ilac: [
    ["Psyllium / Metilselüloz", "Hacim artırıcı lif", "1. basamak", "OTC"],
    ["Polietilen glikol (makrogol)", "Ozmotik laksatif", "1. basamak ilaç; çocuklarda da", "OTC"],
    ["Laktüloz", "Ozmotik laksatif", "Alternatif; gaz yapabilir", "OTC"],
    ["Magnezyum oksit / hidroksit", "Salin ozmotik laksatif", "Böbrek yetmezliğinde dikkat", "OTC"],
    ["Bisakodil / Sennozidler", "Uyarıcı laksatif", "Kurtarıcı veya ek tedavi", "OTC"],
    ["Gliserin / bisakodil fitil", "Rektal laksatif", "Hızlı etki", "OTC"],
    ["Prukaloprid", "5-HT4 agonisti", "Laksatife dirençli kronik kabızlık", "R"],
    ["Linaklotid / Lubiproston", "Sekretagog", "Dirençli kronik kabızlık", "R"]
  ],
  yeni: [
    ["Elobiksibat", "Onaylı", "İleal safra asidi taşıyıcı inhibitörü; Japonya'da kronik kabızlıkta onaylı."],
    ["Biyofeedback tedavisi", "Onaylı", "Dissinerjik defekasyonda RKÇ'lerde laksatiflerden üstün bulundu."],
    ["Titreşimli kapsül", "Onaylı", "ABD'de kronik kabızlıkta onaylı, kolonda titreşimle hareketi uyaran oral cihaz."],
    ["Kivi", "Araştırma", "RKÇ'lerde psyllium ve kuru eriğe benzer etkinlik; bazı kılavuzlarda yer almaya başladı."]
  ],
  tetkik: {
    kan: [["tsh", "Hipotiroidiyi dışlamak için", "~"], ["ca", "Hiperkalsemiyi dışlamak için", "~"], ["glukoz", "Diyabeti dışlamak için", "~"], ["hb", "Düşükse alarm bulgusu", "~"]],
    idrar: [],
    goruntu: [["Direkt batın grafisi", "Fekal yük; rutin değil"], ["Defekografi", "Pelvik taban bozukluğu şüphesinde"]],
    diger: [["Anorektal manometri", "Dissinerji"], ["Kolon geçiş zamanı", "Yavaş geçişli kabızlık"], ["Kolonoskopi", "Alarm bulgusunda"]]
  },
  gorsel: ["fecal loading abdominal x-ray", "Bristol stool chart", "defecography"],
  derm: false,
  gelenek: {
    kampo: [
      ["Daiokanzoto", "Japonya'da kabızlıkta kullanılır; küçük kontrollü çalışma var", "B", "Uyarıcı (rhubarb) içerir; uzun kullanımda bağımlılık; meyan içerir"],
      ["Mashiningan", "Yaşlılarda kuru dışkılı kabızlıkta", "C", ""]
    ],
    isvec: [
      ["Katrinplommon (kuru erik)", "İsveç'te klasik; RKÇ'lerde psylliuma benzer etki", "A", ""],
      ["Linfrö (keten tohumu)", "Lif kaynağı", "B", "Bol su ile alınmalı"]
    ],
    ortaAsya: [
      ["Kuru kayısı ve incir", "Özbek-Türkmen geleneğinde", "C", ""],
      ["İbn Sina: zeytinyağı ve yumuşak gıdalar", "El-Kanun'da kabızlık rejimi", "D", ""]
    ],
    lokman: [
      ["Sinameki", "Uyarıcı laksatif bitki", "B", "Uzun kullanımda bağırsak tembelliği ve elektrolit kaybı"],
      ["Zeytinyağı, kuru meyve, bol su", "Geleneksel öneri", "C", ""]
    ]
  }
},
"Apandisit": {
  en: "Acute appendicitis",
  mesh: "Appendicitis",
  ozet: "Standart tedavi apendektomidir (çoğunlukla laparoskopik) ve cerrahi öncesi profilaktik antibiyotik verilir. BT ile doğrulanmış komplike olmayan seçilmiş olgularda antibiyotik-önce yaklaşımı (CODA çalışması) bir seçenektir; ancak bir kısmında sonradan ameliyat gerekir. Perforasyon ve apsede antibiyotik ve perkütan drenaj gerekebilir. Acil tıbbi durumdur.",
  ilac: [
    ["Apendektomi (laparoskopik)", "Cerrahi", "Standart tedavi", "H"],
    ["Seftriakson + Metronidazol", "Sefalosporin + nitroimidazol", "Cerrahi öncesi ve antibiyotik-önce yaklaşımında", "H"],
    ["Piperasilin-tazobaktam", "Geniş spektrum beta-laktam", "Perforasyon, komplike olgu", "H"],
    ["Ertapenem", "Karbapenem", "Antibiyotik-önce yaklaşımında IV başlangıç seçeneği", "H"],
    ["Amoksisilin-klavulanat / Siprofloksasin + metronidazol", "Oral antibiyotik", "Antibiyotik-önce yaklaşımında devam", "R"],
    ["IV parasetamol / Morfin", "Analjezik", "Ağrı kontrolü (tanıyı geciktirmez)", "H"]
  ],
  yeni: [
    ["Antibiyotik-önce tedavi", "Onaylı", "CODA (2020) RKÇ'sinde seçilmiş olgularda yaşam kalitesi benzer; bir kısmında sonradan ameliyat gerekti."],
    ["Aynı gün taburculukla laparoskopik apendektomi", "Onaylı", "Komplike olmayan olgularda güvenli olduğu gözlemsel çalışmalarda gösterildi."],
    ["Yapay zeka destekli tanı modelleri", "Araştırma", "Klinik skorlar ve görüntülemeyi birleştiren modeller geliştiriliyor."]
  ],
  tetkik: {
    kan: [["wbc", "Artmış", "↑"], ["notrofil", "Artmış (sola kayma)", "↑"], ["crp", "Artmış; perforasyonda belirgin", "↑"], ["bhcg", "Kadınlarda ektopik gebeliği dışlamak için", "-"]],
    idrar: [["i_lokosit", "Apendiks mesaneye yakınsa hafif pozitif olabilir", "~"], ["i_eritrosit", "Böbrek taşı ayrımı için; hafif pozitif olabilir", "~"]],
    goruntu: [["Batın ultrasonu", "Çocuk ve gebelerde ilk; çapı artmış, sıkıştırılamayan apendiks"], ["Kontrastlı batın BT", "Erişkinde en duyarlı; duvar kalınlaşması, çevre yağ dokusu kirlenmesi, apendikolit"], ["MR", "Gebelikte ultrason belirsizse"]],
    diger: [["Alvarado skoru", "Klinik olasılık"], ["Fizik muayene", "McBurney noktasında hassasiyet, rebound"]]
  },
  gorsel: ["acute appendicitis CT", "acute appendicitis ultrasound", "appendicolith CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca ameliyat sonrası iyileşmede hekim onayıyla", "D", ""],
      ["Daikenchuto", "Japonya'da karın ameliyatları sonrası bağırsak hareketleri için RKÇ'lerle araştırıldı", "B", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Karına sıcak uygulama veya lavman yapmayın; perforasyon riski. Hemen 112", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Kum terapisi veya sıcak uygulama yapılmaz; hemen hastaneye başvurun", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Hacamat, müshil ve bitkisel karışımlar uygulanmaz", "D", ""],
      ["İyileşme döneminde hafif diyet", "Çorba, yoğurt; hekim önerisiyle", "D", ""]
    ]
  }
},
"Safra kesesi taşı / Kolesistit": {
  en: "Cholelithiasis and acute cholecystitis",
  mesh: "Cholecystitis",
  ozet: "Belirtisiz safra taşları genellikle izlenir. Belirti veren taşlarda ve akut kolesistitte laparoskopik kolesistektomi standart tedavidir; akut kolesistitte erken ameliyat önerilir. Biliyer kolik ağrısında NSAİİ'ler ilk seçenektir; kolesistitte antibiyotik eklenir. Cerrahi riski yüksek hastalarda perkütan veya endoskopik drenaj, koledok taşında ERCP uygulanır.",
  ilac: [
    ["Laparoskopik kolesistektomi", "Cerrahi", "Belirti veren taş ve kolesistitte standart", "H"],
    ["Diklofenak / İndometazin", "NSAİİ", "Biliyer kolik ağrısında 1. seçenek", "R"],
    ["Seftriakson + Metronidazol", "Antibiyotik", "Akut kolesistit", "H"],
    ["Piperasilin-tazobaktam", "Geniş spektrum", "Ağır kolesistit veya kolanjit", "H"],
    ["Ursodeoksikolik asit", "Safra asidi", "Seçilmiş küçük kolesterol taşları; hızlı kilo kaybında önleme", "R"],
    ["Hiyosin butilbromür", "Antispazmodik", "Kolik ağrıda ek", "R"],
    ["ERCP + sfinkterotomi", "Endoskopik işlem", "Koledok taşı, kolanjit", "H"]
  ],
  yeni: [
    ["EUS eşliğinde safra kesesi drenajı", "Onaylı", "Ameliyata uygun olmayanlarda perkütan drenaja alternatif; RKÇ'de daha az yeniden girişim bildirildi."],
    ["Ursodeoksikolik asit ile taş önleme", "Onaylı", "Bariatrik cerrahi sonrası taş oluşumunu azalttığı meta-analizlerde gösterildi."],
    ["Aynı seansta ERCP ve kolesistektomi", "Araştırma", "Koledok taşı olanlarda hastanede kalış süresini azaltabilir."]
  ],
  tetkik: {
    kan: [["wbc", "Kolesistitte artmış", "↑"], ["crp", "Kolesistitte artmış", "↑"], ["bilirubin", "Koledok taşında artar", "↑"], ["alp", "Kolestazda artar", "↑"], ["ggt", "Kolestazda artar", "↑"], ["alt", "Taş geçişinde geçici artış", "↑"], ["lipaz", "Biliyer pankreatitte artar", "↑"]],
    idrar: [["i_bilirubin", "Tıkanma sarılığında pozitif", "+"]],
    goruntu: [["Batın ultrasonu", "Akustik gölgeli taş, kese duvar kalınlaşması, perikolesistik sıvı, ultrasonik Murphy"], ["MRCP", "Koledok taşı şüphesinde"], ["HIDA sintigrafisi", "Ultrason belirsizse; kesenin dolmaması kolesistiti gösterir"]],
    diger: [["Fizik muayene", "Murphy bulgusu"], ["Tokyo kılavuzu kriterleri", "Kolesistit tanı ve şiddeti"]]
  },
  gorsel: ["gallstones ultrasound acoustic shadow", "acute cholecystitis ultrasound", "gallstones specimen"],
  derm: false,
  gelenek: {
    kampo: [
      ["Daisaikoto", "Japonya'da üst karın sıkışması ve safra yolu yakınmalarında geleneksel", "D", ""],
      ["Uyarı", "Ateşli kolesistit ve sarılık acil durumdur; geleneksel yöntemler yerine geçmez", "D", ""]
    ],
    isvec: [
      ["Maskrosrot (karahindiba kökü)", "Halk arasında safra söktürücü", "C", "Safra yolu tıkanıklığında kullanılmaz"],
      ["Fettsnål kost (az yağlı diyet)", "Atakları azaltmak için", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina: safra rejimi, hafif ve ekşi gıdalar", "El-Kanun'da safra fazlalığı için", "D", ""],
      ["Deniz iğdesi (oblepiha) yağı", "Hayvan çalışmalarında safra metabolizması", "C", ""]
    ],
    lokman: [
      ["Enginar yaprağı", "Hazımsızlıkta küçük RKÇ'ler; safra akışını artırır", "B", "Safra yolu tıkanıklığında ve taş atağında kullanılmaz"],
      ["Uyarı: zeytinyağı-limon taş düşürme kürü", "Çıkan topaklar taş değil sabunlaşmış yağdır; taş sıkışma riski", "D", ""]
    ]
  }
},
"Hepatit (Karaciğer iltihabı)": {
  en: "Viral hepatitis",
  mesh: "Hepatitis",
  ozet: "Tedavi nedene bağlıdır. Akut hepatit A ve çoğu hepatit E destek tedavisiyle geçer. Kronik hepatit B'de tenofovir veya entekavir viral baskılama sağlar; hepatit C'de pangenotipik doğrudan etkili antivirallerle %95'in üzerinde kür elde edilir. Otoimmün hepatitte immünsüpresif tedavi verilir. Alkol bırakılmalı, hepatit A ve B aşıları yapılmalıdır.",
  ilac: [
    ["Tenofovir (TDF/TAF)", "Nükleotid analoğu", "Kronik hepatit B 1. seçenek", "R"],
    ["Entekavir", "Nükleozid analoğu", "Kronik hepatit B 1. seçenek", "R"],
    ["Sofosbuvir/velpatasvir", "Pangenotipik doğrudan etkili antiviral (DEA)", "Hepatit C", "R"],
    ["Glekaprevir/pibrentasvir", "Pangenotipik DEA", "Hepatit C", "R"],
    ["Peginterferon alfa", "İnterferon", "Seçilmiş hepatit B ve hepatit D", "H"],
    ["Bulevirtid", "Giriş inhibitörü", "Kronik hepatit D (Avrupa'da onaylı)", "H"],
    ["Prednizolon + Azatiyoprin", "İmmünsüpresif", "Otoimmün hepatit", "R"],
    ["Hepatit A ve B aşıları", "Aşı", "Korunma", "R"]
  ],
  yeni: [
    ["Bulevirtid", "Onaylı", "Hepatit D'de AB'de onaylı ilk ilaç; virüsün karaciğer hücresine girişini engeller."],
    ["Bepirovirsen", "Araştırma", "Hepatit B için antisens oligonükleotid; faz 2'de bazı hastalarda HBsAg kaybı sağlandı."],
    ["siRNA ve terapötik aşı kombinasyonları", "Araştırma", "Hepatit B'de fonksiyonel kür hedefiyle HBsAg üretimini baskılayan ilaçlar klinik çalışmalarda."],
    ["Kronik hepatit E'de ribavirin", "Araştırma", "Bağışıklığı baskılanmış hastalarda endikasyon dışı kullanılır; gözlemsel veriler destekler."]
  ],
  tetkik: {
    kan: [["alt", "Belirgin artmış", "↑"], ["ast", "Artmış", "↑"], ["bilirubin", "Sarılıkta artmış", "↑"], ["inr", "Ağır hasarda uzar", "↑"], ["albumin", "Kronik hastalıkta düşer", "↓"], ["HBsAg / Anti-HCV / Anti-HAV IgM", "Etkeni belirler", "+"]],
    idrar: [["i_bilirubin", "Pozitif (koyu idrar)", "+"], ["i_urobilinojen", "Artabilir", "↑"]],
    goruntu: [["Batın ultrasonu", "Karaciğer ekojenitesi, siroz bulguları; tıkanma sarılığının dışlanması"], ["Elastografi (FibroScan)", "Fibrozis derecesi"]],
    diger: [["HBV DNA / HCV RNA", "Viral yük"], ["Karaciğer biyopsisi", "Seçilmiş olgularda"]]
  },
  gorsel: ["viral hepatitis liver histology", "jaundice sclera", "liver cirrhosis ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shosaikoto", "Japonya'da kronik hepatitte kullanıldı", "C", "İnterferonla birlikte interstisyel pnömoni bildirildi; birlikte kullanılmaz"]
    ],
    isvec: [
      ["Mjölktistel (deve dikeni, silimarin)", "Yaygın takviye; Cochrane derlemesinde belirgin yarar gösterilmedi", "C", "Bazı ilaçların metabolizmasını etkileyebilir"],
      ["Uyarı: alkol", "Karaciğer hastalığında alkol tamamen bırakılmalı", "D", ""]
    ],
    ortaAsya: [
      ["Mumiyo", "Halk arasında karaciğer için", "D", "Saflığı belirsiz ürünlerde ağır metal karaciğere zarar verebilir"],
      ["Deniz iğdesi (oblepiha)", "Antioksidan; hayvan çalışmaları", "C", ""]
    ],
    lokman: [
      ["Uyarı: karakafes otu", "İçten kullanımı karaciğere ciddi zarar verir; asla kullanılmamalı", "D", ""],
      ["Uyarı: bitkisel karışımlar", "Bazı bitkisel ürünler toksik hepatite yol açabilir; hekime danışın", "D", ""],
      ["Enginar", "Hazımsızlıkta; hepatitte etkinliği kanıtlanmamış", "C", ""]
    ]
  }
},
"Hemoroid (Basur)": {
  en: "Hemorrhoids",
  mesh: "Hemorrhoids",
  ozet: "Tedavi lifli beslenme, yeterli sıvı ve ıkınmadan kaçınmayla başlar; lif takviyesi kanamayı ve belirtileri azaltır. Kısa süreli topikal ürünler ve flavonoidler belirtileri hafifletebilir. Dirençli iç hemoroidde lastik bant ligasyonu, ileri evrelerde hemoroidektomi veya stapler yöntemleri; trombozlu dış hemoroidde erken dönemde eksizyon uygulanabilir.",
  ilac: [
    ["Psyllium / lif takviyesi", "Hacim artırıcı lif", "1. basamak", "OTC"],
    ["Mikronize pürifiye flavonoid fraksiyonu (diosmin-hesperidin)", "Flebotonik", "Akut atak ve kanamada", "OTC"],
    ["Lidokain içeren topikal krem", "Lokal anestezik", "Ağrı", "OTC"],
    ["Hidrokortizon içeren topikal", "Kortikosteroid", "Kısa süreli kaşıntı ve iltihapta", "OTC"],
    ["Nifedipin / Diltiazem (topikal)", "Kalsiyum kanal blokeri", "Trombozlu dış hemoroid ve fissür ağrısında", "R"],
    ["Polietilen glikol / Laktüloz", "Ozmotik laksatif", "Kabızlık eşlik ederse", "OTC"],
    ["Lastik bant ligasyonu", "Ofis işlemi", "Evre 1-3 iç hemoroid", "H"],
    ["Hemoroidektomi", "Cerrahi", "Evre 3-4, dirençli olgular", "H"]
  ],
  yeni: [
    ["Doppler rehberli hemoroid arter ligasyonu (HAL-RAR)", "Onaylı", "Daha az ağrılı; nüks oranı klasik hemoroidektomiden biraz yüksek."],
    ["Lazer hemoroidoplasti", "Araştırma", "Küçük çalışmalarda daha az ağrı; uzun dönem verisi sınırlı."],
    ["Hemoroid arter embolizasyonu", "Araştırma", "Girişimsel radyolojik yöntem; erken çalışmalarda kanamada başarı."]
  ],
  tetkik: {
    kan: [["hb", "Kronik kanamada düşebilir", "↓"], ["ferritin", "Demir eksikliğinde düşük", "↓"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; ileri yaş veya alarm bulgusunda kolonoskopi"]],
    diger: [["Anoskopi / rektal muayene", "İç hemoroid evrelemesi"], ["Kolonoskopi", "Kolorektal kanseri dışlamak için seçilmiş olgularda"]]
  },
  gorsel: ["internal hemorrhoids anoscopy", "thrombosed external hemorrhoid", "hemorrhoid grading diagram"],
  derm: false,
  gelenek: {
    kampo: [
      ["Otsujito", "Japonya'da hemoroidde reçeteyle kullanılır; küçük çalışmalar", "C", "Meyan içerir"],
      ["Shiunko (merhem)", "Dıştan; yanık ve hemoroidde", "C", ""]
    ],
    isvec: [
      ["Sittbad (oturma banyosu)", "Ilık su banyosu ağrıyı azaltır", "C", ""],
      ["Ekbark (meşe kabuğu) banyosu", "Büzücü halk uygulaması", "D", ""]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı fitili", "Rusya ve Orta Asya'da yaygın", "C", ""],
      ["Mumiyo merhemi", "Kırgız-Kazak halk tıbbında", "D", "Saflığı belirsiz ürünlerde kontaminasyon riski"]
    ],
    lokman: [
      ["At kestanesi ekstresi", "Damar güçlendirici; venöz yetmezlikte RKÇ'ler", "B", "Çiğ tohumu zehirlidir; kan sulandırıcılarla dikkat"],
      ["Sarı kantaron yağı (dıştan)", "Yara iyileştirici", "C", "Güneşe duyarlılık yapabilir"]
    ]
  }
},
"Migren": {
  en: "Migraine",
  mesh: "Migraine Disorders",
  ozet: "Hafif ataklarda NSAİİ veya parasetamol, orta-ağır ataklarda triptanlar ilk seçenektir; triptan uygun değilse gepantlar veya lasmiditan kullanılabilir. Sık atak yaşayanlarda koruyucu tedavi (beta bloker, topiramat, amitriptilin, kandesartan) başlanır; yanıtsızlıkta CGRP hedefli antikorlar, kronik migrende botulinum toksini etkilidir. Düzenli uyku ve öğün, tetikleyicilerden kaçınma önemlidir.",
  ilac: [
    ["İbuprofen / Naproksen / Aspirin", "NSAİİ", "Hafif-orta atakta 1. basamak", "OTC"],
    ["Parasetamol", "Analjezik", "Hafif atak; gebelikte tercih", "OTC"],
    ["Sumatriptan / Rizatriptan / Eletriptan / Zolmitriptan", "Triptan (5-HT1B/1D agonisti)", "Orta-ağır atak; koroner hastalıkta kontrendike", "R"],
    ["Metoklopramid", "Antiemetik", "Bulantılı atakta ek", "R"],
    ["Rimegepant / Ubrogepant", "Gepant (CGRP reseptör antagonisti)", "Triptan uygun değilse; rimegepant korumada da", "R"],
    ["Propranolol / Metoprolol", "Beta bloker", "Koruyucu 1. basamak", "R"],
    ["Topiramat", "Antiepileptik", "Koruyucu; gebelikte kaçınılır", "R"],
    ["Amitriptilin", "Trisiklik antidepresan", "Koruyucu; uyku sorunu eşlik ediyorsa", "R"],
    ["Erenumab / Fremanezumab / Galkanezumab / Eptinezumab", "CGRP monoklonal antikoru", "Diğer koruyuculara yanıtsız olgularda", "R"],
    ["OnabotulinumtoksinA", "Botulinum toksini", "Kronik migren", "H"]
  ],
  yeni: [
    ["CGRP monoklonal antikorları", "Onaylı", "Faz 3 RKÇ'lerde aylık migren günlerini azalttı; yan etki profili iyi."],
    ["Gepantlar (atogepant, rimegepant)", "Onaylı", "Oral CGRP antagonistleri; ilaç aşırı kullanım baş ağrısına yol açmadığı düşünülüyor."],
    ["Lasmiditan (ditan)", "Onaylı", "5-HT1F agonisti; damar daraltmadığı için kalp-damar riskinde seçenek, araç kullanma kısıtlaması var."],
    ["Nöromodülasyon cihazları", "Onaylı", "Uzaktan elektriksel nöromodülasyon, non-invaziv vagus ve tek atımlı TMS cihazları."],
    ["PACAP hedefli antikorlar", "Araştırma", "Faz 2 çalışmalarda koruyucu etkinlik bildirildi."]
  ],
  tetkik: {
    kan: [["Kan tetkiki", "Tanı için gerekmez; tipik migren klinik tanıdır", "~"], ["sedim", "50 yaş üstü yeni baş ağrısında dev hücreli arteriti dışlamak için", "~"]],
    idrar: [],
    goruntu: [["Beyin MR", "Tipik migrende gerekmez; kırmızı bayrak bulgularında (ani, en şiddetli, nörolojik defisit)"], ["Beyin BT", "Ani başlayan şiddetli baş ağrısında kanamayı dışlamak için"]],
    diger: [["Baş ağrısı günlüğü", "Atak sıklığı ve tetikleyiciler"], ["Nörolojik muayene", "Normal olmalı"]]
  },
  gorsel: ["migraine aura scintillating scotoma", "migraine MRI white matter hyperintensities", "cortical spreading depression"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshuyuto (Wu Zhu Yu Tang)", "Japonya'da migrende küçük RKÇ'lerde atak sıklığında azalma", "B", ""],
      ["Goreisan", "Hava basıncı değişikliğiyle tetiklenen baş ağrısında", "C", ""]
    ],
    isvec: [
      ["Magnesium (magnezyum)", "Avrupa kılavuzlarında koruyucu seçenekler arasında", "B", "Böbrek yetmezliğinde dikkat"],
      ["Kall kompress (soğuk kompres)", "Alın ve enseye", "C", ""],
      ["Rosenrot (Rhodiola)", "Stresle tetiklenen baş ağrısında geleneksel", "D", "Antidepresanlarla etkileşim olabilir"]
    ],
    ortaAsya: [
      ["İbn Sina: karanlık sessiz oda, gül suyu, baş masajı", "Şakika (yarım baş ağrısı) için", "D", ""],
      ["Nane yağı (şakaklara)", "Baş ağrısında küçük çalışmalar", "C", "Gözle temastan kaçının"]
    ],
    lokman: [
      ["Zencefil tozu", "Küçük bir RKÇ'de atakta sumatriptana benzer rahatlama bildirildi", "B", "Kan sulandırıcılarla dikkat"],
      ["Kafur-nane yağı masajı (dıştan)", "Şakaklara uygulama", "D", "Kafur içilmez; çocuklarda kullanılmaz"]
    ]
  }
},
"Gerilim tipi baş ağrısı": {
  en: "Tension-type headache",
  mesh: "Tension-Type Headache",
  ozet: "Ara sıra ataklarda basit analjezikler (parasetamol, ibuprofen, aspirin) ve kafeinli kombinasyonlar etkilidir; analjeziklerin sık kullanımı ilaç aşırı kullanım baş ağrısına yol açabilir. Kronik formda koruyucu olarak amitriptilin 1. seçenektir. Stres yönetimi, fizyoterapi, düzenli egzersiz, biyofeedback ve akupunktur kanıtla desteklenir.",
  ilac: [
    ["İbuprofen / Naproksen", "NSAİİ", "Atak tedavisinde 1. basamak", "OTC"],
    ["Parasetamol", "Analjezik", "Atak tedavisi", "OTC"],
    ["Aspirin", "NSAİİ", "Atak tedavisi; 16 yaş altında verilmez", "OTC"],
    ["Parasetamol/aspirin + kafein", "Kombine analjezik", "Tek ilaçtan daha etkili olabilir", "OTC"],
    ["Amitriptilin", "Trisiklik antidepresan", "Kronik formda koruyucu 1. seçenek", "R"],
    ["Mirtazapin / Venlafaksin", "Antidepresan", "Koruyucu alternatif", "R"]
  ],
  yeni: [
    ["Akupunktur", "Onaylı", "Cochrane derlemesine göre sık atakları olanlarda atak sıklığını azaltabilir."],
    ["Biyofeedback ve BDT", "Onaylı", "Meta-analizlerde orta düzeyde etkinlik."],
    ["Uygulama tabanlı gevşeme programları", "Araştırma", "Akıllı telefon tabanlı programlar küçük çalışmalarda denendi."]
  ],
  tetkik: {
    kan: [["Kan tetkiki", "Tanı için gerekmez", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; kırmızı bayrak bulgusunda beyin MR/BT"]],
    diger: [["Nörolojik muayene", "Normal; perikraniyal kas hassasiyeti olabilir"], ["Baş ağrısı günlüğü", "Analjezik kullanılan günleri izlemek için"]]
  },
  gorsel: ["tension-type headache pain distribution", "pericranial muscles anatomy", "trapezius trigger points"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kakkonto", "Ense ve omuz sertliğiyle giden baş ağrısında", "C", "Efedra içerir; kalp hastalığında uygun değil"],
      ["Chotosan", "Yaşlılarda kronik baş ağrısında", "C", ""]
    ],
    isvec: [
      ["Pepparmyntolja (nane yağı) alına", "RKÇ'lerde parasetamole yakın etki bildirildi", "B", ""],
      ["Bastu och massage (sauna ve masaj)", "Kas gevşetici", "C", "Kalp hastalığında dikkat"]
    ],
    ortaAsya: [
      ["İbn Sina: baş ve boyun masajı, gül yağı", "Sudâ (baş ağrısı) için", "D", ""],
      ["Ilık tuz/kum kompresi enseye", "Kas gevşetme", "D", "Yanık riskine dikkat"]
    ],
    lokman: [
      ["Lavanta yağı masajı", "Gevşetici", "C", ""],
      ["Melisa (oğulotu) çayı", "Stres ve gerginlikte", "C", ""]
    ]
  }
},
"Menenjit": {
  en: "Bacterial meningitis",
  mesh: "Meningitis",
  ozet: "Bakteriyel menenjit acil bir durumdur; kültürler alınır alınmaz gecikmeden ampirik IV antibiyotik (seftriakson ± vankomisin, risk grubunda ampisilin) başlanır. Antibiyotikle birlikte veya hemen öncesinde verilen deksametazon Cochrane'e göre işitme kaybını ve nörolojik sekeli azaltır. Viral menenjit çoğunlukla destek tedavisiyle düzelir; herpes ensefaliti şüphesinde asiklovir verilir. Meningokokta temaslılara profilaksi önerilir.",
  ilac: [
    ["Seftriakson / Sefotaksim", "3. kuşak sefalosporin", "Ampirik 1. basamak", "H"],
    ["Vankomisin", "Glikopeptid", "Dirençli pnömokok olasılığında eklenir", "H"],
    ["Ampisilin", "Penisilin", "Bebek, yaşlı ve bağışıklığı baskılanmışlarda Listeria için", "H"],
    ["Deksametazon", "Kortikosteroid", "Antibiyotikle birlikte; pnömokokta yararlı", "H"],
    ["Asiklovir", "Antiviral", "HSV ensefaliti şüphesinde", "H"],
    ["Meropenem", "Karbapenem", "Nozokomiyal olgu veya ağır alerjide", "H"],
    ["Rifampisin / Siprofloksasin / Seftriakson", "Kemoprofilaksi", "Meningokok temaslılarına", "R"],
    ["Meningokok (ACWY, B), Hib ve pnömokok aşıları", "Aşı", "Korunma", "R"]
  ],
  yeni: [
    ["Beşli meningokok aşıları (ABCWY)", "Onaylı", "Tek aşıda beş serogruba karşı koruma; bazı ülkelerde onaylandı."],
    ["Multipleks PCR BOS panelleri", "Onaylı", "Kısa sürede birçok etkeni saptar; antibiyotik sonrası da yararlı."],
    ["Adjuvan tedaviler (gliserol, hipotermi)", "Araştırma", "RKÇ'lerde yarar gösterilmedi; terapötik hipotermi zararlı bulundu."]
  ],
  tetkik: {
    kan: [["wbc", "Bakteriyelde belirgin artmış", "↑"], ["crp", "Bakteriyelde belirgin artmış", "↑"], ["prokalsitonin", "Bakteriyelde artmış, viralde düşük", "↑"], ["laktat", "Sepsiste artar", "↑"], ["Kan kültürü", "Etkeni gösterebilir", "+"]],
    idrar: [],
    goruntu: [["Beyin BT", "Lomber ponksiyon öncesi kafa içi basınç artışı şüphesinde"], ["Beyin MR", "Meningeal kontrastlanma, apse, ensefalit bulguları"]],
    diger: [["Lomber ponksiyon (BOS)", "Bakteriyelde bulanık, nötrofil artmış, glukoz düşük, protein yüksek"], ["BOS Gram boyama ve kültür", "Etkeni gösterir"]]
  },
  gorsel: ["meningitis MRI leptomeningeal enhancement", "meningococcal purpura rash", "cloudy cerebrospinal fluid meningitis"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca iyileşme döneminde hekim onayıyla", "D", ""],
      ["Hochuekkito", "İyileşme döneminde halsizlikte, hekim onayıyla", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Ateş, ense sertliği, bilinç değişikliği veya döküntüde hemen 112'yi arayın", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Halk yöntemleriyle zaman kaybetmeyin; hemen hastaneye", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Hacamat ve bitkisel karışımlar uygulanmaz; hemen hastaneye", "D", ""]
    ]
  }
},
"Vertigo / İç kulak kaynaklı baş dönmesi": {
  en: "Benign paroxysmal positional vertigo",
  mesh: "Vertigo",
  ozet: "En sık neden olan BPPV'de Epley (kanalit repozisyon) manevrası 1. seçenek tedavidir ve Cochrane'e göre etkilidir. Vestibüler nöritte akut dönemde kısa süreli vestibüler baskılayıcılar ve erken dönemde steroid, sonrasında vestibüler rehabilitasyon önerilir. Meniere hastalığında tuz kısıtlaması ve diüretik kullanılır. Ani başlangıçlı vertigo ile nörolojik bulgu varsa inme dışlanmalıdır.",
  ilac: [
    ["Epley / Semont manevrası", "Repozisyon manevrası", "BPPV'de 1. basamak", "H"],
    ["Vestibüler rehabilitasyon egzersizleri", "Fizik tedavi", "Vestibüler nörit ve kronik dengesizlik", "H"],
    ["Dimenhidrinat / Meklizin", "Antihistaminik vestibüler baskılayıcı", "Akut dönemde kısa süreli", "OTC"],
    ["Prometazin / Metoklopramid / Ondansetron", "Antiemetik", "Bulantı ve kusma", "R"],
    ["Prednizolon / Metilprednizolon", "Kortikosteroid", "Erken dönem vestibüler nörit", "R"],
    ["Betahistin", "Histamin analoğu", "Meniere hastalığı; BEMED çalışmasında plasebodan üstün bulunmadı", "R"],
    ["Hidroklorotiyazid", "Diüretik", "Meniere hastalığı", "R"],
    ["Diazepam", "Benzodiazepin", "Şiddetli akut vertigoda çok kısa süreli", "R"]
  ],
  yeni: [
    ["Evde kendi kendine Epley manevrası", "Onaylı", "Eğitim sonrası evde uygulama RKÇ'lerde etkili bulundu."],
    ["İntratimpanik steroid / gentamisin", "Onaylı", "Dirençli Meniere'de vertigo ataklarını azaltır; gentamisinde işitme kaybı riski."],
    ["Video-HIT ve HINTS muayenesi", "Onaylı", "Acil serviste inme ile periferik vertigoyu ayırmada erken MR'dan daha duyarlı olabilir."],
    ["SPI-1005 (ebselen)", "Araştırma", "Meniere hastalığı için faz 3 çalışmaları sürüyor."]
  ],
  tetkik: {
    kan: [["Kan tetkiki", "Genellikle gerekmez", "~"], ["glukoz", "Hipoglisemiyi dışlamak için", "~"], ["hb", "Anemiye bağlı baş dönmesini ayırmak için", "~"]],
    idrar: [],
    goruntu: [["Beyin MR (difüzyon)", "Santral vertigo/inme şüphesinde; BPPV'de normal"], ["İç kulak MR", "Akustik nörinom; Meniere'de endolenfatik hidrops"]],
    diger: [["Dix-Hallpike testi", "BPPV'de pozisyonel nistagmus"], ["HINTS muayenesi", "Periferik-santral ayrımı"], ["Odyometri", "Meniere'de alçak frekans işitme kaybı"]]
  },
  gorsel: ["Dix-Hallpike maneuver", "Epley maneuver diagram", "semicircular canals otoconia"],
  derm: false,
  gelenek: {
    kampo: [
      ["Ryokeijutsukanto", "Japonya'da baş dönmesi ve dengesizlikte; küçük çalışmalar", "C", "Meyan içerir"],
      ["Hangebyakujutsutemmato", "Bulantılı baş dönmesinde", "C", ""]
    ],
    isvec: [
      ["Balansträning (denge egzersizi)", "Fizyoterapi tabanlı vestibüler rehabilitasyon", "A", ""],
      ["Ingefära (zencefil)", "Hareket hastalığı ve bulantıda küçük RKÇ'ler", "B", "Kan sulandırıcılarla dikkat"]
    ],
    ortaAsya: [
      ["İbn Sina: devâr için baş masajı ve hafif diyet", "El-Kanun'da baş dönmesi rejimi", "D", ""],
      ["Ilık ayak banyosu ve istirahat", "Kazak halk uygulaması", "D", ""]
    ],
    lokman: [
      ["Zencefil çayı", "Bulantı ve baş dönmesinde", "B", "Kan sulandırıcılarla dikkat"],
      ["Uyarı", "Ani baş dönmesiyle birlikte konuşma bozukluğu, güçsüzlük veya çift görme inme olabilir; acil", "D", ""]
    ]
  }
},
"Uykusuzluk (İnsomnia)": {
  en: "Insomnia",
  mesh: "Sleep Initiation and Maintenance Disorders",
  ozet: "Kronik uykusuzlukta 1. basamak tedavi uykusuzluk için bilişsel davranışçı terapidir (BDT-İ); yüz yüze veya dijital olarak uygulanabilir. İlaçlar kısa süreli ya da BDT-İ'ye ek olarak düşünülür: Z-ilaçları, düşük doz doksepin, melatonin reseptör agonistleri ve orexin reseptör antagonistleri seçeneklerdir. Benzodiazepinler bağımlılık ve düşme riski nedeniyle özellikle yaşlılarda önerilmez.",
  ilac: [
    ["Bilişsel davranışçı terapi (BDT-İ)", "Psikoterapi", "1. basamak, tüm erişkinler", "H"],
    ["Zolpidem / Eszopiklon / Zopiklon", "Z-ilaçları", "Kısa süreli; karmaşık uyku davranışları uyarısı", "R"],
    ["Daridoreksant / Lemboreksant / Suvoreksant", "Dual orexin reseptör antagonisti", "Uykuya dalma ve sürdürme", "R"],
    ["Doksepin (düşük doz)", "Trisiklik antidepresan", "Uykuyu sürdürme güçlüğü", "R"],
    ["Ramelteon", "Melatonin reseptör agonisti", "Uykuya dalma güçlüğü", "R"],
    ["Melatonin (uzun salımlı)", "Hormon", "Avrupa'da 55 yaş üstünde onaylı; birçok ülkede reçetesiz", "OTC"],
    ["Trazodon", "Antidepresan", "Endikasyon dışı yaygın kullanım; kanıt sınırlı", "R"],
    ["Difenhidramin / Doksilamin", "1. kuşak antihistaminik", "Önerilmez; yaşlılarda antikolinerjik risk", "OTC"]
  ],
  yeni: [
    ["Dual orexin reseptör antagonistleri", "Onaylı", "Daridoreksant faz 3'te gündüz işlevini de iyileştirdi; bağımlılık potansiyeli düşük görülüyor."],
    ["Dijital BDT-İ (uygulama tabanlı)", "Onaylı", "RKÇ'lerde yüz yüze terapiye yakın etkinlik; bazı ülkelerde reçeteli dijital tedavi."],
    ["Kapalı döngü akustik uyarım", "Araştırma", "Derin uykuyu artırmayı hedefleyen cihazlar küçük çalışmalarda."]
  ],
  tetkik: {
    kan: [["tsh", "Hipertiroidiyi dışlamak için", "~"], ["ferritin", "Huzursuz bacak sendromunda düşük olabilir", "↓"], ["hb", "Anemiyi dışlamak için", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez"]],
    diger: [["Uyku günlüğü", "Uyku düzeni ve alışkanlıklar"], ["Polisomnografi", "Uyku apnesi veya periyodik bacak hareketi şüphesinde"], ["Uykusuzluk Şiddet İndeksi", "Şiddet değerlendirmesi"]]
  },
  gorsel: ["polysomnography recording", "sleep hypnogram", "actigraphy insomnia"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan (Yi Gan San)", "Japonya'da uykusuzluk ve huzursuzlukta; yaşlılarda çalışmalar var", "B", "Meyan içerir; potasyum düşüşüne dikkat"],
      ["Sansoninto (Suan Zao Ren Tang)", "Yorgunluk ve endişeyle gelen uykusuzlukta", "C", ""]
    ],
    isvec: [
      ["Vänderot (kediotu)", "İsveç'te yaygın bitkisel uyku ürünü; meta-analizlerde etkisi tutarsız", "B", "Alkol ve sakinleştiricilerle birlikte kullanmayın"],
      ["Humle + vänderot (şerbetçiotu + kediotu)", "Kombine bitkisel ürünler", "C", ""],
      ["Kamomillte (papatya çayı)", "Gevşetici akşam çayı", "C", "Papatyagil alerjisinde dikkat"]
    ],
    ortaAsya: [
      ["İbn Sina: ılık süt, ayak masajı, menekşe yağı", "Uykusuzluk (sehr) rejimi", "D", ""],
      ["Kımız", "Kazak geleneğinde yatıştırıcı", "D", "Az miktarda alkol içerir; uyku ilacıyla birlikte kullanılmaz"]
    ],
    lokman: [
      ["Lavanta (koku/yağ)", "Küçük RKÇ'lerde uyku kalitesinde iyileşme", "B", ""],
      ["Melisa ve ıhlamur çayı", "Yatıştırıcı", "C", ""]
    ]
  }
},
"Anksiyete (Kaygı bozukluğu)": {
  en: "Generalized anxiety disorder",
  mesh: "Anxiety Disorders",
  ozet: "Yaygın anksiyete bozukluğunda bilişsel davranışçı terapi (BDT) ve SSRI/SNRI grubu antidepresanlar 1. basamak tedavidir; birlikte de kullanılabilir. Pregabalin ve buspiron alternatiflerdir. Benzodiazepinler yalnızca kısa süreli ve dikkatli kullanılmalıdır. Düzenli egzersiz, uyku düzeni, kafein ve alkolün azaltılması destekleyicidir.",
  ilac: [
    ["Essitalopram / Sertralin / Paroksetin", "SSRI", "1. basamak", "R"],
    ["Venlafaksin / Duloksetin", "SNRI", "1. basamak", "R"],
    ["Pregabalin", "Gabapentinoid", "2. basamak; kötüye kullanım riski", "R"],
    ["Buspiron", "Azapiron anksiyolitik", "Alternatif; bağımlılık yapmaz", "R"],
    ["Hidroksizin", "Antihistaminik", "Kısa süreli alternatif", "R"],
    ["Alprazolam / Lorazepam / Diazepam", "Benzodiazepin", "Yalnızca kısa süreli; bağımlılık ve düşme riski", "R"],
    ["Kuetiapin", "Atipik antipsikotik", "Dirençli olgularda, uzman kontrolünde", "R"],
    ["Propranolol", "Beta bloker", "Performans kaygısında fiziksel belirtiler", "R"]
  ],
  yeni: [
    ["Silexan (standart lavanta yağı)", "Onaylı", "Almanya'da ruhsatlı; RKÇ'lerde plasebodan üstün, paroksetinle karşılaştırılabilir bulundu."],
    ["İnternet tabanlı BDT", "Onaylı", "Meta-analizlerde yüz yüze terapiye yakın etkinlik."],
    ["Psikedelik destekli terapiler (psilosibin, LSD türevleri)", "Deneysel", "Kaygı bozukluklarında klinik çalışmalarda; onaylı değil."],
    ["Transkraniyal manyetik uyarım (TMS)", "Araştırma", "Anksiyetede küçük çalışmalar; depresyonda onaylı."]
  ],
  tetkik: {
    kan: [["tsh", "Hipertiroidiyi dışlamak için", "~"], ["glukoz", "Hipoglisemiyi dışlamak için", "~"], ["hb", "Anemiyi dışlamak için", "~"]],
    idrar: [["İdrarda madde taraması", "Uyarıcı/madde kullanımı şüphesinde", "~"]],
    goruntu: [["Görüntüleme", "Genellikle gerekmez"]],
    diger: [["GAD-7 ölçeği", "Tarama ve şiddet"], ["EKG", "Çarpıntıda aritmiyi dışlamak için"]]
  },
  gorsel: ["anxiety amygdala fMRI", "fight or flight response diagram", "generalized anxiety disorder illustration"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan (Yi Gan San)", "Huzursuzluk ve sinirlilikte; Japonya'da RKÇ'ler (daha çok demansta)", "B", "Meyan içerir"],
      ["Hangekobokuto", "Boğazda düğüm hissi ve kaygıda", "C", ""]
    ],
    isvec: [
      ["Rosenrot (Rhodiola rosea)", "İsveç'te stres ve yorgunlukta; küçük RKÇ'ler", "B", "Antidepresanlarla birlikte dikkat"],
      ["Johannesört (sarı kantaron)", "Halk arasında sinir için", "C", "SSRI/SNRI ile serotonin sendromu riski; doğum kontrol hapı dahil birçok ilacın etkisini azaltır"]
    ],
    ortaAsya: [
      ["Safran", "Meta-analizlerde hafif kaygı ve depresyonda yarar sinyali", "B", "Yüksek miktar toksiktir; gebelikte kullanılmaz"],
      ["İbn Sina: müzik, güzel koku ve sohbet", "Hüzün ve endişe için", "D", ""]
    ],
    lokman: [
      ["Melisa (oğulotu) çayı", "Hafif kaygıda küçük RKÇ'ler", "C", ""],
      ["Uyarı: sarı kantaron", "Antidepresan kullananlar içten almamalı; serotonin sendromu riski", "D", ""]
    ]
  }
},
"Depresyon": {
  en: "Major depressive disorder",
  mesh: "Depressive Disorder, Major",
  ozet: "Hafif depresyonda psikoterapi (BDT, kişilerarası terapi), egzersiz ve rehberli kendi kendine yardım öne çıkar; orta-ağır depresyonda antidepresan ve psikoterapi birlikte en etkilidir. SSRI'lar genellikle ilk seçenektir; yanıtsızlıkta ilaç değişimi veya güçlendirme (lityum, atipik antipsikotik) yapılır. Dirençli olgularda esketamin, TMS ve EKT seçeneklerdir. İntihar düşüncesi acil değerlendirme gerektirir.",
  ilac: [
    ["Sertralin / Essitalopram / Fluoksetin", "SSRI", "1. basamak", "R"],
    ["Venlafaksin / Duloksetin", "SNRI", "1. basamak alternatif", "R"],
    ["Bupropion", "NDRI", "Cinsel yan etki ve yorgunlukta seçenek", "R"],
    ["Mirtazapin", "NaSSA", "Uykusuzluk ve iştahsızlıkta", "R"],
    ["Vortioksetin / Agomelatin", "Multimodal / melatonerjik antidepresan", "Alternatif", "R"],
    ["Aripiprazol / Kuetiapin (ek)", "Atipik antipsikotik", "Güçlendirme tedavisi", "R"],
    ["Lityum", "Duygudurum dengeleyici", "Güçlendirme; intihar riskini azaltır", "H"],
    ["Esketamin (nazal)", "NMDA antagonisti", "Tedaviye dirençli depresyonda gözetim altında", "H"],
    ["Elektrokonvülsif tedavi (EKT)", "Nöromodülasyon", "Ağır, psikotik veya dirençli depresyon", "H"]
  ],
  yeni: [
    ["Zuranolon", "Onaylı", "Oral nöroaktif steroid; ABD'de doğum sonrası depresyonda onaylı."],
    ["Dekstrometorfan-bupropion", "Onaylı", "ABD'de onaylı, NMDA üzerinden etkili, hızlı başlangıçlı antidepresan."],
    ["Hızlandırılmış TMS (SAINT protokolü)", "Onaylı", "fMRI rehberli yoğun TMS; ABD'de dirençli depresyonda izinli."],
    ["Psilosibin destekli terapi", "Araştırma", "Faz 2-3 çalışmalarda dirençli depresyonda umut verici; henüz onaylı değil."]
  ],
  tetkik: {
    kan: [["tsh", "Hipotiroidiyi dışlamak için", "~"], ["b12", "Eksikliği dışlamak için", "~"], ["dvit", "Eksiklik sık; nedensel ilişki tartışmalı", "↓"], ["hb", "Anemiyi dışlamak için", "~"], ["na", "Yaşlılarda SSRI ile hiponatremi izlemi", "~"]],
    idrar: [],
    goruntu: [["Görüntüleme", "Genellikle gerekmez; atipik tabloda veya ileri yaşta yeni başlangıçta beyin MR"]],
    diger: [["PHQ-9 ölçeği", "Tarama ve şiddet"], ["İntihar riski değerlendirmesi", "Her görüşmede"]]
  },
  gorsel: ["depression brain PET scan", "major depressive disorder neuroimaging", "PHQ-9 questionnaire"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kamishoyosan", "Kadınlarda kaygı, sinirlilik ve menopozla ilişkili depresif belirtilerde", "C", ""],
      ["Hangekobokuto", "Boğazda düğüm hissi ve endişede", "C", ""]
    ],
    isvec: [
      ["Johannesört (sarı kantaron)", "Hafif-orta depresyonda Cochrane derlemesi etkili buldu", "A", "Antidepresanlarla serotonin sendromu; doğum kontrol hapı, kan sulandırıcı ve birçok ilacın etkisini azaltır"],
      ["Ljusterapi (ışık tedavisi)", "Kış depresyonunda İsveç'te yaygın", "A", "Bipolar bozuklukta hekim kontrolünde"],
      ["Promenad och kallbad (yürüyüş, soğuk banyo)", "Egzersiz meta-analizlerde etkili; soğuk banyo kanıtı sınırlı", "C", "Kalp hastalığında soğuk suya ani girişten kaçının"]
    ],
    ortaAsya: [
      ["Safran", "Meta-analizlerde hafif-orta depresyonda plasebodan üstün", "B", "Yüksek miktar toksiktir; gebelikte kullanılmaz"],
      ["İbn Sina: müzik, sohbet ve gezi", "Melankoli tedavisi", "D", ""]
    ],
    lokman: [
      ["Uyarı: sarı kantaron", "Antidepresanla birlikte içten kullanılmaz; serotonin sendromu riski", "D", ""],
      ["Melisa ve lavanta", "Hafif belirtilerde destek", "C", ""]
    ]
  }
},
"Hipertansiyon (Yüksek tansiyon)": {
  en: "Essential hypertension",
  mesh: "Hypertension",
  ozet: "Yaşam tarzı değişiklikleri (tuz kısıtlaması, DASH diyeti, kilo verme, egzersiz, alkolü azaltma) tüm hastalarda önerilir. İlaç tedavisinde ACE inhibitörü veya ARB, kalsiyum kanal blokeri ve tiyazid benzeri diüretik ana gruplardır; çoğu hastada tek tablette ikili kombinasyonla başlanması önerilir. Dirençli hipertansiyonda spironolakton eklenir; seçilmiş hastalarda renal denervasyon bir seçenektir.",
  ilac: [
    ["Ramipril / Perindopril / Lisinopril", "ACE inhibitörü", "1. basamak; gebelikte kontrendike", "R"],
    ["Valsartan / Kandesartan / Telmisartan / Olmesartan", "Anjiyotensin reseptör blokeri (ARB)", "1. basamak; gebelikte kontrendike", "R"],
    ["Amlodipin", "Kalsiyum kanal blokeri", "1. basamak", "R"],
    ["İndapamid / Klortalidon / Hidroklorotiyazid", "Tiyazid (benzeri) diüretik", "1. basamak", "R"],
    ["ACEİ/ARB + KKB veya diüretik (tek tablet)", "Sabit kombinasyon", "Çoğu hastada başlangıç tedavisi", "R"],
    ["Spironolakton", "Mineralokortikoid reseptör antagonisti", "Dirençli hipertansiyonda 4. ilaç", "R"],
    ["Bisoprolol / Nebivolol / Metoprolol", "Beta bloker", "Kalp yetmezliği veya koroner hastalık eşlik ederse", "R"],
    ["Doksazosin", "Alfa bloker", "Ek tedavi", "R"]
  ],
  yeni: [
    ["Renal denervasyon", "Onaylı", "Ultrason ve radyofrekans sistemleri sham kontrollü RKÇ'lerde tansiyonu orta düzeyde düşürdü."],
    ["Aprocitentan", "Onaylı", "Endotelin reseptör antagonisti; dirençli hipertansiyonda onaylı."],
    ["Zilebesiran", "Araştırma", "Anjiyotensinojen siRNA'sı; seyrek enjeksiyonla etkili olabileceği faz 2'de gösterildi."],
    ["Aldosteron sentaz inhibitörleri (baksdrostat, lorundrostat)", "Araştırma", "Dirençli hipertansiyonda faz 2-3 çalışmalarda olumlu sonuçlar."]
  ],
  tetkik: {
    kan: [["kreatinin", "Böbrek hasarı değerlendirmesi", "~"], ["egfr", "Hedef organ hasarında düşebilir", "~"], ["k", "Hiperaldosteronizmde düşük; ilaç takibinde izlenir", "~"], ["na", "Başlangıç değerlendirmesi", "~"], ["glukoz", "Eşlik eden diyabet taraması", "~"], ["ldl", "Kalp-damar risk değerlendirmesi", "~"]],
    idrar: [["i_protein", "Hedef organ hasarında pozitif", "+"], ["İdrar albümin/kreatinin oranı", "Mikroalbüminüri", "↑"]],
    goruntu: [["Ekokardiyografi", "Sol ventrikül hipertrofisi"], ["Böbrek ultrasonu / renal arter Doppler", "Sekonder neden şüphesinde"], ["Göz dibi muayenesi", "Hipertansif retinopati"]],
    diger: [["24 saat ayaktan kan basıncı izlemi", "Beyaz önlük hipertansiyonunu ayırır"], ["EKG", "Sol ventrikül hipertrofisi"], ["Aldosteron/renin oranı", "Dirençli veya hipokalemik olguda"]]
  },
  gorsel: ["hypertensive retinopathy fundus", "left ventricular hypertrophy echocardiography", "hypertensive heart disease"],
  derm: false,
  gelenek: {
    kampo: [
      ["Chotosan", "Japonya'da hipertansiyonla ilişkili baş ağrısı ve baş dönmesinde", "C", ""],
      ["Shichimotsukokato", "Hipertansiyona eşlik eden belirtilerde", "C", ""],
      ["Uyarı", "Maoto ve meyan içeren formüller tansiyonu yükseltebilir", "D", ""]
    ],
    isvec: [
      ["Rödbetsjuice (pancar suyu)", "Nitrat içerir; RKÇ'lerde küçük tansiyon düşüşü", "B", ""],
      ["Bastu (sauna)", "Fin gözlemsel çalışmalarında düzenli saunayla daha düşük hipertansiyon riski", "C", "Kontrolsüz hipertansiyonda ve sauna sonrası soğuk suya ani girişte dikkat"]
    ],
    ortaAsya: [
      ["Nar suyu", "Küçük RKÇ'lerde sistolik basınçta düşüş", "B", "Bazı ilaçlarla etkileşebilir"],
      ["Şubat (deve sütü)", "Kazak-Türkmen geleneğinde", "D", "Pastörize olmayanında bruselloz riski"],
      ["Uyarı: meyan kökü", "Tansiyonu yükseltir, potasyumu düşürür", "D", ""]
    ],
    lokman: [
      ["Sarımsak", "Meta-analizlerde orta düzeyde tansiyon düşüşü", "A", "Kan sulandırıcılarla kanama riski"],
      ["Hibiskus (bamya çiçeği) çayı", "RKÇ'lerde hafif tansiyon düşüşü", "B", "Tansiyon ilaçlarıyla aşırı düşme olabilir"],
      ["Alıç (Crataegus)", "Kalp-damar desteği; küçük çalışmalar", "C", "Kalp ilaçlarıyla etkileşebilir"]
    ]
  }
}
});
