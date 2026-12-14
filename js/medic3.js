// Medic-Destek ek verisi (grup 3). Genel bilgi; tanı ve tedavi için doktor/eczacı gerekir.
window.MEDIC = Object.assign(window.MEDIC || {}, {
"Tüberküloz (Verem)": {
  en: "Pulmonary tuberculosis",
  mesh: "Tuberculosis, Pulmonary",
  ozet: "İlaca duyarlı tüberkülozda standart tedavi; izoniazid, rifampisin, pirazinamid ve etambutol ile yoğun faz, ardından izoniazid ve rifampisin ile idame fazından oluşan doğrudan gözetimli çoklu ilaç tedavisidir. DSÖ seçilmiş hastalarda rifapentin-moksifloksasin içeren daha kısa rejimleri de önermektedir. Çok ilaca dirençli tüberkülozda bedakuilin, pretomanid ve linezolid temelli tamamen oral rejimler kullanılır; temaslılar taranır.",
  ilac: [
    ["İzoniazid", "1. sıra antitüberküloz", "Yoğun ve idame fazı; B6 vitamini ile birlikte", "H"],
    ["Rifampisin", "Rifamisin grubu antitüberküloz", "Yoğun ve idame fazı; çok sayıda ilaç etkileşimi", "H"],
    ["Pirazinamid", "1. sıra antitüberküloz", "Yoğun faz", "H"],
    ["Etambutol", "1. sıra antitüberküloz", "Yoğun faz; görme kontrolü gerekir", "H"],
    ["Piridoksin (B6 vitamini)", "Vitamin", "İzoniazide bağlı nöropatiyi önlemek için", "OTC"],
    ["Rifapentin + Moksifloksasin", "Rifamisin + florokinolon", "Seçilmiş hastalarda kısa rejim (DSÖ)", "H"],
    ["Bedakuilin", "Diarilkinolin", "İlaca dirençli tüberküloz (BPaLM rejimi)", "H"],
    ["Pretomanid", "Nitroimidazooksazin", "Dirençli tüberkülozda bedakuilin ve linezolid ile", "H"],
    ["Linezolid", "Oksazolidinon", "Dirençli tüberküloz; kemik iliği ve nöropati izlemi", "H"]
  ],
  yeni: [
    ["BPaLM rejimi (bedakuilin, pretomanid, linezolid, moksifloksasin)", "Onaylı", "TB-PRACTECAL ve ZeNix çalışmalarına dayanarak DSÖ, dirençli TB için kısa ve tamamen oral rejim olarak önerdi."],
    ["Rifapentin-moksifloksasin içeren kısa rejim", "Onaylı", "Faz 3 Study 31/A5349 çalışmasında standart rejime eşdeğer bulundu; DSÖ seçilmiş hastalarda önerir."],
    ["M72/AS01E aşı adayı", "Araştırma", "Faz 2b çalışmasında latent enfeksiyonlu yetişkinlerde koruma sinyali görüldü; faz 3 çalışması sürüyor."],
    ["Konakçı yönelimli tedaviler (D vitamini, metformin vb.)", "Araştırma", "Sonuçlar tutarsız; D vitamini meta-analizlerde iyileşmeyi belirgin hızlandırmadı."]
  ],
  tetkik: {
    kan: [
      ["sedim", "Sıklıkla yüksek", "↑"],
      ["crp", "Yüksek olabilir", "↑"],
      ["hb", "Kronik hastalık anemisi", "↓"],
      ["albumin", "Kronik hastalık ve beslenme bozukluğunda düşük", "↓"],
      ["alt", "Başlangıçta genelde normal; ilaçlarla yükselebilir, izlenir", "~"],
      ["IGRA (Quantiferon)", "Pozitif olabilir; aktif ve latent enfeksiyonu ayırmaz", "+"],
      ["HIV testi", "Tüm tüberküloz hastalarına önerilir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Akciğer grafisi", "Üst lob infiltrasyonu, kavitasyon, hiler lenfadenopati, plevral sıvı"],
      ["Toraks BT", "Ağaç-tomurcuk görünümü, kaviteler, miliyer nodüller"]
    ],
    diger: [
      ["Balgam ARB yayması", "Aside dirençli basil görülebilir"],
      ["Balgam kültürü", "Kesin tanı ve ilaç duyarlılığı"],
      ["GeneXpert MTB/RIF", "Hızlı moleküler tanı ve rifampisin direnci"],
      ["Tüberkülin deri testi (PPD)", "Enfeksiyonla karşılaşmayı gösterir; BCG ile yanlış pozitif olabilir"]
    ]
  },
  gorsel: ["pulmonary tuberculosis chest x-ray cavity", "Mycobacterium tuberculosis Ziehl-Neelsen", "tuberculosis CT tree-in-bud"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hochuekkito (Bu Zhong Yi Qi Tang)", "Halsizlik ve iştahsızlıkta destek amaçlı", "C", "Meyan içerir; potasyum düşüklüğü. TB ilaçlarının yerine geçmez"]
    ],
    isvec: [
      ["Sanatoryum geleneği (temiz hava, dinlenme, beslenme)", "İlaç öncesi dönemin yaklaşımı; bugün yalnızca destek", "D", "İlaç tedavisinin yerine geçmez"],
      ["Islandslav (İzlanda likeni)", "Öksürük ve boğaz tahrişinde geleneksel", "D", ""]
    ],
    ortaAsya: [
      ["Kımız tedavisi", "Rusya ve Kazakistan'da tarihsel verem sanatoryumlarında beslenme desteği", "D", "Az alkol içerir; TB ilaçlarıyla karaciğer yükü"],
      ["Yüksek protein ve kalorili beslenme (et, süt ürünleri)", "İyileşmeyi destekler", "C", ""]
    ],
    lokman: [
      ["Bal ve çörek otu", "Genel destek ve iştah için geleneksel", "D", "Tedavinin yerine geçmez"],
      ["Karaciğere yük bindiren bitkilerden kaçınma", "TB ilaçları karaciğeri etkiler; karakafes, yüksek doz zerdeçal vb. kullanılmamalı", "D", "Karakafes otunun içten kullanımı karaciğere zarar verir"]
    ]
  }
},
"Boğmaca": {
  en: "Pertussis (whooping cough)",
  mesh: "Whooping Cough",
  ozet: "Makrolid antibiyotikler (ilk tercih azitromisin) erken, nezle evresinde verildiğinde hastalığın şiddetini azaltabilir; geç dönemde verilmeleri esas olarak bulaşıcılığı keser. Cochrane derlemelerine göre öksürük kesici, antihistaminik ve kortikosteroidlerin yararı gösterilmemiştir. Küçük bebekler apne riski nedeniyle hastanede izlenir; korunmada aşılama ve gebelikte Tdap aşısı en etkili yöntemdir.",
  ilac: [
    ["Azitromisin", "Makrolid antibiyotik", "1. basamak; bebeklerde de tercih edilir", "R"],
    ["Klaritromisin", "Makrolid antibiyotik", "Alternatif (1 aylıktan büyüklerde)", "R"],
    ["Eritromisin", "Makrolid antibiyotik", "Eski standart; yenidoğanda pilor darlığı riski", "R"],
    ["Trimetoprim-sülfametoksazol", "Sülfonamid kombinasyonu", "Makrolid alerjisinde (2 aylıktan büyüklerde)", "R"],
    ["Parasetamol", "Analjezik-antipiretik", "Ateş ve rahatsızlık için", "OTC"],
    ["Oksijen ve destek tedavisi", "Destek tedavisi", "Bebeklerde apne, morarma ve beslenme güçlüğünde", "H"]
  ],
  yeni: [
    ["Gebelikte Tdap aşısı", "Onaylı", "Annenin aşılanması bebeği ilk aylarda korur; gözlemsel çalışmalarda yüksek etkinlik bildirildi."],
    ["Canlı zayıflatılmış burun aşısı (BPZE1)", "Araştırma", "Faz 2 çalışmalarında burunda kolonizasyona karşı bağışıklık oluşturdu."],
    ["Öksürüğe yönelik semptomatik ilaçlar", "Araştırma", "Cochrane derlemesi antihistaminik, salbutamol ve kortikosteroidlerin yararını gösteremedi."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Özellikle bebeklerde belirgin lökositoz", "↑"],
      ["lenfosit", "Mutlak lenfositoz tipiktir", "↑"],
      ["crp", "Genelde normal veya hafif yüksek", "~"],
      ["Anti-pertussis toksin IgG", "Geç dönemde yüksek titre tanıyı destekler", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Akciğer grafisi", "Genellikle normal; peribronşiyal kalınlaşma, 'tüylü kalp' görünümü olabilir"]
    ],
    diger: [
      ["Nazofarinks PCR (Bordetella pertussis)", "Hastalığın erken haftalarında en duyarlı test"],
      ["Nazofarinks kültürü", "Özgül fakat duyarlılığı düşük"]
    ]
  },
  gorsel: ["pertussis shaggy heart chest x-ray", "Bordetella pertussis gram stain", "whooping cough child"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bakumondoto (Mai Men Dong Tang)", "Kuru, inatçı öksürükte Japonya'da kullanılır", "B", "Meyan içerir; potasyum düşüklüğü"]
    ],
    isvec: [
      ["Tallknoppssirap (çam tomurcuğu şurubu)", "Öksürük için geleneksel ev şurubu", "D", "Bal/şeker içerir; 1 yaş altına bal verilmez"],
      ["Islandslav (İzlanda likeni)", "Boğaz tahrişi ve öksürükte geleneksel", "D", ""]
    ],
    ortaAsya: [
      ["Meyan kökü", "Öksürükte İbn Sina ve halk geleneği", "D", "Potasyumu düşürür, tansiyonu yükseltir; küçük çocuklarda önerilmez"],
      ["Ilık nemli hava ve sıcak içecekler", "Balgamı yumuşatmak için", "D", ""]
    ],
    lokman: [
      ["Bal (1 yaş üstü)", "Çocuklarda akut öksürükte; Cochrane'e göre plaseboya kıyasla hafif yarar", "B", "1 yaş altına bal verilmez (botulizm)"],
      ["Ihlamur ve kekik çayı", "Öksürük ve boğaz için geleneksel", "D", "Bebekte morarma veya nefes durması acil durumdur"]
    ]
  }
},
"Larenjit (Gırtlak iltihabı)": {
  en: "Acute laryngitis",
  mesh: "Laryngitis",
  ozet: "Akut larenjit çoğunlukla viraldir; ses dinlenmesi, nemlendirme, bol sıvı ve sigaradan uzak durmakla kendiliğinden geçer. Cochrane derlemesine göre antibiyotiklerin anlamlı yararı yoktur. Reflüye bağlı kronik larenjitte asit baskılayıcılar ve yaşam tarzı değişikliği denenir; 3 haftadan uzun süren ses kısıklığında KBB muayenesi (laringoskopi) gerekir.",
  ilac: [
    ["Parasetamol", "Analjezik-antipiretik", "Ağrı ve ateş için", "OTC"],
    ["İbuprofen", "NSAİİ", "Ağrı ve inflamasyon için", "OTC"],
    ["Benzidamin", "Lokal antiinflamatuvar gargara/sprey", "Boğaz ağrısında semptomatik", "OTC"],
    ["Omeprazol / Pantoprazol", "Proton pompası inhibitörü", "Reflüye bağlı kronik larenjitte", "R"],
    ["Deksametazon", "Kortikosteroid", "Çocukta krup veya ciddi ödemde, hekim kararıyla", "H"],
    ["Antibiyotik", "Gerektiğinde", "Rutin değil; yalnızca bakteriyel enfeksiyon kanıtında", "R"]
  ],
  yeni: [
    ["Ses terapisi (logopedi)", "Onaylı", "Kronik ve fonksiyonel ses bozukluklarında kanıta dayalı tedavi."],
    ["Laringofaringeal reflüde PPİ", "Araştırma", "Meta-analizlerde etkisi tartışmalı; plaseboya üstünlüğü tutarlı değil."],
    ["Aljinat içeren ürünler", "Araştırma", "Küçük çalışmalarda laringofaringeal reflü belirtilerinde yarar bildirildi."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Viral larenjitte genelde normal", "~"],
      ["crp", "Genelde normal veya hafif yüksek", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; kitle şüphesinde boyun BT veya MR"],
      ["Boyun grafisi (çocuk)", "Krupta subglottik daralma ('kule' işareti)"]
    ],
    diger: [
      ["Laringoskopi / videostroboskopi", "Ses tellerinde ödem, kızarıklık; nodül veya kitle dışlanır"]
    ]
  },
  gorsel: ["acute laryngitis laryngoscopy", "vocal cord edema", "croup steeple sign x-ray"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hangekobokuto (Ban Xia Hou Po Tang)", "Boğazda yumru hissi (globus) ve ses kısıklığında", "B", ""],
      ["Kikyoto (Jie Geng Tang)", "Boğaz ağrısında gargara veya içerek", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Kamomill (papatya) buharı", "Gırtlağı nemlendirmek için", "D", "Papatya alerjisinde kaçının"],
      ["Honung i varmt te (ılık çayda bal)", "Boğaz tahrişini yatıştırmak için", "C", "1 yaş altına bal verilmez"]
    ],
    ortaAsya: [
      ["Meyan kökü", "Ses kısıklığında İbn Sina geleneği", "C", "Potasyumu düşürür, tansiyonu yükseltir"],
      ["Ballı ılık süt", "Halk geleneğinde gece boğaz için", "D", ""]
    ],
    lokman: [
      ["Adaçayı gargarası", "Boğaz ağrısında; küçük RKÇ'de adaçayı spreyi yararlı bulundu", "B", "Yutmamak; gebelikte yüksek miktardan kaçının"],
      ["Ebegümeci ve ıhlamur çayı", "Mukozayı yatıştırmak için", "D", ""]
    ]
  }
},
"Uyku apnesi": {
  en: "Obstructive sleep apnea",
  mesh: "Sleep Apnea, Obstructive",
  ozet: "Orta-ağır obstrüktif uyku apnesinde ilk tercih CPAP'tır; hafif-orta olgularda ve CPAP'ı tolere edemeyenlerde ağız içi ilerletme aparatları seçenektir. Kilo verme, alkol ve sedatiflerden kaçınma ve sırtüstü yatmamak temel önlemlerdir. Seçilmiş hastalarda hipoglossal sinir uyarımı ve cerrahi uygulanır; obeziteyle birlikte olan orta-ağır apnede tirzepatid ABD'de onay almıştır.",
  ilac: [
    ["CPAP cihazı", "Pozitif hava yolu basıncı tedavisi", "1. basamak, orta-ağır apne", "H"],
    ["Ağız içi ilerletme aparatı", "Diş hekimliği cihazı", "Hafif-orta apne veya CPAP intoleransı", "H"],
    ["Tirzepatid", "GIP/GLP-1 reseptör agonisti", "Obezitesi olan orta-ağır apnede (FDA 2024)", "R"],
    ["Solriamfetol / Modafinil", "Uyanıklık artırıcı", "CPAP'a rağmen süren gündüz uykululuğunda", "R"],
    ["Pitolisant", "H3 reseptör ters agonisti", "Süren gündüz uykululuğunda (AB onaylı)", "R"],
    ["Mometazon burun spreyi", "Nazal kortikosteroid", "Eşlik eden burun tıkanıklığında", "R"]
  ],
  yeni: [
    ["Hipoglossal sinir uyarımı", "Onaylı", "STAR çalışmasında CPAP'ı kullanamayan seçilmiş hastalarda apne-hipopne indeksini belirgin azalttı."],
    ["Tirzepatid", "Onaylı", "SURMOUNT-OSA faz 3 çalışmalarında kilo kaybıyla birlikte apne indeksinde belirgin düşüş sağladı."],
    ["Atomoksetin + oksibutinin kombinasyonu (AD109)", "Araştırma", "Üst hava yolu kas tonusunu artırmayı hedefler; faz 3 çalışmalarında indekste azalma bildirildi."],
    ["Sultiam", "Araştırma", "Karbonik anhidraz inhibitörü; faz 2 çalışmasında apne sıklığını azalttı."]
  ],
  tetkik: {
    kan: [
      ["hb", "Uzun süreli hipoksemide ikincil polisitemi olabilir", "↑"],
      ["hba1c", "İnsülin direnci ve diyabet sık eşlik eder", "↑"],
      ["tsh", "Hipotiroidi dışlanır", "~"],
      ["Venöz bikarbonat / kan gazı", "Obezite hipoventilasyonunda yüksek", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; cerrahi planlamada sefalometri veya üst hava yolu BT/MR"],
      ["Ekokardiyografi", "İleri olguda pulmoner hipertansiyon, sağ kalp yüklenmesi"]
    ],
    diger: [
      ["Polisomnografi", "Apne-hipopne indeksi: ≥5 hafif, ≥15 orta, ≥30 ağır"],
      ["Evde uyku testi", "Orta-yüksek olasılıklı hastalarda tanı"],
      ["Epworth uykululuk ölçeği", "Gündüz uykululuğunu değerlendirir"]
    ]
  },
  gorsel: ["obstructive sleep apnea airway MRI", "polysomnography obstructive apnea", "CPAP mask"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bofutsushosan (Fang Feng Tong Sheng San)", "Japonya'da obezite için kullanılır; kilo kaybına destek", "B", "Efedra (mao) içerir; kalp hastalığı ve hipertansiyonda uygun değil"]
    ],
    isvec: [
      ["Friluftsliv (açık havada düzenli egzersiz)", "Egzersiz kilo kaybından bağımsız olarak apneyi hafifletebilir", "B", ""],
      ["Vänderot (kediotu)", "Uyku için kullanılır", "D", "Sedatif etkili bitkiler apneyi kötüleştirebilir; önerilmez"]
    ],
    ortaAsya: [
      ["İbn Sina: akşam hafif yemek, yan yatış", "Horlama ve gece boğulma hissi için", "D", ""],
      ["Afyon/haşhaş içerikli halk ilaçları", "UYARI: solunumu baskılar", "D", "Kullanılmamalı"]
    ],
    lokman: [
      ["Okaliptüs veya kekik buharı", "Burun açıklığına geçici destek", "D", "Apneyi tedavi etmez"],
      ["Akşam alkol ve ağır yemekten kaçınma", "Gece hava yolu kapanmasını azaltır", "C", ""]
    ]
  }
},
"Pulmoner emboli (Akciğer pıhtısı)": {
  en: "Pulmonary embolism",
  mesh: "Pulmonary Embolism",
  ozet: "Hemodinamik olarak stabil hastalarda doğrudan oral antikoagülanlar (apiksaban, rivaroksaban) veya düşük molekül ağırlıklı heparin ilk tercihtir. Şokla seyreden yüksek riskli embolide sistemik tromboliz (alteplaz) uygulanır; tromboliz yapılamıyorsa kateter yönlendirmeli tedavi veya cerrahi embolektomi düşünülür. Tedavi süresi tetikleyici nedene göre belirlenir.",
  ilac: [
    ["Apiksaban", "Doğrudan oral antikoagülan (faktör Xa inhibitörü)", "1. basamak, stabil hasta", "R"],
    ["Rivaroksaban", "Doğrudan oral antikoagülan (faktör Xa inhibitörü)", "1. basamak, stabil hasta", "R"],
    ["Enoksaparin", "Düşük molekül ağırlıklı heparin", "Başlangıç tedavisi; gebelik ve kanserde", "H"],
    ["Edoksaban / Dabigatran", "Doğrudan oral antikoagülan", "Heparin ile başlangıçtan sonra", "R"],
    ["Unfraksiyone heparin", "Heparin", "Yüksek risk, tromboliz adayı veya ağır böbrek yetmezliği", "H"],
    ["Alteplaz", "Trombolitik", "Şok/hipotansiyonla seyreden yüksek riskli emboli", "H"],
    ["Varfarin", "K vitamini antagonisti", "Antifosfolipid sendromu, mekanik kapak", "R"]
  ],
  yeni: [
    ["Kateter yönlendirmeli tromboliz/trombektomi", "Araştırma", "Orta-yüksek riskli embolide yaygınlaşıyor; sonuç odaklı faz 3 çalışmalar (HI-PEITHO vb.) sürüyor."],
    ["Faktör XI(a) inhibitörleri (abelasimab, milveksian)", "Araştırma", "Daha az kanama hedefiyle venöz tromboemboli çalışmaları sürüyor."],
    ["Düşük riskli hastada ayaktan tedavi", "Onaylı", "sPESI/Hestia ile düşük riskli hastalar kılavuzlara göre evde tedavi edilebilir."]
  ],
  tetkik: {
    kan: [
      ["ddimer", "Yüksek; normal olması düşük olasılıkta dışlar", "↑"],
      ["troponin", "Sağ ventrikül hasarında yüksek", "↑"],
      ["bnp", "Sağ ventrikül yüklenmesinde yüksek", "↑"],
      ["Arter kan gazı", "Hipoksemi ve hipokapni", "↓"],
      ["kreatinin", "Kontrast ve ilaç seçimi için", "~"],
      ["plt", "Heparin sonrası trombositopeni izlenir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["BT pulmoner anjiyografi", "Pulmoner arterlerde dolum defekti"],
      ["V/Q sintigrafisi", "Ventilasyon-perfüzyon uyumsuzluğu; kontrast verilemiyorsa"],
      ["Akciğer grafisi", "Genelde normal; Hampton hörgücü, Westermark işareti nadir"],
      ["Ekokardiyografi", "Sağ ventrikül genişlemesi ve işlev bozukluğu"],
      ["Bacak venöz Doppler", "Kaynak derin ven trombozu"]
    ],
    diger: [
      ["EKG", "Sinüs taşikardisi; S1Q3T3, sağ dal bloğu görülebilir"],
      ["Wells / Geneva skorları", "Klinik olasılık değerlendirmesi"]
    ]
  },
  gorsel: ["pulmonary embolism CT angiography", "saddle pulmonary embolus", "Hampton hump chest x-ray"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca iyileşme döneminde doktor onayıyla", "D", ""],
      ["Kampo formülleri ve antikoagülan", "Kan dolaşımına etkili formüller kanama riskini değiştirebilir", "D", "Doktora danışmadan kullanılmamalı"]
    ],
    isvec: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; iyileşmede yürüyüş ve hareket", "D", ""],
      ["Johannesört (sarı kantaron)", "UYARI: DOAK ve varfarinin etkisini azaltır", "D", "Yeni pıhtı riskini artırabilir; kullanılmamalı"]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Nar, zencefil, sarımsak takviyeleri", "Kan sulandırıcılarla birlikte kanama riskini artırabilir", "D", "Varfarinde K vitamininden zengin yeşillikleri dengeli tüketin"]
    ],
    lokman: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Hacamat ve sülük", "UYARI: antikoagülan kullanırken ciddi kanama riski", "D", "Yapılmamalı"],
      ["Zerdeçal", "Kan sulandırıcılarla kanama riskini artırır", "D", "Takviye formu kullanılmamalı"]
    ]
  }
},
"Atriyal fibrilasyon / Ritim bozukluğu": {
  en: "Atrial fibrillation",
  mesh: "Atrial Fibrillation",
  ozet: "Tedavi üç eksende yürür: inme önleme (risk skoruna göre çoğunlukla doğrudan oral antikoagülan), hız kontrolü (beta bloker, diltiazem/verapamil, digoksin) ve uygun hastada ritim kontrolü (kardiyoversiyon, antiaritmik ilaç, kateter ablasyonu). EAST-AFNET 4 çalışmasında erken ritim kontrolü kardiyovasküler olayları azalttı. Kilo, alkol, uyku apnesi ve tansiyon gibi risk faktörlerinin yönetimi tedavinin parçasıdır.",
  ilac: [
    ["Apiksaban", "Doğrudan oral antikoagülan", "İnme önleme, 1. tercih grubunda", "R"],
    ["Edoksaban / Rivaroksaban / Dabigatran", "Doğrudan oral antikoagülan", "İnme önleme", "R"],
    ["Varfarin", "K vitamini antagonisti", "Mekanik kapak veya orta-ağır mitral darlığında", "R"],
    ["Metoprolol / Bisoprolol", "Beta bloker", "Hız kontrolü, 1. basamak", "R"],
    ["Diltiazem / Verapamil", "Kalsiyum kanal blokeri", "Hız kontrolü (ejeksiyon fraksiyonu korunmuşsa)", "R"],
    ["Digoksin", "Kardiyak glikozid", "Ek hız kontrolü, kalp yetmezliğinde", "R"],
    ["Flekainid / Propafenon", "Sınıf IC antiaritmik", "Yapısal kalp hastalığı yoksa ritim kontrolü", "R"],
    ["Amiodaron", "Sınıf III antiaritmik", "Yapısal kalp hastalığında ritim kontrolü", "R"],
    ["Dronedaron", "Sınıf III antiaritmik", "Ritim kontrolü; ağır kalp yetmezliğinde değil", "R"]
  ],
  yeni: [
    ["Pulsed field ablasyon (PFA)", "Onaylı", "ADVENT çalışmasında termal ablasyona eşdeğer etkinlik; kalp dışı dokuya daha seçici."],
    ["Sol atriyal apendiks kapatma", "Onaylı", "Uzun süre antikoagülan kullanamayan hastalarda inme önleme seçeneği."],
    ["Faktör XI inhibitörleri (abelasimab, milveksian)", "Araştırma", "Daha az kanama hedefi; OCEANIC-AF'ta asundeksian apiksabandan az etkili bulundu, diğerleri faz 3'te."],
    ["Akıllı saat ve giyilebilir EKG ile tarama", "Araştırma", "Erken tanıyı artırıyor; taramanın inmeyi azaltıp azaltmadığı araştırılıyor."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Hipertiroidi tetikleyebilir; düşük olabilir", "↓"],
      ["k", "Düşük potasyum aritmiyi kolaylaştırır", "~"],
      ["kreatinin", "Antikoagülan seçimi ve doz ayarı için", "~"],
      ["bnp", "Kalp yetmezliği eşlik ediyorsa yüksek", "↑"],
      ["hb", "Antikoagülan öncesi kanama riski için", "~"],
      ["inr", "Varfarin kullananda izlenir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Transtorasik ekokardiyografi", "Sol atriyum genişlemesi, kapak hastalığı, kalp işlevi"],
      ["Transözofageal ekokardiyografi", "Sol atriyal apendikste trombüs"],
      ["Akciğer grafisi", "Kalp yetmezliği bulguları olabilir"]
    ],
    diger: [
      ["EKG", "Düzensiz düzensiz ritim, P dalgası yok"],
      ["Holter", "Paroksismal atakları yakalar"],
      ["CHA2DS2-VA ve HAS-BLED skorları", "İnme ve kanama riski"]
    ]
  },
  gorsel: ["atrial fibrillation ECG", "left atrial appendage thrombus echocardiography", "atrial fibrillation electrocardiogram strip"],
  derm: false,
  gelenek: {
    kampo: [
      ["Efedra (mao) içeren formüller (Maoto, Kakkonto)", "UYARI: kalp hızını ve tansiyonu artırır", "D", "AF ve kalp hastalığında uygun değil"],
      ["Meyan içeren formüller (Shakuyakukanzoto vb.)", "UYARI: potasyumu düşürür", "D", "Aritmiyi kolaylaştırabilir"]
    ],
    isvec: [
      ["Hagtorn (alıç)", "Avrupa'da kalp desteği için; kalp yetmezliğinde küçük çalışmalar", "B", "Digoksin ve beta blokerin etkisini artırabilir"],
      ["Johannesört (sarı kantaron)", "UYARI: DOAK, varfarin ve bazı antiaritmiklerin etkisini azaltır", "D", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["İbn Sina'nın ferahlatıcı (müferrih) karışımları: gül, safran", "Çarpıntı ve sıkıntı için geleneksel", "D", "Safran yüksek miktarda toksiktir"],
      ["Fermente içecekler ve alkol", "Alkol AF ataklarını tetikleyebilir", "C", "Alkolü azaltmak atakları azaltır"]
    ],
    lokman: [
      ["Alıç (yemişen) çayı", "Kalp için geleneksel", "B", "Kalp ilaçlarıyla etkileşebilir; doktora danışın"],
      ["Sarımsak ve zerdeçal takviyesi", "Kan sulandırıcılarla kanama riski", "D", "Takviye formu kullanılmamalı"],
      ["Hacamat", "UYARI: antikoagülan kullananda kanama riski", "D", "Yapılmamalı"]
    ]
  }
},
"İnme (Felç)": {
  en: "Acute ischemic stroke",
  mesh: "Stroke",
  ozet: "İskemik inmede uygun hastalarda belirli zaman penceresi içinde intravenöz tromboliz (alteplaz veya tenekteplaz) ve büyük damar tıkanıklığında mekanik trombektomi uygulanır; her dakika önemlidir. Beyin kanamasında tansiyon kontrolü ve antikoagülan etkisinin geri döndürülmesi esastır. İkincil korunmada antiagregan veya AF varsa antikoagülan, statin, tansiyon kontrolü ve erken rehabilitasyon yer alır.",
  ilac: [
    ["Alteplaz", "Trombolitik", "Akut iskemik inme, zaman penceresi içinde", "H"],
    ["Tenekteplaz", "Trombolitik", "Akut iskemik inme; tek bolus", "H"],
    ["Asetilsalisilik asit", "Antiagregan", "Akut dönem sonrası ve ikincil korunma", "R"],
    ["Klopidogrel", "Antiagregan", "Minör inme/TİA'da kısa süreli ikili antiagregan", "R"],
    ["Atorvastatin", "Statin", "İkincil korunma", "R"],
    ["Apiksaban", "Doğrudan oral antikoagülan", "AF'ye bağlı inmede ikincil korunma", "R"],
    ["ACE inhibitörü / Tiyazid diüretik", "Antihipertansif", "İkincil korunmada tansiyon kontrolü", "R"],
    ["İdarusizumab / Andeksanet alfa", "Antikoagülan geri döndürücü", "Antikoagülan kullanırken beyin kanaması", "H"]
  ],
  yeni: [
    ["Tenekteplaz", "Onaylı", "AcT ve benzeri çalışmalarda alteplaza eşdeğer; tek enjeksiyonla daha pratik."],
    ["Geniş infarktta trombektomi", "Onaylı", "SELECT2 ve ANGEL-ASPECT çalışmalarında geniş iskemide bile fonksiyonel sonucu iyileştirdi."],
    ["Vagus sinir uyarımı ile rehabilitasyon", "Onaylı", "Kronik inmede üst ekstremite işlevini artırdı (VNS-REHAB); ABD'de onaylı."],
    ["Nöroprotektif ilaçlar (nerinetid vb.)", "Araştırma", "Faz 3 sonuçları genel olarak olumsuz; alt gruplarda araştırma sürüyor."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Hipoglisemi inmeyi taklit edebilir; ilk bakılır", "~"],
      ["plt", "Tromboliz öncesi", "~"],
      ["inr", "Tromboliz öncesi ve antikoagülan kullanımında", "~"],
      ["kreatinin", "Kontrast ve ilaç seçimi için", "~"],
      ["ldl", "Risk faktörü olarak sıklıkla yüksek", "↑"],
      ["hba1c", "Diyabet risk faktörü", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Kontrastsız beyin BT", "Kanamayı dışlar; erken iskemi, hiperdens orta serebral arter"],
      ["Difüzyon MR", "Akut iskemik alanı en erken gösterir"],
      ["BT anjiyografi / perfüzyon", "Büyük damar tıkanıklığı ve kurtarılabilir doku"],
      ["Karotis Doppler", "Karotis darlığı"]
    ],
    diger: [
      ["EKG ve ritim izlemi", "Atriyal fibrilasyon araştırılır"],
      ["Ekokardiyografi", "Kardiyoembolik kaynak"],
      ["NIHSS skoru", "İnme şiddeti"]
    ]
  },
  gorsel: ["ischemic stroke diffusion MRI", "hyperdense middle cerebral artery sign CT", "intracerebral hemorrhage CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca iyileşme döneminde doktor onayıyla", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Bastu (sauna)", "İyileşme döneminde doktor onayı olmadan önerilmez", "D", "Tansiyon dalgalanması ve sıvı kaybı riski"]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["İbn Sina: felçte masaj ve hareket", "Rehabilitasyon döneminde destek", "D", "Fizyoterapinin yerine geçmez"]
    ],
    lokman: [
      ["Acil tıbbi durum", "Felç belirtilerinde hemen 112; geleneksel yöntemle zaman kaybedilmemeli", "D", ""],
      ["Hacamat, sülük, sarımsak/ginkgo takviyesi", "UYARI: antiagregan/antikoagülanla kanama riski", "D", "Kullanılmamalı"]
    ]
  }
},
"Derin ven trombozu (Bacakta pıhtı)": {
  en: "Deep vein thrombosis",
  mesh: "Venous Thrombosis",
  ozet: "Proksimal derin ven trombozunda çoğu hastada doğrudan oral antikoagülan (apiksaban, rivaroksaban) ile ayaktan tedavi başlanabilir; alternatif olarak düşük molekül ağırlıklı heparin ve ardından dabigatran, edoksaban veya varfarin kullanılır. Tedavi süresi tetikleyici risk faktörüne göre belirlenir; nedensiz trombozda uzatılmış tedavi değerlendirilir. Kompresyon çorabının post-trombotik sendromu önlemedeki rolü tartışmalıdır (SOX çalışması).",
  ilac: [
    ["Apiksaban", "Doğrudan oral antikoagülan", "1. basamak, ayaktan", "R"],
    ["Rivaroksaban", "Doğrudan oral antikoagülan", "1. basamak, ayaktan", "R"],
    ["Enoksaparin", "Düşük molekül ağırlıklı heparin", "Başlangıç; gebelik ve bazı kanserlerde", "R"],
    ["Edoksaban / Dabigatran", "Doğrudan oral antikoagülan", "Heparinle başlangıçtan sonra", "R"],
    ["Fondaparinuks", "Faktör Xa inhibitörü (enjeksiyon)", "Alternatif başlangıç tedavisi", "R"],
    ["Varfarin", "K vitamini antagonisti", "Antifosfolipid sendromu vb. durumlarda", "R"],
    ["Kompresyon çorabı", "Medikal çorap", "Şişlik ve ağrıda semptomatik", "OTC"]
  ],
  yeni: [
    ["Faktör XI(a) inhibitörleri", "Araştırma", "Daha az kanama hedefiyle venöz tromboemboli için faz 3 çalışmaları sürüyor."],
    ["Kateter yönlendirmeli tromboliz", "Araştırma", "ATTRACT çalışmasında genel olarak post-trombotik sendromu azaltmadı; seçilmiş iliyofemoral trombozda kullanılır."],
    ["Kanserle ilişkili trombozda DOAK", "Onaylı", "Caravaggio ve benzeri çalışmalarda DMAH'ye benzer etkinlik gösterdi."]
  ],
  tetkik: {
    kan: [
      ["ddimer", "Yüksek; düşük olasılıkta normal olması dışlar", "↑"],
      ["plt", "Heparin öncesi ve sonrası izlenir", "~"],
      ["kreatinin", "İlaç seçimi ve doz için", "~"],
      ["inr", "Başlangıçta ve varfarin izleminde", "~"],
      ["Trombofili testleri", "Seçilmiş genç veya tekrarlayan olgularda", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Venöz kompresyon Doppler USG", "Sıkıştırılamayan ven, lümende trombüs"],
      ["BT veya MR venografi", "Pelvik/iliyak ven trombozu şüphesinde"]
    ],
    diger: [
      ["Wells skoru", "Klinik olasılık değerlendirmesi"]
    ]
  },
  gorsel: ["deep vein thrombosis ultrasound non-compressible vein", "DVT swollen leg", "venous thrombus"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishibukuryogan (Gui Zhi Fu Ling Wan)", "Kampo'da 'kan durgunluğu' için", "C", "Antikoagülanla birlikte doktora danışmadan kullanılmamalı; DVT tedavisi değildir"]
    ],
    isvec: [
      ["Promenad (düzenli yürüyüş)", "Tanı ve tedavi başladıktan sonra hareket önerilir", "B", ""],
      ["Johannesört (sarı kantaron)", "UYARI: antikoagülanların etkisini azaltır", "D", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["Sıcak sargı ve sert masaj", "UYARI: pıhtılı bacağa sert masaj yapılmamalı", "D", "Embolinin önlenmesi tıbbi tedaviyle olur"],
      ["Nar ve zencefil takviyeleri", "Antikoagülanla kanama riskini artırabilir", "D", ""]
    ],
    lokman: [
      ["Atkestanesi", "Toplardamar yetmezliğinde kullanılır; DVT tedavisi değildir", "B", "Antikoagülanla birlikte kanama riski"],
      ["Hacamat ve sülük", "UYARI: antikoagülanla ciddi kanama riski", "D", "Yapılmamalı"]
    ]
  }
},
"Varis / Kronik venöz yetmezlik": {
  en: "Chronic venous insufficiency and varicose veins",
  mesh: "Varicose Veins",
  ozet: "Kompresyon, bacak yükseltme, egzersiz ve kilo kontrolü temel önlemlerdir. Belirti veren safen ven yetmezliğinde endovenöz termal ablasyon (lazer, radyofrekans) açık cerrahiye göre ilk tercih haline gelmiştir; köpük skleroterapi ve siyanoakrilat yapıştırma alternatiftir. Cochrane derlemesine göre flebotonik ilaçlar ödem ve bazı belirtilerde orta düzeyde yarar sağlayabilir; venöz ülserde kompresyon esastır.",
  ilac: [
    ["Kompresyon çorabı", "Medikal çorap", "Temel tedavi; arter hastalığı dışlanmalı", "OTC"],
    ["Mikronize pürifiye flavonoid fraksiyonu (diosmin/hesperidin)", "Flebotonik", "Ağrı, ağırlık ve ödemde", "OTC"],
    ["Kalsiyum dobesilat", "Flebotonik", "Belirtilerde alternatif", "R"],
    ["Atkestanesi tohumu ekstresi (essin)", "Bitkisel flebotonik", "Ağrı ve ödemde", "OTC"],
    ["Sulodeksid", "Glikozaminoglikan", "Venöz ülser iyileşmesinde ek", "R"],
    ["Pentoksifilin", "Hemoreolojik ajan", "Venöz ülserde kompresyona ek", "R"],
    ["Polidokanol", "Sklerozan ajan", "Skleroterapi (hekim uygular)", "H"]
  ],
  yeni: [
    ["Siyanoakrilat yapıştırma (VenaSeal)", "Onaylı", "Isı ve tümesan anestezi gerektirmeden safen veni kapatır; RKÇ'de termal ablasyona benzer sonuç."],
    ["Mekanokimyasal ablasyon", "Onaylı", "Mekanik hasar ve sklerozanı birleştirir; ağrısı daha az olabilir."],
    ["Venöz ülserde erken ablasyon", "Onaylı", "EVRA çalışmasında erken ablasyon ülser iyileşmesini hızlandırdı."]
  ],
  tetkik: {
    kan: [
      ["ddimer", "Eşlik eden DVT şüphesinde bakılır", "~"],
      ["glukoz", "Bacak ülserinde diyabet dışlanır", "~"],
      ["albumin", "Ödemin diğer nedenleri dışlanır", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Venöz Doppler USG", "Safen ven reflüsü, perforan yetmezliği, eski trombüs"]
    ],
    diger: [
      ["CEAP sınıflaması", "Hastalığın evresi"],
      ["Ayak bileği-kol indeksi", "Kompresyon öncesi arter hastalığı dışlanır"]
    ]
  },
  gorsel: ["varicose veins leg", "venous stasis dermatitis", "venous leg ulcer"],
  derm: true,
  gelenek: {
    kampo: [
      ["Keishibukuryogan (Gui Zhi Fu Ling Wan)", "Kampo'da 'kan durgunluğu' ve bacak dolaşımı için", "C", "Kan sulandırıcılarla dikkat"]
    ],
    isvec: [
      ["Kallbad (soğuk su ile bacak duşu)", "Ağırlık hissini geçici azaltmak için", "D", ""],
      ["Blåbär (yaban mersini)", "Antosiyaninler damar duvarı için", "C", ""]
    ],
    ortaAsya: [
      ["İbn Sina: sargı ve bacağı yükseltme", "Toplardamar genişlemesi için klasik öneri", "D", ""],
      ["Deniz iğdesi (oblepiha) yağı", "Cilt bakımı ve kuruluk için haricen", "C", "Açık yarada hekim önerisi olmadan kullanmayın"]
    ],
    lokman: [
      ["Atkestanesi", "Cochrane'e göre ağrı ve ödemde yarar", "A", "Kan sulandırıcılarla dikkat; ham tohum zehirlidir"],
      ["Sarı kantaron yağı (haricen)", "Cilt bakımı ve sıyrıklarda geleneksel", "C", "Güneşe duyarlılık yapabilir"],
      ["Ebegümeci lapası", "Kaşıntılı ve kuru ciltte", "D", ""]
    ]
  }
},
"Periferik arter hastalığı": {
  en: "Peripheral artery disease",
  mesh: "Peripheral Arterial Disease",
  ozet: "Sigarayı bırakma, denetimli yürüyüş egzersizi, statin ve antiagregan tedavisi temeldir. Kladikasyonda silostazol yürüme mesafesini artırabilir; COMPASS çalışmasında düşük doz rivaroksaban ve aspirin birlikteliği majör kardiyovasküler ve ekstremite olaylarını azalttı. Kritik iskemide (istirahat ağrısı, yara, kangren) endovasküler veya cerrahi revaskülarizasyon gerekir.",
  ilac: [
    ["Asetilsalisilik asit", "Antiagregan", "Temel tedavi", "R"],
    ["Klopidogrel", "Antiagregan", "Aspirine alternatif", "R"],
    ["Atorvastatin / Rosuvastatin", "Yüksek yoğunluklu statin", "Tüm hastalarda", "R"],
    ["Rivaroksaban (vasküler doz) + aspirin", "Antikoagülan + antiagregan", "Seçilmiş yüksek riskli hastalarda (COMPASS)", "R"],
    ["Silostazol", "PDE3 inhibitörü", "Kladikasyon; kalp yetmezliğinde kontrendike", "R"],
    ["Ramipril", "ACE inhibitörü", "Tansiyon ve kardiyovasküler korunma", "R"],
    ["Evolokumab / Alirokumab", "PCSK9 inhibitörü", "Statine rağmen yüksek LDL", "R"]
  ],
  yeni: [
    ["PCSK9 inhibitörleri", "Onaylı", "FOURIER alt analizinde ekstremite olaylarında azalma gösterildi."],
    ["Semaglutid", "Araştırma", "STRIDE çalışmasında diyabetli PAH hastalarında yürüme mesafesini artırdı."],
    ["İlaç kaplı balon ve stentler", "Onaylı", "Femoropopliteal lezyonlarda yeniden daralmayı azaltır."],
    ["Hücre ve gen tedavileri (kritik iskemi)", "Araştırma", "Sonuçlar tutarsız; rutin kullanımda değil."]
  ],
  tetkik: {
    kan: [
      ["ldl", "Sıklıkla yüksek; hedef değere indirilir", "↑"],
      ["hba1c", "Diyabet sık eşlik eder", "↑"],
      ["kreatinin", "Böbrek işlevi ve kontrast öncesi", "~"],
      ["kolesterol", "Genelde yüksek", "↑"],
      ["Lipoprotein(a)", "Yüksek olabilir; kalıtsal risk", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Arteriyel Doppler USG", "Darlık veya tıkanıklık, akım değişikliği"],
      ["BT anjiyografi", "Damar haritası, kalsifikasyon"],
      ["MR anjiyografi", "Kontrast/radyasyon kısıtlılığında alternatif"],
      ["Dijital subtraksiyon anjiyografi", "Altın standart; tedavi ile birlikte"]
    ],
    diger: [
      ["Ayak bileği-kol indeksi (ABI)", "0,90'ın altında tanı koydurur"],
      ["Treadmill testi", "Yürüme mesafesi ve egzersiz ABI"]
    ]
  },
  gorsel: ["peripheral artery disease angiography", "superficial femoral artery occlusion CT angiography", "ischemic foot ulcer"],
  derm: false,
  gelenek: {
    kampo: [
      ["Tokishigyakukagoshuyushokyoto (Dang Gui Si Ni Jia Wu Zhu Yu Sheng Jiang Tang)", "Japonya'da soğuk el-ayak ve dolaşım belirtilerinde", "C", "Antiagreganla birlikte doktora danışın"]
    ],
    isvec: [
      ["Gåträning (düzenli yürüyüş antrenmanı)", "Denetimli yürüyüş egzersizi kladikasyonda kanıtlı", "A", ""],
      ["Bastu (sauna)", "Dolaşıma destek için geleneksel", "C", "Kritik iskemi ve kalp hastalığında doktora danışın"]
    ],
    ortaAsya: [
      ["Nar", "Damar sağlığı için geleneksel", "C", ""],
      ["Sarımsak", "İbn Sina geleneğinde kan için", "C", "Antiagregan/antikoagülanla kanama riski"]
    ],
    lokman: [
      ["Alıç (yemişen)", "Kalp-damar için geleneksel", "C", "Kalp ilaçlarıyla etkileşebilir"],
      ["Ginkgo", "Cochrane'e göre kladikasyonda anlamlı yarar gösterilmedi", "C", "Kan sulandırıcılarla kanama riski"],
      ["Zerdeçal takviyesi", "Antiinflamatuvar olarak", "D", "Antiagreganla kanama riski"]
    ]
  }
},
"Düşük tansiyon / Bayılma (Vazovagal senkop)": {
  en: "Vasovagal syncope",
  mesh: "Syncope, Vasovagal",
  ozet: "Temel tedavi; hastalığın iyi huylu olduğunun anlatılması, tetikleyicilerden kaçınma, yeterli sıvı ve tuz alımı ile bayılma öncesi belirtilerde fiziksel karşı manevralardır (bacak çaprazlama, el sıkma, çömelme). Sık tekrarlayan olgularda midodrin (POST 4) veya fludrokortizon (POST 2) denenebilir; beta blokerler genel olarak etkisiz bulunmuştur. Kalp kaynaklı bayılma mutlaka dışlanmalıdır.",
  ilac: [
    ["Sıvı ve tuz alımını artırma", "Yaşam tarzı", "1. basamak; hipertansiyon ve kalp yetmezliği yoksa", "OTC"],
    ["Fiziksel karşı manevralar", "Davranışsal tedavi", "1. basamak; prodromda uygulanır", "OTC"],
    ["Midodrin", "Alfa-1 adrenerjik agonist", "Sık tekrarlayan olgularda", "R"],
    ["Fludrokortizon", "Mineralokortikoid", "Sık tekrarlayan, genç hastalarda", "R"],
    ["Droksidopa", "Noradrenalin öncülü", "Nörojenik ortostatik hipotansiyonda", "R"],
    ["Tansiyon düşüren ilaçların gözden geçirilmesi", "İlaç düzenlemesi", "Yaşlılarda önemli", "R"]
  ],
  yeni: [
    ["Kapalı döngü uyarılı kalp pili", "Onaylı", "Kardiyoinhibitör tipte, 40 yaş üstü seçilmiş hastalarda tekrarları azalttı (SPAIN, BIOSync)."],
    ["Kardiyonöroablasyon", "Araştırma", "Küçük randomize çalışmalarda tekrarları azalttığı bildirildi; uzun dönem veri sınırlı."],
    ["Atomoksetin / norepinefrin geri alım inhibitörleri", "Araştırma", "Küçük çalışmalarda tilt testinde yarar; büyük RKÇ sürüyor."]
  ],
  tetkik: {
    kan: [
      ["hb", "Anemi dışlanır", "↓"],
      ["glukoz", "Hipoglisemi dışlanır", "~"],
      ["na", "Elektrolit bozukluğu dışlanır", "~"],
      ["k", "Elektrolit bozukluğu dışlanır", "~"],
      ["troponin", "Kalp kaynaklı şüphede", "~"],
      ["bhcg", "Doğurganlık çağındaki kadında", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; yapısal kalp hastalığı şüphesinde ekokardiyografi"]
    ],
    diger: [
      ["EKG", "Ritim/iletim bozukluğu, uzun QT, Brugada dışlanır"],
      ["Tilt masası testi", "Vazovagal yanıtı gösterebilir"],
      ["Ortostatik tansiyon ölçümü", "Ayağa kalkınca düşüş"],
      ["Holter / olay kaydedici", "Tekrarlayan açıklanamayan bayılmada"]
    ]
  },
  gorsel: ["tilt table test", "vasovagal syncope", "orthostatic hypotension"],
  derm: false,
  gelenek: {
    kampo: [
      ["Ryokeijutsukanto (Ling Gui Zhu Gan Tang)", "Ayağa kalkınca baş dönmesinde Japonya'da kullanılır", "C", "Meyan içerir; potasyum düşüklüğü"],
      ["Hochuekkito (Bu Zhong Yi Qi Tang)", "Halsizlik ve düşük enerjide", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Buljong ve tuzlu yiyecekler, bol su", "Sıvı ve tuz desteği", "C", "Kalp ve böbrek hastalığında doktora danışın"],
      ["Saltlakrits (tuzlu meyan şekeri)", "Halk arasında tansiyon yükseltmek için", "D", "Potasyumu düşürür; kontrolsüz kullanılmamalı"]
    ],
    ortaAsya: [
      ["Tuzlu ayran", "Sıcakta sıvı ve tuz desteği", "C", ""],
      ["İbn Sina: bayılmada serin ortam, bacakları kaldırma", "Bayılma anında ilk yardım", "D", ""]
    ],
    lokman: [
      ["Biberiye çayı", "Halk arasında tansiyon yükseltici", "D", "Epilepside kaçının"],
      ["Bayılan kişiyi yatırıp bacaklarını kaldırma", "İlk yardım; bilinç hızla açılmazsa 112", "D", ""]
    ]
  }
},
"Akciğer kanseri (uyarı belirtileri)": {
  en: "Lung cancer",
  mesh: "Lung Neoplasms",
  ozet: "Tedavi evreye ve histolojiye göre planlanır: erken evre küçük hücreli dışı kanserde cerrahi (veya stereotaktik radyoterapi) ve gerekirse perioperatif tedavi uygulanır. İleri evrede moleküler test (EGFR, ALK, ROS1, KRAS G12C vb.) sonucuna göre hedefe yönelik ilaçlar ya da PD-L1 düzeyine göre immünoterapi ± kemoterapi kullanılır; küçük hücreli kanserde kemoterapi ve immünoterapi birlikte verilir. Yüksek riskli kişilerde düşük doz BT taraması ölümleri azaltır (NLST, NELSON).",
  ilac: [
    ["Osimertinib", "EGFR tirozin kinaz inhibitörü", "EGFR mutasyonlu kanser", "H"],
    ["Alektinib / Lorlatinib", "ALK inhibitörü", "ALK pozitif kanser", "H"],
    ["Pembrolizumab", "PD-1 inhibitörü (immünoterapi)", "PD-L1 yüksek veya kemoterapiyle birlikte", "H"],
    ["Sisplatin / Karboplatin", "Platin bazlı kemoterapi", "Birçok evre ve tipte temel kemoterapi", "H"],
    ["Atezolizumab / Durvalumab", "PD-L1 inhibitörü", "Küçük hücreli kanser ve konsolidasyon tedavisi", "H"],
    ["Sotorasib / Adagrasib", "KRAS G12C inhibitörü", "KRAS G12C mutasyonunda sonraki basamak", "H"],
    ["Etoposid", "Topoizomeraz inhibitörü", "Küçük hücreli kanserde platinle", "H"]
  ],
  yeni: [
    ["Perioperatif immünoterapi", "Onaylı", "CheckMate 816 ve KEYNOTE-671 çalışmalarında ameliyat edilebilir kanserde olaysız sağkalımı uzattı."],
    ["Tarlatamab (DLL3 hedefli bispesifik antikor)", "Onaylı", "Önceden tedavi görmüş küçük hücreli kanserde yanıt sağladı; ABD'de onaylı."],
    ["Amivantamab + lazertinib", "Onaylı", "EGFR mutasyonlu kanserde ilk basamakta progresyonsuz sağkalımı uzattı (MARIPOSA)."],
    ["Antikor-ilaç konjugatları (trastuzumab deruxtecan vb.)", "Onaylı", "Seçilmiş moleküler alt gruplarda, önceden tedavi almış hastalarda kullanılıyor."]
  ],
  tetkik: {
    kan: [
      ["hb", "Anemi olabilir", "↓"],
      ["ca", "Paraneoplastik hiperkalsemi (özellikle skuamöz)", "↑"],
      ["na", "SIADH'ye bağlı düşüklük (özellikle küçük hücreli)", "↓"],
      ["alp", "Kemik veya karaciğer metastazında yüksek", "↑"],
      ["ldh", "Yaygın hastalıkta yüksek olabilir", "↑"],
      ["Tümör belirteçleri (CEA, CYFRA 21-1)", "Tanı koydurmaz; takipte kullanılabilir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Akciğer grafisi", "Kitle, nodül, atelektazi, plevral sıvı, hiler genişleme"],
      ["Toraks BT", "Spiküler nodül/kitle, lenf nodu büyümesi"],
      ["PET-BT", "Evreleme ve metastaz taraması"],
      ["Beyin MR", "Beyin metastazı"]
    ],
    diger: [
      ["Bronkoskopi / BT eşliğinde biyopsi", "Histolojik tanı"],
      ["Moleküler test (EGFR, ALK, ROS1, KRAS, PD-L1)", "Tedavi seçimini belirler"],
      ["Düşük doz BT taraması", "Yüksek riskli sigara içicilerinde erken tanı"]
    ]
  },
  gorsel: ["lung cancer CT spiculated mass", "lung adenocarcinoma histology", "Pancoast tumor chest x-ray"],
  derm: false,
  gelenek: {
    kampo: [
      ["Ninjin'yoeito / Juzentaihoto", "Kemoterapi sırasında halsizlik ve iştahsızlıkta destek", "B", "Meyan içerir; onkoloğa danışılmalı"],
      ["Rikkunshito (Liu Jun Zi Tang)", "Kemoterapiye bağlı iştahsızlık ve bulantıda", "B", "Meyan içerir"]
    ],
    isvec: [
      ["Mistel (ökseotu, antroposofik tıp)", "Avrupa'da destek amaçlı kullanılır", "C", "Cochrane'e göre sağkalım yararı kanıtlanmadı"],
      ["Johannesört (sarı kantaron)", "UYARI: hedefe yönelik ilaçların ve kemoterapinin etkisini azaltır", "D", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["Mumiyo", "Halk arasında güç verici", "D", "Kanser tedavisi olarak kanıt yok; saflığı belirsiz"],
      ["Kayısı çekirdeği (amigdalin)", "UYARI: kanser ilacı olarak pazarlanır", "D", "Siyanür içerir; zehirlenme yapar, kullanılmamalı"]
    ],
    lokman: [
      ["Zerdeçal", "Antiinflamatuvar olarak geleneksel", "C", "Kemoterapi ve kan sulandırıcılarla etkileşebilir"],
      ["Bal ve ıhlamur", "Öksürük ve boğaz tahrişinde destek", "D", "Tedavinin yerine geçmez"]
    ]
  }
},
"Peptik ülser (Mide / onikiparmak bağırsağı ülseri)": {
  en: "Peptic ulcer disease",
  mesh: "Peptic Ulcer",
  ozet: "Proton pompası inhibitörleri ülser iyileşmesini sağlar; Helicobacter pylori pozitifse eradikasyon tedavisi nüksü belirgin azaltır. Klaritromisin direncinin yüksek olduğu bölgelerde (Türkiye dahil) bizmutlu dörtlü tedavi ilk tercihtir ve tedavi sonrası eradikasyon test ile doğrulanmalıdır. NSAİİ'ler bırakılmalı veya gerekiyorsa PPİ koruması verilmelidir; kanama veya delinmede acil endoskopi/cerrahi gerekir.",
  ilac: [
    ["Pantoprazol / Esomeprazol / Omeprazol", "Proton pompası inhibitörü", "1. basamak ülser tedavisi", "R"],
    ["Bizmut subsitrat + metronidazol + tetrasiklin + PPİ", "Bizmutlu dörtlü tedavi", "H. pylori eradikasyonunda 1. tercih", "R"],
    ["Amoksisilin + klaritromisin + PPİ", "Üçlü tedavi", "Yalnızca klaritromisin duyarlılığı biliniyorsa", "R"],
    ["Levofloksasin içeren rejim", "Kurtarma tedavisi", "İlk tedavi başarısız olursa", "R"],
    ["Famotidin", "H2 reseptör blokeri", "Hafif yakınmalarda alternatif", "R"],
    ["Sükralfat", "Mukoza koruyucu", "Ek tedavi", "R"],
    ["Misoprostol", "Prostaglandin analoğu", "NSAİİ ülserini önleme; gebelikte kontrendike", "R"]
  ],
  yeni: [
    ["Vonoprazan (potasyum kompetitif asit blokeri)", "Onaylı", "Amoksisilin ile ikili veya üçlü H. pylori tedavisinde ABD ve Asya'da onaylı; asit baskılaması güçlü."],
    ["Direnç testine göre kişiselleştirilmiş eradikasyon", "Onaylı", "Dışkı veya biyopside moleküler klaritromisin direnci testi kılavuzlarda önerilmeye başlandı."],
    ["Probiyotik ek (Saccharomyces boulardii vb.)", "Araştırma", "Meta-analizlerde yan etkileri azaltıp eradikasyonu hafifçe artırabileceği bildirildi."],
    ["H. pylori aşısı", "Araştırma", "Çin'de faz 3 sonuçları var; yaygın kullanımda değil."]
  ],
  tetkik: {
    kan: [
      ["hb", "Sinsi veya açık kanamada düşük", "↓"],
      ["ferritin", "Kronik kan kaybında düşük", "↓"],
      ["mcv", "Demir eksikliğinde düşük", "↓"],
      ["ure", "Üst GİS kanamasında üre/kreatinin oranı artar", "↑"],
      ["amilaz", "Delinme ve pankreatit ayrımında", "~"],
      ["Gastrin", "Zollinger-Ellison şüphesinde çok yüksek", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Ayakta akciğer grafisi", "Delinmede diyafram altında serbest hava"],
      ["Batın BT", "Delinme ve komplikasyonlar"]
    ],
    diger: [
      ["Üst GİS endoskopisi", "Ülser görülür; mide ülserinde biyopsi"],
      ["Üre nefes testi", "H. pylori tanısı ve tedavi sonrası kontrol"],
      ["Dışkıda H. pylori antijeni", "Tanı ve kontrol"],
      ["Gaitada gizli kan", "Kanama araştırması"]
    ]
  },
  gorsel: ["gastric ulcer endoscopy", "duodenal ulcer endoscopy", "pneumoperitoneum free air under diaphragm"],
  derm: false,
  gelenek: {
    kampo: [
      ["Rikkunshito (Liu Jun Zi Tang)", "Fonksiyonel dispepsi ve mide şikayetlerinde Japonya'da RKÇ'li", "B", "Meyan içerir; ülser tedavisinin yerine geçmez"],
      ["Hangeshashinto (Ban Xia Xie Xin Tang)", "Mide yanması ve bulantıda", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Kamomill (papatya) çayı", "Mideyi yatıştırmak için geleneksel", "C", ""],
      ["Blåbär (yaban mersini)", "Mide-bağırsak için geleneksel", "D", ""]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı", "Rusya ve Orta Asya'da mukoza iyileşmesi için", "C", ""],
      ["Meyan kökü (İbn Sina)", "Mide ağrısında klasik ilaç", "C", "Potasyumu düşürür, tansiyonu yükseltir"],
      ["Mumiyo", "Ülser için halk kullanımı", "D", "Saflığı ve kanıtı belirsiz"]
    ],
    lokman: [
      ["Çörek otu", "Küçük çalışmalarda H. pylori'ye etkisi bildirildi", "B", "Eradikasyon tedavisinin yerine geçmez"],
      ["Bal", "Laboratuvarda H. pylori'ye etkili; mide için geleneksel", "C", ""]
    ]
  }
},
"Divertikülit": {
  en: "Acute diverticulitis",
  mesh: "Diverticulitis",
  ozet: "Komplike olmayan divertikülitte bağışıklığı normal seçilmiş hastalarda antibiyotiksiz gözlem güvenli bulunmuştur (AVOD, DIABOLO); sıvı ağırlıklı beslenme ve ağrı kesici yeterli olabilir. Apse, delinme veya sepsis bulgularında intravenöz antibiyotik, perkütan drenaj veya cerrahi gerekir. İyileşme sonrasında lifli beslenme önerilir; mesalazinin nüksü önlediği gösterilmemiştir.",
  ilac: [
    ["Parasetamol", "Analjezik", "Ağrı kontrolü", "OTC"],
    ["Amoksisilin-klavulanat", "Penisilin + beta-laktamaz inhibitörü", "Antibiyotik gereken hafif olgularda oral", "R"],
    ["Siprofloksasin + metronidazol", "Florokinolon + nitroimidazol", "Penisilin alerjisinde oral alternatif", "R"],
    ["Seftriakson + metronidazol / Piperasilin-tazobaktam", "İntravenöz antibiyotik", "Komplike veya ağır olgu", "H"],
    ["Psyllium (karnıyarık otu kabuğu)", "Lif takviyesi", "İyileşme sonrası kabızlığı önleme", "OTC"]
  ],
  yeni: [
    ["Antibiyotiksiz yönetim", "Onaylı", "AVOD ve DIABOLO çalışmalarına dayanarak kılavuzlar seçilmiş hastalarda önerir."],
    ["Ayaktan tedavi", "Onaylı", "DIVERTI ve benzeri çalışmalarda komplike olmayan olgularda hastane yatışına benzer sonuç."],
    ["Mesalazin, rifaksimin, probiyotik ile nüks önleme", "Araştırma", "Cochrane'e göre mesalazinin nüksü önlediği gösterilmedi; diğerleri için kanıt zayıf."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Lökositoz", "↑"],
      ["crp", "Yüksek; çok yüksekse komplikasyon düşündürür", "↑"],
      ["notrofil", "Yüksek", "↑"],
      ["kreatinin", "Kontrast öncesi", "~"],
      ["laktat", "Sepsis veya delinmede yüksek", "↑"]
    ],
    idrar: [
      ["i_lokosit", "Mesaneye komşu inflamasyonda pozitif olabilir", "~"],
      ["i_bakteri", "Kolovezikal fistülde (idrarda gaz) pozitif", "~"]
    ],
    goruntu: [
      ["Kontrastlı batın BT", "Divertiküller, duvar kalınlaşması, yağ dokusunda kirlenme, apse"],
      ["Batın USG", "Deneyimli merkezde alternatif"]
    ],
    diger: [
      ["Kolonoskopi", "İyileşme sonrası seçilmiş hastalarda kanseri dışlamak için"]
    ]
  },
  gorsel: ["acute diverticulitis CT", "sigmoid diverticulosis colonoscopy", "diverticular abscess CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Daikenchuto (Da Jian Zhong Tang)", "Japonya'da bağırsak hareketini desteklemek için (ameliyat sonrası RKÇ'ler)", "B", "Akut atakta kullanılmaz"]
    ],
    isvec: [
      ["Linfrö (keten tohumu)", "İyileşme sonrası lif desteği", "C", "Akut dönemde değil; bol su ile"],
      ["Blåbärssoppa (yaban mersini çorbası)", "Hazımsızlıkta geleneksel İsveç yiyeceği", "D", ""]
    ],
    ortaAsya: [
      ["Ayran ve yoğurt", "Bağırsak florası için", "C", ""],
      ["Rezene ve anason", "Gaz ve kramp için İbn Sina geleneği", "D", ""]
    ],
    lokman: [
      ["Lifli beslenme (bulgur, kepek, sebze)", "Nüksü önlemede gözlemsel destek", "C", "Akut atakta değil"],
      ["Ebegümeci", "Bağırsak yatıştırıcı olarak geleneksel", "D", "Ateş ve şiddetli karın ağrısında acil başvurun"]
    ]
  }
},
"Çölyak hastalığı (Gluten enteropatisi)": {
  en: "Celiac disease",
  mesh: "Celiac Disease",
  ozet: "Tek kanıtlanmış tedavi yaşam boyu sıkı glutensiz diyettir; diyetisyen desteği önerilir. Demir, folat, B12, D vitamini ve kalsiyum eksiklikleri yerine konur, kemik yoğunluğu ve hiposplenizm açısından aşılama değerlendirilir. Diyete rağmen süren refrakter çölyakta budesonid gibi tedaviler uzman kontrolünde kullanılır; enzim ve bağışıklık hedefli ilaçlar araştırma aşamasındadır.",
  ilac: [
    ["Glutensiz diyet", "Diyet tedavisi", "Tek kanıtlanmış ve 1. basamak tedavi", "OTC"],
    ["Demir", "Mineral", "Demir eksikliğinde", "OTC"],
    ["Folik asit ve B12 vitamini", "Vitamin", "Eksiklikte", "OTC"],
    ["D vitamini + kalsiyum", "Vitamin/mineral", "Kemik sağlığı için", "OTC"],
    ["Pnömokok aşısı", "Aşı", "Hiposplenizm durumunda", "R"],
    ["Budesonid", "Lokal etkili kortikosteroid", "Refrakter çölyak, uzman kontrolünde", "H"]
  ],
  yeni: [
    ["Doku transglutaminaz 2 inhibitörü (ZED1227/TAK-227)", "Araştırma", "Faz 2 çalışmasında gluten kaynaklı mukoza hasarını azalttı (NEJM 2021)."],
    ["Gluten parçalayıcı enzimler (latiglutenaz vb.)", "Araştırma", "Faz 2'de bazı belirtilerde yarar; diyetin yerine geçmez."],
    ["Larazotid asetat", "Araştırma", "Sıkı bağlantı düzenleyicisi; faz 3 ara analizde yetersiz etki nedeniyle durduruldu."],
    ["Tolerans oluşturan nanopartiküller (TAK-101)", "Araştırma", "Faz 2'de gluten yüklemesine bağışık yanıtı azalttı."]
  ],
  tetkik: {
    kan: [
      ["Doku transglutaminaz IgA (tTG-IgA)", "Yüksek; ilk tarama testi", "↑"],
      ["Total IgA", "IgA eksikliği dışlanır", "~"],
      ["hb", "Anemi sık", "↓"],
      ["ferritin", "Demir eksikliği", "↓"],
      ["folat", "Düşük olabilir", "↓"],
      ["b12", "Düşük olabilir", "↓"],
      ["dvit", "Sıklıkla düşük", "↓"],
      ["alt", "Hafif yükselme olabilir", "↑"],
      ["albumin", "Ağır malabsorpsiyonda düşük", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; lenfoma şüphesinde BT/MR enterografi"],
      ["Kemik dansitometrisi (DEXA)", "Osteopeni veya osteoporoz"]
    ],
    diger: [
      ["Duodenum biyopsisi", "Villus atrofisi, kript hiperplazisi (Marsh sınıflaması)"],
      ["HLA-DQ2/DQ8", "Negatifse çölyak büyük olasılıkla dışlanır"]
    ]
  },
  gorsel: ["celiac disease villous atrophy histology", "dermatitis herpetiformis", "celiac disease endoscopy scalloping"],
  derm: true,
  gelenek: {
    kampo: [
      ["Rikkunshito (Liu Jun Zi Tang)", "Diyete rağmen süren hazımsızlıkta", "C", "Kampo ekstrelerinde dolgu maddesi olabilir; glutensiz olduğu kontrol edilmeli"]
    ],
    isvec: [
      ["Saf havre (kontamine olmayan yulaf)", "İskandinav çalışmalarında çoğu hasta tarafından tolere edildi", "B", "Bir kısım hasta tolere etmez; doktorla izlenmeli"],
      ["Filmjölk (fermente süt)", "Laktoz intoleransı eşlik edebilir; fermente ürün daha iyi tolere edilir", "C", ""]
    ],
    ortaAsya: [
      ["Darı ve pirinç bazlı geleneksel yemekler", "Glutensiz tahıl alternatifi", "C", "Çapraz bulaşmaya dikkat"],
      ["Kımız ve ayran", "Sindirime destek", "C", ""]
    ],
    lokman: [
      ["Keçiboynuzu unu", "Glutensiz un alternatifi", "D", ""],
      ["Bulgur, arpa, çavdar", "UYARI: gluten içerir", "D", "Çölyakta tüketilmemeli"]
    ]
  }
},
"İnflamatuvar bağırsak hastalığı (Crohn / Ülseratif kolit)": {
  en: "Inflammatory bowel disease",
  mesh: "Inflammatory Bowel Diseases",
  ozet: "Hafif-orta ülseratif kolitte mesalazin ilk basamaktır; alevlenmelerde kortikosteroidler kısa süreli kullanılır. Orta-ağır hastalıkta ve Crohn'da tiyopürinler, metotreksat, biyolojik ajanlar (anti-TNF, vedolizumab, ustekinumab, IL-23 inhibitörleri), JAK inhibitörleri ve S1P modülatörleri remisyonu sağlamak ve korumak için kullanılır. Hedef klinik ve endoskopik iyileşmedir; darlık, fistül ve dirençli hastalıkta cerrahi gerekir.",
  ilac: [
    ["Mesalazin", "5-aminosalisilat", "Hafif-orta ülseratif kolitte 1. basamak", "R"],
    ["Budesonid", "Lokal etkili kortikosteroid", "Hafif-orta ileal Crohn ve kolit alevlenmesi", "R"],
    ["Prednizolon", "Sistemik kortikosteroid", "Orta-ağır alevlenme; idamede kullanılmaz", "R"],
    ["Azatiyoprin", "Tiyopürin immünomodülatör", "Steroid bağımlılığında idame", "R"],
    ["İnfliksimab / Adalimumab", "Anti-TNF biyolojik", "Orta-ağır hastalık, fistülizan Crohn", "H"],
    ["Vedolizumab", "Bağırsağa seçici integrin antikoru", "Orta-ağır hastalık", "H"],
    ["Ustekinumab", "IL-12/23 antikoru", "Orta-ağır hastalık", "H"],
    ["Risankizumab / Mirikizumab / Guselkumab", "IL-23 p19 antikoru", "Orta-ağır hastalık", "H"],
    ["Tofasitinib / Upadasitinib", "JAK inhibitörü", "Orta-ağır hastalık, uzman kontrolünde", "H"],
    ["Ozanimod / Etrasimod", "S1P reseptör modülatörü", "Orta-ağır ülseratif kolit", "H"]
  ],
  yeni: [
    ["IL-23 p19 inhibitörleri", "Onaylı", "Son yıllarda Crohn ve ülseratif kolitte faz 3 çalışmalarla onay aldı."],
    ["Anti-TL1A antikorları (tulisokibart vb.)", "Araştırma", "Faz 2'de remisyon sağladı; faz 3 çalışmaları sürüyor."],
    ["Fekal mikrobiyota transplantasyonu", "Araştırma", "Cochrane'e göre ülseratif kolitte remisyonu artırabilir; kanıt kesinliği düşük."],
    ["İkili biyolojik tedavi kombinasyonları", "Araştırma", "Dirençli hastalarda guselkumab + golimumab gibi kombinasyonlar araştırılıyor."]
  ],
  tetkik: {
    kan: [
      ["crp", "Aktif hastalıkta yüksek", "↑"],
      ["hb", "Anemi sık", "↓"],
      ["ferritin", "Demir eksikliği; inflamasyonda yanıltıcı olabilir", "↓"],
      ["albumin", "Ağır hastalıkta düşük", "↓"],
      ["plt", "Aktif inflamasyonda yüksek", "↑"],
      ["b12", "İleal Crohn veya rezeksiyonda düşük", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["MR enterografi", "İnce bağırsak tutulumu, darlık, fistül"],
      ["Batın BT", "Apse ve komplikasyonlar"],
      ["Bağırsak USG", "Duvar kalınlaşması ve artmış kanlanma"]
    ],
    diger: [
      ["Fekal kalprotektin", "Yüksek; bağırsak inflamasyonunu gösterir"],
      ["Kolonoskopi + biyopsi", "Tanı, yaygınlık ve displazi taraması"],
      ["Gaita kültürü ve C. difficile", "Alevlenmede enfeksiyon dışlanır"]
    ]
  },
  gorsel: ["ulcerative colitis colonoscopy", "Crohn disease MR enterography", "Crohn disease cobblestone colonoscopy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Seitai / Qing Dai (indigo naturalis)", "Ülseratif kolitte Japonya'da RKÇ'de etkili bulundu", "B", "Pulmoner arteriyel hipertansiyon ve invajinasyon bildirildi; doktor denetimi olmadan kullanılmamalı"]
    ],
    isvec: [
      ["Blåbär (yaban mersini)", "Küçük bir açık çalışmada ülseratif kolitte yarar bildirildi", "B", ""],
      ["Johannesört (sarı kantaron)", "UYARI: bazı immünsupresif ilaçların düzeyini düşürür", "D", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["Kımız ve fermente süt", "Bağırsak florası için geleneksel", "C", "Alevlenmede laktoz yakınmayı artırabilir"],
      ["Nar kabuğu (İbn Sina)", "İshalde büzücü olarak geleneksel", "D", "Yüksek miktarda toksik olabilir"]
    ],
    lokman: [
      ["Zerdeçal (kurkumin)", "Ülseratif kolitte mesalazine ek olarak küçük RKÇ'lerde yarar", "B", "Kan sulandırıcılarla kanama riski"],
      ["Ebegümeci", "Bağırsak yatıştırıcı olarak geleneksel", "D", ""]
    ]
  }
},
"Laktoz intoleransı": {
  en: "Lactose intolerance",
  mesh: "Lactose Intolerance",
  ozet: "Tedavi, belirtilere yol açan miktarı aşmayacak şekilde laktoz alımını azaltmaktır; çoğu kişi küçük miktarları, özellikle yemekle birlikte tolere edebilir. Laktozsuz süt ürünleri, yoğurt ve olgun peynirler ile laktaz enzimi takviyeleri kullanılabilir. Kalsiyum ve D vitamini alımı korunmalı; çölyak ve enfeksiyon gibi ikincil nedenler dışlanmalıdır.",
  ilac: [
    ["Laktozsuz süt ve süt ürünleri", "Diyet düzenlemesi", "1. basamak", "OTC"],
    ["Laktaz enzimi", "Enzim takviyesi", "Süt ürünüyle birlikte", "OTC"],
    ["Kalsiyum + D vitamini", "Mineral/vitamin", "Süt tüketimi azsa", "OTC"],
    ["Simetikon", "Gaz giderici", "Şişkinlikte semptomatik", "OTC"],
    ["Probiyotikler (Bifidobacterium vb.)", "Probiyotik", "Destek; kanıt sınırlı", "OTC"]
  ],
  yeni: [
    ["Galakto-oligosakkarit ile kolon adaptasyonu (RP-G28)", "Araştırma", "Faz 2 çalışmasında bazı hastalarda belirtiler azaldı; onaylı değil."],
    ["Probiyotik tedavi", "Araştırma", "Çalışmalar heterojen; bazı suşlarda belirtilerde azalma bildirildi."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Laktoz yüklemesi sonrası yeterli yükselmez (laktoz tolerans testi)", "↓"],
      ["Doku transglutaminaz IgA", "Çölyak dışlanır", "~"],
      ["Genetik test (LCT -13910)", "Erişkin tip laktaz eksikliğini gösterebilir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez"]
    ],
    diger: [
      ["Hidrojen nefes testi", "Laktoz sonrası nefeste hidrojen artışı"],
      ["Eliminasyon ve yeniden deneme", "Belirtilerin laktozla ilişkisini gösterir"],
      ["Gaita pH (çocuk)", "Düşük olabilir"]
    ]
  },
  gorsel: ["lactose intolerance hydrogen breath test", "small intestine villi lactase", "lactose free milk"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishikashakuyakuto (Gui Zhi Jia Shao Yao Tang)", "Karın ağrısı ve şişkinlikte Japonya'da kullanılır", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Filmjölk (fermente süt)", "Fermentasyon laktozu azaltır, daha iyi tolere edilir", "C", ""],
      ["Laktosfri mjölk (laktozsuz süt)", "İsveç'te yaygın günlük çözüm", "B", ""]
    ],
    ortaAsya: [
      ["Kımız", "Fermente kısrak sütü; laktozun bir kısmı fermente olur", "C", "Az alkol içerir"],
      ["Yoğurt ve ayran", "Canlı kültürler laktoz sindirimine yardım eder", "B", ""]
    ],
    lokman: [
      ["Kefir", "Küçük bir çalışmada laktoz sindirimini iyileştirdi", "B", ""],
      ["Rezene ve anason çayı", "Gaz ve şişkinlikte geleneksel", "D", ""]
    ]
  }
},
"Akut pankreatit": {
  en: "Acute pancreatitis",
  mesh: "Pancreatitis",
  ozet: "Hastanede tedavi edilir: erken ve ölçülü (aşırı olmayan) sıvı tedavisi (WATERFALL çalışması), etkili ağrı kontrolü ve tolere edildiğinde erken ağızdan beslenme temel ilkelerdir. Koruyucu antibiyotik önerilmez; enfekte nekrozda antibiyotik ve adım adım minimal invaziv drenaj/nekrozektomi uygulanır. Safra taşı kaynaklı pankreatitte aynı yatışta kolesistektomi, kolanjitte ERCP yapılır; alkol ve yüksek trigliserid gibi nedenler giderilir.",
  ilac: [
    ["Laktatlı Ringer", "İntravenöz sıvı", "1. basamak, ölçülü resüsitasyon", "H"],
    ["Opioid analjezikler (morfin vb.)", "Analjezik", "Şiddetli ağrıda", "H"],
    ["Parasetamol / NSAİİ", "Analjezik", "Hafif-orta ağrıda", "H"],
    ["Meropenem", "Karbapenem antibiyotik", "Yalnızca enfekte nekrozda", "H"],
    ["İnsülin", "Hormon", "Hiperglisemi ve hipertrigliseridemik pankreatitte", "H"],
    ["Pankreatik enzim (pankrelipaz)", "Enzim replasmanı", "Ekzokrin yetmezlik gelişirse", "R"]
  ],
  yeni: [
    ["Ölçülü sıvı resüsitasyonu", "Onaylı", "WATERFALL çalışmasında agresif sıvı, sıvı yüklenmesini artırıp yarar sağlamadı."],
    ["Adım adım yaklaşım ve endoskopik nekrozektomi", "Onaylı", "TENSION ve PANTER çalışmalarında açık cerrahiye göre daha az komplikasyon."],
    ["Rektal indometazin", "Onaylı", "Yüksek riskli hastalarda ERCP sonrası pankreatiti önlemede RKÇ desteği var."],
    ["Pankreas inflamasyonunu hedefleyen ilaçlar (kalsiyum kanal modülatörleri vb.)", "Araştırma", "Faz 2 çalışmalarında değerlendiriliyor."]
  ],
  tetkik: {
    kan: [
      ["lipaz", "Normalin 3 katından fazla yükselme tanı koydurur", "↑"],
      ["amilaz", "Yüksek; lipazdan daha az özgül", "↑"],
      ["crp", "48. saatte çok yüksekse ağır seyir", "↑"],
      ["wbc", "Yüksek", "↑"],
      ["ure", "Yükselmesi kötü prognoz göstergesi", "↑"],
      ["tg", "Çok yüksekse neden olabilir", "↑"],
      ["ca", "Ağır olguda düşük", "↓"],
      ["alt", "Belirgin yüksekse safra taşı kaynaklı düşündürür", "↑"],
      ["bilirubin", "Koledok taşında yüksek", "↑"],
      ["glukoz", "Yüksek olabilir", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Batın USG", "Safra taşı ve safra yolu genişlemesi"],
      ["Kontrastlı BT", "Nekroz, sıvı koleksiyonları; genellikle ilk günlerden sonra"],
      ["MRCP", "Koledok taşı ve kanal anatomisi"]
    ],
    diger: [
      ["Revize Atlanta sınıflaması", "Hafif, orta-ağır, ağır ayrımı"],
      ["BISAP skoru", "Erken ağırlık tahmini"]
    ]
  },
  gorsel: ["acute pancreatitis CT", "necrotizing pancreatitis CT", "walled-off pancreatic necrosis"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; yalnızca iyileşme döneminde doktor onayıyla", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Alkolden tamamen uzak durma", "Alkol kaynaklı pankreatitte tekrarı önler", "B", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Kımız ve yağlı et", "İyileşme döneminde kaçınılmalı (alkol ve yağ)", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Şiddetli karın ağrısında hemen hastaneye başvurulmalı", "D", ""],
      ["Yağsız hafif çorbalar", "İyileşme döneminde doktor önerisiyle", "D", "Karakafes gibi karaciğere zararlı bitkiler kullanılmamalı"]
    ]
  }
},
"Yağlı karaciğer (MASLD / Karaciğer yağlanması)": {
  en: "Metabolic dysfunction-associated steatotic liver disease",
  mesh: "Non-alcoholic Fatty Liver Disease",
  ozet: "Temel tedavi kilo kaybı (%7-10 kayıp inflamasyon ve fibrozda düzelme sağlayabilir), Akdeniz tipi beslenme, düzenli egzersiz ve alkolden kaçınmadır. Fibrozlu steatohepatitte (MASH) resmetirom ve semaglutid ABD'de onay almıştır; pioglitazon ve E vitamini seçilmiş hastalarda kullanılabilir. Diyabet, dislipidemi ve hipertansiyonun yönetimi ile fibroz evrelemesi (FIB-4, elastografi) önemlidir.",
  ilac: [
    ["Kilo kaybı, beslenme ve egzersiz", "Yaşam tarzı", "1. basamak, tüm hastalar", "OTC"],
    ["Resmetirom", "Tiroid hormon reseptörü beta agonisti", "Orta-ileri fibrozlu MASH (FDA 2024)", "R"],
    ["Semaglutid", "GLP-1 reseptör agonisti", "Fibrozlu MASH; obezite ve diyabette", "R"],
    ["Pioglitazon", "Tiazolidindion", "Diyabetli MASH hastalarında", "R"],
    ["E vitamini", "Antioksidan vitamin", "Diyabetsiz, biyopsiyle kanıtlı MASH, uzman kararıyla", "R"],
    ["Atorvastatin", "Statin", "Kardiyovasküler risk için; karaciğerde güvenli", "R"]
  ],
  yeni: [
    ["Resmetirom", "Onaylı", "MAESTRO-NASH faz 3 çalışmasında MASH gerilemesi ve fibroz düzelmesi sağladı."],
    ["Semaglutid", "Onaylı", "ESSENCE faz 3 çalışmasında steatohepatit ve fibrozda düzelme sağladı."],
    ["FGF21 analogları (efruksifermin, pegozafermin)", "Araştırma", "Faz 2'de fibrozda düzelme; faz 3 çalışmaları sürüyor."],
    ["Tirzepatid / survodutid / lanifibranor", "Araştırma", "Faz 2'de MASH gerilemesi bildirildi; faz 3 sürüyor."]
  ],
  tetkik: {
    kan: [
      ["alt", "Hafif-orta yüksek; normal olabilir", "↑"],
      ["ast", "Hafif yüksek olabilir", "↑"],
      ["ggt", "Yüksek olabilir", "↑"],
      ["tg", "Sıklıkla yüksek", "↑"],
      ["hba1c", "İnsülin direnci/diyabet", "↑"],
      ["ferritin", "Yüksek olabilir", "↑"],
      ["plt", "FIB-4 hesabı için; düşükse ileri fibroz", "~"],
      ["albumin", "İleri hastalıkta düşük", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Batın USG", "Parlak (hiperekojen) karaciğer"],
      ["Elastografi (FibroScan)", "Karaciğer sertliği ve yağlanma (CAP)"],
      ["MR-PDFF", "Yağ oranının hassas ölçümü"]
    ],
    diger: [
      ["FIB-4 skoru", "İleri fibroz riskini sınıflar"],
      ["ELF testi", "Fibroz belirteci"],
      ["Karaciğer biyopsisi", "Seçilmiş hastalarda"]
    ]
  },
  gorsel: ["fatty liver ultrasound bright liver", "hepatic steatosis histology", "liver elastography"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bofutsushosan (Fang Feng Tong Sheng San)", "Japonya'da obezite için kullanılır", "B", "Efedra içerir; nadiren karaciğer hasarı bildirildi, kalp hastalığında uygun değil"],
      ["Shosaikoto (Xiao Chai Hu Tang)", "UYARI: karaciğer için kullanılır ancak interstisyel pnömoni bildirildi", "C", "Doktor denetimi olmadan kullanılmamalı"]
    ],
    isvec: [
      ["Kaffe (kahve)", "Gözlemsel çalışmalarda fibroz riskinde azalma ile ilişkili", "C", ""],
      ["Blåbär ve lingon (yaban mersini, kırmızı yaban mersini)", "Polifenol kaynağı", "C", ""]
    ],
    ortaAsya: [
      ["Şubat (deve sütü)", "İnsülin direncinde küçük çalışmalar", "C", ""],
      ["Nar", "Antioksidan olarak geleneksel", "C", "Bazı ilaçlarla etkileşebilir"]
    ],
    lokman: [
      ["Deve dikeni (silimarin)", "Küçük RKÇ'lerde karaciğer enzimlerinde düzelme", "B", ""],
      ["Zerdeçal", "Küçük RKÇ'lerde enzimlerde düzelme", "B", "Nadiren karaciğer hasarı bildirildi; kan sulandırıcılarla dikkat"],
      ["Karakafes otu", "UYARI: içten kullanımı karaciğere zarar verir", "D", "Kullanılmamalı"]
    ]
  }
},
"Bağırsak parazitleri (Oksiyür, Giardia vb.)": {
  en: "Intestinal parasitic infections (enterobiasis, giardiasis)",
  mesh: "Intestinal Diseases, Parasitic",
  ozet: "Oksiyürde mebendazol veya albendazol kullanılır; yumurtalardan yeniden enfeksiyon sık olduğundan birkaç hafta sonra tedavi tekrarlanır ve ev halkının birlikte tedavisi önerilir. Giardiyazda metronidazol, tinidazol veya nitazoksanid etkilidir. El yıkama, tırnakları kısa tutma, iç çamaşırı ve çarşafları sıcak yıkama yeniden bulaşmayı önler.",
  ilac: [
    ["Mebendazol", "Benzimidazol antihelmintik", "Oksiyür ve askaris için 1. basamak", "R"],
    ["Albendazol", "Benzimidazol antihelmintik", "Oksiyür, askaris, kancalı kurt", "R"],
    ["Metronidazol", "Nitroimidazol", "Giardiyaz 1. basamak", "R"],
    ["Tinidazol", "Nitroimidazol", "Giardiyaz; kısa tedavi", "R"],
    ["Nitazoksanid", "Tiyazolid antiparaziter", "Giardiyaz ve kriptosporidiyoz", "R"],
    ["Paromomisin", "Aminoglikozid (emilmeyen)", "Gebelikte giardiyaz seçeneği", "R"],
    ["Prazikuantel", "Antihelmintik", "Tenya (şerit) enfeksiyonu", "R"],
    ["İvermektin", "Makrosiklik lakton", "Strongiloides enfeksiyonu", "R"]
  ],
  yeni: [
    ["Nitazoksanid", "Onaylı", "Giardiya ve kriptosporidyuma etkili; çocuklarda sıvı formu var."],
    ["Moksidektin", "Araştırma", "Strongiloides ve diğer helmintlerde ivermektine alternatif olarak araştırılıyor."],
    ["Emodepsid", "Araştırma", "Kamçılı kurt ve kancalı kurtta faz 2 çalışmaları sürüyor."]
  ],
  tetkik: {
    kan: [
      ["eozinofil", "Dokuya göç eden helmintlerde yüksek; oksiyür ve giardiyada çoğunlukla normal", "↑"],
      ["hb", "Kancalı kurtta demir eksikliği anemisi", "↓"],
      ["ferritin", "Kancalı kurtta düşük", "↓"],
      ["ige", "Helmint enfeksiyonunda yüksek olabilir", "↑"],
      ["b12", "Balık tenyasında düşük olabilir", "↓"],
      ["albumin", "Kronik giardiyada malabsorpsiyonla düşük", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; kist hidatik şüphesinde karaciğer USG/BT"]
    ],
    diger: [
      ["Selofan bant testi", "Sabah anüs çevresinden oksiyür yumurtası"],
      ["Gaita mikroskopisi", "Birden fazla örnekte yumurta, kist veya trofozoit"],
      ["Gaitada Giardia antijeni / PCR", "Duyarlı tanı"]
    ]
  },
  gorsel: ["Enterobius vermicularis eggs tape test", "Giardia lamblia trophozoite", "Ascaris lumbricoides"],
  derm: false,
  gelenek: {
    kampo: [
      ["Makuri / Kaininso (Digenea simplex)", "Japonya'da tarihsel askaris ilacı (kainik asit kaynağı)", "C", "Nörotoksik; günümüzde önerilmez"]
    ],
    isvec: [
      ["Vitlök (sarımsak)", "Kurt düşürücü olarak halk kullanımı", "D", "Etkinliği kanıtlanmadı; kan sulandırıcılarla kanama riski"],
      ["Sıcak yıkama ve el hijyeni", "Yeniden bulaşmayı önler", "B", ""]
    ],
    ortaAsya: [
      ["Türkistan pelini (Artemisia cina, santonin)", "Tarihsel kurt düşürücü; Çimkent'te üretilirdi", "C", "Santonin toksiktir (görme bozukluğu, nöbet); kullanılmamalı"],
      ["Nar kabuğu / kökü", "İbn Sina'da tenya için", "D", "Kök kabuğu alkaloitleri toksiktir"]
    ],
    lokman: [
      ["Kabak çekirdeği", "Tenya için geleneksel kullanım", "C", "Modern ilacın yerine geçmez"],
      ["Çörek otu", "Halk arasında kurt için", "D", ""]
    ]
  }
},
"Ağız aftı (Rekürren aftöz stomatit)": {
  en: "Recurrent aphthous stomatitis",
  mesh: "Stomatitis, Aphthous",
  ozet: "Tedavi belirtilere yöneliktir: topikal kortikosteroidler (triamsinolon oral pomad, deksametazon veya betametazon gargara) ile antiseptik ve anestezik gargaralar (klorheksidin, benzidamin, lidokain) ağrıyı ve iyileşme süresini azaltır. Sık ve ağır olgularda kolşisin gibi sistemik tedaviler kullanılır. Demir, B12, folat eksikliği, çölyak ve Behçet hastalığı araştırılmalı; 3 haftadan uzun iyileşmeyen yaraya biyopsi gerekir.",
  ilac: [
    ["Triamsinolon asetonid (oral pomad)", "Topikal kortikosteroid", "1. basamak", "R"],
    ["Klorheksidin glukonat gargara", "Antiseptik", "Ağrı ve ikincil enfeksiyonu azaltır", "OTC"],
    ["Benzidamin gargara/sprey", "Lokal antiinflamatuvar", "Ağrı için", "OTC"],
    ["Lidokain jel", "Lokal anestezik", "Yemek öncesi ağrıyı azaltmak için", "OTC"],
    ["Deksametazon / Betametazon gargara", "Topikal kortikosteroid", "Çok sayıda veya geniş aftta", "R"],
    ["Kolşisin", "Antiinflamatuvar", "Sık tekrarlayan ve Behçet'te", "R"],
    ["Apremilast", "PDE4 inhibitörü", "Behçet hastalığının ağız ülserlerinde", "R"]
  ],
  yeni: [
    ["Apremilast", "Onaylı", "RELIEF faz 3 çalışmasında Behçet ağız ülserlerini azalttı."],
    ["Fotobiyomodülasyon (düşük seviyeli lazer)", "Araştırma", "Meta-analizlerde ağrı ve iyileşme süresinde azalma bildirildi; kanıt kalitesi orta-düşük."],
    ["Hyaluronik asit jel", "Araştırma", "Küçük çalışmalarda ağrıyı azalttı."]
  ],
  tetkik: {
    kan: [
      ["ferritin", "Demir eksikliği aranır", "↓"],
      ["b12", "Eksiklik aranır", "↓"],
      ["folat", "Eksiklik aranır", "↓"],
      ["hb", "Anemi olabilir", "↓"],
      ["Doku transglutaminaz IgA", "Çölyak eşlik edebilir", "+"],
      ["HLA-B51", "Behçet şüphesinde destekleyici", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Gerekmez"]
    ],
    diger: [
      ["Paterji testi", "Behçet şüphesinde"],
      ["Biyopsi", "3 haftadan uzun iyileşmeyen ülserde"]
    ]
  },
  gorsel: ["aphthous ulcer mouth", "minor aphthous stomatitis", "Behcet disease oral ulcer"],
  derm: true,
  gelenek: {
    kampo: [
      ["Hangeshashinto (Ban Xia Xie Xin Tang)", "Gargara olarak; kemoterapiye bağlı ağız yaralarında Japon RKÇ'si var", "B", "Meyan içerir"]
    ],
    isvec: [
      ["Kamomill (papatya) gargarası", "Ağız yarasını yatıştırmak için", "C", "Papatya alerjisinde kaçının"],
      ["Salvia (adaçayı) gargarası", "Antiseptik ve büzücü", "C", ""]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı", "Mukoza iyileşmesi için sürülür", "C", ""],
      ["Mumiyo", "Yara iyileşmesi için halk kullanımı", "D", "Saflığı belirsiz"]
    ],
    lokman: [
      ["Bal sürme", "Küçük bir RKÇ'de aft iyileşmesini hızlandırdı", "B", ""],
      ["Adaçayı gargarası", "Ağız yaralarında geleneksel", "C", ""]
    ]
  }
},
"Diş eti hastalığı (Gingivit / Periodontit)": {
  en: "Periodontitis and gingivitis",
  mesh: "Periodontal Diseases",
  ozet: "Temel tedavi diş hekiminin plak ve diş taşını temizlemesi (detertraj, kök yüzeyi düzleştirme) ile etkili günlük fırçalama ve diş arası temizliğidir. Klorheksidin gargara kısa süreli yardımcıdır; ileri periodontitte seçilmiş hastalarda sistemik antibiyotik (amoksisilin + metronidazol) ve cerrahi kullanılır. Sigarayı bırakmak ve diyabeti kontrol etmek sonucu iyileştirir; Cochrane'e göre periodontit tedavisi diyabette HbA1c'yi düşürür.",
  ilac: [
    ["Profesyonel temizlik (detertraj, kök düzleştirme)", "Diş hekimi işlemi", "1. basamak", "H"],
    ["Florürlü diş macunu ve diş arası temizliği", "Ağız hijyeni", "Temel, her gün", "OTC"],
    ["Klorheksidin glukonat gargara", "Antiseptik", "Kısa süreli yardımcı; dişlerde renklenme yapar", "OTC"],
    ["Setilpiridinyum klorür / esansiyel yağlı gargara", "Antiseptik gargara", "Uzun süreli plak kontrolüne yardımcı", "OTC"],
    ["Amoksisilin + metronidazol", "Antibiyotik kombinasyonu", "İleri periodontitte seçilmiş hastalarda", "R"],
    ["Lokal doksisiklin / minosiklin", "Tetrasiklin grubu", "Derin ceplerde lokal uygulama", "R"]
  ],
  yeni: [
    ["Mine matriks türevi (emdogain) ile rejenerasyon", "Onaylı", "Kemik içi defektlerde ataşman kazancını artırdı."],
    ["Diyabette periodontit tedavisi", "Onaylı", "Cochrane 2022 derlemesine göre HbA1c'de anlamlı düşüş sağladı."],
    ["Probiyotikler (Lactobacillus reuteri)", "Araştırma", "Bazı RKÇ'lerde cep derinliğinde ek azalma; kanıt tutarsız."],
    ["Fotodinamik tedavi", "Araştırma", "Mekanik tedaviye ek olarak sınırlı yarar bildirildi."]
  ],
  tetkik: {
    kan: [
      ["hba1c", "Diyabet taraması; yüksekse periodontit ağırlaşır", "↑"],
      ["glukoz", "Diyabet taraması", "~"],
      ["crp", "Hafif yüksek olabilir", "↑"],
      ["plt", "Diş eti kanamasında kan hastalığı dışlanır", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Diş röntgeni (periapikal/panoramik)", "Alveol kemiğinde yatay veya dikey kayıp"],
      ["Konik ışınlı BT (CBCT)", "Seçilmiş olgularda kemik defekti"]
    ],
    diger: [
      ["Periodontal cep derinliği ölçümü", "Derin cepler ve ataşman kaybı"],
      ["Sondalamada kanama", "Aktif inflamasyon"]
    ]
  },
  gorsel: ["gingivitis", "periodontitis bone loss dental x-ray", "chronic periodontitis gums"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hangeshashinto (Ban Xia Xie Xin Tang)", "Ağız mukozası inflamasyonunda gargara", "C", "Meyan içerir"],
      ["Kikyoto (Jie Geng Tang)", "Diş eti ve boğaz iltihabında gargara", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Ksilitollü sakız", "İskandinav çalışmalarında plak ve çürük riskini azalttı", "B", "Fazlası ishal yapar; köpekler için zehirlidir"],
      ["Salvia (adaçayı) gargarası", "Diş eti için geleneksel", "C", ""]
    ],
    ortaAsya: [
      ["Misvak", "Orta Asya ve İslam geleneğinde diş temizliği; DSÖ kullanımını tanır", "B", "Fırçanın yerine değil, ek olarak"],
      ["Nar kabuğu gargarası", "Büzücü etkisiyle diş eti için", "C", ""]
    ],
    lokman: [
      ["Kekik ve adaçayı gargarası", "Antiseptik olarak geleneksel", "C", ""],
      ["Karanfil yağı", "Diş ağrısında geleneksel", "C", "Diş etini tahriş edebilir; seyreltmeden kullanılmamalı"]
    ]
  }
},
"Fıtık (Kasık / Göbek)": {
  en: "Inguinal and umbilical hernia",
  mesh: "Hernia, Inguinal",
  ozet: "Belirti veren kasık fıtıklarında tedavi cerrahidir; yama (mesh) ile açık (Lichtenstein) veya laparoskopik onarım standarttır. Az belirti veren erkek kasık fıtıklarında dikkatli bekleme bir seçenektir. Kadınlardaki kasık fıtıkları (femoral fıtık riski) ve boğulma belirtileri olan fıtıklar hızla ameliyat edilmelidir; çocuk göbek fıtıklarının çoğu kendiliğinden kapanır.",
  ilac: [
    ["Cerrahi onarım (yama ile)", "Cerrahi", "Belirti veren fıtıkta kesin tedavi", "H"],
    ["Parasetamol", "Analjezik", "Ağrı için", "OTC"],
    ["İbuprofen", "NSAİİ", "Ağrı için", "OTC"],
    ["Makrogol / Psyllium", "Laksatif / lif", "Kabızlığı ve ıkınmayı azaltmak için", "OTC"],
    ["Fıtık bağı", "Ortez", "Cerrahi yapılamıyorsa geçici; boğulmayı önlemez", "OTC"]
  ],
  yeni: [
    ["Robotik fıtık onarımı", "Onaylı", "Yaygınlaşıyor; çalışmalarda laparoskopiye belirgin üstünlüğü gösterilmedi."],
    ["Lokal anestezi ile günübirlik onarım", "Onaylı", "Uygun hastalarda güvenli ve hızlı iyileşme."],
    ["Emilebilir ve biyolojik yamalar", "Araştırma", "Kirli alanlarda ve özel durumlarda araştırılıyor."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Boğulmuş fıtıkta yüksek", "↑"],
      ["laktat", "Bağırsak dolaşımı bozulduysa yüksek", "↑"],
      ["crp", "Boğulmada yüksek", "↑"],
      ["hb", "Ameliyat öncesi rutin", "~"]
    ],
    idrar: [],
    goruntu: [
      ["USG", "Fıtık kesesi ve içeriği; ıkınma ile dinamik inceleme"],
      ["BT", "Boğulma, bağırsak tıkanıklığı ve komplikasyonlar"],
      ["MR", "Gizli fıtık veya sporcu kasık ağrısında"]
    ],
    diger: [
      ["Fizik muayene", "Ayakta öksürme/ıkınma ile şişlik; çoğu zaman tanı için yeterli"]
    ]
  },
  gorsel: ["inguinal hernia ultrasound", "umbilical hernia", "incarcerated inguinal hernia CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hochuekkito (Bu Zhong Yi Qi Tang)", "Kampo'da 'organ sarkması' ve halsizlikte", "C", "Fıtığı iyileştirmez; meyan içerir"]
    ],
    isvec: [
      ["Lifli beslenme (råg, linfrö) ve bol su", "Kabızlık ve ıkınmayı azaltmak için", "C", ""]
    ],
    ortaAsya: [
      ["Geleneksel fıtık sargısı veya kuşak", "Halk arasında destek için", "D", "Boğulmayı gizleyebilir; cerrahinin yerine geçmez"]
    ],
    lokman: [
      ["Yağ ile ovma ve sargı", "Halk geleneği", "D", "Fıtığı zorla içeri itmek tehlikelidir"],
      ["Ağrılı, geri girmeyen, kızaran fıtık", "UYARI: boğulma belirtisi", "D", "Acil başvurulmalı"]
    ]
  }
},
"Kolorektal kanser (uyarı belirtileri)": {
  en: "Colorectal cancer",
  mesh: "Colorectal Neoplasms",
  ozet: "Lokalize hastalıkta cerrahi temel tedavidir; evre III kolon kanserinde adjuvan kemoterapi (FOLFOX veya CAPOX) uygulanır. Rektum kanserinde total neoadjuvan tedavi kullanılır ve dMMR tümörlerde immünoterapi ile organ koruma mümkün hale gelmiştir. Metastatik hastalıkta RAS, BRAF ve MSI durumuna göre kemoterapi ile hedefe yönelik tedavi veya immünoterapi seçilir; 45-50 yaştan itibaren tarama ölümleri azaltır.",
  ilac: [
    ["5-Fluorourasil / Kapesitabin", "Floropirimidin kemoterapi", "Adjuvan ve metastatik tedavinin temeli", "H"],
    ["Oksaliplatin", "Platin kemoterapi", "FOLFOX/CAPOX rejimleri", "H"],
    ["İrinotekan", "Topoizomeraz I inhibitörü", "FOLFIRI rejimi", "H"],
    ["Bevasizumab", "Anti-VEGF antikoru", "Metastatik hastalıkta kemoterapiyle", "H"],
    ["Setuksimab / Panitumumab", "Anti-EGFR antikoru", "RAS yabanıl tip metastatik hastalık", "H"],
    ["Pembrolizumab / Nivolumab + ipilimumab", "İmmün kontrol noktası inhibitörü", "MSI-H/dMMR tümörler", "H"],
    ["Enkorafenib + setuksimab", "BRAF inhibitörü + anti-EGFR", "BRAF V600E mutasyonu", "H"],
    ["Trifluridin-tipirasil / Fruquintinib / Regorafenib", "Oral kemoterapi / tirozin kinaz inhibitörü", "Sonraki basamaklar", "H"]
  ],
  yeni: [
    ["dMMR rektum kanserinde dostarlimab", "Araştırma", "Faz 2 çalışmasında hastaların tümünde klinik tam yanıt ve ameliyatsız izlem (NEJM 2022)."],
    ["Nivolumab + ipilimumab (MSI-H ilk basamak)", "Onaylı", "CheckMate 8HW çalışmasında kemoterapiye üstün progresyonsuz sağkalım."],
    ["KRAS G12C inhibitörleri + anti-EGFR", "Onaylı", "Sotorasib veya adagrasib setuksimab/panitumumab ile önceden tedavi görenlerde onaylı."],
    ["Dolaşımdaki tümör DNA'sı ile adjuvan karar", "Araştırma", "DYNAMIC çalışmasında evre II'de gereksiz kemoterapiyi azalttı."]
  ],
  tetkik: {
    kan: [
      ["hb", "Sinsi kanamaya bağlı anemi", "↓"],
      ["ferritin", "Demir eksikliği", "↓"],
      ["mcv", "Demir eksikliğinde düşük", "↓"],
      ["CEA", "Yüksek olabilir; tarama için değil takip için", "↑"],
      ["alp", "Karaciğer metastazında yüksek olabilir", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Toraks-abdomen-pelvis BT", "Evreleme ve metastaz"],
      ["Pelvik MR", "Rektum kanserinde lokal evreleme"],
      ["PET-BT", "Seçilmiş olgularda"]
    ],
    diger: [
      ["Kolonoskopi + biyopsi", "Tanı ve polip çıkarılması"],
      ["Gaitada gizli kan (FIT)", "Tarama"],
      ["MSI/MMR, RAS, BRAF testi", "Tedavi seçimini belirler"]
    ]
  },
  gorsel: ["colorectal cancer colonoscopy", "apple core lesion barium enema", "colon adenocarcinoma histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Daikenchuto (Da Jian Zhong Tang)", "Ameliyat sonrası bağırsak işlevinin dönüşünde Japon RKÇ'leri", "B", "Onkoloğa danışılmalı"],
      ["Goshajinkigan (Niu Che Shen Qi Wan)", "Oksaliplatin nöropatisinde denendi; GENIUS RKÇ'sinde yarar gösterilmedi", "B", "Aconitum içerir; hekim denetiminde"]
    ],
    isvec: [
      ["Johannesört (sarı kantaron)", "UYARI: irinotekan ve diğer kemoterapi ilaçlarının düzeyini düşürür", "D", "Kullanılmamalı"],
      ["Mistel (ökseotu)", "Avrupa'da destek amaçlı", "C", "Cochrane'e göre sağkalım yararı kanıtlanmadı"]
    ],
    ortaAsya: [
      ["Kayısı çekirdeği (amigdalin)", "UYARI: kanser ilacı olarak pazarlanır", "D", "Siyanür içerir; kullanılmamalı"],
      ["Mumiyo", "Halk arasında güç verici", "D", "Kanser tedavisinde kanıt yok"]
    ],
    lokman: [
      ["Lifli beslenme (bulgur, baklagil, sebze)", "Gözlemsel çalışmalarda kolorektal kanser riskinde azalma", "C", ""],
      ["Zerdeçal", "Antiinflamatuvar olarak", "C", "Kemoterapi ve kan sulandırıcılarla etkileşebilir"]
    ]
  }
},
"Parkinson hastalığı": {
  en: "Parkinson disease",
  mesh: "Parkinson Disease",
  ozet: "Motor belirtilerde en etkili ilaç levodopadır (karbidopa veya benserazid ile); erken dönemde dopamin agonistleri ve MAO-B inhibitörleri de kullanılabilir. Motor dalgalanmalarda COMT inhibitörleri, safinamid ve amantadin eklenir; ilerlemiş hastalıkta derin beyin stimülasyonu veya sürekli levodopa/apomorfin infüzyonu seçenektir. Düzenli egzersiz, fizyoterapi ve konuşma terapisi kanıta dayalıdır; hastalığı yavaşlatan bir ilaç henüz yoktur.",
  ilac: [
    ["Levodopa + karbidopa / benserazid", "Dopamin öncülü", "1. basamak, en etkili ilaç", "R"],
    ["Pramipeksol / Ropinirol / Rotigotin", "Dopamin agonisti", "Erken dönemde veya ek tedavi; dürtü kontrol bozukluğu riski", "R"],
    ["Rasajilin / Selejilin", "MAO-B inhibitörü", "Erken dönemde hafif belirtiler; ek tedavi", "R"],
    ["Entakapon / Opikapon", "COMT inhibitörü", "Etki azalması (wearing-off)", "R"],
    ["Safinamid", "MAO-B inhibitörü", "Motor dalgalanmada ek", "R"],
    ["Amantadin", "NMDA antagonisti", "Diskinezi ve erken dönem", "R"],
    ["Apomorfin", "Dopamin agonisti (enjeksiyon/pompa)", "Kapalı dönemlerin kurtarılması", "H"],
    ["Foslevodopa-foskarbidopa", "Subkutan sürekli infüzyon", "İlerlemiş hastalıkta motor dalgalanma", "H"],
    ["Rivastigmin", "Kolinesteraz inhibitörü", "Parkinson demansında", "R"]
  ],
  yeni: [
    ["Subkutan foslevodopa-foskarbidopa infüzyonu", "Onaylı", "Faz 3 çalışmasında 'açık' süreyi artırdı; ABD ve Avrupa'da onaylı."],
    ["Odaklanmış ultrason talamotomi", "Onaylı", "Kesi yapmadan, ilaca dirençli tremorda tek taraflı uygulanır."],
    ["Adaptif derin beyin stimülasyonu", "Onaylı", "Beyin sinyallerine göre uyarıyı ayarlar; ABD'de 2025'te onaylandı."],
    ["Hastalığı yavaşlatma denemeleri (prasinezumab, GLP-1 agonistleri, kök hücre)", "Araştırma", "Liksisenatid faz 2'de hafif yavaşlama gösterdi; prasinezumab ve hücre tedavileri araştırmada."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Taklit eden durumlar dışlanır", "~"],
      ["b12", "Nöropati ve bilişsel yakınmalarda", "~"],
      ["Seruloplazmin", "Genç başlangıçta Wilson hastalığı şüphesinde düşük", "↓"],
      ["ca", "Ayırıcı tanıda", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Beyin MR", "Genellikle normal; diğer nedenleri (vasküler, NPH, MSA) dışlar"],
      ["DaTscan (SPECT)", "Striatumda azalmış dopamin taşıyıcı tutulumu"],
      ["Transkraniyal USG", "Substantia nigrada artmış ekojenite"]
    ],
    diger: [
      ["Levodopa yanıtı", "Belirgin yanıt tanıyı destekler"],
      ["Koku testi", "Koku kaybı erken bulgu olabilir"],
      ["Alfa-sinüklein tohumlama testi (SAA)", "BOS veya deride; yeni tanı aracı"]
    ]
  },
  gorsel: ["DaTscan Parkinson disease", "Lewy body histology", "substantia nigra depigmentation Parkinson"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan (Yi Gan San)", "Parkinson'da halüsinasyon ve huzursuzlukta küçük çalışmalar", "B", "Meyan içerir; potasyum düşüklüğü"],
      ["Daikenchuto (Da Jian Zhong Tang)", "Parkinson'a eşlik eden kabızlıkta", "C", ""]
    ],
    isvec: [
      ["Johannesört (sarı kantaron)", "UYARI: MAO-B inhibitörleri ve antidepresanlarla serotonin sendromu riski", "D", "Kullanılmamalı"],
      ["Stavgång (Nordic yürüyüş)", "Çalışmalarda yürüme ve dengeye yarar", "B", ""]
    ],
    ortaAsya: [
      ["İbn Sina: titremede (ra'şe) ılık yağ masajı ve egzersiz", "Kas sertliğinde destek", "D", ""],
      ["Mumiyo", "Halk arasında güç verici", "D", "Kanıt yok; saflığı belirsiz"]
    ],
    lokman: [
      ["Bakla (Vicia faba)", "Doğal levodopa içerir; halk kullanımı var", "C", "İlaçla dalgalanma ve tansiyon düşmesi yapabilir; G6PD eksikliğinde favizm"],
      ["Ihlamur ve papatya çayı", "Uyku ve gerginlikte", "D", ""]
    ]
  }
},
"Alzheimer / Demans": {
  en: "Alzheimer disease",
  mesh: "Alzheimer Disease",
  ozet: "Kolinesteraz inhibitörleri (donepezil, rivastigmin, galantamin) hafif-orta evrede, memantin orta-ağır evrede belirtileri ılımlı düzeyde iyileştirir. Erken evre Alzheimer'da amiloid hedefli antikorlar (lekanemab, donanemab) bilişsel gerilemeyi yavaşlatabilir; beyin ödemi/mikrokanama (ARIA) riski nedeniyle MR ile izlem gerekir. Damar risk faktörleri, işitme kaybı, depresyon ve uyku sorunlarının tedavisi ile bilişsel, fiziksel ve sosyal aktivite önemlidir; davranış sorunlarında önce ilaç dışı yöntemler denenir.",
  ilac: [
    ["Donepezil", "Kolinesteraz inhibitörü", "Hafif-orta-ağır Alzheimer", "R"],
    ["Rivastigmin (bant)", "Kolinesteraz inhibitörü", "Alzheimer ve Parkinson demansı", "R"],
    ["Galantamin", "Kolinesteraz inhibitörü", "Hafif-orta Alzheimer", "R"],
    ["Memantin", "NMDA reseptör antagonisti", "Orta-ağır Alzheimer", "R"],
    ["Lekanemab", "Anti-amiloid monoklonal antikor", "Erken evre, amiloid pozitif hasta", "H"],
    ["Donanemab", "Anti-amiloid monoklonal antikor", "Erken evre, amiloid pozitif hasta", "H"],
    ["Sertralin / Sitalopram", "SSRI antidepresan", "Eşlik eden depresyon ve ajitasyonda", "R"],
    ["Brekspiprazol", "Atipik antipsikotik", "Alzheimer ajitasyonunda (ABD onaylı); inme ve ölüm riski uyarısı", "R"]
  ],
  yeni: [
    ["Lekanemab ve donanemab", "Onaylı", "CLARITY-AD ve TRAILBLAZER-ALZ 2 çalışmalarında erken evrede gerilemeyi yaklaşık üçte bir yavaşlattı."],
    ["Kan biyobelirteçleri (plazma p-tau217)", "Onaylı", "Amiloid patolojisini yüksek doğrulukla gösterir; ABD'de ilk testler onaylandı."],
    ["Çok alanlı yaşam tarzı müdahalesi (FINGER, US POINTER)", "Araştırma", "RKÇ'lerde risk altındaki yaşlılarda bilişsel performansta iyileşme."],
    ["Semaglutid", "Araştırma", "EVOKE faz 3 çalışmalarında Alzheimer ilerlemesini yavaşlatmadı."]
  ],
  tetkik: {
    kan: [
      ["b12", "Geri döndürülebilir neden olarak düşük olabilir", "↓"],
      ["tsh", "Hipotiroidi dışlanır", "~"],
      ["na", "Elektrolit bozukluğu dışlanır", "~"],
      ["ca", "Hiperkalsemi dışlanır", "~"],
      ["glukoz", "Metabolik nedenler dışlanır", "~"],
      ["Plazma p-tau217", "Alzheimer patolojisinde yüksek", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Beyin MR", "Hipokampus ve medial temporal atrofi; damar hasarı"],
      ["FDG-PET", "Temporo-parietal hipometabolizma"],
      ["Amiloid PET", "Amiloid birikimi"]
    ],
    diger: [
      ["Bilişsel testler (MoCA, MMSE)", "Bellek ve diğer alanlarda bozulma"],
      ["BOS amiloid-beta ve tau", "Amiloid düşük, tau yüksek"]
    ]
  },
  gorsel: ["Alzheimer disease MRI hippocampal atrophy", "amyloid PET scan", "senile plaques neurofibrillary tangles histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan (Yi Gan San)", "Demansa bağlı ajitasyon, saldırganlık ve halüsinasyonda Japonya'da RKÇ'li", "B", "Meyan içerir; potasyum düşüklüğü"]
    ],
    isvec: [
      ["Ginkgo biloba (İsveç'te bitkisel ilaç olarak satılır)", "Bellek yakınmalarında", "B", "Cochrane'e göre sonuçlar tutarsız; kan sulandırıcılarla kanama riski"],
      ["Johannesört (sarı kantaron)", "UYARI: antidepresanlarla serotonin sendromu, birçok ilacın etkisini azaltır", "D", "Antidepresan kullananlarda kullanılmamalı"]
    ],
    ortaAsya: [
      ["Safran (İbn Sina geleneğinde ferahlatıcı)", "Küçük İran RKÇ'lerinde donepezile benzer etki bildirildi", "B", "Yüksek miktarda toksik; gebelikte kaçınılmalı"]
    ],
    lokman: [
      ["Adaçayı (Salvia officinalis)", "Küçük bir RKÇ'de hafif-orta Alzheimer'da bilişte yarar", "B", "Yüksek miktarda tuyon nöbet tetikleyebilir"],
      ["Biberiye", "Bellek için geleneksel", "C", "Epilepside kaçının"],
      ["Zerdeçal (kurkumin)", "Halk arasında beyin için", "C", "RKÇ'lerde bilişsel yarar gösterilmedi; kan sulandırıcılarla dikkat"]
    ]
  }
},
"Epilepsi (Sara)": {
  en: "Epilepsy",
  mesh: "Epilepsy",
  ozet: "Nöbet tipine, yaşa, cinsiyete ve eşlik eden hastalıklara göre seçilen tek bir antinöbet ilacıyla başlanır; SANAD II çalışmasına göre fokal epilepside lamotrijin, jeneralize epilepside valproat en etkili seçeneklerdendir, ancak valproat doğurganlık çağındaki kadınlarda doğum kusuru riski nedeniyle kaçınılır. İki uygun ilaca yanıt vermeyen dirençli epilepside epilepsi cerrahisi, vagus sinir uyarımı, nörostimülasyon ve ketojenik diyet değerlendirilir. 5 dakikayı aşan nöbet acildir.",
  ilac: [
    ["Lamotrijin", "Antinöbet ilacı", "Fokal ve jeneralize epilepside 1. basamak; gebelikte görece güvenli", "R"],
    ["Levetirasetam", "Antinöbet ilacı", "Fokal ve jeneralize epilepside 1. basamak", "R"],
    ["Valproat", "Antinöbet ilacı", "Jeneralize epilepside etkili; doğurganlık çağında kaçınılır", "R"],
    ["Karbamazepin / Okskarbazepin", "Sodyum kanal blokeri", "Fokal epilepsi", "R"],
    ["Lakozamid", "Sodyum kanal modülatörü", "Fokal epilepsi", "R"],
    ["Etosüksimid", "Antinöbet ilacı", "Çocukluk çağı absans epilepsisi", "R"],
    ["Senobamat", "Antinöbet ilacı", "Dirençli fokal epilepsi", "R"],
    ["Midazolam (bukkal/burun) / Diazepam (rektal)", "Benzodiazepin", "Uzayan nöbette kurtarma ilacı", "R"],
    ["Kannabidiol / Fenfluramin", "Özel antinöbet ilaçları", "Dravet ve Lennox-Gastaut sendromu", "H"]
  ],
  yeni: [
    ["Senobamat", "Onaylı", "Dirençli fokal epilepside RKÇ'lerde yüksek nöbetsizlik oranları."],
    ["Fenfluramin ve ganaksolon", "Onaylı", "Dravet, Lennox-Gastaut ve CDKL5 eksikliği gibi ağır sendromlarda onaylı."],
    ["Yanıt veren nörostimülasyon (RNS) ve derin beyin stimülasyonu", "Onaylı", "Cerrahiye uygun olmayan dirençli fokal epilepside nöbetleri azaltır."],
    ["Azetukalner (XEN1101) ve gen/antisens tedaviler", "Araştırma", "Potasyum kanal açıcı faz 3'te; Dravet için antisens oligonükleotidler erken fazda."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Hipoglisemi dışlanır", "~"],
      ["na", "Hiponatremi dışlanır", "~"],
      ["ca", "Hipokalsemi dışlanır", "~"],
      ["prolaktin", "Jeneralize nöbetten kısa süre sonra yükselebilir", "↑"],
      ["ck", "Jeneralize tonik-klonik nöbet sonrası yüksek olabilir", "↑"],
      ["alt", "İlaç izlemi", "~"],
      ["İlaç kan düzeyi", "Valproat, karbamazepin, fenitoin izlemi", "~"]
    ],
    idrar: [
      ["İdrar toksikoloji taraması", "Madde veya ilaç ilişkili nöbet dışlanır", "~"]
    ],
    goruntu: [
      ["Beyin MR (epilepsi protokolü)", "Hipokampal skleroz, kortikal displazi, tümör, eski hasar"],
      ["Beyin BT", "Acilde kanama ve kitleyi dışlamak için"],
      ["PET / SPECT", "Cerrahi planlamada nöbet odağı"]
    ],
    diger: [
      ["EEG", "Epileptiform deşarjlar; normal olması epilepsiyi dışlamaz"],
      ["Video-EEG monitorizasyonu", "Nöbet tipini ve odağını belirler"]
    ]
  },
  gorsel: ["mesial temporal sclerosis MRI", "EEG spike and wave", "absence seizure 3 Hz spike wave EEG"],
  derm: false,
  gelenek: {
    kampo: [
      ["Saikokeishito (Chai Hu Gui Zhi Tang)", "Japonya'da antinöbet ilaçlara ek olarak denenmiştir", "C", "Antinöbet ilaçların yerine geçmez; meyan içerir"]
    ],
    isvec: [
      ["Johannesört (sarı kantaron)", "UYARI: bazı antinöbet ilaçların düzeyini düşürebilir", "D", "Kullanılmamalı"],
      ["Bastu (sauna)", "Sıcak ve sıvı kaybı nöbeti tetikleyebilir", "D", "Yalnız girilmemeli"]
    ],
    ortaAsya: [
      ["Üzerlik (harmal) tohumu", "UYARI: halk arasında sara için kullanılmıştır", "D", "Zehirlidir; kullanılmamalı"],
      ["İbn Sina: düzenli uyku ve ölçülü yaşam", "Nöbet tetikleyicilerinden kaçınma", "D", ""]
    ],
    lokman: [
      ["Biberiye ve adaçayı yağları", "UYARI: kafur ve tuyon nöbet tetikleyebilir", "D", "Epilepside kullanılmamalı"],
      ["Nöbette ağıza bir şey sokma, soğan koklatma", "UYARI: zararlı halk uygulamaları", "D", "Kişiyi yan yatırın; 5 dakikayı aşarsa 112"]
    ]
  }
}
});
