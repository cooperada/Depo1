// Medic-Destek ek verisi (grup 2). Genel bilgi; tanı ve tedavi için doktor/eczacı gerekir.
window.MEDIC = Object.assign(window.MEDIC || {}, {
"Kalp krizi / Koroner yetmezlik şüphesi": {
  en: "Acute myocardial infarction",
  mesh: "Myocardial Infarction",
  ozet: "Akut koroner sendrom acil bir durumdur; ST yükselmeli infarktta primer perkütan koroner girişim (stent) tercih edilir, zamanında yapılamıyorsa fibrinolitik verilir. İkili antiplatelet tedavi, antikoagülan, yüksek yoğunluklu statin, beta bloker ve ACE inhibitörü tedavinin temelidir. Kardiyak rehabilitasyon Cochrane derlemelerine göre kardiyovasküler ölüm ve yeniden yatışı azaltır.",
  ilac: [
    ["Asetilsalisilik asit (Aspirin)", "Antiplatelet", "Akut dönemde acil ekip/hastane uygular; sonra ömür boyu sekonder korunma", "H"],
    ["Tikagrelor / Prasugrel / Klopidogrel", "P2Y12 inhibitörü antiplatelet", "Aspirinle birlikte ikili antiplatelet tedavi", "H"],
    ["Heparin / Enoksaparin", "Antikoagülan", "Akut dönemde hastanede", "H"],
    ["Alteplaz / Tenekteplaz", "Fibrinolitik (pıhtı eritici)", "STEMI'de anjiyografi zamanında yapılamıyorsa", "H"],
    ["Nitrogliserin", "Nitrat vazodilatör", "Göğüs ağrısı kontrolü; düşük tansiyon ve sağ ventrikül infarktında dikkat", "H"],
    ["Atorvastatin / Rosuvastatin", "Yüksek yoğunluklu statin", "Tüm hastalarda sekonder korunma", "R"],
    ["Metoprolol / Bisoprolol", "Beta bloker", "Kontrendikasyon yoksa, özellikle düşük ejeksiyon fraksiyonunda", "R"],
    ["Ramipril / Perindopril", "ACE inhibitörü", "Düşük EF, diyabet, hipertansiyon varlığında", "R"]
  ],
  yeni: [
    ["Düşük doz kolşisin ile sekonder korunma", "Onaylı", "COLCOT ve LoDoCo2 çalışmalarında olayları azalttı; CLEAR SYNERGY'de akut MI sonrası yarar gösterilemedi."],
    ["PCSK9 inhibitörleri: evolokumab, alirokumab; inklisiran", "Onaylı", "LDL'yi güçlü düşürür; FOURIER ve ODYSSEY OUTCOMES çalışmalarında olayları azalttı."],
    ["MI sonrası SGLT2 inhibitörleri", "Araştırma", "EMPACT-MI ve DAPA-MI'de birincil sonlanımda belirgin yarar gösterilmedi; kalp yetmezliği varsa kullanılır."],
    ["Kök hücre ile miyokard onarımı", "Deneysel", "Küçük çalışmalarda tutarsız ve sınırlı etki; rutin kullanımda değil."]
  ],
  tetkik: {
    kan: [
      ["troponin", "Yüksek; seri ölçümde yükselip düşen seyir tanı koydurur", "↑"],
      ["ck", "CK-MB yükselebilir", "↑"],
      ["ldl", "Risk faktörü olarak sıklıkla yüksek", "↑"],
      ["glukoz", "Stres hiperglisemisi veya diyabet", "↑"],
      ["k", "Aritmi riski açısından izlenir", "~"],
      ["hb", "Anemi iskemiyi ağırlaştırır", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Ekokardiyografi", "Bölgesel duvar hareket bozukluğu, EF düşüklüğü, mekanik komplikasyon"],
      ["Koroner anjiyografi", "Tıkalı veya ileri daralmış koroner arter"],
      ["Akciğer grafisi", "Pulmoner ödem bulguları olabilir"],
      ["Kardiyak MR", "Geç gadolinyum tutulumu ile nekroz alanı"]
    ],
    diger: [
      ["EKG", "ST yükselmesi/çökmesi, T negatifliği, yeni Q dalgası; ilk 10 dakikada çekilmeli"]
    ]
  },
  gorsel: ["STEMI ECG", "myocardial infarction histopathology", "coronary angiography occlusion"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; Kampo yalnızca iyileşme döneminde doktor bilgisiyle düşünülebilir", "D", ""],
      ["Maoto ve efedra içeren formüller", "Kalp hızını ve tansiyonu artırır", "D", "UYARI: kalp hastalığında kullanılmaz"]
    ],
    isvec: [
      ["Acil tıbbi durum", "İsveç'te yerleşik yaklaşım: hemen 112, sonra kardiyak rehabilitasyon ve düzenli yürüyüş (promenad)", "A", "Rehabilitasyon kanıtlıdır; geleneksel yöntem değil"],
      ["Bastu (sauna)", "Yalnızca iyileşmiş, stabil hastada doktor onayıyla", "C", "Akut dönemde ve kontrolsüz tansiyonda tehlikeli; ardından kallbad yapılmaz"]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Nar", "İbn Sina kalbi güçlendirici sayar; iyileşme döneminde beslenmede", "C", "İlaç yerine geçmez"]
    ],
    lokman: [
      ["Acil tıbbi durum", "Hacamat, bitki çayı vb. ile zaman kaybetmeyin; hemen 112", "D", ""],
      ["Sarımsak, zerdeçal (beslenmede)", "Sonraki dönemde ölçülü beslenme öğesi", "C", "Takviye formu antiplatelet/antikoagülanla kanama riski"]
    ]
  }
},
"Kalp yetmezliği": {
  en: "Heart failure",
  mesh: "Heart Failure",
  ozet: "Düşük ejeksiyon fraksiyonlu kalp yetmezliğinde dört temel ilaç grubu (ARNI veya ACE inhibitörü, beta bloker, mineralokortikoid antagonisti, SGLT2 inhibitörü) ölüm ve yatışı azaltır. Ödem ve nefes darlığı için diüretik kullanılır; seçilmiş hastada ICD veya CRT cihazı takılır. Korunmuş EF'de SGLT2 inhibitörleri ve finerenon yarar sağlar.",
  ilac: [
    ["Sakubitril/valsartan", "Anjiyotensin reseptör-neprilizin inhibitörü (ARNI)", "Düşük EF'de 1. basamak", "R"],
    ["Ramipril / Enalapril (veya kandesartan, valsartan)", "ACE inhibitörü / ARB", "ARNI kullanılamıyorsa", "R"],
    ["Bisoprolol / Karvedilol / Metoprolol süksinat", "Beta bloker", "Düşük EF'de kanıtlı ajanlar", "R"],
    ["Spironolakton / Eplerenon", "Mineralokortikoid reseptör antagonisti", "Potasyum ve böbrek takibiyle", "R"],
    ["Dapagliflozin / Empagliflozin", "SGLT2 inhibitörü", "Hem düşük hem korunmuş EF'de", "R"],
    ["Furosemid / Torasemid", "Kıvrım diüretiği", "Ödem ve nefes darlığında semptom kontrolü", "R"],
    ["İvabradin", "If kanal inhibitörü", "Sinüs ritminde kalp hızı yüksek kalanlarda", "R"],
    ["Ferrik karboksimaltoz", "Damar içi demir", "Demir eksikliğinde semptom ve yatışı azaltabilir", "H"],
    ["Digoksin", "Kardiyak glikozit", "Seçilmiş hastada, kan düzeyi takibiyle", "R"]
  ],
  yeni: [
    ["Finerenon", "Onaylı", "Steroid olmayan MRA; FINEARTS-HF çalışmasında hafif düşük/korunmuş EF'de olayları azalttı."],
    ["Verisiguat", "Onaylı", "Çözünür guanilat siklaz uyarıcısı; yakın zamanda kötüleşen düşük EF'li hastada VICTORIA'da yarar."],
    ["Semaglutid / tirzepatid (obez, korunmuş EF)", "Araştırma", "STEP-HFpEF ve SUMMIT çalışmalarında semptom ve yaşam kalitesinde iyileşme."],
    ["Transkateter mitral kenar-kenara onarım", "Onaylı", "Seçilmiş ciddi fonksiyonel mitral yetersizliğinde COAPT'ta yarar."],
    ["Kardiyak kontraktilite modülasyonu, baroreseptör aktivasyonu", "Araştırma", "Seçilmiş hastalarda semptom iyileşmesi; uzun dönem veri sınırlı."]
  ],
  tetkik: {
    kan: [
      ["bnp", "Belirgin yüksek (NT-proBNP); tanı ve takipte", "↑"],
      ["na", "İleri evrede düşük olabilir", "↓"],
      ["k", "İlaçlarla yükselebilir/düşebilir", "~"],
      ["kreatinin", "Kardiyorenal sendromda yükselir", "↑"],
      ["ferritin", "Demir eksikliği sık", "↓"],
      ["hb", "Anemi eşlik edebilir", "↓"],
      ["alt", "Konjestif hepatopatide yükselebilir", "↑"],
      ["tsh", "Neden araştırmasında", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Ekokardiyografi", "EF düşüklüğü veya diyastolik disfonksiyon, kapak hastalığı"],
      ["Akciğer grafisi", "Kardiyomegali, Kerley B çizgileri, plevral efüzyon, damar redistribüsyonu"],
      ["Kardiyak MR", "Kardiyomiyopati nedenini (iskemik, amiloid, miyokardit) ayırt eder"]
    ],
    diger: [
      ["EKG", "Ritim bozukluğu, eski infarkt, dal bloğu"],
      ["6 dakika yürüme testi", "Fonksiyonel kapasite"]
    ]
  },
  gorsel: ["cardiomegaly pulmonary edema chest x-ray", "Kerley B lines", "dilated cardiomyopathy echocardiography"],
  derm: false,
  gelenek: {
    kampo: [
      ["Mokuboito", "Japonya'da kalp yetmezliğine bağlı ödem ve nefes darlığında kullanılır; küçük gözlemsel veriler", "C", "Diüretiklerle birlikte doktor takibi gerekir"],
      ["Meyan içeren formüller (Shakuyakukanzoto vb.)", "Uzun kullanımda sıvı tutulumu", "D", "UYARI: potasyumu düşürür, tansiyonu ve ödemi artırır"],
      ["Maoto", "Efedra içerir", "D", "UYARI: kalp hastalığında uygun değil"]
    ],
    isvec: [
      ["Hagtorn (alıç, Crataegus) ekstresi", "Cochrane derlemesi hafif yetmezlikte semptomda küçük yarar; SPICE'ta ölüm farkı yok", "A", "Digoksin ve diğer kalp ilaçlarıyla etkileşim olasılığı"],
      ["Bastu", "Stabil hastada kısa, ılık seans yalnızca doktor onayıyla", "C", "Dekompanse dönemde tehlikeli; kallbad yapılmaz"]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) meyvesi", "Beslenmede antioksidan kaynağı; yetmezliğe etkisi kanıtlanmamış", "C", ""],
      ["Kımız / şubat", "Geleneksel güç verici içecek", "D", "Sıvı kısıtlaması olan hastada miktar hesaba katılmalı"]
    ],
    lokman: [
      ["Alıç (yemişen) çayı", "Anadolu'da 'kalp otu' olarak bilinir; ekstreleriyle sınırlı yarar", "B", "Kalp ilaçlarıyla birlikte doktora danışın"],
      ["Isırgan, mısır püskülü (idrar söktürücü)", "Halk kullanımı", "D", "Diüretik ilaçla birlikte sıvı-elektrolit bozukluğu"]
    ]
  }
},
"Demir eksikliği anemisi": {
  en: "Iron deficiency anemia",
  mesh: "Anemia, Iron-Deficiency",
  ozet: "Tedavide hem nedeni bulmak (kanama, emilim bozukluğu, yetersiz alım) hem de demir depolarını doldurmak gerekir. Ağızdan demir ilk basamaktır; gün aşırı alımın emilimi artırabildiği gösterilmiştir. Tolere edilemeyen, emilim bozukluğu olan veya hızlı yanıt gereken durumlarda damar içi demir kullanılır.",
  ilac: [
    ["Demir(II) sülfat", "Oral demir tuzu", "1. basamak; C vitaminiyle emilim artar, çay/kahveyle azalır", "R"],
    ["Demir(II) fumarat / glukonat", "Oral demir tuzu", "Sülfatı tolere edemeyenlerde alternatif", "R"],
    ["Demir(III) polimaltoz kompleksi", "Oral demir kompleksi", "Mide yan etkisi daha az bildirilir; kanıt daha zayıf", "R"],
    ["Ferrik karboksimaltoz", "Damar içi demir", "Oral demire yanıtsızlık, emilim bozukluğu, gebeliğin geç dönemi", "H"],
    ["Demir sukroz / Ferrik derisomaltoz", "Damar içi demir", "Böbrek hastalığı, iltihabi bağırsak hastalığı, ağır eksiklik", "H"],
    ["Askorbik asit (C vitamini)", "Vitamin", "Emilime yardımcı; tek başına tedavi değil", "OTC"]
  ],
  yeni: [
    ["Gün aşırı oral demir", "Araştırma", "Hepsidin artışını azaltarak emilimi artırdığı küçük randomize çalışmalarla gösterildi."],
    ["Ferrik maltol", "Onaylı", "İltihabi bağırsak hastalığında oral alternatif; mide toleransı daha iyi olabilir."],
    ["Az seansta tam doz damar içi demir", "Onaylı", "Ferrik derisomaltoz/karboksimaltoz ile tek-iki infüzyonda depo dolumu; fosfor düşüklüğü izlenmeli."],
    ["Sükrozomal demir / laktoferrin", "Araştırma", "Küçük çalışmalar var; kanıt sınırlı."]
  ],
  tetkik: {
    kan: [
      ["hb", "Düşük", "↓"],
      ["mcv", "Düşük (mikrositer)", "↓"],
      ["ferritin", "Düşük; en duyarlı belirteç (iltihapta yanıltıcı normal olabilir)", "↓"],
      ["demir", "Düşük", "↓"],
      ["Transferrin satürasyonu", "Düşük", "↓"],
      ["Total demir bağlama kapasitesi", "Yüksek", "↑"],
      ["plt", "Reaktif olarak yükselebilir", "↑"],
      ["RDW", "Artmış (anizositoz)", "↑"]
    ],
    idrar: [
      ["i_eritrosit", "Hematüri kayıp kaynağını gösterebilir", "~"]
    ],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; kanama kaynağı için endoskopi/kolonoskopi, kadında pelvik USG"]
    ],
    diger: [
      ["Periferik yayma", "Hipokrom mikrositer eritrositler, kalem hücreleri"],
      ["Gaitada gizli kan", "Sindirim kanalı kanamasını gösterebilir"],
      ["Çölyak serolojisi (doku transglutaminaz IgA)", "Açıklanamayan eksiklikte"]
    ]
  },
  gorsel: ["iron deficiency anemia blood smear", "koilonychia", "angular cheilitis"],
  derm: false,
  gelenek: {
    kampo: [
      ["Juzentaihoto", "Japonya'da yorgunluk ve kan azlığında geleneksel; anemi için kanıt sınırlı", "C", "Meyan içerir: potasyum düşüklüğü"],
      ["Tokishakuyakusan", "Kadınlarda adet düzensizliği ve halsizlikte", "C", ""]
    ],
    isvec: [
      ["Blodpudding, blodkorv ve ciğer", "İsveç'te geleneksel demir kaynakları; hem demiri iyi emilir", "C", ""],
      ["Nässelsoppa (ısırgan çorbası)", "Bahar yemeği; demir içeriği mütevazı", "D", ""]
    ],
    ortaAsya: [
      ["Kırmızı et, ciğer, nar", "İbn Sina kan azlığında kan yapıcı besinler önerir; Kazak/Özbek mutfağında yaygın", "C", ""],
      ["Mumiyo", "Halk arasında 'kan yapıcı' sayılır; kanıt yok", "D", "Saflık belirsiz; ağır metal kirliliği bildirilmiştir"]
    ],
    lokman: [
      ["Pekmez (üzüm, keçiboynuzu)", "Geleneksel; demir içeriği düşüktür, tek başına yetmez", "C", "Şeker yükü"],
      ["Isırgan, kuru kayısı, pancar", "Destek besinler", "D", ""],
      ["Çayı yemekten ayrı içmek", "Çay demir emilimini azaltır; öğün aralarında için", "B", ""]
    ]
  }
},
"Hipotiroidi (Tiroid az çalışması)": {
  en: "Hypothyroidism",
  mesh: "Hypothyroidism",
  ozet: "Standart tedavi levotiroksin ile hormon yerine koymadır; doz TSH takibiyle ayarlanır ve ilaç aç karnına, diğer ilaçlardan ayrı alınır. Yaşlılarda hafif (subklinik) hipotiroidide rutin tedavinin yararı TRUST çalışmasında gösterilmemiştir. Levotiroksinle yakınmaları süren seçilmiş hastalarda T4+T3 kombinasyonu araştırılmaktadır.",
  ilac: [
    ["Levotiroksin sodyum", "Tiroid hormonu (T4)", "1. basamak", "R"],
    ["Levotiroksin sıvı / yumuşak kapsül", "Tiroid hormonu (T4)", "Emilim sorunu (gastrit, PPI, çölyak) olanlarda", "R"],
    ["Liyotironin", "Tiroid hormonu (T3)", "Seçilmiş hastada uzman kontrolünde levotiroksinle birlikte", "R"],
    ["Selenyum", "İz element", "Hashimoto'da antikor düşüşü bildirildi; klinik yararı belirsiz", "OTC"]
  ],
  yeni: [
    ["Kombine T4/T3 tedavisi", "Araştırma", "Levotiroksinle yakınması süren bir grupta deneniyor; randomize çalışma sonuçları tutarsız."],
    ["Yavaş salımlı T3 preparatları", "Deneysel", "Daha fizyolojik T3 düzeyi için geliştiriliyor; erken faz."],
    ["Kök hücreden tiroid dokusu", "Deneysel", "Hayvan çalışmaları aşamasında."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Yüksek (birincil hipotiroidi)", "↑"],
      ["st4", "Düşük (subklinikte normal)", "↓"],
      ["Anti-TPO", "Hashimoto tiroiditinde pozitif", "+"],
      ["kolesterol", "Yükselebilir", "↑"],
      ["ldl", "Yükselebilir", "↑"],
      ["ck", "Kas tutulumunda yükselebilir", "↑"],
      ["na", "Ağır vakada düşebilir", "↓"],
      ["hb", "Hafif anemi olabilir", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["Tiroid ultrasonu", "Hashimoto'da heterojen, hipoekoik parankim; nodül varlığı"]
    ],
    diger: [
      ["Anti-tiroglobulin", "Otoimmün nedeni destekler"]
    ]
  },
  gorsel: ["Hashimoto thyroiditis ultrasound", "Hashimoto thyroiditis histology", "myxedema facies"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hachimijiogan", "Japonya'da üşüme ve halsizlikte; tiroid fonksiyonuna etkisi kanıtlanmamış", "D", ""],
      ["Ninjin'yoeito", "Yorgunlukta kullanılır; hipotiroidi tedavisi değildir", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Balık ve iyotlu tuz", "İsveç'te iyotlu tuz yaygın; yeterli iyot alımı yeterli", "C", "Yosun/kelp takviyesindeki aşırı iyot Hashimoto'yu kötüleştirebilir"],
      ["Rosenrot (Rhodiola)", "Yorgunlukta kullanılır; tiroid için kanıt yok", "C", ""]
    ],
    ortaAsya: [
      ["Yeşil ceviz / ceviz", "Halk arasında 'guatra iyi gelir' denir; kanıt yok", "D", ""],
      ["Deniz iğdesi (oblepiha)", "Beslenme desteği", "D", ""]
    ],
    lokman: [
      ["Çörek otu (Nigella sativa)", "Hashimoto'da küçük bir randomize çalışmada TSH ve antikor düşüşü bildirildi", "B", "Levotiroksin yerine geçmez"],
      ["Yosun ve iyotlu bitkisel karışımlar", "Hashimoto'da önerilmez", "D", "Aşırı iyot hipotiroidiyi artırabilir"],
      ["Lahana, brokoli", "Pişmiş ve normal miktarda tüketim sorun değildir", "C", ""]
    ]
  }
},
"Hipertiroidi (Tiroid fazla çalışması)": {
  en: "Hyperthyroidism",
  mesh: "Hyperthyroidism",
  ozet: "Çarpıntı ve titreme beta blokerle kontrol edilir. Graves hastalığında antitiroid ilaç (metimazol), radyoaktif iyot veya cerrahi seçeneklerdir; toksik nodülde radyoaktif iyot ya da cerrahi öne çıkar. Gebeliğin ilk üç ayında propiltiyourasil tercih edilir; tiroidit kaynaklı geçici tablolarda antitiroid ilaç gerekmez.",
  ilac: [
    ["Propranolol / Atenolol", "Beta bloker", "Semptom kontrolünde ilk basamak", "R"],
    ["Metimazol (Tiamazol)", "Antitiroid (tionamid)", "Graves'te 1. basamak; boğaz ağrısı-ateşte kan sayımı (agranülositoz)", "R"],
    ["Propiltiyourasil", "Antitiroid (tionamid)", "Gebeliğin ilk trimesteri, tiroid fırtınası", "R"],
    ["Radyoaktif iyot (I-131)", "Radyoablasyon", "Graves ve toksik nodülde kalıcı tedavi; gebelik ve emzirmede yasak", "H"],
    ["Lugol solüsyonu / Potasyum iyodür", "İyot", "Ameliyat öncesi hazırlık, tiroid fırtınası", "H"],
    ["Prednizolon / Metilprednizolon", "Kortikosteroid", "Graves oftalmopatisi, tiroid fırtınası", "R"],
    ["Kolestiramin", "Safra asidi bağlayıcı", "Ağır tirotoksikozda yardımcı", "R"]
  ],
  yeni: [
    ["Teprotumumab", "Onaylı", "IGF-1R antikoru; tiroid göz hastalığında göz fırlamasını azalttı (faz 3)."],
    ["FcRn inhibitörleri (batoklimab vb.)", "Araştırma", "Graves'te otoantikorları azaltmaya yönelik faz çalışmaları sürüyor."],
    ["Uzun süreli düşük doz metimazol", "Araştırma", "Nüksü azaltabileceği gözlemsel ve küçük randomize çalışmalarla bildirildi."],
    ["Nodülde radyofrekans ablasyon", "Onaylı", "Seçilmiş toksik nodülde ameliyatsız seçenek."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Baskılanmış", "↓"],
      ["st4", "Yüksek", "↑"],
      ["Serbest T3", "Yüksek (T3 toksikozunda tek başına)", "↑"],
      ["TRAb (TSH reseptör antikoru)", "Graves'te pozitif", "+"],
      ["alp", "Kemik döngüsü artışıyla yükselebilir", "↑"],
      ["alt", "Hafif yükselebilir; PTU ile karaciğer izlemi", "↑"],
      ["kolesterol", "Düşebilir", "↓"],
      ["wbc", "Metimazol/PTU altında agranülositoz izlemi", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Tiroid ultrasonu (Doppler)", "Graves'te diffüz büyüme ve artmış kanlanma; nodül"],
      ["Tiroid sintigrafisi", "Graves'te diffüz artmış, toksik nodülde sıcak nodül, tiroiditte azalmış tutulum"],
      ["Orbita MR/BT", "Graves oftalmopatisinde göz kaslarında kalınlaşma"]
    ],
    diger: [
      ["EKG", "Sinüs taşikardisi, atriyal fibrilasyon"]
    ]
  },
  gorsel: ["Graves disease exophthalmos", "Graves disease thyroid scintigraphy", "toxic multinodular goiter scintigraphy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kampo", "Hipertiroidi için kanıtlı formül yok; ilaç tedavisi esastır", "D", ""],
      ["Maoto ve efedra içeren formüller", "Çarpıntıyı artırır", "D", "UYARI: kullanılmamalı"]
    ],
    isvec: [
      ["Yosun (kelp) ve iyot takviyeleri", "Fazla iyot hipertiroidiyi tetikleyebilir", "C", "UYARI: kaçınılmalı"],
      ["Citronmeliss (melisa)", "Halk kullanımında sakinleştirici; laboratuvarda TSH reseptör bağlanmasını etkilediği gösterildi", "C", "Tiroid ilaçlarıyla birlikte doktora danışın"]
    ],
    ortaAsya: [
      ["İbn Sina: serinletici besinler, dinlenme", "Sıcak mizacı dengeleme yaklaşımı; kanıt yok", "D", ""],
      ["Kımız", "Kilo kaybında enerji desteği; tedavi değildir", "D", ""]
    ],
    lokman: [
      ["Oğulotu (melisa) çayı", "Çarpıntı ve huzursuzlukta geleneksel; tedavi değildir", "C", ""],
      ["Yosun, iyotlu bitkisel karışımlar", "Kaçınılmalı", "D", "Hastalığı kötüleştirebilir"]
    ]
  }
},
"Tip 2 Diyabet (Şeker hastalığı)": {
  en: "Type 2 diabetes mellitus",
  mesh: "Diabetes Mellitus, Type 2",
  ozet: "Yaşam tarzı değişikliği ve kilo kaybı temeldir; metformin çoğu hastada ilk ilaçtır. Kalp-damar hastalığı, kalp yetmezliği veya kronik böbrek hastalığı olanlarda SGLT2 inhibitörü ya da GLP-1 agonisti şeker düzeyinden bağımsız eklenir (ADA/EASD). Belirgin kilo kaybı bazı hastalarda remisyon sağlayabilir (DiRECT çalışması).",
  ilac: [
    ["Metformin", "Biguanid", "1. basamak", "R"],
    ["Empagliflozin / Dapagliflozin", "SGLT2 inhibitörü", "Kalp yetmezliği, böbrek hastalığı, kalp-damar hastalığında öncelikli", "R"],
    ["Semaglutid / Dulaglutid / Liraglutid", "GLP-1 reseptör agonisti", "Kalp-damar hastalığı, obezite; kilo kaybı sağlar", "R"],
    ["Tirzepatid", "GIP/GLP-1 ikili agonist", "Güçlü HbA1c ve kilo düşüşü", "R"],
    ["Sitagliptin / Linagliptin", "DPP-4 inhibitörü", "Hipoglisemi riski düşük, kilo nötr", "R"],
    ["Gliklazid / Glimepirid", "Sülfonilüre", "Düşük maliyet; hipoglisemi ve kilo alma riski", "R"],
    ["Pioglitazon", "Tiazolidindion", "İnsülin direnci, karaciğer yağlanması; kalp yetmezliğinde kullanılmaz", "R"],
    ["Bazal insülin (glarjin, degludek)", "İnsülin", "Hedefe ulaşılamazsa veya şeker çok yüksekse", "R"]
  ],
  yeni: [
    ["Haftada bir bazal insülin (insülin ikodek)", "Onaylı", "Bazı ülkelerde onaylandı; enjeksiyon sayısını azaltır."],
    ["Orforglipron (ağızdan küçük molekül GLP-1)", "Araştırma", "Faz 3 çalışmalarında HbA1c ve kilo düşüşü bildirildi."],
    ["Retatrutid (GIP/GLP-1/glukagon üçlü agonist)", "Araştırma", "Faz 2-3 çalışmalarında belirgin kilo ve glukoz düşüşü."],
    ["Çok düşük kalorili programla remisyon", "Onaylı", "DiRECT çalışmasında kilo kaybıyla önemli oranda remisyon; İngiltere'de NHS programı."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Açlıkta yüksek", "↑"],
      ["hba1c", "Yüksek (son 2-3 ay ortalaması)", "↑"],
      ["tg", "Sıklıkla yüksek", "↑"],
      ["hdl", "Sıklıkla düşük", "↓"],
      ["ldl", "Hedefe göre değerlendirilir", "↑"],
      ["egfr", "Diyabetik böbrek hastalığında düşer", "↓"],
      ["alt", "Karaciğer yağlanmasında yükselebilir", "↑"],
      ["b12", "Uzun metformin kullanımında düşebilir", "↓"]
    ],
    idrar: [
      ["i_glukoz", "Kan şekeri yüksekken pozitif (SGLT2 kullananda her zaman)", "+"],
      ["i_protein", "Albüminüri böbrek tutulumunu gösterir", "+"],
      ["i_keton", "Genelde negatif; pozitifse ketoasidoz araştırılır", "-"]
    ],
    goruntu: [
      ["Görüntüleme", "Tanı için gerekmez; komplikasyon için göz dibi fotoğrafı, gerekirse karaciğer USG"]
    ],
    diger: [
      ["İdrar albümin/kreatinin oranı", "Diyabetik böbrek hastalığı taraması"],
      ["Göz dibi muayenesi", "Diyabetik retinopati"],
      ["Monofilaman testi", "Nöropati ve ayak yarası riski"]
    ]
  },
  gorsel: ["diabetic retinopathy fundus", "diabetic foot ulcer", "acanthosis nigricans"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshajinkigan", "Japonya'da diyabetik nöropatide uyuşma ve ağrıda; küçük randomize çalışmalar", "B", "İşlenmiş akonit içerir; yalnızca standardize ürün"],
      ["Bofutsushosan", "Obezitede kullanılır; sınırlı veri", "B", "Efedra ve meyan içerir; kalp hastalığı ve hipertansiyonda uygun değil"]
    ],
    isvec: [
      ["Havre (yulaf) ve blåbär (yaban mersini)", "Yulaf beta-glukanı tokluk şekerini düşürür", "B", ""],
      ["Kanel (tarçın)", "Meta-analizlerde açlık şekerine küçük ve tutarsız etki", "B", "Cassia tarçınındaki kumarin fazlası karaciğere zararlı"]
    ],
    ortaAsya: [
      ["Şubat (deve sütü)", "Küçük çalışmalarda insülin ihtiyacını azalttığı bildirildi", "B", "Pastörize olmayanı enfeksiyon riski taşır"],
      ["Pelin (Artemisia)", "Halk kullanımı; kanıt zayıf", "D", "Tujon içerir; uzun kullanımda sinir sistemine zararlı"]
    ],
    lokman: [
      ["Çörek otu", "Meta-analizlerde açlık şekeri ve HbA1c'de küçük düşüş", "A", "İlaçla birlikte hipoglisemi olabilir"],
      ["Keçiboynuzu, tarçın, zerdeçal", "Lif ve polifenol kaynağı; ilacın yerine geçmez", "C", "Zerdeçal kan sulandırıcılarla kanama riski"]
    ]
  }
},
"İdrar yolu enfeksiyonu (Sistit)": {
  en: "Acute uncomplicated cystitis",
  mesh: "Cystitis",
  ozet: "Komplike olmayan sistitte kısa süreli antibiyotik yeterlidir; nitrofurantoin, fosfomisin ve pivmesillinam ilk seçeneklerdir. Florokinolonlar yan etki ve direnç nedeniyle ilk basamakta önerilmez. Tekrarlayan enfeksiyonda bol sıvı, menopozda vajinal östrojen, metenamin veya profilaksi değerlendirilir.",
  ilac: [
    ["Fosfomisin trometamol", "Fosfonik asit antibiyotik", "1. basamak", "R"],
    ["Nitrofurantoin", "Nitrofuran antibiyotik", "1. basamak; böbrek yetmezliğinde uygun değil", "R"],
    ["Pivmesillinam", "Penisilin türevi", "1. basamak (Avrupa'da yaygın)", "R"],
    ["Trimetoprim-sulfametoksazol", "Folat antagonisti", "Yerel direnç düşükse", "R"],
    ["Sefuroksim aksetil / Sefiksim", "Sefalosporin", "Alternatif; gebelikte de kullanılabilir", "R"],
    ["Siprofloksasin", "Florokinolon", "İlk basamakta önerilmez; piyelonefrit veya dirençte", "R"],
    ["Fenazopiridin", "İdrar yolu analjeziği", "Kısa süreli yanma için; idrarı turuncuya boyar", "R"],
    ["Ibuprofen", "NSAİİ", "Ağrıda; tek başına kullanımda piyelonefrit daha sık görüldü", "OTC"]
  ],
  yeni: [
    ["Gepotidasin", "Onaylı", "Yeni etki mekanizmalı (triazasenaftilen) ağızdan antibiyotik; 2025'te komplike olmayan İYE için FDA onayı."],
    ["Metenamin hippürat", "Onaylı", "ALTAR çalışmasında tekrarlayan İYE önlemede antibiyotik profilaksisinden aşağı kalmadı."],
    ["MV140 dil altı bakteri aşısı", "Araştırma", "Tekrarlayan İYE'de randomize çalışmada atakları azalttı; bazı ülkelerde kullanılıyor."],
    ["D-mannoz", "Araştırma", "Büyük bir randomize çalışmada (MERIT) tekrarı önlemede plaseboya üstün bulunmadı."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Sistitte genelde normal; piyelonefritte yüksek", "~"],
      ["crp", "Sistitte normal; ateşli enfeksiyonda yükselir", "~"],
      ["kreatinin", "Böbrek işlevi ve ilaç seçimi için", "~"]
    ],
    idrar: [
      ["i_lokosit", "Pozitif (piyüri)", "+"],
      ["i_nitrit", "Gram negatif bakteride pozitif", "+"],
      ["i_eritrosit", "Hematüri olabilir", "+"],
      ["i_bakteri", "Bakteriüri", "+"],
      ["i_kultur", "Anlamlı üreme (çoğunlukla E. coli)", "+"]
    ],
    goruntu: [
      ["Görüntüleme", "Komplike olmayan sistitte gerekmez; tekrarlayan vakada veya erkekte üriner USG"]
    ],
    diger: [
      ["İdrar kültürü ve antibiyogram", "Gebelik, erkek, tekrarlayan veya tedaviye yanıtsız vakada"]
    ]
  },
  gorsel: ["urine sediment pyuria bacteriuria", "urine dipstick nitrite", "Escherichia coli gram stain"],
  derm: false,
  gelenek: {
    kampo: [
      ["Choreito", "Japonya'da sık idrar ve yanmada kullanılır; küçük çalışmalar", "B", ""],
      ["Gorinsan", "İdrar yolu yakınmalarında geleneksel", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Tranbär / lingon (turna yemişi / kırmızı yaban mersini)", "Cochrane 2023: kadınlarda tekrarlayan İYE riskini azaltabilir; akut tedavi değildir", "A", "Varfarinle etkileşim bildirildi"],
      ["Mjölon (ayı üzümü, uva-ursi)", "Geleneksel idrar antiseptiği", "C", "Kısa süreli; gebelikte ve böbrek hastalığında kullanılmaz"],
      ["Björklöv (huş yaprağı) çayı", "Su söktürücü halk kullanımı", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina: bol sıvı, arpa suyu", "İdrar yollarını yıkamak için", "D", ""],
      ["Mısır püskülü çayı", "Orta Asya ve Anadolu'da idrar söktürücü", "D", ""]
    ],
    lokman: [
      ["Bol su içmek, idrarı tutmamak", "Randomize çalışmada su alımını artırmak tekrarlayan sistiti azalttı", "A", ""],
      ["Mısır püskülü, kiraz sapı çayı", "Su söktürücü geleneksel kullanım", "D", ""]
    ]
  }
},
"Böbrek taşı": {
  en: "Nephrolithiasis",
  mesh: "Kidney Calculi",
  ozet: "Akut böbrek koliğinde NSAİİ ilk seçenek ağrı kesicidir. Küçük distal üreter taşlarında tamsulosin (medikal ekspulsif tedavi) düşmeyi kolaylaştırabilir. Büyük veya tıkayan taşlarda ESWL, üreteroskopi ya da perkütan cerrahi uygulanır; ateş ve tıkanıklık birlikteyse acil drenaj gerekir. Tekrarı önlemek için bol sıvı ve taş analizine göre ilaç önerilir.",
  ilac: [
    ["Diklofenak / Ketorolak / Ibuprofen", "NSAİİ", "Böbrek koliğinde 1. basamak ağrı kesici", "R"],
    ["Parasetamol", "Analjezik", "NSAİİ kullanılamazsa", "OTC"],
    ["Tamsulosin", "Alfa-1 bloker", "Distal üreter taşının düşmesine yardımcı", "R"],
    ["Opioid analjezik (morfin vb.)", "Opioid", "NSAİİ yetmezse acilde", "H"],
    ["Potasyum sitrat", "Alkalileştirici", "Düşük sitrat, ürik asit ve sistin taşında", "R"],
    ["Hidroklorotiyazid / İndapamid", "Tiyazid diüretik", "Kalsiyum atılımı yüksek taşlarda korunma", "R"],
    ["Allopurinol", "Ksantin oksidaz inhibitörü", "Ürik asit atılımı yüksek taşlarda", "R"]
  ],
  yeni: [
    ["Tiyazidle korunmanın yeniden değerlendirilmesi", "Araştırma", "NOSTONE çalışmasında hidroklorotiyazid tekrarı anlamlı azaltmadı."],
    ["Medikal ekspulsif tedavinin yeri", "Araştırma", "Büyük çalışmalarda küçük taşlarda yarar sınırlı; daha büyük distal taşlarda yararlı olabilir."],
    ["Burst-wave litotripsi ve ultrasonla taş itme", "Deneysel", "Anestezisiz taş kırma ve itme erken klinik çalışmalarda."],
    ["Hidroksisitrat", "Deneysel", "Kalsiyum oksalat kristal büyümesini laboratuvarda baskılar."]
  ],
  tetkik: {
    kan: [
      ["kreatinin", "Tıkanıklık veya tek böbrekte yükselebilir", "↑"],
      ["ca", "Hiperparatiroidide yüksek", "↑"],
      ["urik", "Ürik asit taşında yüksek olabilir", "↑"],
      ["wbc", "Enfeksiyon eşlik ederse yüksek", "↑"],
      ["crp", "Genelde normal; enfeksiyonda yükselir", "~"]
    ],
    idrar: [
      ["i_eritrosit", "Hematüri sık", "+"],
      ["i_ph", "Ürik asit taşında asidik, struvit taşında alkali", "~"],
      ["i_lokosit", "Enfeksiyonda pozitif", "~"],
      ["i_nitrit", "Genelde negatif; pozitifse enfeksiyon", "-"]
    ],
    goruntu: [
      ["Kontrastsız BT (BT-KUB)", "Altın standart; taş boyutu, yeri ve hidronefroz"],
      ["Üriner sistem USG", "Hidronefroz ve böbrek taşı; gebelik ve çocukta ilk tercih"],
      ["Direkt üriner sistem grafisi", "Radyoopak taşları gösterir; ürik asit taşı görünmez"]
    ],
    diger: [
      ["Taş analizi", "Taş türü: kalsiyum oksalat, ürik asit, struvit, sistin"],
      ["24 saatlik idrar", "Kalsiyum, oksalat, sitrat, ürik asit atılımı"]
    ]
  },
  gorsel: ["ureteric stone CT KUB", "hydronephrosis ultrasound", "calcium oxalate crystals urine"],
  derm: false,
  gelenek: {
    kampo: [
      ["Choreito", "Japonya'da taş düşürmeye yardımcı olarak kullanılır; küçük çalışmalar", "B", ""],
      ["Shakuyakukanzoto", "Kolik ağrısında kas spazmını azaltmak için", "B", "Meyan: potasyumu düşürür, tansiyonu yükseltir"]
    ],
    isvec: [
      ["Citronsaft (limon suyu) ve bol vatten", "İdrar sitratını artırarak tekrarı azaltmaya yardımcı olabilir", "B", ""],
      ["Björklöv te", "Su söktürücü halk kullanımı", "D", ""]
    ],
    ortaAsya: [
      ["Kum terapisi (Türkmenistan, Özbekistan)", "Sıcak kumda yatma geleneği; kanıt yok", "D", "Sıvı kaybı taş riskini artırabilir"],
      ["Karpuz, kavun, bol sıvı", "İdrar hacmini artırır", "C", ""]
    ],
    lokman: [
      ["Kırkkilit otu (at kuyruğu)", "Halk arasında taş düşürücü; idrar söktürücü etkisi var", "C", "Uzun kullanımda potasyum ve B1 vitamini kaybı"],
      ["Maydanoz suyu", "Geleneksel; kanıt zayıf", "D", "Oksalat içerir; kalsiyum oksalat taşında fazlası önerilmez"],
      ["Mısır püskülü", "Su söktürücü", "D", ""]
    ]
  }
},
"Adet sancısı (Dismenore)": {
  en: "Primary dysmenorrhea",
  mesh: "Dysmenorrhea",
  ozet: "Primer dismenorede NSAİİ'ler ilk basamaktır ve Cochrane derlemesine göre plasebodan belirgin etkilidir. Yanıt alınamazsa kombine hormonal kontraseptif veya hormonlu rahim içi araç kullanılır. Isı uygulaması ve düzenli egzersiz destekleyicidir; ağrı ilaçlara dirençliyse endometriozis gibi ikincil nedenler araştırılmalıdır.",
  ilac: [
    ["Ibuprofen / Naproksen", "NSAİİ", "1. basamak; ağrı başlarken", "OTC"],
    ["Mefenamik asit / Deksketoprofen", "NSAİİ", "Alternatif", "R"],
    ["Parasetamol", "Analjezik", "NSAİİ kullanılamayanlarda; daha az etkili", "OTC"],
    ["Kombine oral kontraseptif", "Hormonal", "NSAİİ'ye yanıtsız veya korunma isteyenlerde", "R"],
    ["Levonorgestrel salınımlı rahim içi araç", "Hormonal", "Özellikle endometriozis ve adenomiyoziste", "R"],
    ["Dienogest", "Progestin", "Endometriozise bağlı ağrıda", "R"],
    ["Hiyosin butilbromür", "Antispazmodik", "Kramp tipi ağrıda yardımcı", "OTC"]
  ],
  yeni: [
    ["Elagoliks / Relugoliks kombinasyon tedavisi", "Onaylı", "Ağızdan GnRH antagonistleri; endometriozis ağrısında faz 3'te etkili."],
    ["Zencefil tozu", "Araştırma", "Meta-analizlerde NSAİİ'ye yakın etki; çalışmalar küçük ve kalitesi düşük."],
    ["TENS", "Araştırma", "Küçük randomize çalışmalarda ağrıyı azaltabilir."],
    ["Magnezyum, B1 vitamini, omega-3", "Araştırma", "Sınırlı kalitede çalışmalar; kesin öneri yok."]
  ],
  tetkik: {
    kan: [
      ["bhcg", "Gebelik ve ektopik gebelik dışlanmalı", "-"],
      ["hb", "Ağır kanamada düşebilir", "~"],
      ["ferritin", "Ağır adet kanamasında düşük olabilir", "~"],
      ["CA-125", "Endometriozisde yükselebilir; tanı koydurmaz", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Pelvik / transvajinal USG", "Primerde normal; endometrioma, adenomiyozis, miyom ayırımı"],
      ["Pelvik MR", "Derin endometriozis veya adenomiyozis şüphesinde"]
    ],
    diger: [
      ["Laparoskopi", "Endometriozisin kesin tanısı"]
    ]
  },
  gorsel: ["endometrioma ultrasound ground glass", "adenomyosis MRI", "uterine fibroid ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Tokishakuyakusan", "Japonya'da dismenore ve üşümede; küçük çalışmalar", "B", ""],
      ["Keishibukuryogan", "Pelvik konjesyon ve dismenorede", "B", ""],
      ["Shakuyakukanzoto", "Kramp ağrısında", "B", "Meyan: potasyum düşüklüğü, tansiyon artışı"]
    ],
    isvec: [
      ["Värmedyna (sıcak yastık)", "Isı uygulaması küçük randomize çalışmalarda ağrıyı azaltır", "B", "Yanık riskine dikkat"],
      ["Kamomill te (papatya çayı)", "Spazm giderici halk kullanımı; küçük çalışmalar", "C", "Papatya alerjisinde kullanılmaz"],
      ["Hallonblad (ahududu yaprağı) çayı", "Halk kullanımı", "D", ""]
    ],
    ortaAsya: [
      ["Rezene ve kimyon", "İbn Sina rezeneyi adet ağrısında önerir; rezene ekstresiyle küçük randomize çalışmalar", "B", ""],
      ["Sıcak kum / ısı uygulaması", "Halk uygulaması", "D", ""]
    ],
    lokman: [
      ["Zencefil ve tarçın çayı", "Küçük randomize çalışmalarda ağrıyı azaltabilir", "B", ""],
      ["Adaçayı, papatya, rezene", "Geleneksel", "C", "Adaçayının fazlası tujon içerir"]
    ]
  }
},
"Menopoz belirtileri": {
  en: "Menopausal vasomotor symptoms",
  mesh: "Menopause",
  ozet: "Orta-ağır sıcak basmasında menopozal hormon tedavisi en etkili seçenektir; 60 yaş altında ve menopozdan sonraki ilk 10 yılda yarar-risk dengesi daha uygundur. Hormon kullanamayanlarda SSRI/SNRI, gabapentin veya nörokinin-3 antagonisti fezolinetant seçenektir. Vajinal kuruluğa lokal östrojen etkilidir; bilişsel davranışçı terapi de yakınmayı azaltır.",
  ilac: [
    ["Estradiol (bant, jel veya tablet) + progestin", "Menopozal hormon tedavisi", "En etkili; rahmi olanlarda progestinle birlikte", "R"],
    ["Konjuge östrojen + bazedoksifen", "Doku seçici östrojen kompleksi", "Progestin yerine alternatif", "R"],
    ["Fezolinetant", "NK3 reseptör antagonisti", "Hormonsuz seçenek; karaciğer testi takibi", "R"],
    ["Paroksetin / Venlafaksin / Essitalopram", "SSRI/SNRI", "Hormonsuz seçenek; tamoksifen kullananda paroksetin uygun değil", "R"],
    ["Gabapentin", "Gabapentinoid", "Özellikle gece sıcak basmalarında", "R"],
    ["Vajinal estradiol / estriol", "Lokal östrojen", "Vajinal kuruluk, ağrılı ilişki, sık idrar yolu enfeksiyonu", "R"],
    ["Tibolon", "Sentetik steroid", "Bazı ülkelerde seçenek", "R"],
    ["Kalsiyum + D vitamini", "Mineral/vitamin", "Kemik sağlığı desteği", "OTC"]
  ],
  yeni: [
    ["Elinzanetant", "Onaylı", "NK1/NK3 antagonisti; OASIS faz 3 çalışmalarında sıcak basmasını azalttı, 2025'te onay aldı."],
    ["Bilişsel davranışçı terapi", "Onaylı", "Randomize çalışmalarda sıcak basmasının yarattığı rahatsızlığı azalttı; kılavuzlarda önerilir."],
    ["Stellat ganglion bloğu", "Araştırma", "Küçük randomize çalışmalarda sıcak basmasında azalma."]
  ],
  tetkik: {
    kan: [
      ["FSH", "Yüksek (45 yaş üstünde tanı için genelde gerekmez)", "↑"],
      ["Estradiol", "Düşük", "↓"],
      ["tsh", "Benzer yakınmalar yapan tiroid hastalığı dışlanır", "~"],
      ["ldl", "Menopozla yükselebilir", "↑"],
      ["dvit", "Kemik sağlığı için değerlendirilir", "~"],
      ["bhcg", "Düzensiz kanamada gebelik dışlanır", "-"]
    ],
    idrar: [],
    goruntu: [
      ["Kemik mineral yoğunluğu (DEXA)", "Osteopeni/osteoporoz taraması"],
      ["Mamografi", "Hormon tedavisi öncesi ve tarama programında"],
      ["Transvajinal USG", "Menopoz sonrası kanamada endometrium kalınlığı"]
    ],
    diger: [
      ["Endometrium biyopsisi", "Menopoz sonrası kanamada"]
    ]
  },
  gorsel: ["osteoporosis DEXA scan", "osteoporotic vertebral compression fracture x-ray", "vaginal atrophy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kamishoyosan", "Japonya'da sıcak basması, huzursuzluk ve uykusuzlukta yaygın; küçük randomize çalışmalar", "B", "Meyan içerir"],
      ["Tokishakuyakusan, Keishibukuryogan", "Menopoz yakınmalarında kullanılır", "B", ""]
    ],
    isvec: [
      ["Rödklöver (kırmızı yonca)", "İzoflavon; meta-analizlerde sıcak basmasında küçük ve tutarsız etki", "B", "Hormona duyarlı kanser öyküsünde dikkat"],
      ["Silverax (karayılan otu, black cohosh)", "Cochrane: etkinliği için yeterli kanıt yok", "B", "Nadir karaciğer hasarı bildirildi"],
      ["Johannesört (sarı kantaron)", "Ruh hali yakınmalarında kullanılır", "B", "Birçok ilacın (doğum kontrol, kan sulandırıcı) etkisini azaltır; antidepresanlarla serotonin sendromu"]
    ],
    ortaAsya: [
      ["Nar ve nar çekirdeği", "Fitoöstrojen içerir; küçük çalışmalar", "C", ""],
      ["Meyan kökü", "İbn Sina'da yaygın; kanıt sınırlı", "C", "Potasyumu düşürür, tansiyonu yükseltir"]
    ],
    lokman: [
      ["Adaçayı", "Küçük açık çalışmalarda terlemeyi azaltabilir", "C", "Tujon içerir; uzun süre yüksek miktardan kaçının"],
      ["Soya, keten tohumu", "Fitoöstrojen; etkisi küçük", "B", ""],
      ["Sarı kantaron çayı", "Ruh hali için", "B", "Birçok ilacın etkisini azaltır; antidepresanlarla birlikte kullanılmaz"]
    ]
  }
},
"Vajinal mantar enfeksiyonu (Kandidiyaz)": {
  en: "Vulvovaginal candidiasis",
  mesh: "Candidiasis, Vulvovaginal",
  ozet: "Komplike olmayan vulvovajinal kandidiyazda kısa süreli vajinal azol veya ağızdan flukonazol benzer etkinliktedir. Tekrarlayan vakalarda kültürle tür doğrulanır ve uzun süreli baskılayıcı tedavi uygulanır; diyabet araştırılır. Gebelikte yalnızca vajinal azoller kullanılır; partner tedavisi rutin önerilmez.",
  ilac: [
    ["Klotrimazol (vajinal)", "Azol antifungal", "1. basamak; gebelikte tercih", "OTC"],
    ["Mikonazol / Fentikonazol / Sertakonazol (vajinal)", "Azol antifungal", "1. basamak alternatifleri", "R"],
    ["Flukonazol (oral)", "Triazol antifungal", "1. basamak; gebelikte kullanılmaz", "R"],
    ["Nistatin (vajinal)", "Polien antifungal", "Alternatif", "R"],
    ["Borik asit (vajinal kapsül)", "Antiseptik", "C. glabrata gibi azole dirençli türlerde; ağızdan alınırsa zehirlidir", "R"],
    ["Oteseconazol", "Tetrazol antifungal", "Tekrarlayan vakada (doğurganlık potansiyeli olmayanlarda)", "R"]
  ],
  yeni: [
    ["Oteseconazol", "Onaylı", "Tekrarlayan VVK'da faz 3 çalışmalarında nüksü azalttı; 2022'de FDA onayı."],
    ["İbrexafungerp", "Onaylı", "Ağızdan triterpenoid antifungal; akut VVK için onaylı, piyasaya erişimi ülkeye göre değişir."],
    ["Probiyotikler (Lactobacillus)", "Araştırma", "Cochrane: antifungale eklendiğinde kısa dönemde yarar olası; kanıt düşük kalitede."],
    ["Candida aşısı (NDV-3A)", "Deneysel", "Faz 2'de tekrarlayan VVK'da sınırlı etki."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Tekrarlayan vakada diyabet araştırılır", "~"],
      ["hba1c", "Tekrarlayan vakada", "~"]
    ],
    idrar: [
      ["i_glukoz", "Kontrolsüz diyabette pozitif olabilir", "~"]
    ],
    goruntu: [
      ["Görüntüleme", "Gerekmez"]
    ],
    diger: [
      ["Vajinal akıntı mikroskopisi (KOH)", "Maya hücreleri ve psödohifler"],
      ["Vajinal pH", "Normal (4-4,5); yüksekse bakteriyel vajinoz veya trikomonas düşünülür"],
      ["Mantar kültürü", "Tekrarlayan vakada tür ve duyarlılık"]
    ]
  },
  gorsel: ["Candida albicans KOH pseudohyphae", "vulvovaginal candidiasis", "Candida albicans gram stain"],
  derm: true,
  gelenek: {
    kampo: [
      ["Ryutanshakanto", "Japonya'da genital iltihap ve akıntıda geleneksel", "C", "Meyan içerir"],
      ["Kampo genel", "Antifungal tedavinin yerine geçmez", "D", ""]
    ],
    isvec: [
      ["Filmjölk ve yoğurt (fermente süt)", "Probiyotik; ağızdan kullanımda kanıt düşük", "C", "Vajinaya yoğurt sürülmesi önerilmez"],
      ["Pamuklu iç çamaşırı, parfümsüz sabun", "Hijyen önerisi", "C", ""]
    ],
    ortaAsya: [
      ["Kımız (fermente kısrak sütü)", "Probiyotik içerir; VVK'ya etkisi incelenmemiş", "D", ""],
      ["Sarımsak", "Laboratuvarda antifungal; ağızdan alımda küçük çalışmalar", "C", "UYARI: vajinaya çiğ sarımsak koymak yanık yapar; kan sulandırıcılarla etkileşim"]
    ],
    lokman: [
      ["Kekik yağı, çay ağacı yağı", "Laboratuvarda güçlü antifungal", "C", "UYARI: mukozaya seyreltilmeden sürülmez, yanık ve alerji yapar"],
      ["Ebegümeci oturma banyosu", "Yatıştırıcı halk uygulaması", "D", ""]
    ]
  }
},
"Ürtiker / Alerjik cilt reaksiyonu": {
  en: "Urticaria",
  mesh: "Urticaria",
  ozet: "İkinci kuşak H1 antihistaminikler ilk basamaktır; yanıt yoksa uzman önerisiyle doz artırılabilir. Antihistaminiğe dirençli kronik spontan ürtikerde omalizumab, ardından siklosporin kullanılır; yeni seçenekler arasında dupilumab ve remibrutinib vardır. Dil, dudak veya boğaz şişmesi ve nefes darlığında anafilaksi düşünülür, adrenalin ve acil yardım gerekir.",
  ilac: [
    ["Setirizin / Levosetirizin", "2. kuşak H1 antihistaminik", "1. basamak", "OTC"],
    ["Feksofenadin / Desloratadin / Bilastin / Rupatadin", "2. kuşak H1 antihistaminik", "1. basamak; uyku yapma olasılığı düşük", "R"],
    ["Prednizolon (kısa süreli)", "Kortikosteroid", "Ağır akut alevlenmede kısa süre", "R"],
    ["Omalizumab", "Anti-IgE monoklonal antikor", "Antihistaminiğe dirençli kronik spontan ürtiker", "H"],
    ["Siklosporin", "Kalsinörin inhibitörü", "Omalizumaba yanıtsız kronik ürtiker", "H"],
    ["Montelukast", "Lökotrien reseptör antagonisti", "Seçilmiş hastada ek tedavi", "R"],
    ["Adrenalin (epinefrin) oto-enjektörü", "Sempatomimetik", "Anafilaksi ve boğaz şişmesinde acil", "R"]
  ],
  yeni: [
    ["Remibrutinib", "Onaylı", "Ağızdan BTK inhibitörü; kronik spontan ürtikerde faz 3'te etkili, 2025'te FDA onayı."],
    ["Dupilumab", "Onaylı", "Kronik spontan ürtikerde 2025'te FDA onayı aldı."],
    ["Barzolvolimab", "Araştırma", "KIT antikoru; mast hücrelerini azaltır, faz 3 çalışmaları sürüyor."],
    ["Ligelizumab", "Araştırma", "Faz 3'te plasebodan etkili ama omalizumaba üstünlük gösteremedi."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Genelde normal", "~"],
      ["eozinofil", "Alerjik tetikleyici veya parazitte artabilir", "~"],
      ["crp", "Kronik ürtikerde hafif yükselebilir", "~"],
      ["ige", "Kronik spontan ürtikerde düşük IgE omalizumab yanıtını azaltabilir", "~"],
      ["tsh", "Kronik ürtikerde tiroid otoimmünitesi araştırılır", "~"],
      ["sedim", "Ürtikeryal vaskülitte yüksek", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez"]
    ],
    diger: [
      ["Anti-TPO", "Kronik ürtikerde otoimmün tiroidit eşlik edebilir"],
      ["Deri biyopsisi", "Lezyon 24 saatten uzun sürüp morluk bırakıyorsa ürtikeryal vaskülit ayırımı"],
      ["Spesifik IgE veya deri prik testi", "Öyküde belirgin besin/ilaç tetikleyici varsa"]
    ]
  },
  gorsel: ["urticaria wheals", "angioedema lips", "dermographism"],
  derm: true,
  gelenek: {
    kampo: [
      ["Jumihaidokuto", "Japonya'da kaşıntılı deri döküntülerinde", "C", "Meyan içerir"],
      ["Shofusan", "Kaşıntılı dermatozlarda; küçük çalışmalar", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Kall kompress, svalt bad (serin duş)", "Kaşıntıyı geçici hafifletir", "C", "Soğuk ürtikerde soğuk uygulama yapılmaz"],
      ["Nässelte (ısırgan çayı)", "Halk kullanımı; antihistaminik etkisi zayıf", "D", "Isırgan yaprağına temas ürtiker yapar"]
    ],
    ortaAsya: [
      ["İbn Sina diyet ilkeleri: tetikleyici besinden kaçınma", "Genel önlem", "D", ""],
      ["Çörek otu yağı", "Küçük çalışmalarda kronik ürtikerde denendi", "C", ""]
    ],
    lokman: [
      ["Yulaf banyosu", "Kaşıntıyı yatıştırır", "C", ""],
      ["Papatya kompresi", "Geleneksel", "D", "Papatya alerjisi ürtikeri artırabilir"],
      ["Hacamat", "Kanıt yok", "D", "Deride enfeksiyon ve iz riski"]
    ]
  }
},
"Egzama (Atopik dermatit)": {
  en: "Atopic dermatitis",
  mesh: "Dermatitis, Atopic",
  ozet: "Temel tedavi düzenli nemlendirici kullanımı ve tetikleyicilerden kaçınmadır. Alevlenmede topikal kortikosteroid veya kalsinörin inhibitörü kullanılır; sık alevlenmede proaktif (haftada iki gün) uygulama önerilir. Orta-ağır hastalıkta fototerapi, biyolojikler (dupilumab, tralokinumab, lebrikizumab, nemolizumab) ve JAK inhibitörleri etkilidir.",
  ilac: [
    ["Emolyent / nemlendirici", "Bariyer onarıcı", "Her evrede temel", "OTC"],
    ["Hidrokortizon / Metilprednizolon aseponat / Mometazon", "Topikal kortikosteroid", "Alevlenmede; güç vücut bölgesine göre seçilir", "R"],
    ["Takrolimus / Pimekrolimus", "Topikal kalsinörin inhibitörü", "Yüz ve kıvrım yerleri; steroid koruyucu", "R"],
    ["Krizaborol", "Topikal PDE4 inhibitörü", "Hafif-orta", "R"],
    ["Dar bant UVB", "Fototerapi", "Yaygın hastalıkta", "H"],
    ["Dupilumab", "Anti-IL-4Rα biyolojik", "Orta-ağır", "H"],
    ["Tralokinumab / Lebrikizumab", "Anti-IL-13 biyolojik", "Orta-ağır", "H"],
    ["Upadasitinib / Abrositinib / Barisitinib", "Ağızdan JAK inhibitörü", "Orta-ağır; güvenlik takibiyle", "H"],
    ["Siklosporin", "İmmünsüpresif", "Ağır vakada kısa dönem", "H"]
  ],
  yeni: [
    ["Nemolizumab", "Onaylı", "IL-31 reseptör antikoru; kaşıntıyı belirgin azaltır, 2024'te atopik dermatit için onay."],
    ["Ruksolitinib krem", "Onaylı", "Topikal JAK inhibitörü; hafif-orta hastalıkta."],
    ["Tapinarof krem", "Onaylı", "Aril hidrokarbon reseptör agonisti; 2024'te atopik dermatit için onay."],
    ["OX40 yolağı antikorları (rokatinlimab, amlitelimab)", "Araştırma", "Faz 3 çalışmaları sürüyor."]
  ],
  tetkik: {
    kan: [
      ["ige", "Çoğu hastada yüksek", "↑"],
      ["eozinofil", "Artabilir", "↑"],
      ["crp", "Genelde normal; süperenfeksiyonda yükselir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Gerekmez"]
    ],
    diger: [
      ["Yama (patch) testi", "Eşlik eden kontakt dermatit şüphesinde"],
      ["Deri sürüntü kültürü / HSV PCR", "Stafilokok süperenfeksiyonu veya egzama herpetikum şüphesi"]
    ]
  },
  gorsel: ["atopic dermatitis flexural", "eczema herpeticum", "infantile atopic dermatitis face"],
  derm: true,
  gelenek: {
    kampo: [
      ["Hochuekkito", "Yorgunluk eşlik eden atopik hastada steroid ihtiyacını azalttığı küçük randomize çalışma", "B", "Meyan içerir"],
      ["Jumihaidokuto, Shofusan", "Japonya'da kaşıntılı egzamada", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Havrebad (yulaf banyosu, kolloidal yulaf)", "Bariyer desteği; küçük çalışmalar", "B", "Yulaf alerjisinde dikkat"],
      ["Ringblomma (aynısafa) salva", "Halk kullanımı; yatıştırıcı", "C", "Papatyagil alerjisinde temas dermatiti"]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı", "Küçük çalışmalarda deri bariyerine yarar", "C", ""],
      ["Mumiyo merhemi", "Halk kullanımı", "D", "Saflık belirsiz; temas reaksiyonu"]
    ],
    lokman: [
      ["Sarı kantaron yağı", "Deri tahrişinde geleneksel; hiperisin kremi küçük bir çalışmada denendi", "C", "Güneşe duyarlılık; ağızdan kullanımda birçok ilacın etkisini azaltır"],
      ["Zeytinyağı", "Halk nemlendiricisi", "C", "Deri bariyerini bozabildiği gösterildi; ayçiçek yağı daha uygun olabilir"],
      ["Ebegümeci kompresi", "Yatıştırıcı", "D", ""]
    ]
  }
},
"Sedef hastalığı (Psoriazis)": {
  en: "Plaque psoriasis",
  mesh: "Psoriasis",
  ozet: "Hafif hastalıkta topikal kortikosteroid ve D vitamini analoğu (kalsipotriol) temel tedavidir. Orta-ağır hastalıkta fototerapi, metotreksat, siklosporin, asitretin, apremilast, deukravasitinib veya biyolojikler (TNF, IL-17, IL-23 inhibitörleri) kullanılır. Cochrane ağ meta-analizine göre IL-17 ve IL-23 inhibitörleri en etkili gruplar arasındadır; eklem tutulumu ve metabolik hastalıklar taranmalıdır.",
  ilac: [
    ["Betametazon / Klobetazol", "Topikal kortikosteroid", "1. basamak", "R"],
    ["Kalsipotriol (± betametazon)", "D vitamini analoğu", "1. basamak; kombinasyon ürünleri", "R"],
    ["Dar bant UVB", "Fototerapi", "Yaygın hastalıkta", "H"],
    ["Metotreksat", "Antimetabolit", "Orta-ağır sistemik 1. basamak; gebelikte yasak", "R"],
    ["Siklosporin / Asitretin", "İmmünsüpresif / Retinoid", "Sistemik alternatifler; asitretin gebelikte yasak", "R"],
    ["Apremilast / Deukravasitinib", "PDE4 inhibitörü / TYK2 inhibitörü", "Ağızdan, orta hastalık", "R"],
    ["Adalimumab / Etanersept / İnfliksimab / Sertolizumab", "TNF inhibitörü", "Orta-ağır, psoriatik artrit", "H"],
    ["Sekukinumab / İksekizumab / Bimekizumab", "IL-17 inhibitörü", "Orta-ağır", "H"],
    ["Guselkumab / Risankizumab / Tildrakizumab / Ustekinumab", "IL-23 (± IL-12) inhibitörü", "Orta-ağır", "H"]
  ],
  yeni: [
    ["Deukravasitinib", "Onaylı", "Ağızdan TYK2 inhibitörü; faz 3'te apremilasta üstün bulundu."],
    ["İkotrokinra (ağızdan IL-23 reseptör peptidi)", "Araştırma", "Faz 3 çalışmalarında yüksek oranda cilt temizlenmesi bildirildi."],
    ["Roflumilast krem / Tapinarof krem", "Onaylı", "Steroidsiz yeni topikal seçenekler."]
  ],
  tetkik: {
    kan: [
      ["crp", "Genelde normal; yaygın veya artritli hastalıkta yükselebilir", "~"],
      ["urik", "Yükselebilir", "↑"],
      ["tg", "Metabolik sendrom sık eşlik eder", "↑"],
      ["glukoz", "Diyabet riski artmıştır", "↑"],
      ["rf", "Psoriatik artritte genelde negatif", "-"],
      ["alt", "Metotreksat ve asitretin izleminde", "~"]
    ],
    idrar: [],
    goruntu: [
      ["El-ayak grafisi", "Psoriatik artritte erozyon, periost reaksiyonu, 'kalem-hokka' görünümü"],
      ["Eklem/entez USG", "Sinovit ve entezit"]
    ],
    diger: [
      ["Deri biyopsisi", "Akantoz, parakeratoz, Munro mikroapseleri"],
      ["Tüberküloz taraması (IGRA), hepatit serolojisi", "Biyolojik tedavi öncesi"]
    ]
  },
  gorsel: ["plaque psoriasis elbow", "psoriasis histopathology", "psoriatic arthritis pencil in cup x-ray"],
  derm: true,
  gelenek: {
    kampo: [
      ["Unseiin", "Japonya'da kronik iltihabi deri hastalıklarında", "C", "Uzun kullanımda karaciğer testleri izlenmeli"],
      ["Keishibukuryogan", "Küçük çalışmalarda yardımcı", "C", ""]
    ],
    isvec: [
      ["Klimatterapi ve güneş ışığı", "Kontrollü UV etkili; İsveç'ten güney iklimine tedavi yolculukları yapılmıştır", "B", "Güneş yanığı ve cilt kanseri riski"],
      ["Fet fisk (yağlı balık, omega-3)", "Meta-analizlerde küçük ve tutarsız yarar", "B", ""]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı", "Küçük çalışmalarda", "C", ""],
      ["Tuzlu göl ve çamur banyosu", "Kazakistan/Özbekistan balneoterapi geleneği", "C", ""]
    ],
    lokman: [
      ["Kangal balıklı kaplıca", "Sivas'ta sedef için geleneksel; gözlemsel veriler", "C", "Enfeksiyon riski; immünsüpresif kullananda dikkat"],
      ["Zerdeçal jeli", "Küçük çalışmalarda", "B", "Ağızdan yüksek miktar kan sulandırıcılarla kanama riski"],
      ["Aloe vera jeli", "Küçük randomize çalışmalar tutarsız", "B", ""]
    ]
  }
},
"Akne (Sivilce)": {
  en: "Acne vulgaris",
  mesh: "Acne Vulgaris",
  ozet: "Hafif aknede topikal retinoid ve benzoil peroksit temel tedavidir; topikal antibiyotikler direnç gelişmemesi için tek başına kullanılmaz. Orta aknede ağızdan tetrasiklin grubu antibiyotik sınırlı süre eklenir; kadınlarda kombine oral kontraseptif veya spironolakton seçenektir. Ağır, nodülokistik veya iz bırakan aknede ağızdan izotretinoin en etkili tedavidir.",
  ilac: [
    ["Adapalen / Tretinoin / Trifaroten", "Topikal retinoid", "1. basamak", "R"],
    ["Benzoil peroksit", "Antibakteriyel / keratolitik", "1. basamak; direnç oluşturmaz", "OTC"],
    ["Klindamisin (benzoil peroksitle)", "Topikal antibiyotik", "Tek başına kullanılmaz", "R"],
    ["Azelaik asit", "Topikal antimikrobiyal", "Hassas cilt, gebelik, iz lekesi", "R"],
    ["Salisilik asit", "Keratolitik", "Hafif komedonal akne", "OTC"],
    ["Doksisiklin / Limesiklin", "Tetrasiklin grubu antibiyotik", "Orta-ağır, sınırlı süre, topikal tedaviyle birlikte", "R"],
    ["Kombine oral kontraseptif / Spironolakton", "Hormonal / Antiandrojen", "Kadınlarda", "R"],
    ["İzotretinoin", "Ağızdan retinoid", "Ağır veya iz bırakan; gebelikte kesinlikle yasak", "R"]
  ],
  yeni: [
    ["Klaskoteron krem", "Onaylı", "Topikal androjen reseptör inhibitörü; 2020'de FDA onayı."],
    ["Klindamisin + adapalen + benzoil peroksit üçlü jel", "Onaylı", "Üç etkiyi tek üründe birleştirir; 2023'te FDA onayı."],
    ["Sarecycline", "Onaylı", "Dar spektrumlu tetrasiklin; bağırsak florasına daha az etki."],
    ["C. acnes aşıları ve faj tedavisi", "Deneysel", "Erken dönem çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["testosteron", "Düzensiz adet ve kıllanmada (PKOS) yüksek olabilir", "↑"],
      ["DHEA-S", "Hiperandrojenizm araştırmasında", "~"],
      ["bhcg", "İzotretinoin öncesi ve sırasında negatif olmalı", "-"],
      ["tg", "İzotretinoin altında yükselebilir", "↑"],
      ["alt", "İzotretinoin izleminde", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; PKOS şüphesinde over USG"]
    ],
    diger: [
      ["Hormon paneli", "Düzensiz adet, kıllanma, ani başlangıçlı ağır aknede"]
    ]
  },
  gorsel: ["acne vulgaris comedones papules", "nodulocystic acne", "acne scarring"],
  derm: true,
  gelenek: {
    kampo: [
      ["Keigairengyoto", "Japonya'da aknede", "C", "Meyan içerir"],
      ["Jumihaidokuto", "İltihaplı aknede; küçük çalışmalar", "C", ""],
      ["Keishibukuryogan", "Adetle kötüleşen aknede", "C", ""]
    ],
    isvec: [
      ["Grönt te (yeşil çay) ekstreli losyon", "Küçük randomize çalışmalarda lezyonları azaltabilir", "B", ""],
      ["Tea tree (çay ağacı) jeli, seyreltik", "Randomize çalışmalarda hafif aknede yarar", "B", "Tahriş ve alerji"]
    ],
    ortaAsya: [
      ["Düşük glisemik beslenme", "Küçük randomize çalışmalarda lezyonları azaltabilir", "B", ""],
      ["Çörek otu yağı", "Küçük çalışma", "C", ""]
    ],
    lokman: [
      ["Kekik ve adaçayı tonik", "Antibakteriyel; seyreltmeden sürülmez", "C", "Tahriş"],
      ["Bal maskesi", "Küçük randomize çalışmada belirgin ek yarar gösterilmedi", "B", ""],
      ["Ebegümeci kompresi", "Yatıştırıcı", "D", ""]
    ]
  }
},
"Uçuk (Herpes labialis)": {
  en: "Herpes labialis",
  mesh: "Herpes Labialis",
  ozet: "Uçuk kendiliğinden iyileşir; antiviraller ilk karıncalanma döneminde başlanırsa süreyi kısaltır. Ağızdan kısa süreli valasiklovir veya famsiklovir, krem antivirallerden daha etkilidir. Sık tekrarlayanlarda baskılayıcı tedavi ve güneş koruyuculu dudak kremi önerilir; göz çevresi tutulumu ve atopik deride yaygın lezyon acildir.",
  ilac: [
    ["Valasiklovir", "Ağızdan antiviral (nükleozid analoğu)", "Erken başlanırsa en etkili", "R"],
    ["Famsiklovir", "Ağızdan antiviral", "Alternatif", "R"],
    ["Asiklovir (krem veya tablet)", "Antiviral", "Krem karıncalanma döneminde", "OTC"],
    ["Pensiklovir krem", "Antiviral", "Alternatif", "R"],
    ["Asiklovir + hidrokortizon krem", "Kombine", "Seçilmiş vakalarda", "R"],
    ["Güneş koruyuculu dudak balsamı", "Koruma", "UV tetiklemesini önler", "OTC"]
  ],
  yeni: [
    ["Pritelivir", "Araştırma", "Helikaz-primaz inhibitörü; dirençli HSV'de faz 3."],
    ["HSV aşıları (mRNA dahil)", "Deneysel", "Daha çok genital herpes için erken faz çalışmalar."],
    ["Gen düzenleme (meganükleaz)", "Deneysel", "Hayvan modellerinde gizli virüs yükü azaltıldı."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Genelde normal", "~"],
      ["HSV-1 IgG", "Geçirilmiş enfeksiyonu gösterir; aktif uçuk tanısında sınırlı", "+"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Gerekmez"]
    ],
    diger: [
      ["Lezyondan HSV PCR", "Atipik vakada kesin tanı"],
      ["Tzanck yayması", "Çok çekirdekli dev hücreler; duyarlılığı düşük"]
    ]
  },
  gorsel: ["herpes labialis vesicles", "Tzanck smear multinucleated giant cells", "eczema herpeticum"],
  derm: true,
  gelenek: {
    kampo: [
      ["Kampo genel", "Uçukta kanıtlı formül yok; antiviral esastır", "D", ""],
      ["Hochuekkito", "Sık tekrarlayanlarda genel direnç için geleneksel", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Citronmeliss (melisa) kremi", "Küçük randomize çalışmada iyileşmeyi hızlandırdı", "B", ""],
      ["Kall kompress", "Şişlik ve ağrıda", "D", ""]
    ],
    ortaAsya: [
      ["Propolis kremi", "Küçük randomize çalışmalarda asiklovire benzer etki", "B", "Arı ürünü alerjisi"],
      ["Meyan kökü jeli", "Glisirizin laboratuvarda antiviral", "C", ""]
    ],
    lokman: [
      ["Bal", "Küçük bir çalışmada asiklovire benzer iyileşme", "B", ""],
      ["Diş macunu, kolonya, alkol sürmek", "Halk uygulaması", "D", "UYARI: tahriş eder, önerilmez"]
    ]
  }
},
"Zona (Herpes zoster)": {
  en: "Herpes zoster",
  mesh: "Herpes Zoster",
  ozet: "Döküntünün ilk 72 saatinde başlanan ağızdan antiviral (valasiklovir, famsiklovir, asiklovir) iyileşmeyi hızlandırır ve ağrıyı azaltır. Ağrı yönetimi önemlidir; burun ucu ve göz çevresi tutulumu acil göz değerlendirmesi gerektirir. 50 yaş üstünde rekombinant zona aşısı hastalığı ve postherpetik nevraljiyi büyük oranda önler.",
  ilac: [
    ["Valasiklovir", "Ağızdan antiviral", "1. basamak", "R"],
    ["Famsiklovir", "Ağızdan antiviral", "1. basamak alternatifi", "R"],
    ["Asiklovir", "Antiviral", "Ağır vakada veya bağışıklığı baskılanmışta damar içi", "R"],
    ["Parasetamol / NSAİİ", "Analjezik", "Akut ağrı", "OTC"],
    ["Gabapentin / Pregabalin", "Gabapentinoid", "Postherpetik nevralji", "R"],
    ["Amitriptilin / Nortriptilin", "Trisiklik antidepresan", "Postherpetik nevralji", "R"],
    ["Lidokain yama / Yüksek konsantrasyonlu kapsaisin yama", "Topikal", "Postherpetik nevralji", "R"],
    ["Rekombinant zona aşısı", "Aşı", "Korunma: 50 yaş üstü ve risk grupları", "R"]
  ],
  yeni: [
    ["Amenamevir", "Onaylı", "Japonya'da onaylı helikaz-primaz inhibitörü; böbrek ayarı gerektirmez."],
    ["Zona aşısı ve demans riski", "Araştırma", "Doğal deney tasarımlı çalışmalarda aşılananlarda demans tanısı daha az bulundu."],
    ["Akut dönemde sinir bloğu", "Araştırma", "Postherpetik nevralji riskini azaltabilir; kanıt orta düzeyde."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Genelde normal", "~"],
      ["Anti-VZV IgG/IgM", "Atipik vakada yardımcı", "+"],
      ["kreatinin", "Antiviral seçimi ve böbrek ayarı için", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; nörolojik komplikasyon şüphesinde MR"]
    ],
    diger: [
      ["Lezyondan VZV PCR", "Atipik vakada kesin tanı"],
      ["Göz muayenesi", "Burun ucu tutulumu (Hutchinson bulgusu) varsa"]
    ]
  },
  gorsel: ["herpes zoster dermatomal rash", "herpes zoster ophthalmicus", "Hutchinson sign zoster"],
  derm: true,
  gelenek: {
    kampo: [
      ["Keishikajutsubuto", "Japonya'da zona sonrası ağrıda küçük çalışmalar", "C", "İşlenmiş akonit içerir"],
      ["Yokukansan", "Nöropatik ağrıda küçük çalışmalar", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Kapsaisin (spansk peppar) yaması", "Postherpetik nevraljide randomize çalışmalarla etkili", "A", "Açık yaraya uygulanmaz"],
      ["Kall kompress", "Kaşıntı ve yanmada", "D", ""]
    ],
    ortaAsya: [
      ["İbn Sina: serinletici merhemler", "Geleneksel; kanıt yok", "D", ""],
      ["Deniz iğdesi (oblepiha) yağı", "Kabuklanma döneminde deri bakımı", "D", "Açık yarada enfeksiyon riski"]
    ],
    lokman: [
      ["Sarı kantaron yağı", "Halk arasında zona yaralarına sürülür", "D", "Açık lezyonda enfeksiyon; güneşe duyarlılık"],
      ["Mürekkep sürme, 'okutma'", "Halk uygulaması", "D", "UYARI: antiviral tedaviyi geciktirir, önerilmez"]
    ]
  }
},
"Konjonktivit (Göz nezlesi)": {
  en: "Conjunctivitis",
  mesh: "Conjunctivitis",
  ozet: "Viral konjonktivit kendiliğinden geçer; soğuk kompres, suni gözyaşı ve hijyen yeterlidir. Bakteriyel konjonktivitte topikal antibiyotik iyileşmeyi hızlandırır (Cochrane), ancak çoğu kendiliğinden düzelir. Alerjik konjonktivitte çift etkili antihistaminik damlalar etkilidir; görme azalması, ışığa hassasiyet ve şiddetli ağrı acildir.",
  ilac: [
    ["Suni gözyaşı", "Lubrikan", "Tüm tiplerde destek", "OTC"],
    ["Kloramfenikol / Fusidik asit / Tobramisin damla", "Topikal antibiyotik", "Bakteriyel", "R"],
    ["Moksifloksasin / Ofloksasin damla", "Florokinolon damla", "Kontakt lens kullanıcısı, ağır vakada", "R"],
    ["Olopatadin / Ketotifen damla", "Antihistaminik + mast hücre stabilizatörü", "Alerjik", "R"],
    ["Setirizin vb. ağızdan antihistaminik", "H1 antihistaminik", "Alerjik rinitle birlikte", "OTC"],
    ["Topikal kortikosteroid damla", "Kortikosteroid", "Yalnızca göz hekimi kontrolünde", "R"]
  ],
  yeni: [
    ["Povidon-iyot + deksametazon damla", "Araştırma", "Adenoviral konjonktivitte faz çalışmalarında sonuçlar karışık."],
    ["Lotilaner damla", "Onaylı", "Kirpik akarına (Demodex) bağlı blefaritte 2023'te FDA onayı."],
    ["Reproksalap", "Araştırma", "RASP inhibitörü; alerjik konjonktivitte faz 3 çalışmaları."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Genelde normal", "~"],
      ["ige", "Alerjik tipte yükselebilir", "↑"],
      ["eozinofil", "Alerjik tipte artabilir", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Gerekmez; göz çevresinde şişlik-ateşte orbita BT (orbital selülit ayırımı)"]
    ],
    diger: [
      ["Göz akıntısı kültürü", "Ağır, yenidoğan veya tedaviye dirençli vakada"],
      ["Adenovirüs hızlı antijen testi", "Viral ayırımda"],
      ["Floresein boyama", "Kornea tutulumu"]
    ]
  },
  gorsel: ["bacterial conjunctivitis purulent discharge", "viral conjunctivitis follicles", "allergic conjunctivitis papillae"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shoseiryuto", "Alerjik rinit ve göz kaşıntısında Japonya'da randomize çalışması var", "B", "Efedra içerir; kalp hastalığı ve hipertansiyonda dikkat"]
    ],
    isvec: [
      ["Kall kompress", "Kaşıntı ve şişlikte", "C", ""],
      ["Ögontröst (gözotu, Euphrasia)", "Halk kullanımı", "D", "UYARI: steril olmayan bitki suyu göze damlatılmaz"]
    ],
    ortaAsya: [
      ["Gül suyu ile göz yıkama", "İbn Sina göz yakınmalarında kullanmış", "D", "Steril değilse enfeksiyon riski"],
      ["Serin çay poşeti kompresi", "Halk uygulaması", "D", "Hijyene dikkat"]
    ],
    lokman: [
      ["Papatya veya ıhlamur kompresi (kapalı göz üzerine)", "Geleneksel", "D", "Papatya alerjisi; göze damlatılmaz"],
      ["Anne sütü damlatma", "Halk uygulaması", "D", "UYARI: önerilmez, enfeksiyon riski"]
    ]
  }
},
"Osteoartrit (Kireçlenme)": {
  en: "Osteoarthritis",
  mesh: "Osteoarthritis",
  ozet: "Temel tedavi egzersiz, kilo verme ve hasta eğitimidir (OARSI, NICE). Diz ve el osteoartritinde topikal NSAİİ ilk ilaçtır; ağızdan NSAİİ en kısa süreyle ve risklere göre kullanılır. Eklem içi steroid kısa süreli rahatlama sağlar; ileri evrede protez cerrahisi uygulanır.",
  ilac: [
    ["Diklofenak jel / Ibuprofen jel", "Topikal NSAİİ", "1. basamak (diz, el)", "OTC"],
    ["Ibuprofen / Naproksen / Selekoksib", "Ağızdan NSAİİ / COX-2 inhibitörü", "Kısa süreli; mide-kalp-böbrek riskine göre", "R"],
    ["Parasetamol", "Analjezik", "Etkisi küçük; kısa süre", "OTC"],
    ["Duloksetin", "SNRI", "Kronik ağrıda ek seçenek", "R"],
    ["Triamsinolon / Metilprednizolon (eklem içi)", "Kortikosteroid enjeksiyonu", "Alevlenmede kısa süreli rahatlama", "H"],
    ["Kapsaisin krem", "Topikal", "Diz ve el", "OTC"],
    ["Glukozamin / Kondroitin", "Takviye", "Kanıt tutarsız; kılavuzlar genellikle önermez", "OTC"],
    ["Hiyaluronik asit (eklem içi)", "Viskosuplementasyon", "Yararı küçük ve tartışmalı", "H"]
  ],
  yeni: [
    ["Semaglutid (obez diz osteoartriti)", "Araştırma", "STEP 9 çalışmasında kilo kaybıyla birlikte ağrı ve fonksiyonda iyileşme."],
    ["Genikülat arter embolizasyonu", "Araştırma", "Diz ağrısında erken randomize çalışmalarda ağrı azalması."],
    ["Sprifermin (FGF-18)", "Araştırma", "Kıkırdak kalınlığını artırdı; semptom yararı belirsiz."],
    ["Lorecivivint", "Araştırma", "Wnt yolağı inhibitörü; faz 3 sonuçları karışık."],
    ["Trombositten zengin plazma (PRP)", "Araştırma", "Çalışmalar tutarsız; büyük bir randomize çalışmada plasebodan farkı yok."]
  ],
  tetkik: {
    kan: [
      ["crp", "Normal (iltihabi artritten ayırımda)", "~"],
      ["sedim", "Normal", "~"],
      ["rf", "Negatif", "-"],
      ["urik", "Gut ayırımı için", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Diz/kalça grafisi", "Eklem aralığında daralma, osteofit, subkondral skleroz ve kist"],
      ["MR", "Çoğunlukla gerekmez; menisküs yırtığı veya kemik iliği ödemi ayırımı"]
    ],
    diger: [
      ["Eklem sıvısı analizi", "İltihabi olmayan sıvı; kristal artritinden ayırım"]
    ]
  },
  gorsel: ["knee osteoarthritis x-ray", "Heberden nodes", "hip osteoarthritis radiograph"],
  derm: false,
  gelenek: {
    kampo: [
      ["Boiogito", "Japonya'da diz osteoartritinde şişlik ve ağrıda; küçük çalışmalar", "B", "Meyan içerir"],
      ["Goshajinkigan", "Yaşlılarda eklem ağrısı ve uyuşmada", "C", "İşlenmiş akonit içerir"]
    ],
    isvec: [
      ["Nyponpulver (kuşburnu tozu)", "Meta-analizde ağrıda küçük azalma", "B", ""],
      ["Bastu ve hafif hareket", "Isı ve egzersiz", "C", "Kalp hastalığında dikkat"]
    ],
    ortaAsya: [
      ["Kum terapisi (sıcak kuma gömülme)", "Türkmenistan/Özbekistan geleneği; ısı etkisi", "C", "Yaşlıda sıvı kaybı ve kalp yükü"],
      ["Mumiyo", "Halk kullanımı", "D", "Saflık belirsiz"]
    ],
    lokman: [
      ["Zerdeçal (kurkumin)", "Meta-analizlerde diz ağrısında NSAİİ'ye yakın etki; çalışmalar küçük", "A", "Kan sulandırıcılarla kanama riski; safra taşında dikkat"],
      ["Kaplıca (balneoterapi)", "Türkiye'de yaygın; küçük randomize çalışmalar", "B", ""],
      ["Isırgan yaprağının deriye sürülmesi", "Küçük çalışmalarda ağrıda", "C", "Deri yanması"]
    ]
  }
},
"Romatoid artrit": {
  en: "Rheumatoid arthritis",
  mesh: "Arthritis, Rheumatoid",
  ozet: "Erken tanı ve hedefe yönelik tedavi (remisyon veya düşük aktivite) eklem hasarını önler. Metotreksat ilk basamak DMARD'dir; köprü olarak kısa süreli düşük doz steroid kullanılabilir. Yanıt yetersizse biyolojik (TNF, IL-6, abatasept, rituksimab) veya JAK inhibitörü eklenir (EULAR).",
  ilac: [
    ["Metotreksat (+ folik asit)", "Konvansiyonel sentetik DMARD", "1. basamak", "R"],
    ["Leflunomid / Sulfasalazin / Hidroksiklorokin", "csDMARD", "Alternatif veya kombinasyon", "R"],
    ["Prednizolon (kısa süre)", "Kortikosteroid", "Köprü tedavi", "R"],
    ["Adalimumab / Etanersept / Sertolizumab / Golimumab / İnfliksimab", "TNF inhibitörü", "csDMARD'a yanıtsızlıkta", "H"],
    ["Tosilizumab / Sarilumab", "IL-6 reseptör inhibitörü", "Alternatif biyolojik", "H"],
    ["Abatasept", "T hücre ko-stimülasyon modülatörü", "Alternatif biyolojik", "H"],
    ["Rituksimab", "Anti-CD20 antikoru", "Özellikle seropozitif hastada", "H"],
    ["Tofasitinib / Barisitinib / Upadasitinib", "JAK inhibitörü", "Kalp-damar ve tromboz riski değerlendirilerek", "R"],
    ["NSAİİ", "Antiinflamatuvar", "Semptom kontrolü; hastalık seyrini değiştirmez", "R"]
  ],
  yeni: [
    ["Vagus siniri uyarımı (implant)", "Onaylı", "RESET-RA çalışmasında hastalık aktivitesini azalttı; 2025'te FDA onayı."],
    ["CAR-T hücre tedavisi", "Deneysel", "Dirençli otoimmün hastalıklarda erken vaka serileri."],
    ["Olokizumab", "Onaylı", "IL-6 antikoru; Rusya'da onaylı, faz 3 verileri var."],
    ["Biyobenzerler", "Onaylı", "Maliyeti düşürerek biyolojik tedaviye erişimi artırır."]
  ],
  tetkik: {
    kan: [
      ["rf", "Hastaların çoğunda pozitif", "+"],
      ["anticcp", "Özgüllüğü yüksek; pozitif", "+"],
      ["crp", "Aktif hastalıkta yüksek", "↑"],
      ["sedim", "Aktif hastalıkta yüksek", "↑"],
      ["hb", "Kronik hastalık anemisi", "↓"],
      ["plt", "Aktif hastalıkta artabilir", "↑"],
      ["ana", "Bir kısmında pozitif; lupus ayırımı", "~"],
      ["alt", "Metotreksat/leflunomid izleminde", "~"]
    ],
    idrar: [],
    goruntu: [
      ["El-ayak grafisi", "Eklem çevresi osteopeni, marjinal erozyon, eklem aralığında daralma"],
      ["Eklem USG / MR", "Erken sinovit ve erozyon"]
    ],
    diger: [
      ["Eklem sıvısı analizi", "İltihabi sıvı"],
      ["Tüberküloz ve hepatit B/C taraması", "Biyolojik/JAK tedavisi öncesi"]
    ]
  },
  gorsel: ["rheumatoid arthritis hand x-ray erosions", "rheumatoid hand ulnar deviation", "rheumatoid nodule"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishikajutsubuto, Boiogito", "Japonya'da romatoid ağrısında yardımcı", "C", "Akonit içerenlere dikkat"],
      ["Kampo genel", "DMARD tedavisinin yerine geçmez", "D", ""]
    ],
    isvec: [
      ["Fet fisk (omega-3)", "Randomize çalışmalarda ağrı ve NSAİİ ihtiyacında azalma", "A", "Kan sulandırıcıyla yüksek miktarda kanama riski"],
      ["Antiinflamatuvar diyet (ADIRA, Göteborg)", "İsveç'teki randomize çalışmada hastalık aktivitesinde küçük iyileşme eğilimi", "B", ""]
    ],
    ortaAsya: [
      ["Kum ve çamur terapisi", "Geleneksel ısı uygulaması", "C", "Aktif sinovitte ısı kötüleştirebilir"],
      ["Mumiyo", "Halk kullanımı", "D", "Saflık belirsiz"]
    ],
    lokman: [
      ["Zerdeçal", "Küçük randomize çalışmalar", "B", "Kan sulandırıcılarla kanama; metotreksatla karaciğer yüküne dikkat"],
      ["Hacamat", "Küçük çalışmalar; kanıt düşük", "C", "Bağışıklık baskılayıcı kullananda enfeksiyon riski"],
      ["Isırgan çayı", "Halk kullanımı", "D", ""]
    ]
  }
},
"Gut": {
  en: "Gout",
  mesh: "Gout",
  ozet: "Akut atakta NSAİİ, düşük doz kolşisin veya kortikosteroid ilk basamaktır ve erken başlanmalıdır. Sık atak, tofüs veya taş varlığında ürik asit düşürücü tedavi (allopurinol) hedef düzeye ulaşana kadar kademeli artırılır; başlangıçta atak önleyici tedavi verilir. Alkol (özellikle bira), fruktozlu içecekler ve pürinden zengin beslenme azaltılmalıdır.",
  ilac: [
    ["Naproksen / İndometazin / Diklofenak", "NSAİİ", "Akut atak 1. basamak", "R"],
    ["Kolşisin", "Antiinflamatuvar", "Akut atak ve atak önleme; ilaç etkileşimlerine dikkat", "R"],
    ["Prednizolon / Eklem içi steroid", "Kortikosteroid", "NSAİİ/kolşisin uygun değilse", "R"],
    ["Allopurinol", "Ksantin oksidaz inhibitörü", "Ürik asit düşürücü 1. basamak; HLA-B*58:01 taşıyıcılarında ağır deri reaksiyonu riski", "R"],
    ["Febuksostat", "Ksantin oksidaz inhibitörü", "Allopurinole intoleransta", "R"],
    ["Benzbromaron / Probenesid", "Ürikozürik", "Seçilmiş hastada", "R"],
    ["Peglotikaz", "Rekombinant ürikaz", "Dirençli tofüslü gut", "H"],
    ["Anakinra / Kanakinumab", "IL-1 inhibitörü", "Diğerleri uygun olmayan atakta", "H"]
  ],
  yeni: [
    ["Peglotikaz + metotreksat", "Onaylı", "MIRROR çalışmasında yanıtı artırdı; 2022'de FDA onayı."],
    ["Dotinurad", "Onaylı", "Seçici URAT1 inhibitörü; Japonya'da onaylı."],
    ["SEL-212 (pegadrikaz + sirolimus nanopartikül)", "Araştırma", "Faz 3'te dirençli gutta ürik asit düşüşü."],
    ["SGLT2 inhibitörleri", "Araştırma", "Gözlemsel çalışmalarda gut atağı riskinde azalma."]
  ],
  tetkik: {
    kan: [
      ["urik", "Yüksek (atak sırasında normal ölçülebilir)", "↑"],
      ["crp", "Atakta yüksek", "↑"],
      ["wbc", "Atakta artabilir", "↑"],
      ["kreatinin", "Böbrek işlevi ve ilaç seçimi için", "~"],
      ["glukoz", "Metabolik sendrom eşlik edebilir", "~"]
    ],
    idrar: [
      ["i_ph", "Asidik idrar ürik asit taşına yatkınlık yaratır", "~"]
    ],
    goruntu: [
      ["Eklem grafisi", "İleri dönemde keskin kenarlı ('fare ısırığı') erozyonlar, tofüs"],
      ["Eklem USG", "Çift kontur bulgusu"],
      ["Çift enerjili BT", "Ürat kristal birikimini gösterir"]
    ],
    diger: [
      ["Eklem sıvısı polarize mikroskopisi", "Negatif çift kırılımlı iğne şeklinde ürat kristalleri"]
    ]
  },
  gorsel: ["gout first metatarsophalangeal joint", "gout double contour sign ultrasound", "monosodium urate crystals polarized microscopy"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kampo genel", "Akut atak tedavisinin yerini almaz", "D", ""],
      ["Boiogito", "Eklem şişliğinde geleneksel", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Körsbär (kiraz/vişne)", "Gözlemsel çalışmalarda atak riskinde azalma", "C", ""],
      ["Kaffe (kahve)", "Gözlemsel çalışmalarda daha düşük ürik asit", "C", ""],
      ["Öl (bira) kısıtlaması", "Bira atak riskini belirgin artırır", "B", ""]
    ],
    ortaAsya: [
      ["İbn Sina diyet ilkeleri: et ve sakatatı azaltma", "Pürin yükünü azaltır", "C", ""],
      ["Kımız", "Düşük oranda alkol içerir", "D", "Fazlası atak tetikleyebilir"]
    ],
    lokman: [
      ["Vişne ve kiraz sapı çayı", "Geleneksel", "C", ""],
      ["Isırgan, maydanoz", "Su söktürücü halk kullanımı", "D", "Diüretik ilaçlarla birlikte dikkat"],
      ["Hacamat", "Kanıt yok", "D", ""]
    ]
  }
},
"Bel fıtığı / Siyatik": {
  en: "Sciatica due to lumbar disc herniation",
  mesh: "Sciatica",
  ozet: "Siyatiğin çoğu birkaç hafta içinde kendiliğinden düzelir; aktif kalmak ve fizyoterapi önerilir. NSAİİ'lerin etkisi küçüktür; pregabalin akut ve kronik siyatikte plaseboya üstün bulunmamıştır (PRECISE). Epidural steroid kısa süreli rahatlama sağlayabilir; ilerleyici güç kaybı veya idrar-gaita kaçırma (kauda ekina) acil cerrahi gerektirir.",
  ilac: [
    ["Ibuprofen / Naproksen", "NSAİİ", "1. basamak; etkisi küçük", "OTC"],
    ["Parasetamol", "Analjezik", "Kısa süre; etkisi sınırlı", "OTC"],
    ["Tiyokolşikosid / Siklobenzaprin", "Kas gevşetici", "Kısa süre, kas spazmında", "R"],
    ["Prednizolon (ağızdan, kısa süre)", "Kortikosteroid", "Fonksiyonda küçük yarar", "R"],
    ["Duloksetin / Amitriptilin", "Antidepresan (nöropatik ağrı)", "Kronik radiküler ağrıda", "R"],
    ["Epidural steroid enjeksiyonu", "Kortikosteroid", "Kısa süreli rahatlama", "H"],
    ["Gabapentin / Pregabalin", "Gabapentinoid", "Kanıt zayıf; seçilmiş kronik nöropatik ağrıda", "R"],
    ["Tramadol", "Zayıf opioid", "Kısa süreli şiddetli ağrı", "R"]
  ],
  yeni: [
    ["Kondoliaz (disk içi enzim)", "Onaylı", "Japonya'da onaylı; fıtıklaşmış disk hacmini azaltır."],
    ["Erken mikrodiskektomi", "Araştırma", "Erken cerrahi daha hızlı rahatlama sağlar; uzun dönemde fark azalır."],
    ["Disk içi kök hücre enjeksiyonu", "Deneysel", "Erken faz çalışmalar."],
    ["Anti-NGF antikorları (tanezumab)", "Araştırma", "Ağrıda etkili ancak eklem güvenliği sorunları nedeniyle onay almadı."]
  ],
  tetkik: {
    kan: [
      ["crp", "Normal; yüksekse enfeksiyon/tümör araştırılır", "~"],
      ["sedim", "Normal; yüksekse kırmızı bayrak", "~"],
      ["wbc", "Normal", "~"],
      ["glukoz", "Diyabetik radikülopati ayırımı", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Lomber MR", "Disk hernisi ve sinir kökü basısı; 6 haftada düzelmeyen veya kırmızı bayraklı vakada"],
      ["Lomber grafi", "Fıtığı göstermez; kırık veya kayma ayırımı"]
    ],
    diger: [
      ["EMG", "Kök tutulumu ve sinir hasarının derecesi"],
      ["Düz bacak kaldırma testi", "Klinik muayenede kök gerilme bulgusu"]
    ]
  },
  gorsel: ["lumbar disc herniation MRI", "L5-S1 disc extrusion sagittal MRI", "cauda equina syndrome MRI"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goshajinkigan", "Bel-bacak ağrısı ve uyuşmada; küçük çalışmalar", "B", "İşlenmiş akonit içerir"],
      ["Shakuyakukanzoto", "Kas krampında", "B", "Meyan: potasyum düşüklüğü, tansiyon artışı"]
    ],
    isvec: [
      ["Promenad (yürüyüş) ve aktif kalma", "Kılavuzlarla uyumlu; yatak istirahatinden üstün", "A", ""],
      ["Bastu ve sıcak uygulama", "Kas gerginliğini azaltır", "C", ""]
    ],
    ortaAsya: [
      ["Kum terapisi", "Geleneksel ısı uygulaması", "C", "Sıvı kaybı"],
      ["Mumiyo", "Halk kullanımı", "D", "Saflık belirsiz"]
    ],
    lokman: [
      ["Hacamat", "Küçük çalışmalarda kısa süreli ağrı azalması", "C", "Enfeksiyon; kan sulandırıcı kullananda kanama"],
      ["Kaplıca (balneoterapi)", "Küçük randomize çalışmalar", "B", ""],
      ["Sarı kantaron yağıyla masaj", "Geleneksel", "D", "Güneşe duyarlılık"]
    ]
  }
},
"Mekanik bel / boyun ağrısı (Kas zorlanması)": {
  en: "Nonspecific low back pain",
  mesh: "Low Back Pain",
  ozet: "Akut nonspesifik bel ve boyun ağrısında aktif kalmak, ısı uygulaması ve gerekirse kısa süreli NSAİİ önerilir; parasetamolün etkisi plaseboya yakındır. Kronik ağrıda egzersiz, fizyoterapi, bilişsel davranışçı yaklaşımlar ve manuel terapi kanıta dayalıdır. Opioidler uzun dönemde önerilmez; kırmızı bayrak yoksa görüntüleme gerekmez.",
  ilac: [
    ["Ibuprofen / Naproksen", "NSAİİ", "1. basamak, kısa süre", "OTC"],
    ["Diklofenak jel", "Topikal NSAİİ", "Boyun ve bel ağrısında", "OTC"],
    ["Tiyokolşikosid / Siklobenzaprin", "Kas gevşetici", "Kısa süreli; uyku hali yapabilir", "R"],
    ["Parasetamol", "Analjezik", "Etkisi sınırlı", "OTC"],
    ["Duloksetin", "SNRI", "Kronik bel ağrısında", "R"],
    ["Kapsaisin krem / Lidokain yama", "Topikal", "Yardımcı", "OTC"],
    ["Tramadol", "Zayıf opioid", "Kısa süre, seçilmiş hastada", "R"]
  ],
  yeni: [
    ["Bazivertebral sinir ablasyonu", "Onaylı", "Modic değişiklikli kronik bel ağrısında randomize çalışmalarda yarar."],
    ["Ağrının yeniden işlenmesi terapisi (PRT)", "Araştırma", "Randomize çalışmada kronik bel ağrısında belirgin azalma."],
    ["Restoratif nöromodülasyon (multifidus uyarımı)", "Onaylı", "Seçilmiş kronik bel ağrısında implant cihaz."],
    ["Suzetrigin", "Araştırma", "NaV1.8 blokeri; akut ağrıda onaylı, radiküler bel ağrısında çalışmalar sürüyor."]
  ],
  tetkik: {
    kan: [
      ["crp", "Normal; yüksekse iltihabi/enfeksiyöz neden araştırılır", "~"],
      ["sedim", "Normal", "~"],
      ["wbc", "Normal", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Kırmızı bayrak yoksa ilk 6 haftada gerekmez; travma, ateş, kanser öyküsü, güç kaybında MR/grafi"],
      ["Grafi", "Dejeneratif değişiklik sık görülür ve ağrıyla ilişkisi zayıftır"]
    ],
    diger: [
      ["Kırmızı bayrak sorgusu", "Ateş, kilo kaybı, gece ağrısı, idrar-gaita kaçırma, ilerleyici güç kaybı"]
    ]
  },
  gorsel: ["lumbar spondylosis x-ray", "cervical spondylosis x-ray", "Modic changes MRI"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shakuyakukanzoto", "Akut kas spazmında", "B", "Meyan: potasyum düşüklüğü, tansiyon artışı"],
      ["Kakkonto", "Boyun-omuz gerginliğinde", "C", "Efedra içerir; kalp hastalığı ve hipertansiyonda uygun değil"]
    ],
    isvec: [
      ["Promenad, aktif kalma", "Kılavuzlarla uyumlu", "A", ""],
      ["Bastu ve ısı uygulaması", "Isı sargısı randomize çalışmalarda kısa süreli yarar", "B", ""]
    ],
    ortaAsya: [
      ["İbn Sina: masaj ve yağla ovma", "Masaj kısa süreli yarar sağlar", "B", ""],
      ["Sıcak taş / kum uygulaması", "Isı etkisi", "C", "Yanık riski"]
    ],
    lokman: [
      ["Hacamat", "Küçük randomize çalışmalarda kısa süreli ağrı azalması", "C", "Enfeksiyon; kan sulandırıcı kullananda kanama"],
      ["Kaplıca", "Balneoterapi", "B", ""],
      ["Defne veya kekik yağıyla masaj", "Geleneksel", "D", "Cilt tahrişi; seyreltilmeli"]
    ]
  }
},
"Kronik yorgunluk / Tükenmişlik": {
  en: "Occupational burnout and chronic fatigue",
  mesh: "Burnout, Professional",
  ozet: "Tükenmişliğin tedavisi ilaç değil; iş yükünün düzenlenmesi, uyku, fiziksel aktivite, bilişsel davranışçı ve stres yönetimi programlarıdır. Önce anemi, tiroid hastalığı, diyabet, depresyon, uyku apnesi gibi tedavi edilebilir nedenler dışlanmalıdır. ME/KYS'de kademeli egzersiz yerine enerji yönetimi (pacing) önerilir (NICE 2021).",
  ilac: [
    ["Altta yatan eksiklik tedavisi (demir, levotiroksin, B12, D vitamini)", "Replasman", "Yalnızca laboratuvarla kanıtlanan eksiklikte", "R"],
    ["Sertralin / Essitalopram", "SSRI", "Eşlik eden depresyon veya anksiyetede", "R"],
    ["Bupropion", "NDRI antidepresan", "Yorgunluğun baskın olduğu depresyonda", "R"],
    ["Melatonin", "Uyku düzenleyici", "Uyku ritmi bozukluğunda kısa süre", "OTC"],
    ["Modafinil", "Uyanıklık artırıcı", "Yalnızca narkolepsi gibi tanılarda uzman kontrolünde", "R"]
  ],
  yeni: [
    ["Dijital BDT ve mindfulness programları", "Araştırma", "Randomize çalışmalarda tükenmişlik puanlarında orta düzeyde azalma."],
    ["Rosenrot (Rhodiola) standardize ekstresi", "Araştırma", "İsveç'te geleneksel bitkisel ilaç olarak kayıtlı; küçük randomize çalışmalar."],
    ["Rintatolimod", "Araştırma", "ME/KYS'de Arjantin'de onaylı; kanıt sınırlı."],
    ["Düşük doz naltrekson", "Deneysel", "ME/KYS ve uzun COVID'de küçük çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["hb", "Anemi dışlanır", "~"],
      ["ferritin", "Demir eksikliği dışlanır", "~"],
      ["tsh", "Tiroid hastalığı dışlanır", "~"],
      ["glukoz", "Diyabet dışlanır", "~"],
      ["b12", "Eksiklik dışlanır", "~"],
      ["dvit", "Düşük olabilir", "~"],
      ["crp", "İltihabi hastalık dışlanır", "~"],
      ["kortizol", "Adrenal yetmezlik şüphesinde", "~"]
    ],
    idrar: [
      ["i_glukoz", "Diyabet taraması", "-"]
    ],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez"]
    ],
    diger: [
      ["Depresyon/anksiyete ölçekleri (PHQ-9, GAD-7)", "Eşlik eden ruhsal bozukluk taraması"],
      ["Uyku çalışması (polisomnografi)", "Horlama ve tanıklı solunum durmasında uyku apnesi"]
    ]
  },
  gorsel: ["polysomnography obstructive sleep apnea", "conjunctival pallor anemia", "myxedema facies hypothyroidism"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hochuekkito", "Japonya'da yorgunlukta; küçük randomize çalışmalar", "B", "Meyan içerir"],
      ["Ninjin'yoeito, Juzentaihoto", "Halsizlik ve iştahsızlıkta", "C", "Meyan içerir: potasyum düşüklüğü"]
    ],
    isvec: [
      ["Rosenrot (Rhodiola rosea)", "İsveç'te stres yorgunluğunda bitkisel ilaç; küçük randomize çalışmalar", "B", "Bipolar bozuklukta dikkat"],
      ["Friluftsliv (doğada vakit geçirme)", "Doğa yürüyüşü stresi azaltır", "B", ""],
      ["Johannesört (sarı kantaron)", "Hafif depresif yakınmalarda", "A", "Birçok ilacın etkisini azaltır; antidepresanlarla serotonin sendromu"]
    ],
    ortaAsya: [
      ["Kımız, şubat", "Kazak/Kırgız geleneğinde güç toplama içeceği", "D", ""],
      ["Mumiyo", "Halk arasında güç verici", "D", "Saflık belirsiz; ağır metal kirliliği bildirilmiştir"]
    ],
    lokman: [
      ["Ginseng", "Küçük çalışmalarda yorgunlukta", "B", "Tansiyon ve kan sulandırıcıyla etkileşim"],
      ["Bal, polen, pekmez", "Enerji verici olarak geleneksel", "D", ""],
      ["Sarı kantaron çayı", "Ruh hali için", "A", "Antidepresan, doğum kontrol hapı, kan sulandırıcıyla etkileşim; birlikte kullanılmaz"]
    ]
  }
},
"Enfeksiyöz mononükleoz (Öpücük hastalığı)": {
  en: "Infectious mononucleosis",
  mesh: "Infectious Mononucleosis",
  ozet: "Tedavi destekleyicidir: dinlenme, sıvı, parasetamol veya ibuprofen. Rutin antiviral ve kortikosteroid önerilmez (Cochrane); steroid yalnızca hava yolu daralması veya ağır hemolitik anemi gibi komplikasyonlarda kullanılır. Dalak yırtılma riski nedeniyle birkaç hafta temas sporlarından kaçınılır.",
  ilac: [
    ["Parasetamol", "Analjezik/antipiretik", "1. basamak", "OTC"],
    ["Ibuprofen", "NSAİİ", "Boğaz ağrısı ve ateşte", "OTC"],
    ["Benzidamin gargara / pastil", "Lokal analjezik", "Boğaz ağrısında", "OTC"],
    ["Prednizolon", "Kortikosteroid", "Yalnızca hava yolu tıkanması vb. komplikasyonda", "R"],
    ["Amoksisilin / Ampisilin", "Penisilin grubu", "KULLANILMAZ: döküntü yapar; birlikte streptokok varsa başka antibiyotik seçilir", "R"]
  ],
  yeni: [
    ["EBV aşıları (gp350, mRNA)", "Deneysel", "Faz 1 çalışmaları sürüyor."],
    ["Valasiklovir", "Araştırma", "Ağızdaki virüs atılımını azaltır; klinik yararı belirsiz."],
    ["EBV ile multipl skleroz ilişkisi", "Araştırma", "Büyük kohortlarda EBV enfeksiyonu MS riskini belirgin artırıyor; aşı çalışmalarına ilgiyi artırdı."]
  ],
  tetkik: {
    kan: [
      ["lenfosit", "Artmış; atipik lenfositler", "↑"],
      ["wbc", "Hafif yüksek", "↑"],
      ["alt", "Çoğu hastada hafif yüksek", "↑"],
      ["ast", "Hafif yüksek", "↑"],
      ["plt", "Hafif düşebilir", "↓"],
      ["Monospot (heterofil antikor)", "Pozitif; ilk haftada negatif olabilir", "+"],
      ["EBV VCA IgM", "Akut enfeksiyonda pozitif", "+"]
    ],
    idrar: [],
    goruntu: [
      ["Batın USG", "Dalak büyümesi (splenomegali)"]
    ],
    diger: [
      ["Periferik yayma", "Atipik lenfositler (Downey hücreleri)"],
      ["Hızlı strep testi / boğaz kültürü", "Eşlik eden streptokok enfeksiyonu ayırımı"]
    ]
  },
  gorsel: ["infectious mononucleosis atypical lymphocytes", "infectious mononucleosis exudative tonsillitis", "splenomegaly ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shosaikoto", "Uzamış ateş ve halsizlikte Japonya'da kullanılır", "C", "İnterferonla birlikte ve karaciğer hastalığında akciğer/karaciğer yan etkisi bildirildi"],
      ["Hochuekkito", "İyileşme döneminde halsizlikte", "C", "Meyan içerir"]
    ],
    isvec: [
      ["Honung och te (bal ve çay)", "Boğaz ağrısında rahatlatıcı", "C", ""],
      ["Vila (dinlenme)", "Temel destek önerisi", "C", ""]
    ],
    ortaAsya: [
      ["Et suyu, kımız", "İyileşme döneminde destek beslenme", "D", "Karaciğer tutulumunda alkol içeren kımızdan kaçının"],
      ["Meyan kökü", "Boğaz için geleneksel", "C", "Potasyumu düşürür, tansiyonu yükseltir"]
    ],
    lokman: [
      ["Ihlamur çayı, adaçayı gargarası", "Boğaz ağrısında", "C", ""],
      ["Bal", "Boğaz ağrısında", "C", "1 yaş altına verilmez"]
    ]
  }
},
"Kulak çınlaması (Tinnitus)": {
  en: "Tinnitus",
  mesh: "Tinnitus",
  ozet: "Tinnitus için kanıtlanmış bir ilaç tedavisi yoktur; kulak kiri, işitme kaybı, ototoksik ilaç ve damar kaynaklı nedenler araştırılır. İşitme kaybı varsa işitme cihazı, ayrıca bilişsel davranışçı terapi (Cochrane) ve ses terapisi sıkıntıyı azaltır. Tek taraflı, nabızla atan veya ani işitme kaybıyla birlikte olan tinnitus acil/ileri tetkik gerektirir.",
  ilac: [
    ["İşitme cihazı / ses jeneratörü", "Cihaz", "İşitme kaybı eşlik ediyorsa 1. basamak", "R"],
    ["Bilişsel davranışçı terapi", "Psikoterapi", "Sıkıntıyı azaltmada en güçlü kanıt", "R"],
    ["Prednizolon / İntratimpanik steroid", "Kortikosteroid", "Ani işitme kaybıyla birlikte acil", "H"],
    ["Sertralin / Essitalopram", "SSRI", "Eşlik eden depresyon veya anksiyetede", "R"],
    ["Melatonin", "Uyku düzenleyici", "Uyku bozukluğunda", "OTC"],
    ["Betahistin", "Histamin analoğu", "Ménière'de kullanılır; tinnitusta Cochrane yarar bulmadı", "R"],
    ["Ginkgo biloba", "Bitkisel", "Cochrane: etkili değil", "OTC"]
  ],
  yeni: [
    ["Bimodal nöromodülasyon (ses + dil uyarımı)", "Onaylı", "2023'te ABD'de FDA De Novo izni aldı; klinik çalışmalarda sıkıntı puanı azaldı."],
    ["Uygulama tabanlı BDT", "Araştırma", "Randomize çalışmalarda tinnitus sıkıntısında azalma."],
    ["Transkraniyal manyetik uyarım", "Araştırma", "Sonuçlar tutarsız."],
    ["Vagus siniri uyarımı + ses eşleştirme", "Deneysel", "Küçük çalışmalar."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Metabolik nedenler", "~"],
      ["tsh", "Tiroid hastalığı", "~"],
      ["b12", "Eksiklik ayırımı", "~"],
      ["kolesterol", "Damar risk faktörü", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Kraniyal / iç kulak MR", "Tek taraflı tinnitusta vestibüler schwannoma ayırımı"],
      ["BT/MR anjiyografi", "Nabızla atan tinnitusta damar nedeni"],
      ["Temporal kemik BT", "Otoskleroz ve orta kulak patolojisi"]
    ],
    diger: [
      ["Odyometri", "İşitme kaybının tipi ve derecesi"],
      ["Timpanometri", "Orta kulak işlevi"]
    ]
  },
  gorsel: ["vestibular schwannoma MRI", "noise induced hearing loss audiogram", "otosclerosis CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goreisan / Choreito", "Japonya'da Ménière ilişkili tinnitusta geleneksel", "C", ""],
      ["Kampo genel", "Tinnitus için randomize çalışma kanıtı yetersiz", "D", ""]
    ],
    isvec: [
      ["Ljudterapi (doğa sesleri, sessizlikten kaçınma)", "Ses zenginleştirme sıkıntıyı azaltabilir", "B", ""],
      ["Ginkgo", "Yaygın kullanılır; randomize çalışmalar yarar göstermedi", "D", "Kan sulandırıcılarla kanama riski"]
    ],
    ortaAsya: [
      ["İbn Sina: kulak yağları (badem yağı vb.)", "Geleneksel; kanıt yok", "D", "Kulak zarı delikse kulağa hiçbir şey damlatılmaz"],
      ["Mumiyo", "Halk kullanımı", "D", "Saflık belirsiz"]
    ],
    lokman: [
      ["Melisa, ıhlamur çayı", "Uyku ve gerginlikte", "C", ""],
      ["Kulağa sarımsak yağı damlatma", "Halk uygulaması", "D", "UYARI: zar delikse zararlı, yanık yapabilir"],
      ["Kulak mumu (ear candling)", "Kanıt yok", "D", "UYARI: yanık ve tıkanma riski; önerilmez"]
    ]
  }
},
"KOAH (Kronik obstrüktif akciğer hastalığı)": {
  en: "Chronic obstructive pulmonary disease",
  mesh: "Pulmonary Disease, Chronic Obstructive",
  ozet: "Sigarayı bırakmak hastalık seyrini değiştiren en önemli adımdır. GOLD'a göre uzun etkili bronkodilatörler (LAMA, LABA veya ikisi birlikte) temel tedavidir; eozinofili yüksek ve sık alevlenen hastada inhale steroid eklenir. Pulmoner rehabilitasyon, grip-pnömokok-RSV aşıları ve ciddi hipoksemide uzun süreli oksijen yaşam kalitesini ve sağkalımı iyileştirir.",
  ilac: [
    ["Salbutamol / İpratropium", "Kısa etkili bronkodilatör", "Gerektiğinde rahatlatıcı", "R"],
    ["Tiotropium / Umeklidinyum / Glikopironyum / Aklidinyum", "LAMA (uzun etkili antimuskarinik)", "Temel idame", "R"],
    ["Formoterol / Salmeterol / Olodaterol / İndakaterol", "LABA (uzun etkili beta-2 agonist)", "Tek başına veya LAMA ile", "R"],
    ["LAMA + LABA sabit kombinasyonu", "Çift bronkodilatör", "Belirgin semptomda", "R"],
    ["Budesonid / Flutikazon / Beklometazon (LAMA+LABA ile)", "İnhale kortikosteroid", "Eozinofil yüksek ve sık alevlenmede üçlü tedavi", "R"],
    ["Roflumilast", "PDE4 inhibitörü", "Kronik bronşit ve sık alevlenmede", "R"],
    ["Azitromisin (uzun süreli)", "Makrolid", "Seçilmiş hastada alevlenme önleme", "R"],
    ["Prednizolon + antibiyotik", "Kortikosteroid / antibiyotik", "Alevlenme tedavisi", "R"],
    ["Oksijen", "Gaz tedavisi", "Ciddi kronik hipoksemide uzun süreli", "H"]
  ],
  yeni: [
    ["Dupilumab", "Onaylı", "Eozinofilik KOAH'ta BOREAS ve NOTUS çalışmalarında alevlenmeleri azalttı; 2024'te onay."],
    ["Mepolizumab", "Onaylı", "Eozinofilik KOAH'ta MATINEE çalışmasıyla 2025'te FDA onayı."],
    ["Ensifentrin", "Onaylı", "Nebülize PDE3/4 inhibitörü; 2024'te FDA onayı."],
    ["Endobronşiyal valf ile hacim azaltma", "Onaylı", "Seçilmiş ağır amfizemde nefes darlığını azaltır."],
    ["Anti-IL-33 antikorları (itepekimab, astegolimab)", "Araştırma", "Faz 3 sonuçları karışık."]
  ],
  tetkik: {
    kan: [
      ["eozinofil", "İnhale steroid kararında kullanılır", "~"],
      ["hb", "Kronik hipoksemide yükselebilir (polisitemi)", "↑"],
      ["crp", "Alevlenmede yüksek", "↑"],
      ["wbc", "Alevlenmede artabilir", "↑"],
      ["Alfa-1 antitripsin", "Genç veya ailesel amfizemde düşük olabilir", "↓"],
      ["Arteriyel kan gazı", "Hipoksemi, ileri evrede hiperkapni", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Akciğer grafisi", "Hiperinflasyon, düzleşmiş diyafram, damla kalp, bül"],
      ["Toraks BT", "Amfizem tipi ve dağılımı; akciğer kanseri taraması"]
    ],
    diger: [
      ["Spirometri", "Bronkodilatör sonrası FEV1/FVC oranı 0,70'in altında"],
      ["Nabız oksimetresi", "Oksijen satürasyonu düşük olabilir"]
    ]
  },
  gorsel: ["COPD hyperinflation chest x-ray", "centrilobular emphysema CT", "emphysema histopathology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hochuekkito", "Japonya'da KOAH'ta alevlenme ve beslenme durumu için; küçük randomize çalışma", "B", "Meyan içerir"],
      ["Seihaito", "Balgam ve öksürükte; küçük çalışmalar", "C", ""],
      ["Maoto", "Efedra içerir", "D", "UYARI: KOAH'a sık eşlik eden kalp hastalığı ve hipertansiyonda uygun değil"]
    ],
    isvec: [
      ["Rökstopp (sigara bırakma) desteği", "Hastalık seyrini değiştiren tek önlem", "A", "Snus sigaradan daha az zararlı olsa da nikotin bağımlılığını sürdürür"],
      ["Islandslav (İzlanda likeni) pastili", "Öksürük ve boğaz tahrişinde halk kullanımı", "C", ""],
      ["Tallknoppssirap (çam tomurcuğu şurubu)", "Balgam söktürücü halk kullanımı", "D", ""]
    ],
    ortaAsya: [
      ["Tuz mağarası (speleoterapi)", "Kırgızistan ve Özbekistan tuz madenlerinde geleneksel", "C", "Kanıt zayıf; ilaç tedavisinin yerine geçmez"],
      ["Kımız tedavisi (kumisoterapi)", "Akciğer hastalıklarında tarihsel kullanım", "D", ""]
    ],
    lokman: [
      ["Kekik, ıhlamur, adaçayı çayı", "Öksürük ve balgamda", "C", ""],
      ["Zencefilli bal", "Geleneksel", "D", ""],
      ["Hacamat", "Kanıt yok", "D", "Kan sulandırıcı kullananda kanama"]
    ]
  }
}
});
