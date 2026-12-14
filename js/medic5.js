// Medic-Destek ek verisi (grup 5). Genel bilgi; tanı ve tedavi için doktor/eczacı gerekir.
window.MEDIC = Object.assign(window.MEDIC || {}, {
"Selülit / Yılancık (Cilt enfeksiyonu)": {
  en: "Cellulitis and erysipelas",
  mesh: "Cellulitis",
  ozet: "Deri ve deri altının bakteriyel (çoğunlukla streptokok, stafilokok) enfeksiyonudur. Hafif-orta olguda ağızdan antibiyotik, bacak yükseltme ve altta yatan nedenin (mantar, ödem, yara) tedavisi yeterlidir. Sistemik bulgu, hızlı yayılma veya şiddetli ağrıda damar yolu tedavisi ve nekrotizan fasiitin dışlanması gerekir.",
  ilac: [
    ["Sefaleksin", "1. kuşak sefalosporin", "1. basamak, akıntısız tipik selülit", "R"],
    ["Penisilin V / Benzatin penisilin", "Penisilin grubu antibiyotik", "Erizipelde (yılancık) 1. seçenek", "R"],
    ["Amoksisilin-klavulanat", "Beta-laktamaz inhibitörlü penisilin", "Hayvan ısırığı ilişkili veya karışık enfeksiyon", "R"],
    ["Klindamisin", "Linkozamid antibiyotik", "Penisilin alerjisinde alternatif", "R"],
    ["Trimetoprim-sülfametoksazol", "Sülfonamid kombinasyonu", "Akıntılı/apse eşlik eden, MRSA şüphesi", "R"],
    ["Doksisiklin", "Tetrasiklin grubu", "MRSA şüphesinde alternatif (çocuk ve gebede değil)", "R"],
    ["Sefazolin", "1. kuşak sefalosporin (damar yolu)", "Sistemik bulgulu veya ağızdan alamayan hasta", "H"],
    ["Vankomisin", "Glikopeptid antibiyotik", "Ağır olgu veya MRSA", "H"],
    ["Parasetamol", "Analjezik-antipiretik", "Ağrı ve ateş için destek", "OTC"]
  ],
  yeni: [
    ["Dalbavansin / Oritavansin (uzun etkili lipoglikopeptitler)", "Onaylı", "Akut bakteriyel deri enfeksiyonunda tek veya iki uygulamalık damar yolu tedavisi; hastanede kalışı kısaltabilir."],
    ["Tedizolid", "Onaylı", "Oksazolidinon; MRSA dahil deri enfeksiyonlarında kısa süreli tedavi seçeneği."],
    ["Kısa süreli antibiyotik tedavisi", "Onaylı", "Kılavuzlara göre komplike olmayan selülitte kısa kür çoğu hastada uzun kür kadar etkilidir."],
    ["Tekrarlayan selülitte kompresyon tedavisi", "Araştırma", "Kronik bacak ödemi olanlarda randomize çalışmada tekrar riskini azalttı."],
    ["Profilaktik penisilin", "Onaylı", "Sık tekrarlayan bacak selülitinde randomize çalışmalarda yeni atakları azalttı."]
  ],
  tetkik: {
    kan: [
      ["wbc", "Lökositoz olabilir", "↑"],
      ["crp", "Yükselir", "↑"],
      ["sedim", "Yükselebilir", "↑"],
      ["Kan kültürü", "Çoğu olguda negatif; sistemik bulguda alınır", "~"],
      ["glukoz", "Gizli diyabet açısından bakılır", "~"],
      ["ck", "Belirgin artış nekrotizan enfeksiyonu düşündürür", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Yumuşak doku USG", "Deri altı ödem, 'arnavut kaldırımı' görünüm; apseyi ayırt eder"],
      ["Venöz Doppler USG", "Derin ven trombozunu ayırmak için"],
      ["BT / MR", "Nekrotizan fasiit şüphesinde fasya boyunca sıvı/gaz"]
    ],
    diger: [
      ["Klinik muayene", "Kızarık, sıcak, ödemli alan; erizipelde sınır keskin ve kabarık"],
      ["LRINEC skoru", "Nekrotizan fasiit riskini değerlendirmede yardımcı"]
    ]
  },
  gorsel: ["cellulitis leg", "erysipelas", "cellulitis ultrasound cobblestone"],
  derm: true,
  gelenek: {
    kampo: [
      ["Jumihaidokuto (Jūmi-haidoku-tō)", "Japonya'da irinli cilt iltihaplarında destek olarak kullanılır", "C", "Antibiyotiğin yerine geçmez"],
      ["Haino-sankyuto (Hainōsan-kyūtō)", "Apse ve irinli lezyonlarda geleneksel kullanım", "D", "Meyan kökü içerir: potasyum düşüklüğü, tansiyon artışı"]
    ],
    isvec: [
      ["Bacağı yükseltme ve ödem kontrolü", "İsveç bakım pratiğinde iyileşmeyi destekler", "C", ""],
      ["Kamomill (papatya) kompresi", "Çevre cilt bakımında yatıştırıcı", "D", "Papatya alerjisi olabilir; açık yarada steril olmayan kompres kullanmayın"]
    ],
    ortaAsya: [
      ["İbn Sina: 'humra' için soğutucu kompres", "el-Kanun'da kızarık iltihaplı deri için soğuk uygulama önerilir", "D", ""],
      ["Deniz iğdesi (oblepiha) yağı", "İyileşme döneminde cilt bakımı", "C", "Aktif enfeksiyonda tedavi değildir"],
      ["UYARI: Kül, toprak, hayvansal ürün sürmek", "Enfeksiyonu ağırlaştırır", "D", "Uygulanmamalı"]
    ],
    lokman: [
      ["Ebegümeci lapası", "Halk tıbbında yumuşatıcı kompres", "D", "Açık yaraya uygulamayın"],
      ["Tıbbi (steril) bal", "Yalnızca yara bakımında, doktor önerisiyle", "B", "Selülitte antibiyotiğin yerine geçmez"],
      ["Sarı kantaron yağı", "Halk arasında yara yağı", "D", "Yayılan kızarıklık ve ateşte hemen doktora başvurun"]
    ]
  }
},
"Saç dökülmesi (Androgenetik / Telogen / Alopesi areata)": {
  en: "Alopecia (androgenetic alopecia, telogen effluvium, alopecia areata)",
  mesh: "Alopecia",
  ozet: "Tedavi tipe göre değişir: androgenetik dökülmede topikal minoksidil ve erkekte finasterid temel tedavidir. Telogen effluviumda tetikleyicinin (stres, hastalık, demir eksikliği, tiroid) düzeltilmesi yeterlidir. Alopesi areatada kortikosteroidler, yaygın olgularda JAK inhibitörleri kullanılır.",
  ilac: [
    ["Minoksidil (topikal)", "Kan damarı genişletici, saç büyümesini uyarır", "1. basamak, kadın ve erkek androgenetik dökülme", "OTC"],
    ["Finasterid", "5-alfa redüktaz inhibitörü", "Erkek androgenetik dökülme; gebelikte temas edilmemeli", "R"],
    ["Dutasterid", "5-alfa redüktaz inhibitörü", "Finasteride yanıtsız erkekte uzman önerisiyle", "R"],
    ["Minoksidil (oral, düşük doz)", "Vazodilatör", "Endikasyon dışı; tansiyon ve kalp izlemiyle", "R"],
    ["Spironolakton", "Antiandrojen", "Kadın androgenetik dökülme", "R"],
    ["Kortikosteroid (topikal / lezyon içi enjeksiyon)", "Kortikosteroid", "Alopesi areata 1. basamak", "R"],
    ["Baricitinib", "JAK inhibitörü", "Ağır alopesi areata (erişkin)", "H"],
    ["Ritlecitinib", "JAK3/TEC inhibitörü", "Ağır alopesi areata (12 yaş üstü)", "H"],
    ["Demir / D vitamini", "Takviye", "Yalnızca eksiklik gösterilmişse", "OTC"]
  ],
  yeni: [
    ["JAK inhibitörleri: baricitinib, ritlecitinib, deuruksolitinib", "Onaylı", "Ağır alopesi areatada faz 3 çalışmalarda belirgin saç yeniden çıkışı; kesilince nüks sıktır."],
    ["Trombositten zengin plazma (PRP)", "Araştırma", "Meta-analizlerde androgenetik dökülmede orta düzey yarar; protokoller standart değil."],
    ["Klaskoteron (topikal antiandrojen)", "Araştırma", "Androgenetik dökülmede faz 3 çalışmaları sürüyor."],
    ["Mikroiğneleme + minoksidil", "Araştırma", "Küçük randomize çalışmalarda tek başına minoksidile göre daha iyi sonuç bildirildi."]
  ],
  tetkik: {
    kan: [
      ["ferritin", "Telogen dökülmede düşük olabilir", "↓"],
      ["hb", "Anemi dökülmeye eşlik edebilir", "↓"],
      ["tsh", "Tiroid bozukluğunda anormal", "~"],
      ["dvit", "Düşük olabilir", "↓"],
      ["Çinko", "Eksiklikte düşük", "↓"],
      ["testosteron", "Kadında hiperandrojenizmde yüksek", "↑"],
      ["ana", "Lupus ayırıcı tanısında", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Trikoskopi (saçlı deri dermoskopisi)", "Alopesi areata: ünlem işareti kıllar, sarı noktalar; androgenetik: kıl çapı farklılığı"],
      ["Görüntüleme", "Genellikle gerekmez; androjen fazlalığında yumurtalık/böbreküstü görüntülemesi"]
    ],
    diger: [
      ["Çekme testi", "Telogen effluviumda pozitif"],
      ["Saçlı deri biyopsisi", "Skatrisyel (iz bırakan) alopesi şüphesinde"]
    ]
  },
  gorsel: ["alopecia areata", "androgenetic alopecia", "exclamation mark hair trichoscopy"],
  derm: true,
  gelenek: {
    kampo: [
      ["Keishikaryukotsuboreito (Keishi-ka-ryūkotsu-borei-tō)", "Japonya'da stresle ilişkili saç dökülmesinde kullanılır", "C", ""],
      ["Kamishoyosan", "Kadında stres ve hormonal yakınmalarda destek", "C", "Karaciğer yan etkisi nadir bildirilmiştir"]
    ],
    isvec: [
      ["Brännässla (ısırgan) saç durulaması", "İskandinav halk kullanımı", "D", ""],
      ["Björk (huş) yaprağı saç toniği", "Geleneksel saç bakım uygulaması", "D", "Huş poleni alerjisinde dikkat"]
    ],
    ortaAsya: [
      ["İbn Sina: 'dâü's-sa'leb' (alopesi areata) için uyarıcı sürmeler", "el-Kanun'da kan akımını artıran sürmeler", "D", "Tahriş edici karışımlar cilde zarar verebilir"],
      ["Çörek otu yağı", "Saçlı deriye masaj", "C", "Kontakt dermatit yapabilir"]
    ],
    lokman: [
      ["Soğan suyu", "Alopesi areatada küçük bir çalışmada saç çıkışı bildirildi", "B", "Cilt tahrişi; uzun süre bekletmeyin"],
      ["Biberiye yağı", "Küçük bir çalışmada minoksidile benzer etki bildirildi", "B", "Seyreltmeden kullanmayın"],
      ["Isırgan çayı", "Halk arasında saç güçlendirici", "D", "Kan sulandırıcı ve tansiyon ilacıyla dikkat"]
    ]
  }
},
"Melanom / Cilt kanseri (uyarı belirtileri)": {
  en: "Melanoma and skin cancer",
  mesh: "Skin Neoplasms",
  ozet: "Temel tedavi şüpheli lezyonun cerrahi olarak tamamen çıkarılması ve patolojik evrelemedir. İleri evre melanomda bağışıklık kontrol noktası inhibitörleri (anti-PD-1, anti-CTLA-4) ve BRAF mutasyonunda hedefe yönelik ilaçlar sağkalımı belirgin artırmıştır. Bazal ve skuamöz hücreli kanserlerde cerrahi, Mohs cerrahisi, yüzeyel olgularda topikal ilaçlar kullanılır.",
  ilac: [
    ["Cerrahi eksizyon / Mohs cerrahisi", "Cerrahi tedavi", "Tüm cilt kanserlerinde 1. basamak", "H"],
    ["Nivolumab / Pembrolizumab", "Anti-PD-1 bağışıklık kontrol noktası inhibitörü", "İleri evre ve yüksek riskli melanomda (adjuvan)", "H"],
    ["İpilimumab", "Anti-CTLA-4 antikoru", "Nivolumab ile kombinasyon, ileri melanom", "H"],
    ["Relatlimab + nivolumab", "Anti-LAG-3 + anti-PD-1", "İleri melanom", "H"],
    ["Dabrafenib + trametinib", "BRAF + MEK inhibitörü", "BRAF V600 mutasyonlu melanom", "H"],
    ["Enkorafenib + binimetinib", "BRAF + MEK inhibitörü", "BRAF mutasyonlu ileri melanom", "H"],
    ["Semiplimab", "Anti-PD-1", "İleri skuamöz hücreli cilt kanseri", "H"],
    ["Vismodegib / Sonidegib", "Hedgehog yolağı inhibitörü", "İleri bazal hücreli kanser", "H"],
    ["İmikimod (topikal)", "Bağışıklık yanıtı düzenleyici", "Yüzeyel bazal hücreli kanser, aktinik keratoz", "R"],
    ["5-Florourasil (topikal)", "Antimetabolit", "Aktinik keratoz, yüzeyel bazal hücreli kanser", "R"]
  ],
  yeni: [
    ["Lifileucel (tümör infiltre eden lenfosit hücre tedavisi)", "Onaylı", "Anti-PD-1 sonrası ilerleyen melanomda FDA onaylı ilk hücresel tedavi."],
    ["Kişiye özel mRNA kanser aşısı + pembrolizumab", "Araştırma", "Faz 2'de nüksü azalttı; faz 3 çalışmaları sürüyor."],
    ["Neoadjuvan (ameliyat öncesi) immünoterapi", "Araştırma", "Evre 3 melanomda randomize çalışmalarda olaysız sağkalımı artırdı."],
    ["Nikotinamid (B3 vitamini)", "Araştırma", "Yüksek riskli kişilerde randomize çalışmada yeni keratinosit kanserlerini azalttı."],
    ["Yapay zekâ destekli dermoskopi", "Araştırma", "Şüpheli ben ayrımında uzman düzeyine yaklaşan doğruluk bildirildi."]
  ],
  tetkik: {
    kan: [
      ["ldh", "İleri evre melanomda yüksek; evrelemede kullanılır", "↑"],
      ["S100B", "Metastatik melanomda yükselebilir (izlem)", "↑"],
      ["alp", "Kemik veya karaciğer yayılımında yükselebilir", "↑"],
      ["hb", "Erken evrede genelde normal", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Dermoskopi", "Atipik pigment ağı, mavi-beyaz örtü, asimetri, düzensiz noktalar"],
      ["Bölgesel lenf nodu USG", "Lenf nodu yayılımı"],
      ["PET-BT / BT / Beyin MR", "İleri evrede uzak metastaz taraması"]
    ],
    diger: [
      ["Eksizyonel biyopsi ve patoloji", "Kesin tanı; Breslow kalınlığı, ülserasyon"],
      ["Sentinel lenf nodu biyopsisi", "Evreleme"],
      ["ABCDE kuralı", "Asimetri, düzensiz sınır, renk farkı, çap >6 mm, değişim"]
    ]
  },
  gorsel: ["melanoma dermoscopy", "superficial spreading melanoma", "basal cell carcinoma"],
  derm: true,
  gelenek: {
    kampo: [
      ["Kanser tedavisi uzman işidir", "Geleneksel yöntemler cerrahi ve onkolojik tedavinin yerine geçmez", "D", ""],
      ["Juzentaihoto (Jūzen-taiho-tō)", "Japonya'da kanser tedavisi sırasında halsizlik ve iştahsızlıkta destek", "C", "Onkolog onayı olmadan kullanmayın"]
    ],
    isvec: [
      ["Güneşten korunma (solskydd), koruyucu giysi, güneş kremi", "Düzenli güneş kremi kullanımı randomize çalışmada melanom riskini azalttı", "A", ""],
      ["UYARI: Solaryum", "Melanom riskini artırır", "A", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["Mumiyo", "Halk arasında genel kuvvetlendirici", "C", "Kanser tedavisiyle etkileşimi bilinmiyor; onkolog onayı gerekir"],
      ["UYARI: Bitkisel karışımlar", "Kemoterapi ve immünoterapi ile etkileşebilir", "D", "Kullanmadan önce doktora danışın"]
    ],
    lokman: [
      ["Zerdeçal (kurkumin)", "Laboratuvar çalışmalarında antitümör etki", "C", "Kan sulandırıcıyla kanama riski; ilaç etkileşimleri"],
      ["UYARI: 'Kara merhem' (yakıcı bitkisel merhem)", "Cilt kanserine sürülmesi derin doku yıkımı ve tedavi gecikmesi yapar", "D", "Kesinlikle uygulanmamalı"]
    ]
  }
},
"Siğil (Veruka)": {
  en: "Common wart (verruca vulgaris)",
  mesh: "Warts",
  ozet: "HPV'nin neden olduğu iyi huylu cilt büyümesidir; çocuklarda çoğu iki yıl içinde kendiliğinden geriler. İlk basamak topikal salisilik asit ve sıvı nitrojenle dondurmadır; Cochrane derlemesine göre ikisinin etkinliği benzerdir. İnatçı olgularda kantaridin, imikimod, bleomisin veya kontakt immünoterapi uygulanır.",
  ilac: [
    ["Salisilik asit (topikal)", "Keratolitik", "1. basamak, el ve ayak siğilleri", "OTC"],
    ["Kriyoterapi (sıvı nitrojen)", "Dondurma tedavisi", "1. basamak alternatif, klinikte", "H"],
    ["Kantaridin (topikal)", "Kabarcık oluşturucu", "Klinikte uygulanır, inatçı siğil", "R"],
    ["İmikimod (topikal)", "Bağışıklık yanıtı düzenleyici", "Genital ve inatçı siğil", "R"],
    ["5-Florourasil (topikal)", "Antimetabolit", "İnatçı siğilde endikasyon dışı", "R"],
    ["Podofilotoksin", "Antimitotik", "Yalnızca genital siğil; gebelikte kullanılmaz", "R"],
    ["Bleomisin (lezyon içi)", "Antineoplastik", "İnatçı siğil, uzman uygular", "H"],
    ["Difensipron (kontakt immünoterapi)", "Bağışıklık uyarıcı", "Çok sayıda veya inatçı siğil", "H"],
    ["Lazer / elektrokoterizasyon", "Cerrahi yöntem", "Dirençli olgular; iz bırakabilir", "H"]
  ],
  yeni: [
    ["Lezyon içi antijen immünoterapisi (Candida antijeni, MMR aşısı, HPV aşısı)", "Araştırma", "Küçük randomize çalışmalarda uzak siğillerde de gerileme bildirildi."],
    ["Kantaridin standart formülasyonu", "Onaylı", "Molluskum için FDA onaylı; siğilde kullanımı araştırılıyor."],
    ["Oral çinko", "Araştırma", "Küçük çalışmalarda yarar bildirildi; kanıt zayıf."],
    ["Topikal sidofovir", "Araştırma", "Bağışıklığı baskılanmış kişilerde inatçı siğilde olgu serileri."]
  ],
  tetkik: {
    kan: [
      ["Kan testi", "Genellikle gerekmez; çok yaygın siğilde bağışıklık yetmezliği araştırılabilir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Dermoskopi", "Kırmızı-siyah noktalar (tromboze kılcal damarlar), papillomatöz yüzey"],
      ["Görüntüleme", "Genellikle gerekmez"]
    ],
    diger: [
      ["Biyopsi", "Atipik, kanayan veya inatçı lezyonda cilt kanserini ayırmak için"],
      ["Muayene", "Ayak tabanı siğilinde deri çizgileri kesintiye uğrar (nasırdan ayrım)"]
    ]
  },
  gorsel: ["common wart verruca vulgaris", "plantar wart", "wart dermoscopy"],
  derm: true,
  gelenek: {
    kampo: [
      ["Yokuinin (Coix tohumu, Job's tears)", "Japonya'da siğil için reçeteyle kullanılır", "B", "Gebelikte önerilmez"]
    ],
    isvec: [
      ["Bantla kapatma (duct tape occlusion)", "Siğili bantla kapalı tutma; çalışma sonuçları çelişkili", "B", "Cilt tahrişi olabilir"],
      ["Skelört (kırlangıç otu) sütü", "İskandinav halk kullanımı, siğile dıştan sürülür", "D", "İçten kullanımı karaciğere zarar verir; göze temas ettirmeyin"]
    ],
    ortaAsya: [
      ["İbn Sina: siğil için aşındırıcı sürmeler", "el-Kanun'da yakıcı maddelerle siğil giderme", "D", ""],
      ["UYARI: Asit veya yakıcı halk karışımları", "Yanık ve kalıcı iz bırakabilir", "D", "Uygulanmamalı"]
    ],
    lokman: [
      ["İncir sütü", "Küçük bir çalışmada dondurma tedavisine yakın sonuç", "B", "Cilt tahrişi ve güneşle yanık yapabilir"],
      ["Sarımsak", "Halk arasında siğile sürülür", "C", "Kimyasal yanık yapabilir; sağlam cildi koruyun"]
    ]
  }
},
"Kuru göz sendromu": {
  en: "Dry eye disease (keratoconjunctivitis sicca)",
  mesh: "Dry Eye Syndromes",
  ozet: "Tedavinin temeli suni gözyaşları, kapak hijyeni, ılık kompres ve çevresel düzenlemedir. Orta-ağır olguda siklosporin veya lifitegrast gibi iltihap karşıtı damlalar, kısa süreli kortikosteroid ve meibomian bezi tedavileri eklenir. Sjögren sendromu gibi altta yatan hastalık araştırılmalıdır.",
  ilac: [
    ["Suni gözyaşı (karboksimetilselüloz, hiyalüronik asit)", "Kayganlaştırıcı damla", "1. basamak", "OTC"],
    ["Koruyucusuz suni gözyaşı, jel ve merhem", "Kayganlaştırıcı", "Sık kullanımda ve gece", "OTC"],
    ["Siklosporin (göz damlası)", "Kalsinörin inhibitörü", "Orta-ağır kuru göz", "R"],
    ["Lifitegrast", "LFA-1 antagonisti", "Orta-ağır kuru göz", "R"],
    ["Loteprednol / düşük etkili kortikosteroid damla", "Kortikosteroid", "Kısa süreli alevlenme tedavisi", "R"],
    ["Doksisiklin / Azitromisin", "Antibiyotik (iltihap karşıtı etki)", "Meibomian bezi işlev bozukluğu", "R"],
    ["Pilokarpin / Sevimelin (oral)", "Muskarinik agonist", "Sjögren sendromunda", "R"],
    ["Punktal tıkaç", "Gözyaşı kanalı tıkama", "Damlaya yanıtsız olgu", "H"],
    ["Otolog serum damlası", "Kişinin kendi serumu", "Ağır olgular", "H"]
  ],
  yeni: [
    ["Perfluoroheksiloktan damla", "Onaylı", "Gözyaşı buharlaşmasını azaltır; meibomian bezi kaynaklı kuru gözde FDA onaylı."],
    ["Vareniklin burun spreyi", "Onaylı", "Burun yoluyla gözyaşı refleksini uyarır; FDA onaylı."],
    ["Lotilaner damla", "Onaylı", "Demodex akarı kaynaklı blefaritte FDA onaylı."],
    ["Yoğun atımlı ışık (IPL) ve termal pulsasyon", "Onaylı", "Meibomian bezi işlev bozukluğunda randomize çalışmalarda semptomları azalttı."],
    ["Omega-3 takviyesi", "Araştırma", "Büyük randomize çalışmada plaseboya üstünlük gösterilmedi."]
  ],
  tetkik: {
    kan: [
      ["ana", "Sjögren veya lupus şüphesinde pozitif olabilir", "+"],
      ["Anti-Ro (SSA) / Anti-La (SSB)", "Sjögren sendromunda pozitif", "+"],
      ["rf", "Sjögren ve romatoid artritte pozitif olabilir", "+"],
      ["tsh", "Tiroid göz hastalığı ayrımında", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Yarık lamba + floresein boyama", "Kornea yüzeyinde noktasal boyanma, kısa gözyaşı kırılma süresi"],
      ["Meibografi", "Meibomian bez kaybı"],
      ["Görüntüleme", "Radyolojik görüntüleme genellikle gerekmez"]
    ],
    diger: [
      ["Schirmer testi", "Gözyaşı üretimi azalmış"],
      ["Gözyaşı osmolaritesi", "Yükselmiş"]
    ]
  },
  gorsel: ["dry eye fluorescein staining", "meibomian gland dysfunction", "Schirmer test"],
  derm: false,
  gelenek: {
    kampo: [
      ["Bakumondoto (Bakumondō-tō)", "Japonya'da Sjögren'de ağız ve göz kuruluğunda destek", "C", "Meyan kökü içerir: potasyum düşüklüğü"],
      ["Hachimijiogan", "Yaşlılarda kuruluk yakınmalarında geleneksel kullanım", "C", ""]
    ],
    isvec: [
      ["Ilık kompres ve kapak hijyeni", "İsveç göz kliniklerinde yerleşik uygulama", "B", ""],
      ["Kış aylarında ev içi nemlendirme", "Kuru iç ortam havası belirtileri artırır", "C", ""]
    ],
    ortaAsya: [
      ["Deniz iğdesi (oblepiha) yağı (ağızdan)", "Bir randomize çalışmada kuru göz belirtilerini azalttı", "B", "Kan sulandırıcıyla dikkat"],
      ["UYARI: Göze sürme (kohl)", "Geleneksel sürmeler kurşun içerebilir", "D", "Kullanılmamalı"]
    ],
    lokman: [
      ["Keten tohumu", "Omega-3 kaynağı", "C", "Kanıt zayıf"],
      ["Papatya kompresi (kapağa, kapalı göze)", "Yatıştırıcı halk kullanımı", "D", "Alerji ve enfeksiyon riski; demleme sıvısı göze damlatılmaz"]
    ]
  }
},
"Akut glokom krizi (Göz tansiyonu)": {
  en: "Acute angle-closure glaucoma",
  mesh: "Glaucoma, Angle-Closure",
  ozet: "Acil göz hastalığıdır; göz içi basıncı ilaçlarla hızla düşürülür, ardından kesin tedavi olarak lazer iridotomi veya lens çıkarılması yapılır. Diğer göze de koruyucu lazer önerilir. Kronik açık açılı glokomda ise prostaglandin analogları ve lazer trabeküloplasti temel tedavidir.",
  ilac: [
    ["Asetazolamid", "Karbonik anhidraz inhibitörü", "Acil basınç düşürme (damar yolu veya ağızdan)", "H"],
    ["Timolol (damla)", "Beta bloker", "Acil tedavide ilk damlalardan", "H"],
    ["Apraklonidin / Brimonidin", "Alfa-2 agonist", "Ek basınç düşürücü", "H"],
    ["Pilokarpin (damla)", "Miyotik", "Basınç bir miktar düşünce açıyı açmak için", "H"],
    ["Prednizolon asetat (damla)", "Topikal kortikosteroid", "Göz içi iltihabını azaltmak için", "H"],
    ["Mannitol", "Hiperozmotik ajan (damar yolu)", "Dirençli yüksek basınçta", "H"],
    ["Lazer periferik iridotomi", "Lazer tedavisi", "Kesin tedavi; diğer göze koruyucu", "H"],
    ["Lens ekstraksiyonu", "Cerrahi", "Kesin tedavi alternatifi", "H"],
    ["Latanoprost", "Prostaglandin analoğu", "Kronik glokomda uzun dönem", "R"]
  ],
  yeni: [
    ["Erken şeffaf lens çıkarılması", "Onaylı", "Randomize çalışmada açı kapanmasında lazer iridotomiye göre daha iyi basınç kontrolü ve yaşam kalitesi."],
    ["Selektif lazer trabeküloplasti", "Onaylı", "Açık açılı glokomda randomize çalışmada damlaya eşdeğer veya üstün ilk basamak."],
    ["Netarsudil", "Onaylı", "Rho-kinaz inhibitörü; açık açılı glokomda yeni etki mekanizmalı damla."],
    ["Minimal invaziv glokom cerrahisi (MIGS)", "Onaylı", "Hafif-orta açık açılı glokomda daha güvenli cerrahi seçenekler."]
  ],
  tetkik: {
    kan: [
      ["k", "Asetazolamid sonrası düşebilir", "↓"],
      ["kreatinin", "Asetazolamid ve mannitol öncesi bakılır", "~"],
      ["glukoz", "Genelde normal; diyabet eşlik edebilir", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Yarık lamba", "Kornea ödemi, orta derecede genişlemiş sabit pupilla, sığ ön kamara"],
      ["Gonyoskopi", "Kapalı ön kamara açısı"],
      ["Ön segment OCT / UBM", "Dar açı, iris bombesi"]
    ],
    diger: [
      ["Tonometri", "Göz içi basıncı çok yüksek"],
      ["Belirtiler", "Ani göz ağrısı, kızarıklık, bulanık görme, ışık etrafında hale, bulantı"]
    ]
  },
  gorsel: ["acute angle closure glaucoma eye", "gonioscopy closed angle", "anterior segment OCT angle closure"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; saatler içinde görme kaybı olabilir", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Hemen göz acil servisine başvurun", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemlerle zaman kaybedilmemeli", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["UYARI: Antikolinerjik etkili bitkiler (banotu, tatula)", "Dar açılı gözde krizi tetikleyebilir", "D", "Zehirlidir; kullanılmamalı"]
    ]
  }
},
"Katarakt": {
  en: "Cataract",
  mesh: "Cataract",
  ozet: "Kataraktın tek etkili tedavisi bulanık lensin cerrahi olarak çıkarılıp yerine göz içi lens takılmasıdır (fakoemülsifikasyon). Kataraktı eriten veya geri döndüren onaylı bir damla yoktur. Erken dönemde gözlük düzeltmesi ve iyi aydınlatma yardımcıdır.",
  ilac: [
    ["Fakoemülsifikasyon + göz içi lens", "Cerrahi tedavi", "Görme günlük yaşamı etkilediğinde 1. basamak", "H"],
    ["Prednizolon / Deksametazon (damla)", "Topikal kortikosteroid", "Ameliyat sonrası iltihap kontrolü", "R"],
    ["Nepafenak / Ketorolak (damla)", "Topikal NSAİİ", "Ameliyat sonrası makula ödemi önleme", "R"],
    ["Moksifloksasin (damla)", "Florokinolon antibiyotik", "Ameliyat sonrası enfeksiyon önleme", "R"],
    ["Sefuroksim / Moksifloksasin (göz içi)", "Antibiyotik", "Ameliyat sırasında endoftalmi profilaksisi", "H"],
    ["Nd:YAG lazer kapsülotomi", "Lazer tedavisi", "Ameliyat sonrası arka kapsül bulanıklaşmasında", "H"],
    ["Gözlük, güneş gözlüğü, iyi aydınlatma", "Destekleyici", "Erken dönem", "OTC"]
  ],
  yeni: [
    ["Femtosaniye lazer destekli katarakt cerrahisi", "Onaylı", "Randomize çalışmalarda klasik fakoemülsifikasyona belirgin üstünlük gösterilmedi."],
    ["Işıkla ayarlanabilir göz içi lens", "Onaylı", "Ameliyattan sonra lens gücü ışıkla ince ayarlanabilir."],
    ["Odak derinliği artırılmış (EDOF) ve multifokal lensler", "Onaylı", "Gözlüğe bağımlılığı azaltır; hale ve parlama yan etkisi olabilir."],
    ["Lanosterol damla", "Deneysel", "Hayvan çalışmalarında lens bulanıklığını azalttı; insanda kanıt yok."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabet katarakt riskini artırır", "↑"],
      ["hba1c", "Ameliyat öncesi şeker kontrolü", "↑"],
      ["ca", "Hipokalsemi katarakta yol açabilir", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["Yarık lamba biyomikroskopi", "Lens bulanıklığı: nükleer, kortikal veya arka subkapsüler"],
      ["Optik biyometri", "Takılacak lens gücünün hesaplanması"],
      ["B-mod göz USG", "Yoğun katarakt arkasında retina değerlendirmesi"]
    ],
    diger: [
      ["Görme keskinliği", "Azalmış; kamaşma testi bozuk"],
      ["Kırmızı refle", "Bebekte doğumsal katarakt taraması"]
    ]
  },
  gorsel: ["cataract eye", "nuclear cataract slit lamp", "posterior subcapsular cataract"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hachimijiogan (Hachimi-jiō-gan)", "Japonya'da erken yaşa bağlı katarakt belirtilerinde geleneksel kullanım", "C", "Kataraktı geri döndürmez"]
    ],
    isvec: [
      ["Blåbär (yaban mersini)", "Antioksidan; göz sağlığı için geleneksel", "C", "Kataraktı tedavi etmez"],
      ["UV korumalı güneş gözlüğü", "Gözlemsel çalışmalarda UV ile katarakt ilişkisi", "C", ""]
    ],
    ortaAsya: [
      ["İbn Sina: 'nüzûl-i mâ' için iğneyle lens itme (couching)", "Tarihsel cerrahi yöntem", "D", "Körlüğe yol açabilir; günümüzde uygulanmamalı"],
      ["Sebze-meyveden zengin beslenme", "Gözlemsel çalışmalarda düşük katarakt riskiyle ilişkili", "C", ""]
    ],
    lokman: [
      ["UYARI: Göze limon, bal, idrar veya bitki suyu damlatmak", "Kornea hasarı ve enfeksiyon yapar", "D", "Uygulanmamalı"],
      ["Sigarayı bırakma", "Sigara katarakt riskini artırır", "C", ""]
    ]
  }
},
"Dış kulak iltihabı (Yüzücü kulağı)": {
  en: "Otitis externa",
  mesh: "Otitis Externa",
  ozet: "Dış kulak yolunun genellikle bakteriyel (Pseudomonas, stafilokok) iltihabıdır. Tedavi kulak yolunun temizlenmesi, antibiyotikli (gerekirse steroidli) kulak damlası ve ağrı kesicidir; Cochrane derlemesine göre topikal tedavi esastır, ağızdan antibiyotik çoğu olguda gerekmez. Diyabetli yaşlıda ağır ağrı ve kemik tutulumu (malign otit) acildir.",
  ilac: [
    ["Siprofloksasin ± deksametazon (kulak damlası)", "Florokinolon ± kortikosteroid", "1. basamak; zar delikse de güvenli", "R"],
    ["Ofloksasin (kulak damlası)", "Florokinolon", "1. basamak alternatif", "R"],
    ["Asetik asit (kulak damlası)", "Asitlendirici antiseptik", "Hafif olgu ve önleme; zar delikse kullanılmaz", "R"],
    ["Polimiksin B-neomisin-hidrokortizon", "Antibiyotik-steroid kombinasyonu", "Zar sağlamsa; neomisin alerjisi olabilir", "R"],
    ["Klotrimazol (kulak damlası)", "Azol antifungal", "Mantar kaynaklı (otomikoz)", "R"],
    ["Parasetamol / İbuprofen", "Analjezik", "Ağrı kontrolü", "OTC"],
    ["Kulak fitili (wick)", "Damlanın ilerlemesini sağlar", "Kulak yolu çok şişse", "H"],
    ["Siprofloksasin (ağızdan / damar yolu)", "Florokinolon", "Yayılım veya malign otitis eksterna", "H"]
  ],
  yeni: [
    ["Topikal tedavi önceliği", "Onaylı", "Cochrane derlemesi: komplike olmayan olguda damla yeterli, ağızdan antibiyotik gereksiz."],
    ["Finafloksasin kulak damlası", "Onaylı", "Asidik ortamda etkinliği artan florokinolon; FDA onaylı."],
    ["Yüzücülerde koruyucu asitlendirici damla", "Araştırma", "Tekrarı önlemede yaygın kullanılır; kanıt sınırlı."]
  ],
  tetkik: {
    kan: [
      ["Kan testi", "Komplike olmayan olguda gerekmez", "~"],
      ["glukoz", "Diyabetli veya tekrarlayan olguda kontrol", "↑"],
      ["sedim", "Malign otitte yüksek; tedavi izlemi", "↑"],
      ["crp", "Malign otitte yüksek", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Otoskopi", "Kızarık, ödemli dış kulak yolu, akıntı; kulak kepçesi çekilince ağrı"],
      ["Temporal kemik BT / MR", "Malign otitis eksternada kemik erozyonu, yumuşak doku yayılımı"]
    ],
    diger: [
      ["Kulak akıntısı kültürü", "Pseudomonas, S. aureus veya mantar"],
      ["Muayene", "Tragusa basınca ağrı"]
    ]
  },
  gorsel: ["otitis externa otoscopy", "otomycosis", "malignant otitis externa CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Jumihaidokuto", "Japonya'da kulak çevresi egzama ve irinli cilt iltihaplarında destek", "C", "Damla tedavisinin yerine geçmez"]
    ],
    isvec: [
      ["Yüzme sonrası kulağı kurulama", "Başı eğip suyu boşaltma, saç kurutma makinesini ılık ayarda uzaktan tutma", "C", ""],
      ["Ättiksyra (seyreltik sirke) karışımı", "Yüzücülerde koruyucu halk uygulaması", "C", "Zar delikse veya kulak tüpü varsa kullanılmaz"]
    ],
    ortaAsya: [
      ["İbn Sina: ılık yağ damlatma", "el-Kanun'da kulak ağrısında", "D", "Zar delik olabilir; kulağa yağ damlatmayın"],
      ["Ilık kuru kompres", "Ağrıyı hafifletir", "C", ""]
    ],
    lokman: [
      ["Sarımsak yağı", "Halk arasında kulak damlası", "D", "Tahriş ve yanık yapabilir; önerilmez"],
      ["Kulak çubuğu kullanmama", "Kulak yolu cildini korur", "C", ""]
    ]
  }
},
"Burun kanaması (Epistaksis)": {
  en: "Epistaxis",
  mesh: "Epistaxis",
  ozet: "Çoğu ön burun kanaması, öne eğilerek burnun yumuşak kısmına 10-15 dakika sürekli bası ile durur. Durmazsa vazokonstriktör sprey, kanayan damarın koterizasyonu veya tampon uygulanır. Arka kanamalarda hastane tedavisi, gerekirse damar bağlama veya embolizasyon gerekir; kan sulandırıcı kullanımı ve yüksek tansiyon değerlendirilmelidir.",
  ilac: [
    ["Oksimetazolin (burun spreyi)", "Damar daraltıcı", "Bası ile birlikte; ilk müdahale", "OTC"],
    ["Gümüş nitrat koterizasyonu", "Kimyasal koterizasyon", "Görülen kanama noktası", "H"],
    ["Traneksamik asit (topikal)", "Antifibrinolitik", "Seçilmiş olgularda; çalışma sonuçları çelişkili", "H"],
    ["Burun tamponu (ön/arka)", "Mekanik bası", "Durmayan kanama", "H"],
    ["Elektrokoterizasyon", "Koterizasyon", "Dirençli ya da arka kanama", "H"],
    ["Sfenopalatin arter ligasyonu / embolizasyon", "Girişimsel tedavi", "Tekrarlayan ağır arka kanama", "H"],
    ["Vazelin / antibiyotikli burun merhemi (mupirosin)", "Nemlendirici / antibiyotik", "Tekrarı önleme", "R"],
    ["Serum fizyolojik sprey / jel", "Nemlendirici", "Kuru havada önleme", "OTC"],
    ["Bevasizumab", "Anti-VEGF antikoru", "Kalıtsal hemorajik telanjiektazide (HHT)", "H"]
  ],
  yeni: [
    ["Erken endoskopik sfenopalatin arter ligasyonu", "Onaylı", "Dirençli arka kanamada uzun tamponlamaya göre daha kısa yatış."],
    ["HHT'de antianjiyojenik tedaviler (bevasizumab, pazopanib, talidomid)", "Araştırma", "Kanama sıklığını azaltan randomize ve gözlemsel çalışmalar var."],
    ["Topikal timolol (HHT)", "Araştırma", "Küçük çalışmalarda kanamayı azalttığı bildirildi."]
  ],
  tetkik: {
    kan: [
      ["hb", "Ağır veya tekrarlayan kanamada düşük", "↓"],
      ["plt", "Trombosit düşüklüğü nedeni olabilir", "↓"],
      ["inr", "Varfarin kullananlarda yüksek olabilir", "↑"],
      ["aPTT", "Pıhtılaşma bozukluğunda uzar", "↑"]
    ],
    idrar: [],
    goruntu: [
      ["Nazal endoskopi", "Kanama odağı, arka kaynak, tümör"],
      ["Görüntüleme", "Genellikle gerekmez; tek taraflı tekrarlayan kanamada BT/MR ile tümör araştırılır"]
    ],
    diger: [
      ["Tansiyon ölçümü", "Yüksek tansiyon kanamayı sürdürebilir"],
      ["İlaç öyküsü", "Kan sulandırıcı, aspirin, burun spreyleri"]
    ]
  },
  gorsel: ["Kiesselbach plexus", "anterior epistaxis", "nasal packing epistaxis"],
  derm: false,
  gelenek: {
    kampo: [
      ["Oren-gedokuto (Ōren-gedoku-tō)", "Japonya'da 'ısı' ile ilişkili burun kanamasında geleneksel kullanım", "C", "Bası uygulamasının yerine geçmez"]
    ],
    isvec: [
      ["Soğuk kompres (burun kökü, ense)", "Yaygın ev uygulaması", "C", "Bası ile birlikte uygulanmalı"],
      ["Kış aylarında oda nemlendirme", "Kuru havada mukozayı korur", "C", ""]
    ],
    ortaAsya: [
      ["İbn Sina: büzücü maddeler (nar kabuğu)", "el-Kanun'da kanama durdurucu", "D", "Buruna toz/bitki sokulmamalı"],
      ["UYARI: Başı geriye atmak", "Kan yutulur, kusma ve aspirasyon riski", "D", "Öne eğilin"]
    ],
    lokman: [
      ["Burun içine vazelin veya zeytinyağı ile nemlendirme", "Tekrarlayan kuru burun kanamasını azaltır", "C", ""],
      ["UYARI: Zencefil, sarımsak, ginkgo, zerdeçal takviyeleri", "Kanamayı artırabilir", "D", "Kan sulandırıcıyla birlikte kullanmayın"]
    ]
  }
},
"Fibromiyalji": {
  en: "Fibromyalgia",
  mesh: "Fibromyalgia",
  ozet: "Kılavuzlara (EULAR) göre ilk basamak hasta eğitimi ve düzenli aerobik/kuvvet egzersizidir; bilişsel davranışçı terapi, tai chi ve yoga yardımcıdır. İlaçlar (amitriptilin, duloksetin, pregabalin) seçilmiş hastalarda orta düzeyde yarar sağlar. Opioidlerden kaçınılmalıdır.",
  ilac: [
    ["Amitriptilin", "Trisiklik antidepresan", "Uyku bozukluğu belirginse 1. seçenek", "R"],
    ["Duloksetin", "SNRI antidepresan", "Ağrı ve depresyon birlikteliği", "R"],
    ["Milnasipran", "SNRI", "Ağrı kontrolü (bazı ülkelerde)", "R"],
    ["Pregabalin", "Gabapentinoid", "Ağrı ve uyku sorunu", "R"],
    ["Gabapentin", "Gabapentinoid", "Pregabaline alternatif", "R"],
    ["Siklobenzaprin", "Kas gevşetici", "Uyku ve ağrı; kısa süreli", "R"],
    ["Tramadol", "Zayıf opioid", "Dirençli olguda kısa süreli; bağımlılık riski", "R"],
    ["Parasetamol", "Analjezik", "Hafif ağrıda destek", "OTC"]
  ],
  yeni: [
    ["Dijital bilişsel davranışçı terapi uygulamaları", "Onaylı", "FDA tarafından fibromiyalji için onaylanan reçeteli dijital tedavi mevcut."],
    ["Tai chi", "Onaylı", "Randomize çalışmalarda aerobik egzersiz kadar veya daha fazla semptom iyileşmesi."],
    ["Düşük doz naltrekson", "Araştırma", "Randomize çalışmaların sonuçları çelişkili."],
    ["Transkraniyal manyetik / doğru akım uyarımı", "Araştırma", "Küçük çalışmalarda ağrıda kısa süreli azalma."]
  ],
  tetkik: {
    kan: [
      ["crp", "Normal; yüksekse başka hastalık düşünülür", "~"],
      ["sedim", "Normal", "~"],
      ["tsh", "Hipotiroidiyi dışlamak için", "~"],
      ["ck", "Normal; miyopatiyi dışlar", "~"],
      ["dvit", "Düşük olabilir", "↓"],
      ["ana", "Ayırıcı tanı için; genellikle negatif", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Fibromiyalji tanısında gerekmez; ayırıcı tanıda kullanılır"]
    ],
    diger: [
      ["ACR 2016 ölçütleri", "Yaygın ağrı indeksi + semptom şiddet ölçeği"],
      ["Uyku ve ruh hali değerlendirmesi", "Sıklıkla eşlik eder"]
    ]
  },
  gorsel: ["fibromyalgia tender points", "fibromyalgia widespread pain"],
  derm: false,
  gelenek: {
    kampo: [
      ["Yokukansan (Yokukan-san)", "Japonya'da küçük çalışmalarda ağrı ve uykuda iyileşme", "C", ""],
      ["Shakuyakukanzoto", "Kas gerginliği ve kramplarında", "C", "Meyan kökü: potasyum düşüklüğü, tansiyon artışı"]
    ],
    isvec: [
      ["Bastu (sauna) / ısı tedavisi", "Küçük çalışmalarda ağrıda azalma", "B", "Kalp hastalığında doktora danışın"],
      ["UYARI: Johannesört (sarı kantaron)", "Duloksetin, amitriptilin gibi antidepresanlarla serotonin sendromu riski", "D", "Birlikte kullanılmamalı"]
    ],
    ortaAsya: [
      ["Sıcak kum terapisi", "Özbek ve Türkmen geleneğinde kas-eklem ağrısında", "D", "Yanık ve sıcak çarpması riski"],
      ["Kımız", "Geleneksel kuvvetlendirici", "D", "Hafif alkol içerir"]
    ],
    lokman: [
      ["Kaplıca / balneoterapi", "Meta-analizlerde ağrıda kısa-orta dönem yarar", "B", "Kalp ve tansiyon hastalığında dikkat"],
      ["Zerdeçal", "İltihap karşıtı halk kullanımı", "C", "Kan sulandırıcıyla kanama riski"]
    ]
  }
},
"Donuk omuz (Adeziv kapsülit)": {
  en: "Adhesive capsulitis (frozen shoulder)",
  mesh: "Bursitis",
  ozet: "Kendini sınırlayan ama aylarca-yıllarca süren bir hastalıktır. Ağrılı evrede ağrı kesiciler ve eklem içi kortikosteroid enjeksiyonu, sertlik evresinde fizik tedavi ve germe egzersizleri temel tedavidir. Dirençli olgularda hidrodilatasyon, anestezi altında manipülasyon veya artroskopik kapsül gevşetme yapılır.",
  ilac: [
    ["İbuprofen / Naproksen", "NSAİİ", "Ağrılı evrede 1. basamak", "OTC"],
    ["Parasetamol", "Analjezik", "Hafif ağrı", "OTC"],
    ["Eklem içi kortikosteroid enjeksiyonu", "Kortikosteroid", "Erken evrede ağrı ve hareketi iyileştirir", "H"],
    ["Ağızdan kısa süreli kortikosteroid", "Kortikosteroid", "Kısa dönem yarar; diyabette dikkat", "R"],
    ["Fizik tedavi ve germe egzersizleri", "Rehabilitasyon", "Tüm evrelerde", "H"],
    ["Hidrodilatasyon", "Eklem kapsülünü sıvıyla genişletme", "Dirençli olgu", "H"],
    ["Anestezi altında manipülasyon / artroskopik kapsül gevşetme", "Cerrahi", "Aylarca yanıtsız olgu", "H"]
  ],
  yeni: [
    ["Erken eklem içi steroid + fizik tedavi", "Onaylı", "Meta-analizlerde erken dönemde ağrı ve hareketi en hızlı iyileştiren yaklaşım."],
    ["Hidrodilatasyon", "Araştırma", "Kısa dönemde ağrı ve hareket açıklığında yarar bildiriliyor."],
    ["Transarteriyel embolizasyon", "Araştırma", "Küçük çalışmalarda dirençli ağrıda azalma."],
    ["Kollajenaz enjeksiyonu", "Araştırma", "Erken faz çalışmalarda değerlendiriliyor."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Diyabet donuk omuz riskini artırır", "↑"],
      ["hba1c", "Diyabet taraması", "↑"],
      ["tsh", "Tiroid hastalığı eşlik edebilir", "~"],
      ["crp", "Genelde normal", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Omuz grafisi", "Genellikle normal; artroz ve kalsifik tendiniti dışlar"],
      ["MR / MR artrografi", "Kapsül ve korakohumeral bağ kalınlaşması, rotator aralıkta yağ silinmesi"],
      ["Omuz USG", "Korakohumeral bağ kalınlaşması, rotator manşet yırtığını ayırt eder"]
    ],
    diger: [
      ["Muayene", "Aktif ve pasif dış rotasyonda belirgin kısıtlılık"]
    ]
  },
  gorsel: ["adhesive capsulitis MRI", "frozen shoulder"],
  derm: false,
  gelenek: {
    kampo: [
      ["Nijutsuto (Nijutsu-tō)", "Japonya'da omuz-kol ağrısında ('elli yaş omzu') geleneksel kullanım", "C", "Meyan kökü içerir"],
      ["Kakkonto", "Omuz ve boyun tutulmasında", "C", "Efedra içerir: kalp hastalığı ve yüksek tansiyonda uygun değil"]
    ],
    isvec: [
      ["Bastu sonrası hareket egzersizi", "Isı germeyi kolaylaştırır", "C", ""],
      ["Ilık-soğuk uygulama", "Ağrıyı hafifletir", "C", ""]
    ],
    ortaAsya: [
      ["Sıcak kum uygulaması", "Orta Asya geleneğinde eklem sertliğinde", "D", "Yanık riski"],
      ["Mumiyo", "Halk arasında eklem ve kemik için", "C", "Saflığı ve içeriği değişken"]
    ],
    lokman: [
      ["Hacamat (kupa)", "Küçük çalışmalarda boyun-omuz ağrısında kısa süreli rahatlama", "C", "Steril koşul şart; kan sulandırıcı kullananlarda uygun değil"],
      ["Sarı kantaron yağı ile masaj", "Halk kullanımı", "D", "Güneşe duyarlılık yapabilir"]
    ]
  }
},
"Plantar fasiit (Topuk dikeni)": {
  en: "Plantar fasciitis",
  mesh: "Fasciitis, Plantar",
  ozet: "Çoğu hasta 6-12 ay içinde konservatif tedaviyle iyileşir. İlk basamak plantar fasya ve baldır germe egzersizleri, uygun ayakkabı ve tabanlık, kilo kontrolü ve kısa süreli ağrı kesicidir. Dirençli olguda şok dalga tedavisi (ESWT) ve enjeksiyonlar, çok nadiren cerrahi uygulanır.",
  ilac: [
    ["Germe egzersizleri (plantar fasya, baldır)", "Rehabilitasyon", "1. basamak", "OTC"],
    ["Topuk yastığı / tabanlık", "Ortez", "1. basamak", "OTC"],
    ["İbuprofen / Naproksen", "NSAİİ", "Kısa süreli ağrı kontrolü", "OTC"],
    ["Topikal NSAİİ (diklofenak jel)", "NSAİİ", "Yerel ağrı", "OTC"],
    ["Gece ateli", "Ortez", "Sabah ilk adım ağrısında", "OTC"],
    ["Kortikosteroid enjeksiyonu", "Kortikosteroid", "Kısa dönem yarar; fasya yırtılma riski", "H"],
    ["Ekstrakorporeal şok dalga tedavisi (ESWT)", "Fizik tedavi", "6 aydan uzun süren olgu", "H"],
    ["Plantar fasya gevşetme", "Cerrahi", "Tüm tedavilere yanıtsız nadir olgu", "H"]
  ],
  yeni: [
    ["ESWT", "Onaylı", "Meta-analizlerde dirençli plantar fasiitte ağrıyı azalttı."],
    ["Trombositten zengin plazma (PRP)", "Araştırma", "Bazı meta-analizlerde uzun dönemde steroid kadar veya daha iyi sonuç."],
    ["Botulinum toksini", "Araştırma", "Küçük randomize çalışmalarda ağrıda azalma."],
    ["Radyofrekans tedavisi", "Araştırma", "Dirençli olgularda değerlendiriliyor."]
  ],
  tetkik: {
    kan: [
      ["Kan testi", "Genellikle gerekmez", "~"],
      ["crp", "İki taraflı veya iltihaplı romatizma şüphesinde", "~"],
      ["urik", "Gut ayırıcı tanısında", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Ayak USG", "Plantar fasya kalınlaşması (4 mm üzeri), hipoekoik görünüm"],
      ["Ayak grafisi", "Topuk dikeni görülebilir; ağrının nedeni olmayabilir"],
      ["MR", "Kalkaneus stres kırığı ve sinir sıkışmasını ayırt eder"]
    ],
    diger: [
      ["Muayene", "Topuğun iç-alt kısmında bası ağrısı; sabah ilk adımda ağrı"]
    ]
  },
  gorsel: ["plantar fasciitis ultrasound", "calcaneal spur x-ray"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shakuyakukanzoto", "Kas gerginliği ve ağrısında", "C", "Meyan kökü: potasyum düşüklüğü, tansiyon artışı"]
    ],
    isvec: [
      ["Soğuk şişe ile ayak tabanı masajı", "Ağrıyı ve sabah sertliğini hafifletir", "C", ""],
      ["Bastu sonrası germe", "Kas ve fasya esnekliğini artırır", "D", ""]
    ],
    ortaAsya: [
      ["Sıcak kum veya tuz banyosu", "Orta Asya geleneğinde ayak ağrısında", "D", "Diyabetli ayakta yanık riski"]
    ],
    lokman: [
      ["Ilık tuzlu su ayak banyosu", "Halk uygulaması", "D", "Diyabette ısıya dikkat"],
      ["Kilo verme", "Fazla kilo topuk yükünü artırır", "C", ""]
    ]
  }
},
"Ankilozan spondilit": {
  en: "Ankylosing spondylitis (axial spondyloarthritis)",
  mesh: "Spondylitis, Ankylosing",
  ozet: "İlk basamak düzenli egzersiz, fizyoterapi ve tam doz NSAİİ tedavisidir. NSAİİ'ye yanıt yetersizse TNF inhibitörleri veya IL-17 inhibitörleri, bunlara yanıtsızlıkta JAK inhibitörleri kullanılır. Klasik DMARD'lar (sülfasalazin) yalnızca periferik eklem tutulumunda etkilidir.",
  ilac: [
    ["Naproksen / Etorikoksib / Diklofenak", "NSAİİ", "1. basamak", "R"],
    ["Adalimumab / Etanersept / İnfliksimab / Golimumab / Sertolizumab", "TNF inhibitörü", "NSAİİ yanıtsızlığında 2. basamak", "H"],
    ["Sekukinumab / İksekizumab", "IL-17A inhibitörü", "TNF inhibitörüne alternatif", "H"],
    ["Bimekizumab", "IL-17A/F inhibitörü", "Biyolojik tedavi seçeneği", "H"],
    ["Tofasitinib / Upadasitinib", "JAK inhibitörü", "Biyolojik tedaviye yanıtsızlıkta", "H"],
    ["Sülfasalazin", "Klasik DMARD", "Yalnızca periferik artritte", "R"],
    ["Eklem içi / lokal kortikosteroid", "Kortikosteroid", "Tek eklem veya entezit alevlenmesi", "H"],
    ["Fizyoterapi ve egzersiz", "Rehabilitasyon", "Tüm hastalarda temel", "H"]
  ],
  yeni: [
    ["Bimekizumab", "Onaylı", "IL-17A ve IL-17F'yi birlikte baskılar; faz 3 çalışmalarda aksiyel hastalıkta etkili."],
    ["Upadasitinib", "Onaylı", "Radyografik ve radyografik olmayan aksiyel spondiloartritte onaylı JAK inhibitörü."],
    ["Radyografik olmayan aksiyel spondiloartrit kavramı ve erken MR tanısı", "Onaylı", "Hastalığın röntgende iz bırakmadan önce tanınmasını sağlar."],
    ["IL-23 inhibitörleri", "Araştırma", "Aksiyel tutulumda çalışmalarda etkisiz bulundu; seçenek değildir."]
  ],
  tetkik: {
    kan: [
      ["HLA-B27", "Hastaların çoğunda pozitif", "+"],
      ["crp", "Aktif hastalıkta yükselir", "↑"],
      ["sedim", "Yükselebilir", "↑"],
      ["hb", "Kronik hastalık anemisi olabilir", "↓"],
      ["rf", "Negatif", "-"]
    ],
    idrar: [],
    goruntu: [
      ["Sakroiliak eklem grafisi", "Sakroiliit: eklem kenarında erozyon, skleroz, birleşme"],
      ["Sakroiliak MR (STIR)", "Kemik iliği ödemi; erken tanıda en duyarlı yöntem"],
      ["Omurga grafisi", "Sindesmofitler, kare omurlar, ileri evrede 'bambu kamışı' omurga"]
    ],
    diger: [
      ["Schober testi", "Bel öne eğilme hareketi kısıtlı"],
      ["BASDAI / ASDAS", "Hastalık aktivitesinin ölçülmesi"]
    ]
  },
  gorsel: ["bamboo spine x-ray", "sacroiliitis MRI", "ankylosing spondylitis syndesmophytes"],
  derm: false,
  gelenek: {
    kampo: [
      ["Keishikajutsubuto (Keishi-ka-jutsubu-tō)", "Japonya'da eklem ağrısı ve soğukla artan ağrıda", "C", "İşlenmiş kaplanboğan (bushi) içerir; yalnızca hekim önerisiyle"]
    ],
    isvec: [
      ["Bastu + düzenli egzersiz", "Isı sertliği azaltır, egzersiz hareketi korur", "C", ""],
      ["Kallbad (soğuk banyo)", "Halk uygulaması", "D", "Kalp hastalığında risklidir"]
    ],
    ortaAsya: [
      ["Çamur ve maden suyu tedavisi", "Orta Asya kaplıca geleneği; spa tedavisi küçük çalışmalarda yarar", "B", ""],
      ["Kımız", "Geleneksel kuvvetlendirici", "D", "Hafif alkol içerir; ilaçlarla dikkat"]
    ],
    lokman: [
      ["Kaplıca (balneoterapi)", "Randomize çalışmada egzersize ek yarar bildirildi", "B", ""],
      ["Zerdeçal", "İltihap karşıtı halk kullanımı", "C", "Kan sulandırıcıyla kanama riski"]
    ]
  }
},
"Kas krampları": {
  en: "Muscle cramp",
  mesh: "Muscle Cramp",
  ozet: "Çoğu kramp zararsızdır ve germe ile geçer. Tekrarlayan kramplarda sıvı-elektrolit eksiklikleri, ilaçlar (diüretikler, statinler), tiroid, böbrek ve karaciğer hastalıkları araştırılmalıdır. Cochrane derlemesine göre magnezyum yaşlılardaki gece kramplarında etkili görünmemektedir; kinin ciddi yan etkileri nedeniyle önerilmez.",
  ilac: [
    ["Germe ve masaj", "Fiziksel yöntem", "1. basamak; yatmadan önce baldır germe", "OTC"],
    ["Sıvı ve elektrolit (ORS)", "Elektrolit replasmanı", "Terleme, ishal veya sıcakta", "OTC"],
    ["Potasyum / Kalsiyum", "Mineral", "Yalnızca eksiklik gösterilmişse", "R"],
    ["Magnezyum", "Mineral", "Eksiklikte; gebelikte kanıt belirsiz", "OTC"],
    ["B kompleks vitamini", "Vitamin", "Eksiklikte veya diyaliz hastalarında", "OTC"],
    ["Gabapentin", "Gabapentinoid", "Dirençli olguda, uzman önerisiyle", "R"],
    ["Diltiazem", "Kalsiyum kanal blokeri", "Seçilmiş olguda; kanıt sınırlı", "R"],
    ["Kinin", "Antimalaryal", "Kramp için önerilmez: ciddi kan ve kalp ritmi yan etkileri", "R"]
  ],
  yeni: [
    ["Meksiletin", "Araştırma", "ALS hastalarında randomize çalışmada kramp sıklığını azalttı."],
    ["TRP kanal aktivatörleri (kapsaisin, zencefil içeren içecek)", "Araştırma", "Küçük çalışmalarda egzersize bağlı krampı kısalttı."],
    ["K2 vitamini", "Araştırma", "Yaşlılarda gece kramplarında tek randomize çalışmada olumlu sonuç; doğrulama gerekli."]
  ],
  tetkik: {
    kan: [
      ["k", "Düşük olabilir", "↓"],
      ["ca", "Düşük olabilir", "↓"],
      ["Magnezyum", "Düşük olabilir", "↓"],
      ["na", "Değişken", "~"],
      ["ck", "Sık kramp veya kas hastalığında yüksek", "↑"],
      ["kreatinin", "Böbrek yetmezliğini dışlamak için", "~"],
      ["tsh", "Hipotiroidi kramp yapabilir", "~"],
      ["glukoz", "Diyabet ve nöropati", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; tek taraflı baldır şişliğinde Doppler USG ile DVT dışlanır"]
    ],
    diger: [
      ["İlaç öyküsü", "Diüretik, statin, beta agonist kramp yapabilir"],
      ["EMG", "Sinir-kas hastalığı şüphesinde"]
    ]
  },
  gorsel: ["muscle cramp calf", "calf stretching exercise"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shakuyakukanzoto (Shakuyaku-kanzō-tō)", "Japonya'da kramp için reçeteli; siroz kramplarında randomize çalışma", "B", "Meyan kökü potasyumu düşürür, uzun süre kullanılmamalı"]
    ],
    isvec: [
      ["Bastu sonrası sıvı ve tuz alımı", "Terleme kaybını yerine koyar", "C", ""],
      ["Yatmadan önce baldır germe", "Küçük randomize çalışmada gece kramplarını azalttı", "B", ""]
    ],
    ortaAsya: [
      ["Ayran / katık", "Sıvı ve tuz kaynağı", "C", "Tuz kısıtlaması olanlarda dikkat"],
      ["Nar suyu", "Geleneksel kuvvetlendirici", "D", "Bazı ilaçlarla etkileşebilir"]
    ],
    lokman: [
      ["Turşu suyu", "Küçük bir çalışmada egzersiz krampını kısalttı", "B", "Yüksek tuz: tansiyon ve böbrek hastalığında uygun değil"],
      ["Muz, kuru kayısı (potasyum)", "Beslenmeyle potasyum", "C", "Böbrek hastalarında potasyum yükselebilir"]
    ]
  }
},
"Kırım-Kongo Kanamalı Ateşi (KKKA)": {
  en: "Crimean-Congo hemorrhagic fever",
  mesh: "Hemorrhagic Fever, Crimean",
  ozet: "Kene veya hasta kanı ile bulaşan, ölümcül olabilen viral bir hastalıktır; tedavinin temeli hastanede destek tedavisidir (sıvı, kan ürünleri, organ desteği). Ribavirin erken dönemde kullanılabilir ancak etkinliği tartışmalıdır. Sağlık çalışanları için temas izolasyonu ve kişisel koruyucu ekipman şarttır.",
  ilac: [
    ["Sıvı-elektrolit desteği", "Destek tedavisi", "Tüm hastalar, hastanede", "H"],
    ["Trombosit süspansiyonu / Taze donmuş plazma", "Kan ürünü", "Kanama veya ağır trombosit düşüklüğü", "H"],
    ["Eritrosit süspansiyonu", "Kan ürünü", "Ağır kanamada", "H"],
    ["Ribavirin", "Antiviral", "Erken dönemde; etkinliği tartışmalı", "H"],
    ["Parasetamol", "Antipiretik", "Ateş için; aspirin ve NSAİİ kullanılmaz", "H"],
    ["Proton pompa inhibitörü", "Mide koruyucu", "Mide-bağırsak kanaması önleme", "H"],
    ["Yoğun bakım desteği", "Organ desteği", "Ağır olgularda", "H"]
  ],
  yeni: [
    ["Favipiravir", "Deneysel", "Hayvan modellerinde etkili; insanda kanıt yetersiz."],
    ["GP38 hedefli monoklonal antikorlar", "Deneysel", "Hayvan çalışmalarında koruyucu bulundu."],
    ["Aşı adayları (mRNA, DNA aşıları)", "Araştırma", "Erken faz çalışmalarda değerlendiriliyor."],
    ["Hiperimmün plazma", "Araştırma", "Gözlemsel veriler var; randomize çalışma yok."]
  ],
  tetkik: {
    kan: [
      ["plt", "Belirgin düşük", "↓"],
      ["wbc", "Lökopeni", "↓"],
      ["ast", "Yüksek; AST genelde ALT'den yüksek", "↑"],
      ["alt", "Yüksek", "↑"],
      ["ldh", "Yüksek", "↑"],
      ["ck", "Yüksek", "↑"],
      ["inr", "Uzamış", "↑"],
      ["aPTT", "Uzamış", "↑"],
      ["Fibrinojen", "Düşük (DIC)", "↓"],
      ["ddimer", "Yüksek", "↑"]
    ],
    idrar: [
      ["i_eritrosit", "Hematüri olabilir", "+"],
      ["i_protein", "Proteinüri olabilir", "+"]
    ],
    goruntu: [
      ["Batın USG", "Karaciğer-dalak büyümesi, safra kesesi duvar ödemi"],
      ["Görüntüleme", "Tanıda gerekmez; kanama odağı için BT"]
    ],
    diger: [
      ["KKKA RT-PCR", "Kesin tanı; referans laboratuvarda"],
      ["Öykü", "Kene teması, hayvancılık, endemik bölge"]
    ]
  },
  gorsel: ["Hyalomma tick", "Crimean-Congo hemorrhagic fever virus", "ecchymosis hemorrhagic fever"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; hemen hastaneye başvurun", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Orta Asya'da da endemiktir; hasta kanı ve hayvan kanıyla temastan kaçının", "D", ""]
    ],
    lokman: [
      ["Keneyi doğru çıkarma", "Pensle deriye yakın tutup çekin; ezmeyin, yağ/kolonya/sigara uygulamayın", "C", "Sonra sağlık kuruluşuna başvurun"],
      ["UYARI: Sarımsak, zerdeçal, ginkgo takviyeleri", "Kanama riskini artırabilir", "D", "Kullanılmamalı"]
    ]
  }
},
"Bruselloz (Malta humması)": {
  en: "Brucellosis",
  mesh: "Brucellosis",
  ozet: "Çiğ süt ve süt ürünleri veya hayvan teması ile bulaşır. Tedavi en az iki antibiyotiğin uzun süre birlikte kullanılmasıdır; tek ilaçla nüks sıktır. Doksisiklin ile rifampisin veya bir aminoglikozit kombinasyonu standarttır; omurga, sinir sistemi ve kalp tutulumunda tedavi uzatılır ve genişletilir.",
  ilac: [
    ["Doksisiklin + Rifampisin", "Tetrasiklin + rifamisin", "1. basamak, erişkin", "R"],
    ["Doksisiklin + Streptomisin / Gentamisin", "Tetrasiklin + aminoglikozit", "1. basamak alternatif; nüks daha az", "H"],
    ["Trimetoprim-sülfametoksazol + Rifampisin", "Sülfonamid + rifamisin", "Çocuklar ve gebelikte", "R"],
    ["Siprofloksasin / Ofloksasin", "Florokinolon", "Alternatif kombinasyonlarda", "R"],
    ["Seftriakson", "3. kuşak sefalosporin", "Nörobrusellozda kombinasyon içinde", "H"],
    ["Üçlü kombinasyon", "Antibiyotik kombinasyonu", "Spondilit, endokardit, nörobruselloz", "H"]
  ],
  yeni: [
    ["Aminoglikozitli kombinasyonlar", "Onaylı", "Meta-analizlerde doksisiklin-rifampisine göre daha az nüks."],
    ["Kinolon içeren rejimler", "Araştırma", "Bazı meta-analizlerde nüks daha yüksek; ikinci seçenek."],
    ["PCR ile hızlı tanı", "Onaylı", "Kültürden daha hızlı; nüks izleminde değerlendiriliyor."],
    ["Hayvanların aşılanması ve süt pastörizasyonu", "Onaylı", "İnsan vakalarını azaltan en etkili halk sağlığı önlemi."]
  ],
  tetkik: {
    kan: [
      ["Rose Bengal / Standart tüp aglütinasyonu", "Pozitif; 1/160 ve üzeri anlamlı", "+"],
      ["Kan kültürü", "Brucella üreyebilir; uzun inkübasyon gerekir", "+"],
      ["wbc", "Normal veya düşük", "~"],
      ["lenfosit", "Görece yüksek olabilir", "↑"],
      ["crp", "Yükselir", "↑"],
      ["sedim", "Yükselir", "↑"],
      ["alt", "Hafif yükselebilir", "↑"],
      ["hb", "Anemi olabilir", "↓"]
    ],
    idrar: [],
    goruntu: [
      ["Lomber MR", "Spondilodiskit (özellikle bel bölgesi)"],
      ["Sakroiliak grafi / MR", "Sakroiliit"],
      ["Batın USG", "Karaciğer-dalak büyümesi"]
    ],
    diger: [
      ["Coombs'lu aglütinasyon", "Kronik olguda pozitif olabilir"],
      ["Öykü", "Çiğ süt, taze peynir, hayvancılık"]
    ]
  },
  gorsel: ["brucellar spondylodiscitis MRI", "Brucella melitensis Gram stain"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hochuekkito (Hochū-ekki-tō)", "İyileşme döneminde halsizlikte destek", "C", "Antibiyotiğin yerine geçmez"]
    ],
    isvec: [
      ["Pastörize süt ürünleri", "İskandinavya'da hayvan sağlığı programlarıyla hastalık çok nadirdir", "C", ""]
    ],
    ortaAsya: [
      ["UYARI: Çiğ kımız, şubat ve çiğ süt", "Orta Asya'da bruselloz bulaştırabilir", "D", "Pastörize veya kaynatılmış tüketin"],
      ["Kaynatılmış süt", "Bulaşı önler", "C", ""]
    ],
    lokman: [
      ["UYARI: Taze (salamura edilmemiş) köy peyniri", "Bruselloz bulaşının sık kaynağı", "C", "Tüketmeyin"],
      ["Ihlamur, bal", "İyileşme döneminde destek", "D", "Tedavinin yerine geçmez"]
    ]
  }
},
"Suçiçeği": {
  en: "Chickenpox (varicella)",
  mesh: "Chickenpox",
  ozet: "Sağlıklı çocukta genellikle kendiliğinden geçer; ateş için parasetamol, kaşıntı için kalamin ve antihistaminik yeterlidir. Ergen, erişkin, gebe ve bağışıklığı baskılanmış kişilerde erken asiklovir önerilir. Aspirin Reye sendromu riski nedeniyle kullanılmaz; korunmada iki doz aşı etkilidir.",
  ilac: [
    ["Parasetamol", "Antipiretik", "Ateş için tercih; aspirin kullanılmaz", "OTC"],
    ["Kalamin losyonu", "Yatıştırıcı losyon", "Kaşıntı", "OTC"],
    ["Setirizin / Difenhidramin", "Antihistaminik", "Kaşıntı", "OTC"],
    ["Asiklovir", "Antiviral", "Ergen, erişkin, risk grubu; döküntünün ilk günlerinde", "R"],
    ["Valasiklovir", "Antiviral", "Erişkinde asiklovire alternatif", "R"],
    ["Asiklovir (damar yolu)", "Antiviral", "Bağışıklığı baskılanmış veya komplike olgu", "H"],
    ["Varisella zoster immünglobulini", "Pasif bağışıklama", "Temas eden gebe, yenidoğan, bağışıklığı baskılanmış", "H"]
  ],
  yeni: [
    ["İki doz varisella aşısı", "Onaylı", "Hastalığı ve ağır seyri büyük ölçüde önler."],
    ["Temas sonrası aşılama", "Onaylı", "Temastan sonraki ilk günlerde yapılan aşı hastalığı önleyebilir veya hafifletir."],
    ["Amenamevir", "Onaylı", "Japonya'da zona için onaylı helikaz-primaz inhibitörü; suçiçeğinde kullanımı araştırılıyor."]
  ],
  tetkik: {
    kan: [
      ["Kan testi", "Tipik olguda gerekmez", "~"],
      ["alt", "Hafif yükselebilir", "↑"],
      ["VZV IgG", "Bağışıklık durumunu gösterir (gebe, sağlık çalışanı)", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Akciğer grafisi", "Varisella pnömonisinde yaygın nodüler infiltrasyon (erişkinde)"],
      ["Görüntüleme", "Komplikasyonsuz olguda gerekmez"]
    ],
    diger: [
      ["VZV PCR (kabarcık sıvısı)", "Kesin tanı"],
      ["Klinik", "Farklı evrelerde (leke, kabarcık, kabuk) aynı anda döküntü"]
    ]
  },
  gorsel: ["chickenpox rash", "varicella vesicles", "varicella pneumonia x-ray"],
  derm: true,
  gelenek: {
    kampo: [
      ["Suçiçeğine özgü yerleşik formül yok", "Çocuklarda bitkisel karışımlar yalnızca doktor onayıyla", "D", ""]
    ],
    isvec: [
      ["Havrebad (yulaf banyosu)", "Kaşıntıyı yatıştırır", "C", ""],
      ["Tırnakları kısa tutma, pamuklu giysi", "Kaşımaya bağlı enfeksiyonu azaltır", "C", ""]
    ],
    ortaAsya: [
      ["Ilık suyla yıkanma", "Cilt hijyeni", "C", ""],
      ["UYARI: Döküntüye kül, toprak, hamur sürmek", "Bakteriyel enfeksiyon riski", "D", "Uygulanmamalı"]
    ],
    lokman: [
      ["Karbonatlı ılık banyo", "Kaşıntıyı hafifletir", "C", ""],
      ["Ihlamur, bol sıvı", "Ateşte sıvı desteği", "D", ""],
      ["UYARI: Aspirin ve söğüt kabuğu (salisilat)", "Reye sendromu riski", "D", "Çocuklarda kullanılmamalı"]
    ]
  }
},
"Kızamık": {
  en: "Measles",
  mesh: "Measles",
  ozet: "Özgül antiviral tedavisi yoktur; destek tedavisi (sıvı, ateş kontrolü, beslenme) ve komplikasyonların tedavisi uygulanır. Dünya Sağlık Örgütü tüm çocuklara A vitamini önerir; Cochrane derlemesine göre ölüm ve komplikasyonları azaltır. Korunmada iki doz KKK (MMR) aşısı en etkili yoldur.",
  ilac: [
    ["A vitamini", "Vitamin", "Tüm kızamıklı çocuklarda (DSÖ önerisi)", "H"],
    ["Parasetamol", "Antipiretik", "Ateş ve ağrı", "OTC"],
    ["Oral rehidratasyon sıvısı", "Sıvı-elektrolit", "İshal ve sıvı kaybı", "OTC"],
    ["Antibiyotik (ör. amoksisilin)", "Antibiyotik", "Yalnızca bakteriyel pnömoni veya orta kulak iltihabında", "R"],
    ["KKK (MMR) aşısı", "Canlı aşı", "Temastan sonraki 72 saat içinde koruma", "H"],
    ["İmmünglobulin", "Pasif bağışıklama", "Temas eden bebek, gebe, bağışıklığı baskılanmış", "H"],
    ["Ribavirin", "Antiviral", "Ağır olguda; kanıt sınırlı", "H"]
  ],
  yeni: [
    ["A vitamini tedavisi", "Onaylı", "DSÖ önerir; ağır komplikasyon ve ölümü azaltır."],
    ["Temas sonrası aşı / immünglobulin", "Onaylı", "Uygun sürede verilirse hastalığı önleyebilir veya hafifletir."],
    ["Ribavirin", "Araştırma", "Ağır olgularda olgu serileri; kontrollü kanıt yok."],
    ["Füzyon inhibitörü peptitler ve yeni antiviraller", "Deneysel", "Hayvan çalışmalarında koruyucu bulundu."]
  ],
  tetkik: {
    kan: [
      ["Kızamık IgM", "Pozitif (döküntüden birkaç gün sonra)", "+"],
      ["wbc", "Lökopeni", "↓"],
      ["lenfosit", "Düşük", "↓"],
      ["plt", "Düşebilir", "↓"],
      ["alt", "Yükselebilir", "↑"],
      ["A vitamini düzeyi", "Ağır olguda düşük", "↓"]
    ],
    idrar: [
      ["Kızamık RNA (idrar PCR)", "Pozitif olabilir", "+"]
    ],
    goruntu: [
      ["Akciğer grafisi", "Pnömonide interstisyel veya yamalı infiltrasyon"]
    ],
    diger: [
      ["Boğaz / burun sürüntüsü RT-PCR", "Kesin tanı"],
      ["Koplik lekeleri", "Yanak içinde beyaz noktalar; döküntüden önce"]
    ]
  },
  gorsel: ["measles rash", "Koplik spots", "measles giant cell pneumonia"],
  derm: true,
  gelenek: {
    kampo: [
      ["Kızamığa özgü yerleşik formül yok", "Bildirimi zorunlu bulaşıcı hastalık; doktor izlemi gerekir", "D", ""]
    ],
    isvec: [
      ["Loş oda, göz temizliği", "Işık hassasiyetinde rahatlık sağlar", "C", ""]
    ],
    ortaAsya: [
      ["'Kızamığa kırmızı örtü' geleneği", "Tedavi değeri yoktur", "D", "Aşı ve doktor kontrolünün yerine geçmez"]
    ],
    lokman: [
      ["Bol sıvı, ıhlamur", "Ateşte sıvı desteği", "D", ""],
      ["Aşı", "Hastalıktan korunmanın tek etkili yolu", "A", ""]
    ]
  }
},
"Kabakulak": {
  en: "Mumps",
  mesh: "Mumps",
  ozet: "Özgül tedavisi yoktur; ağrı kesici, ateş düşürücü, sıvı, yumuşak gıdalar ve şişliğe soğuk veya ılık kompres yeterlidir. Orşitte (testis iltihabı) yatak istirahati, skrotal destek ve soğuk uygulama önerilir. Menenjit ve pankreatit gibi komplikasyonlarda hastane izlemi gerekir; korunma KKK aşısı ile olur.",
  ilac: [
    ["Parasetamol", "Analjezik-antipiretik", "Ağrı ve ateş", "OTC"],
    ["İbuprofen", "NSAİİ", "Ağrı ve orşit", "OTC"],
    ["Soğuk/ılık kompres, yumuşak gıda", "Destekleyici", "Tükürük bezi ağrısı", "OTC"],
    ["Skrotal destek + soğuk uygulama", "Destekleyici", "Orşitte", "OTC"],
    ["Kortikosteroid", "Kortikosteroid", "Ağır orşitte; kanıt sınırlı", "H"],
    ["Sıvı ve destek tedavisi", "Destek", "Menenjit veya pankreatitte hastanede", "H"]
  ],
  yeni: [
    ["Salgınlarda 3. doz KKK aşısı", "Onaylı", "Salgın dönemlerinde risk gruplarında öneriliyor."],
    ["İnterferon alfa", "Araştırma", "Orşitte küçük çalışmalarda testis atrofisini azalttığı bildirildi."],
    ["Özgül antiviral", "Araştırma", "Henüz onaylı antiviral yok."]
  ],
  tetkik: {
    kan: [
      ["amilaz", "Tükürük bezi tutulumunda yüksek", "↑"],
      ["lipaz", "Pankreatitte yüksek", "↑"],
      ["Kabakulak IgM", "Pozitif", "+"],
      ["wbc", "Genelde normal", "~"]
    ],
    idrar: [
      ["Kabakulak RNA (idrar PCR)", "Pozitif olabilir", "+"]
    ],
    goruntu: [
      ["Parotis USG", "Bez büyümesi, heterojen yapı; taş ve apseyi ayırt eder"],
      ["Skrotal Doppler USG", "Orşitte artmış kanlanma; testis torsiyonunu dışlar"]
    ],
    diger: [
      ["Yanak içi sürüntü RT-PCR", "Kesin tanı"],
      ["BOS incelemesi", "Menenjit şüphesinde"]
    ]
  },
  gorsel: ["mumps parotitis", "parotitis ultrasound"],
  derm: false,
  gelenek: {
    kampo: [
      ["Shosaikotokakikyosekko (Shōsaiko-tō-ka-kikyō-sekkō)", "Japonya'da bademcik ve boğaz-boyun şişliğinde kullanılır", "C", "Meyan kökü içerir"]
    ],
    isvec: [
      ["Soğuk kompres", "Şişlik ve ağrıyı azaltır", "C", ""]
    ],
    ortaAsya: [
      ["'Kabakulak yazma' / mavi boya sürme geleneği", "Tedavi değeri yoktur", "D", "Doktor kontrolünün yerine geçmez"]
    ],
    lokman: [
      ["Ekşi yiyeceklerden kaçınma", "Tükürük salgısını artırıp ağrıyı yükseltir", "C", ""],
      ["Ihlamur, ılık çorba", "Sıvı ve kolay yutulan beslenme", "D", ""]
    ]
  }
},
"Sepsis (Kan zehirlenmesi)": {
  en: "Sepsis and septic shock",
  mesh: "Sepsis",
  ozet: "Yaşamı tehdit eden acil bir durumdur. Sepsis kılavuzlarına göre ilk saatte kan kültürü alınıp geniş spektrumlu antibiyotik başlanır, kristaloid sıvı verilir ve tansiyon düşüklüğünde norepinefrin kullanılır. Enfeksiyon kaynağının kontrolü (apse boşaltma, kateter çıkarma) ve yoğun bakım desteği gereklidir.",
  ilac: [
    ["Piperasilin-tazobaktam", "Beta-laktam/beta-laktamaz inhibitörü", "Ampirik geniş spektrum, ilk saat", "H"],
    ["Meropenem", "Karbapenem", "Dirençli bakteri riski", "H"],
    ["Seftriakson", "3. kuşak sefalosporin", "Toplum kökenli sepsis", "H"],
    ["Vankomisin", "Glikopeptid", "MRSA riski", "H"],
    ["Dengeli kristaloid (Ringer laktat)", "Sıvı tedavisi", "İlk saatlerde sıvı resüsitasyonu", "H"],
    ["Norepinefrin", "Vazopresör", "Septik şokta 1. seçenek", "H"],
    ["Vazopressin", "Vazopresör", "Norepinefrine ek", "H"],
    ["Hidrokortizon", "Kortikosteroid", "Vazopresöre dirençli şok", "H"],
    ["Dobutamin", "İnotrop", "Kalp işlev bozukluğunda", "H"]
  ],
  yeni: [
    ["Dengeli kristaloidler", "Onaylı", "Büyük randomize çalışmalarda serum fizyolojiğe göre böbrek sorunlarında azalma eğilimi."],
    ["Hidrokortizon + fludrokortizon", "Araştırma", "Septik şokta bir randomize çalışmada ölümü azalttı; kılavuzlarda tartışmalı."],
    ["Prokalsitonin rehberliğinde antibiyotik süresi", "Onaylı", "Antibiyotik kullanımını güvenli biçimde kısaltır."],
    ["Uzatılmış infüzyon beta-laktam", "Araştırma", "Meta-analizlerde sağkalım yararı bildirildi."],
    ["Yüksek doz C vitamini", "Araştırma", "Büyük randomize çalışmada yarar yok, zarar sinyali görüldü; önerilmez."]
  ],
  tetkik: {
    kan: [
      ["laktat", "Yüksek; doku perfüzyon bozukluğu", "↑"],
      ["wbc", "Yüksek veya çok düşük", "~"],
      ["prokalsitonin", "Bakteriyel enfeksiyonda yüksek", "↑"],
      ["crp", "Yüksek", "↑"],
      ["plt", "Düşebilir", "↓"],
      ["kreatinin", "Böbrek hasarında yüksek", "↑"],
      ["bilirubin", "Karaciğer işlev bozukluğunda yüksek", "↑"],
      ["inr", "Pıhtılaşma bozukluğunda uzar", "↑"],
      ["Kan kültürü (2 set)", "Etken bakteri üreyebilir", "+"]
    ],
    idrar: [
      ["i_lokosit", "İdrar kaynaklı sepsiste pozitif", "+"],
      ["i_nitrit", "İdrar kaynaklı sepsiste pozitif olabilir", "+"],
      ["i_kultur", "Etkeni gösterebilir", "+"]
    ],
    goruntu: [
      ["Akciğer grafisi", "Pnömoni odağı"],
      ["Batın USG / BT", "Apse, kolanjit, idrar yolu tıkanıklığı, karın içi odak"]
    ],
    diger: [
      ["SOFA skoru", "2 puan ve üzeri artış organ işlev bozukluğunu gösterir"],
      ["qSOFA", "Hızlı nefes, bilinç değişikliği, düşük sistolik tansiyon"]
    ]
  },
  gorsel: ["septic shock", "blood culture bottles", "septic emboli"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; her saat gecikme ölüm riskini artırır", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Hemen 112; geleneksel yöntem uygulanmamalı", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Yalnızca iyileşme döneminde dengeli ve proteinden zengin beslenme", "D", ""]
    ]
  }
},
"Sıcak çarpması / Sıcak bitkinliği": {
  en: "Heat stroke and heat exhaustion",
  mesh: "Heat Stroke",
  ozet: "Sıcak bitkinliğinde serin ortam, dinlenme ve ağızdan tuzlu sıvı yeterlidir. Sıcak çarpması (bilinç bozukluğu + yüksek vücut ısısı) acildir: en etkili tedavi soğuk suya daldırma ile hızlı soğutmadır ('önce soğut, sonra taşı'). Ateş düşürücüler etkisizdir; organ hasarı için hastane izlemi gerekir.",
  ilac: [
    ["Soğuk suya daldırma / hızlı soğutma", "Fiziksel tedavi", "Sıcak çarpmasında 1. basamak", "H"],
    ["Oral rehidratasyon sıvısı", "Sıvı-elektrolit", "Sıcak bitkinliğinde", "OTC"],
    ["İzotonik sıvı (damar yolu)", "Sıvı tedavisi", "Sıvı kaybı ve şok", "H"],
    ["Benzodiazepin (midazolam, diazepam)", "Sedatif", "Titreme ve nöbet kontrolü", "H"],
    ["Parasetamol / NSAİİ", "Antipiretik", "Sıcak çarpmasında etkisiz; önerilmez", "OTC"]
  ],
  yeni: [
    ["'Önce soğut, sonra taşı' yaklaşımı", "Onaylı", "Olay yerinde soğuk suya daldırma sağkalımı en çok artıran uygulama."],
    ["Dantrolen", "Araştırma", "Sıcak çarpmasında yararı gösterilmedi; rutin önerilmez."],
    ["Sıcak hava sağlık eylem planları ve erken uyarı", "Onaylı", "Sıcak dalgalarında ölümleri azaltan halk sağlığı önlemi."]
  ],
  tetkik: {
    kan: [
      ["ck", "Kas yıkımında belirgin yüksek", "↑"],
      ["kreatinin", "Böbrek hasarında yüksek", "↑"],
      ["ast", "Karaciğer hasarında yüksek", "↑"],
      ["alt", "Yüksek", "↑"],
      ["na", "Düşük veya yüksek olabilir", "~"],
      ["k", "Yüksek veya düşük olabilir", "~"],
      ["glukoz", "Düşük olabilir", "↓"],
      ["plt", "DIC gelişirse düşük", "↓"],
      ["inr", "Uzayabilir", "↑"],
      ["laktat", "Yüksek", "↑"]
    ],
    idrar: [
      ["i_eritrosit", "Çubukta kan pozitif (miyoglobin); mikroskopide eritrosit az", "+"],
      ["i_dansite", "Konsantre idrar", "↑"]
    ],
    goruntu: [
      ["Beyin BT", "Bilinç bozukluğunun diğer nedenlerini dışlamak için"]
    ],
    diger: [
      ["Rektal ısı", "40 °C ve üzeri + bilinç bozukluğu = sıcak çarpması"],
      ["EKG", "Ritim bozukluğu ve elektrolit etkisi"]
    ]
  },
  gorsel: ["cold water immersion heat stroke", "heat stroke"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Sıcak çarpmasında geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["Goreisan (Gorei-san)", "Japonya'da hafif sıcak bitkinliğinde sıvı dengesi için kullanılır", "C", "Bilinç bozukluğunda kullanılmaz"]
    ],
    isvec: [
      ["Sıcak dalgasında serin oda, sıvı, gün ortası dinlenme", "İsveç halk sağlığı önerileri", "C", ""]
    ],
    ortaAsya: [
      ["Ayran / katık", "Sıcak bitkinliğinde tuz ve sıvı kaynağı", "C", "Bilinci bulanık kişiye ağızdan bir şey verilmez"]
    ],
    lokman: [
      ["Gölgede dinlenme, ıslak bezle serinleme", "Sıcak bitkinliğinde ilk yardım", "C", ""],
      ["Acil tıbbi durum", "Sıcak çarpmasında 112 ve hızlı soğutma", "D", ""]
    ]
  }
},
"Dehidrasyon (Sıvı kaybı)": {
  en: "Dehydration",
  mesh: "Dehydration",
  ozet: "Hafif-orta sıvı kaybında en etkili tedavi Dünya Sağlık Örgütü düşük ozmolar oral rehidratasyon sıvısıdır (ORS); çocukta kusma varsa az az ve sık verilir. Ağır dehidrasyon, bilinç bozukluğu veya ağızdan alamama durumunda damar yolundan sıvı gerekir. Altta yatan neden (ishal, kusma, ateş, sıcak, diyabet) tedavi edilmelidir.",
  ilac: [
    ["Oral rehidratasyon sıvısı (düşük ozmolar ORS)", "Sıvı-elektrolit", "1. basamak, hafif-orta dehidrasyon", "OTC"],
    ["Çinko", "Mineral", "Çocuk ishalinde ORS'ye ek (DSÖ önerisi)", "OTC"],
    ["Seyreltik meyve suyu ve sevdiği sıvılar", "Sıvı", "Çok hafif dehidrasyonlu çocuk", "OTC"],
    ["Ondansetron", "Antiemetik (5-HT3 antagonisti)", "Kusan çocukta ORS'ye uyumu artırır", "R"],
    ["Burun-mide sondası ile ORS", "Sıvı tedavisi", "Ağızdan içemeyen çocuk", "H"],
    ["İzotonik sıvı (serum fizyolojik, Ringer laktat)", "Damar yolu sıvısı", "Ağır dehidrasyon veya şok", "H"]
  ],
  yeni: [
    ["Ondansetron + ORS", "Onaylı", "Randomize çalışmalarda damar yolu ihtiyacını ve hastaneye yatışı azalttı."],
    ["Seyreltik elma suyu (hafif olgu)", "Araştırma", "Randomize çalışmada hafif dehidrasyonlu çocuklarda ORS'ye benzer sonuç."],
    ["Pirinç bazlı ORS", "Onaylı", "Koleralı hastalarda dışkı miktarını azaltır."],
    ["Yatak başı USG ile sıvı değerlendirmesi", "Araştırma", "Alt ana toplardamar çapının ölçümü değerlendiriliyor."]
  ],
  tetkik: {
    kan: [
      ["na", "Düşük veya yüksek olabilir", "~"],
      ["k", "Değişken; ishalde düşük olabilir", "~"],
      ["ure", "Yüksek", "↑"],
      ["kreatinin", "Yükselebilir", "↑"],
      ["glukoz", "Diyabet ayrımı için", "~"],
      ["Bikarbonat", "İshalde düşük", "↓"]
    ],
    idrar: [
      ["i_dansite", "Yüksek (konsantre idrar)", "↑"],
      ["i_keton", "Açlık ve kusmada pozitif", "+"]
    ],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; yatak başı USG'de alt ana toplardamar küçük ve çöken"]
    ],
    diger: [
      ["Kilo kaybı", "Kaybedilen kilo sıvı kaybının en iyi göstergesi"],
      ["Muayene", "Kapiller dolum gecikmesi, deri turgoru azalması, ağız kuruluğu"]
    ]
  },
  gorsel: ["dehydration skin turgor", "inferior vena cava ultrasound collapse"],
  derm: false,
  gelenek: {
    kampo: [
      ["Goreisan (Gorei-san)", "Japonya'da çocuk kusması ve sıvı dengesizliğinde kullanılır", "C", "Ağır dehidrasyonda kullanılmaz"]
    ],
    isvec: [
      ["Blåbärssoppa (yaban mersini çorbası)", "İshalde geleneksel sıvı kaynağı", "D", "ORS'nin yerine geçmez"]
    ],
    ortaAsya: [
      ["Ayran / katık", "Tuz ve sıvı kaynağı", "C", ""],
      ["UYARI: Kımız", "Hafif alkol içerir", "D", "Çocukta ve dehidrasyonda kullanılmaz"]
    ],
    lokman: [
      ["Evde ORS (DSÖ tarifi: temiz su, tuz, şeker)", "Hazır ORS yoksa", "B", "Ölçüler doğru olmalı; fazla tuz zararlıdır"],
      ["Pirinç lapası, yoğurt", "İshalde kolay sindirilen besin", "C", ""]
    ]
  }
},
"Hipoglisemi (Kan şekeri düşmesi)": {
  en: "Hypoglycemia",
  mesh: "Hypoglycemia",
  ozet: "Bilinç açıksa hızlı emilen şeker (glukoz tableti, şekerli içecek) verilir ve kısa süre sonra şeker yeniden ölçülür; ardından kompleks karbonhidrat alınır. Bilinç kapalıysa ağızdan bir şey verilmez; glukagon (enjeksiyon veya burun) uygulanır ya da hastanede damar yolundan dekstroz verilir. Tekrarlayan hipoglisemide ilaç dozları ve nedenleri gözden geçirilmelidir.",
  ilac: [
    ["Glukoz tableti / jel, şekerli içecek", "Hızlı emilen karbonhidrat", "Bilinç açık hastada 1. basamak", "OTC"],
    ["Glukagon (enjeksiyon)", "Glukagon", "Bilinç kapalı veya yutamayan hasta", "R"],
    ["Nazal glukagon", "Glukagon", "Enjeksiyona alternatif, kolay uygulama", "R"],
    ["Dasiglukagon", "Glukagon analoğu", "Hazır kalem ile ağır hipoglisemi", "R"],
    ["Dekstroz (damar yolu)", "Glukoz çözeltisi", "Hastanede ağır hipoglisemi", "H"],
    ["Oktreotid", "Somatostatin analoğu", "Sülfonilüre ilişkili inatçı hipoglisemi", "H"],
    ["Diazoksit", "İnsülin salgısını baskılayıcı", "İnsülinoma veya hiperinsülinizm", "H"]
  ],
  yeni: [
    ["Nazal glukagon ve dasiglukagon", "Onaylı", "Hazırlık gerektirmeyen kurtarıcı glukagon formları."],
    ["Sürekli glukoz izlemi + otomatik insülin (kapalı döngü)", "Onaylı", "Randomize çalışmalarda hipoglisemi süresini azalttı."],
    ["Haftalık bazal insülinler", "Araştırma", "Tip 1 diyabette hipoglisemi sıklığı daha yüksek bulundu; dikkatle değerlendiriliyor."]
  ],
  tetkik: {
    kan: [
      ["glukoz", "Düşük", "↓"],
      ["C-peptid", "Dışarıdan insülinde düşük, insülinomada yüksek", "~"],
      ["İnsülin", "Hiperinsülinizmde uygunsuz yüksek", "~"],
      ["kortizol", "Böbreküstü yetmezliğinde düşük", "~"],
      ["kreatinin", "Böbrek yetmezliği hipoglisemi riskini artırır", "~"],
      ["hba1c", "Diyabet kontrolü", "~"]
    ],
    idrar: [
      ["i_keton", "Açlık hipoglisemisinde pozitif olabilir", "~"]
    ],
    goruntu: [
      ["Görüntüleme", "Genellikle gerekmez; insülinoma şüphesinde pankreas BT/MR ve endoskopik USG"]
    ],
    diger: [
      ["Whipple triadı", "Belirtiler + düşük şeker + şeker verilince düzelme"],
      ["72 saatlik açlık testi", "İnsülinoma araştırmasında"]
    ]
  },
  gorsel: ["insulinoma CT", "continuous glucose monitor"],
  derm: false,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum (ağır hipoglisemi)", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["UYARI: Ninjin (ginseng) içeren formüller", "Kan şekerini düşürebilir", "D", "Diyabet ilaçlarıyla hipoglisemi riski"]
    ],
    isvec: [
      ["Bilinç kapalıysa ağızdan bir şey verilmez", "Yan yatırın, 112'yi arayın", "C", ""]
    ],
    ortaAsya: [
      ["UYARI: Kudret narı ve pelin", "Halk arasında şeker düşürücü", "D", "Diyabet ilaçlarıyla ciddi hipoglisemi riski"]
    ],
    lokman: [
      ["Bal veya şekerli içecek", "Bilinç açıksa hızlı şeker kaynağı", "C", "Bir yaş altı bebeğe bal verilmez"],
      ["UYARI: Tarçın, çemen otu takviyeleri", "Kan şekerini düşürebilir", "D", "İnsülin ve diyabet ilaçlarıyla dikkat"]
    ]
  }
},
"Anafilaksi (Ağır alerjik reaksiyon)": {
  en: "Anaphylaxis",
  mesh: "Anaphylaxis",
  ozet: "Hayatı tehdit eden acil bir durumdur; ilk ve en önemli tedavi uyluğun dış yanına kas içine adrenalin (epinefrin) uygulanmasıdır, gerekirse tekrarlanır. Ardından 112, yatar pozisyon, oksijen ve sıvı verilir; antihistaminik ve kortikosteroid yalnızca ek tedavidir. Riskli kişiler adrenalin oto-enjektörü taşımalıdır.",
  ilac: [
    ["Adrenalin (epinefrin) kas içi", "Sempatomimetik", "1. basamak, gecikmeden", "H"],
    ["Adrenalin oto-enjektörü", "Sempatomimetik", "Risk taşıyan kişinin yanında taşıması için", "R"],
    ["İzotonik sıvı (damar yolu)", "Sıvı tedavisi", "Tansiyon düşüklüğünde", "H"],
    ["Oksijen", "Destek", "Solunum sıkıntısında", "H"],
    ["Salbutamol (inhaler/nebül)", "Beta-2 agonist", "Adrenaline ek, hırıltıda", "H"],
    ["Setirizin / Feniramin", "H1 antihistaminik", "Yalnızca deri belirtileri için ek tedavi", "OTC"],
    ["Metilprednizolon / Hidrokortizon", "Kortikosteroid", "Ek tedavi; kanıt zayıf", "H"],
    ["Glukagon", "Glukagon", "Beta bloker kullanan ve adrenaline yanıtsız hasta", "H"]
  ],
  yeni: [
    ["Burun içi adrenalin spreyi", "Onaylı", "İğnesiz adrenalin; FDA ve EMA tarafından onaylandı."],
    ["Omalizumab (gıda alerjisi)", "Onaylı", "Birden fazla gıda alerjisinde kazara temasla gelişen reaksiyonları azaltmak için onaylı."],
    ["Oral immünoterapi (yer fıstığı)", "Onaylı", "Duyarsızlaştırma sağlar; tedavi sırasında reaksiyon riski vardır."],
    ["Dil altı adrenalin film", "Araştırma", "Klinik çalışmaları sürüyor."]
  ],
  tetkik: {
    kan: [
      ["Serum triptaz", "Reaksiyondan 1-2 saat sonra yükselir", "↑"],
      ["ige", "Total IgE tanıda belirleyici değil", "~"],
      ["Spesifik IgE", "Tetikleyiciyi belirlemek için (sonra)", "+"],
      ["eozinofil", "Genelde normal", "~"]
    ],
    idrar: [],
    goruntu: [
      ["Görüntüleme", "Tanıda gerekmez"]
    ],
    diger: [
      ["Deri prik testi", "Reaksiyondan haftalar sonra tetikleyiciyi bulmak için"],
      ["Klinik ölçütler", "Deri/mukoza bulguları + solunum veya dolaşım bozukluğu"]
    ]
  },
  gorsel: ["urticaria", "angioedema", "epinephrine autoinjector"],
  derm: true,
  gelenek: {
    kampo: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez; hemen adrenalin ve 112", "D", ""]
    ],
    isvec: [
      ["Acil tıbbi durum", "Geleneksel yöntem uygulanmamalı", "D", ""]
    ],
    ortaAsya: [
      ["Acil tıbbi durum", "Geleneksel yöntemlerle zaman kaybedilmemeli", "D", ""]
    ],
    lokman: [
      ["Acil tıbbi durum", "Geleneksel yöntemler tedavinin yerine geçmez", "D", ""],
      ["UYARI: Arı poleni, propolis, arı sütü, papatya", "Duyarlı kişilerde anafilaksiyi tetikleyebilir", "D", "Alerjisi olanlar kullanmamalı"]
    ]
  }
},
"Lenfoma / Kan kanserleri (uyarı belirtileri)": {
  en: "Lymphoma and hematologic malignancies",
  mesh: "Lymphoma",
  ozet: "Tedavi kanser tipine ve evresine göre hematoloji-onkoloji uzmanınca belirlenir. Hodgkin ve agresif B hücreli lenfomalarda kombinasyon kemoterapisi (+ rituksimab) ile çoğu hastada kür sağlanabilir. Nükseden olgularda CAR-T hücre tedavisi, bispesifik antikorlar, hedefe yönelik ilaçlar ve kök hücre nakli kullanılır.",
  ilac: [
    ["R-CHOP (rituksimab + siklofosfamid, doksorubisin, vinkristin, prednizon)", "Kemoimmünoterapi", "Diffüz büyük B hücreli lenfomada 1. basamak", "H"],
    ["Pola-R-CHP (polatuzumab vedotin içerir)", "Antikor-ilaç konjugatı + kemoterapi", "Seçilmiş B hücreli lenfoma", "H"],
    ["ABVD / Brentuksimab vedotin + AVD", "Kombinasyon kemoterapisi", "Hodgkin lenfoma", "H"],
    ["İbrutinib / Akalabrutinib / Zanubrutinib", "BTK inhibitörü", "KLL, mantle hücreli lenfoma", "H"],
    ["Venetoklaks", "BCL-2 inhibitörü", "KLL ve AML", "H"],
    ["İmatinib", "Tirozin kinaz inhibitörü", "Kronik miyeloid lösemi", "H"],
    ["CAR-T hücre tedavisi (aksikabtajen, lisokabtajen)", "Hücresel immünoterapi", "Nükseden büyük B hücreli lenfoma", "H"],
    ["Glofitamab / Epkoritamab / Mosunetuzumab", "Bispesifik antikor", "Nükseden B hücreli lenfoma", "H"],
    ["Radyoterapi", "Işın tedavisi", "Sınırlı evre veya kemoterapiye ek", "H"],
    ["Otolog kök hücre nakli", "Yüksek doz tedavi + nakil", "Nüks olgularda", "H"]
  ],
  yeni: [
    ["CAR-T hücre tedavisi", "Onaylı", "Randomize çalışmalarda erken nükste standart tedaviye üstün bulundu."],
    ["Bispesifik T hücre yönlendirici antikorlar", "Onaylı", "Çok sayıda tedavi almış hastalarda kalıcı yanıtlar."],
    ["Nivolumab + AVD (ileri evre Hodgkin)", "Araştırma", "Randomize çalışmada brentuksimab-AVD'ye göre daha iyi ilerlemesiz sağkalım."],
    ["Pirtobrutinib", "Onaylı", "Önceki BTK inhibitörüne dirençli KLL ve mantle hücreli lenfomada."],
    ["Menin inhibitörleri (revumenib)", "Onaylı", "KMT2A düzenlenmeli akut lösemide yeni sınıf ilaç."]
  ],
  tetkik: {
    kan: [
      ["hb", "Anemi olabilir", "↓"],
      ["wbc", "Yüksek veya düşük olabilir", "~"],
      ["plt", "Düşük olabilir", "↓"],
      ["ldh", "Yüksek; tümör yükünü gösterir", "↑"],
      ["sedim", "Yükselebilir", "↑"],
      ["urik", "Hücre yıkımında yüksek", "↑"],
      ["ca", "Bazı lenfomalarda yüksek", "↑"],
      ["Periferik yayma", "Atipik lenfositler veya blast hücreler", "+"]
    ],
    idrar: [],
    goruntu: [
      ["PET-BT", "FDG tutan lenf nodları ve organlar; evreleme ve yanıt değerlendirmesi"],
      ["Boyun, toraks, batın BT", "Lenf nodu büyümesi, dalak büyümesi"],
      ["Akciğer grafisi", "Mediasten genişlemesi"]
    ],
    diger: [
      ["Eksizyonel lenf nodu biyopsisi", "Kesin tanı ve alt tip"],
      ["Kemik iliği biyopsisi", "Tutulum ve lösemi tanısı"],
      ["Akım sitometrisi", "Hücre tipinin belirlenmesi"]
    ]
  },
  gorsel: ["Reed-Sternberg cell", "lymphoma PET-CT", "diffuse large B-cell lymphoma histology"],
  derm: false,
  gelenek: {
    kampo: [
      ["Kanser tedavisi uzman işidir", "Geleneksel yöntemler kemoterapinin yerine geçmez", "D", ""],
      ["Juzentaihoto / Ninjin'yoeito", "Japonya'da tedavi sırasında halsizlik ve iştahsızlıkta destek", "C", "Onkolog onayı olmadan kullanmayın"]
    ],
    isvec: [
      ["UYARI: Johannesört (sarı kantaron)", "Birçok kemoterapi ve hedefe yönelik ilacın etkisini azaltır", "D", "Kullanılmamalı"]
    ],
    ortaAsya: [
      ["Mumiyo, deniz iğdesi", "Halk arasında kuvvetlendirici", "D", "Kemoterapi ile etkileşimi bilinmiyor; onkolog onayı gerekir"]
    ],
    lokman: [
      ["Zencefil", "Kemoterapi bulantısında bazı çalışmalarda yarar", "B", "Trombosit düşükken kanama riski"],
      ["UYARI: Zerdeçal takviyesi, greyfurt", "Kemoterapi ve hedefe yönelik ilaçlarla etkileşebilir", "D", "Doktora danışmadan kullanmayın"]
    ]
  }
},
"Guatr / Tiroid nodülü": {
  en: "Goiter and thyroid nodule",
  mesh: "Thyroid Nodule",
  ozet: "Tiroid nodüllerinin çoğu iyi huyludur; değerlendirme TSH ve ultrasonla yapılır, şüpheli nodüllerde ince iğne aspirasyon biyopsisi uygulanır. İyi huylu ve belirtisiz nodüller izlenir; bası yapan veya büyüyen guatrda cerrahi, radyoaktif iyot veya radyofrekans ablasyon seçilebilir. İyot eksikliği guatrında iyotlu tuz koruyucudur.",
  ilac: [
    ["Levotiroksin", "Tiroid hormonu", "Hipotiroidi eşlik ediyorsa", "R"],
    ["İyotlu tuz / iyot", "Mineral", "İyot eksikliği guatrını önleme", "OTC"],
    ["Metimazol / Propiltiyourasil", "Antitiroid ilaç", "Hipertiroidi yapan nodül veya guatr", "R"],
    ["Propranolol", "Beta bloker", "Hipertiroidi belirtilerinde", "R"],
    ["Radyoaktif iyot", "Radyoizotop tedavisi", "Toksik nodül veya toksik multinodüler guatr", "H"],
    ["Tiroidektomi", "Cerrahi", "Kanser, şüpheli nodül veya bası yapan guatr", "H"],
    ["Radyofrekans ablasyon", "Termal ablasyon", "İyi huylu, belirti veren nodül", "H"],
    ["Etanol ablasyonu", "Kimyasal ablasyon", "Kistik nodül", "H"]
  ],
  yeni: [
    ["Radyofrekans ve mikrodalga ablasyon", "Onaylı", "İyi huylu nodüllerde ameliyatsız hacim küçültme; kılavuzlarda yer alıyor."],
    ["Moleküler testler (belirsiz sitolojide)", "Onaylı", "Gereksiz tanısal ameliyatları azaltır."],
    ["Papiller mikrokarsinomda aktif izlem", "Onaylı", "Japon çalışmalarına dayanarak seçilmiş hastalarda ameliyat yerine izlem."],
    ["Yapay zekâ destekli tiroid USG sınıflaması", "Araştırma", "Kötü huylu nodül ayrımında uzman düzeyine yakın doğruluk bildiriliyor."]
  ],
  tetkik: {
    kan: [
      ["tsh", "Normal, düşük (sıcak nodül) veya yüksek (Hashimoto) olabilir", "~"],
      ["st4", "Hipertiroidide yüksek, hipotiroidide düşük", "~"],
      ["Anti-TPO", "Hashimoto tiroiditinde pozitif", "+"],
      ["Kalsitonin", "Medüller tiroid kanserinde yüksek", "↑"],
      ["ca", "Cerrahi sonrası düşebilir", "~"]
    ],
    idrar: [
      ["İdrar iyot düzeyi", "İyot eksikliği guatrında düşük (toplum taraması)", "↓"]
    ],
    goruntu: [
      ["Tiroid USG", "Nodül boyutu; TI-RADS: hipoekojenite, mikrokalsifikasyon, düzensiz sınır, boy>en"],
      ["Tiroid sintigrafisi", "TSH düşükse sıcak (işlevsel) veya soğuk nodül ayrımı"],
      ["Boyun-toraks BT", "Göğüs içine uzanan guatr, soluk borusu basısı"]
    ],
    diger: [
      ["İnce iğne aspirasyon biyopsisi", "Bethesda sınıflaması ile sitolojik tanı"],
      ["Larenks muayenesi", "Ses kısıklığında ses teli hareketi"]
    ]
  },
  gorsel: ["thyroid nodule ultrasound", "goiter", "multinodular goiter CT"],
  derm: false,
  gelenek: {
    kampo: [
      ["Hangekobokuto (Hange-kōboku-tō)", "Boğazda yumru hissinde (globus) kullanılır; guatrı küçültmez", "C", "Nodülün değerlendirilmesinin yerine geçmez"]
    ],
    isvec: [
      ["İyotlu tuz (joderat salt)", "İsveç'te iyotlu tuz programı guatrı belirgin azalttı", "A", "Aşırı iyot tiroid hastalığını tetikleyebilir"]
    ],
    ortaAsya: [
      ["İyotlu tuz ve deniz ürünleri", "Orta Asya'da iyot eksikliği guatrı yaygındı; iyotlama ile azaldı", "A", ""],
      ["UYARI: Fazla deniz yosunu / kelp takviyesi", "Aşırı iyot tiroid işlevini bozabilir", "D", "Takviye olarak kullanmayın"]
    ],
    lokman: [
      ["Ceviz, deniz ürünleri", "Halk arasında tiroide iyi gelir", "D", ""],
      ["UYARI: Bilinçsiz iyot veya selenyum takviyesi", "Hashimoto ve nodüllerde zarar verebilir", "C", "Doktora danışın"]
    ]
  }
}
});
