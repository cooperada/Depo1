// Hastalık veritabanı (bölüm 3)
window.HASTALIKLAR = (window.HASTALIKLAR || []).concat([
{
  ad: "Ürtiker / Alerjik cilt reaksiyonu", kat: "Cilt", aciliyet: 1,
  anahtar: ["dokuntu", "kasinti"],
  sem: ["goz_kasinti", "nefes_darligi"],
  aciklama: "Kabarık, kaşıntılı, yer değiştiren kızarıklıklar (kurdeşen).",
  tedavi: ["Tetikleyiciden kaçınma (gıda, ilaç, böcek)", "Antihistaminik", "Soğuk kompres", "6 haftadan uzunsa dermatoloji"],
  tcm: { sendrom: "Rüzgâr-Sıcak veya Rüzgâr-Soğuk deride, Kan Sıcaklığı", formuller: ["Xiao Feng San", "Gui Zhi Ma Huang Ge Ban Tang"], bitkiler: ["Schizonepeta (Jing Jie)", "Saposhnikovia (Fang Feng)", "Ağustos böceği kabuğu (Chan Tui)", "Tribulus (Bai Ji Li)"] },
  bitkisel: ["Isırgan – Avrupa", "Yulaf banyosu – Avrupa", "Aloe vera jeli – Kuzey Afrika", "Kuersetin"],
  uyari: "Dudak/dil/boğaz şişmesi, nefes darlığı veya bayılma ANAFİLAKSİ'dir – 112!"
},
{
  ad: "Egzama (Atopik dermatit)", kat: "Cilt", aciliyet: 1,
  anahtar: ["cilt_kurulugu", "kasinti"],
  sem: ["dokuntu", "uykusuzluk", "kabarcik"],
  aciklama: "Kronik, kaşıntılı, kuru ve kızarık cilt lezyonları; alerjik yatkınlıkla ilişkili.",
  tedavi: ["Günde birkaç kez yoğun nemlendirici", "Ilık (sıcak değil) kısa duş, parfümsüz sabun", "Alevlenmede doktor reçetesiyle steroid/kalsinörin kremi", "Tetikleyicilerden kaçınma (yün, deterjan, stres)"],
  tcm: { sendrom: "Kan eksikliği-Rüzgâr kuruluğu veya Nem-Sıcaklık", formuller: ["Xiao Feng San", "Dang Gui Yin Zi", "Long Dan Xie Gan Tang (akut, sulantılı)"], bitkiler: ["Rehmannia (Sheng Di Huang)", "Sophora flavescens (Ku Shen)", "Dictamnus (Bai Xian Pi)", "Kochia (Di Fu Zi)"] },
  bitkisel: ["Hindistan cevizi yağı – Tropikal bölgeler", "Yulaf ekstreli kremler – Avrupa", "Aynısefa (Calendula) kremi – Avrupa", "Çuha çiçeği yağı (Evening primrose) – Kuzey Amerika", "Meyan kökü kremi – Orta Doğu"],
  uyari: "Sarı kabuklanma, akıntı ve ateş enfeksiyon belirtisidir – doktora."
},
{
  ad: "Sedef hastalığı (Psoriazis)", kat: "Cilt", aciliyet: 2,
  anahtar: ["cilt_kurulugu", "dokuntu"],
  sem: ["kasinti", "eklem_agrisi", "eklem_sislik"],
  aciklama: "Dirsek, diz, saçlı deride gümüşi pullu, sınırları belirgin plaklar. Bulaşıcı değildir.",
  tedavi: ["Dermatoloji takibi", "Nemlendirici, topikal tedavi, fototerapi veya sistemik ilaçlar", "Stres, alkol, sigaradan kaçınma"],
  tcm: { sendrom: "Kan Sıcaklığı, Kan kuruluğu, Kan durgunluğu", formuller: ["Xi Jiao Di Huang Tang modifikasyonları", "Tu Fu Ling bazlı reçeteler"], bitkiler: ["Smilax (Tu Fu Ling)", "Rehmannia (Sheng Di Huang)", "Moutan (Mu Dan Pi)", "Indigo naturalis (Qing Dai – dıştan)"] },
  bitkisel: ["Aloe vera – Kuzey Afrika", "Mahonia aquifolium kremi – Kuzey Amerika", "Ölü Deniz tuzu banyoları – Orta Doğu", "Zerdeçal – Hindistan", "Omega-3"],
  uyari: "Eklem ağrısı eşlik ediyorsa psoriatik artrit açısından değerlendirilmelisiniz."
},
{
  ad: "Akne (Sivilce)", kat: "Cilt", aciliyet: 1,
  anahtar: ["sivilce"],
  sem: ["adet_duzensiz", "kilo_artisi"],
  aciklama: "Kıl-yağ bezi iltihabı; ergenlik ve hormonal dönemlerde sık.",
  tedavi: ["Günde 2 kez yumuşak temizleyici", "Benzoil peroksit / salisilik asit / retinoid (eczacı-dermatolog önerisiyle)", "Sıkmamak", "Şiddetli/iz bırakan aknede dermatoloji"],
  tcm: { sendrom: "Akciğer-Mide Sıcaklığı, Nem-Sıcaklık", formuller: ["Pi Pa Qing Fei Yin", "Huang Lian Jie Du Tang"], bitkiler: ["Loquat yaprağı (Pi Pa Ye)", "Scutellaria (Huang Qin)", "Karahindiba (Pu Gong Ying)", "Hanımeli (Jin Yin Hua)"] },
  bitkisel: ["Çay ağacı yağı %5 jel – Avustralya", "Yeşil çay ekstresi – Çin/Japonya", "Neem – Hindistan", "Cadı fındığı tonik – Kuzey Amerika", "Çinko"],
  uyari: "Adet düzensizliği ve tüylenme eşlik ediyorsa PKOS açısından değerlendirilmelidir."
},
{
  ad: "Uçuk (Herpes labialis)", kat: "Cilt", aciliyet: 1,
  anahtar: ["kabarcik"],
  sem: ["kasinti", "ates", "lenf_sislik"],
  aciklama: "Dudak çevresinde yanma-karıncalanma ile başlayan, su dolu kabarcıklar. Bulaşıcıdır.",
  tedavi: ["İlk karıncalanmada asiklovir krem", "Kabarcıklara dokunmama, öpüşme/ortak eşya kullanımından kaçınma", "Sık tekrarlarsa doktor ağızdan antiviral verebilir"],
  tcm: { sendrom: "Akciğer-Mide Sıcaklığı / Rüzgâr-Sıcak", formuller: ["Huang Lian Jie Du Tang", "Long Dan Xie Gan Tang"], bitkiler: ["Isatis (Ban Lan Gen)", "Hanımeli (Jin Yin Hua)", "Coptis (Huang Lian)"] },
  bitkisel: ["Melisa (oğul otu) kremi – Avrupa", "Lizin takviyesi", "Propolis merhemi – dünya geneli", "Meyan kökü jeli – Orta Doğu"],
  uyari: "Göz çevresinde kabarcık veya bağışıklık sistemi zayıf kişilerde yaygın lezyon varsa doktora."
},
{
  ad: "Zona (Herpes zoster)", kat: "Cilt", aciliyet: 2,
  anahtar: ["kabarcik", "dokuntu"],
  sem: ["uyusma", "ates", "yorgunluk", "bas_agrisi", "kasinti"],
  aciklama: "Vücudun tek tarafında, bant şeklinde ağrılı kabarcıklı döküntü (suçiçeği virüsünün yeniden aktivasyonu).",
  tedavi: ["İlk 72 saatte doktor antiviral tedavi başlamalı", "Ağrı kontrolü", "Lezyonları temiz-kuru tutma", "50 yaş üstü için zona aşısı"],
  tcm: { sendrom: "Karaciğer ateşi, Nem-Sıcaklık (Chan Yao Huo Dan)", formuller: ["Long Dan Xie Gan Tang"], bitkiler: ["Gentiana (Long Dan Cao)", "Isatis (Ban Lan Gen)", "Gardenia (Zhi Zi)"] },
  bitkisel: ["Kapsaisin kremi (iyileşme sonrası ağrıda) – Amerika", "Aloe vera – Kuzey Afrika", "Melisa – Avrupa"],
  uyari: "Göz/alın bölgesinde zona görmeyi tehdit edebilir – aynı gün doktora."
},
{
  ad: "Konjonktivit (Göz nezlesi)", kat: "Göz / Kulak", aciliyet: 1,
  anahtar: ["goz_kizarik"],
  sem: ["goz_kasinti", "burun_akintisi", "bulanik_gorme"],
  aciklama: "Göz zarının iltihabı (viral, bakteriyel veya alerjik). Kızarıklık, çapak, sulanma.",
  tedavi: ["Ellerinizi sık yıkayın, havlu paylaşmayın", "Soğuk kompres, suni gözyaşı", "Bakteriyel ise doktor antibiyotik damla verir", "Alerjikse antihistaminik damla"],
  tcm: { sendrom: "Rüzgâr-Sıcak veya Karaciğer ateşi gözde", formuller: ["Sang Ju Yin", "Long Dan Xie Gan Tang"], bitkiler: ["Krizantem (Ju Hua)", "Cassia tohumu (Jue Ming Zi)", "Prunella (Xia Ku Cao)"] },
  bitkisel: ["Soğutulmuş papatya çayı kompresi (gözün dışına) – Avrupa", "Göz otu (Euphrasia) – Avrupa (steril ürün)"],
  uyari: "Göz ağrısı, ışığa aşırı hassasiyet, görme kaybı veya lens kullanımında doktora başvurun."
},
{
  ad: "Osteoartrit (Kireçlenme)", kat: "Kas / İskelet", aciliyet: 1,
  anahtar: ["eklem_agrisi"],
  sem: ["sabah_tutuklugu", "eklem_sislik", "bel_agrisi", "boyun_agrisi"],
  aciklama: "Eklem kıkırdağının aşınması; hareketle artan ağrı, kısa süreli (<30 dk) sabah tutukluğu.",
  tedavi: ["Kilo kontrolü", "Fizik tedavi ve güçlendirme egzersizleri, yüzme", "Ağrı kesici jeller, gerekirse ilaç", "İleri evrede enjeksiyon veya protez"],
  tcm: { sendrom: "Bi sendromu – Rüzgâr-Soğuk-Nem, Böbrek eksikliği", formuller: ["Du Huo Ji Sheng Tang", "Juan Bi Tang"], bitkiler: ["Angelica pubescens (Du Huo)", "Taxillus (Sang Ji Sheng)", "Eucommia (Du Zhong)", "Achyranthes (Niu Xi)"] },
  bitkisel: ["Zerdeçal (kurkumin) – Hindistan", "Boswellia (Akgünlük) – Hindistan/Arabistan", "Şeytan pençesi (Harpagophytum) – Güney Afrika", "Zencefil – Asya", "Kapsaisin kremi", "Glukozamin/kondroitin"],
  uyari: "Kızarık, sıcak, ani şişen eklem ve ateş varsa enfeksiyon olabilir – acil değerlendirme."
},
{
  ad: "Romatoid artrit", kat: "Kas / İskelet", aciliyet: 2,
  anahtar: ["sabah_tutuklugu", "eklem_sislik"],
  sem: ["eklem_agrisi", "yorgunluk", "ates", "kilo_kaybi"],
  aciklama: "Otoimmün eklem iltihabı; el-ayak küçük eklemlerinde simetrik şişlik, 1 saatten uzun sabah tutukluğu.",
  tedavi: ["Romatoloji: erken tanı eklem hasarını önler", "Hastalık seyrini değiştiren ilaçlar (DMARD)", "Fizik tedavi"],
  tcm: { sendrom: "Sıcak Bi veya Rüzgâr-Nem Bi, Karaciğer-Böbrek eksikliği", formuller: ["Gui Zhi Shao Yao Zhi Mu Tang", "Du Huo Ji Sheng Tang"], bitkiler: ["Tripterygium (Lei Gong Teng – TOKSİK, yalnızca uzman)", "Clematis (Wei Ling Xian)", "Gentiana macrophylla (Qin Jiao)"] },
  bitkisel: ["Zerdeçal – Hindistan", "Boswellia – Hindistan", "Omega-3 balık yağı", "Zencefil – Asya", "Kara frenk üzümü tohum yağı – Avrupa"],
  uyari: "Bitkiler ilaç tedavisinin yerine geçmez; geç kalmak kalıcı eklem hasarı yapar."
},
{
  ad: "Gut", kat: "Kas / İskelet", aciliyet: 2,
  anahtar: ["bas_parmak_agri", "eklem_sislik"],
  sem: ["eklem_agrisi", "ates"],
  aciklama: "Ürik asit kristallerinin ekleme çökmesi; genellikle gece ani başlayan, çok şiddetli başparmak ağrısı.",
  tedavi: ["Atakta doktor önerisiyle antiinflamatuvar/kolşisin", "Kırmızı et, sakatat, alkol (özellikle bira), fruktozlu içecekleri azaltma", "Bol su", "Tekrarlarsa ürik asit düşürücü tedavi"],
  tcm: { sendrom: "Nem-Sıcaklık Bi", formuller: ["Si Miao San", "Dang Gui Nian Tong Tang"], bitkiler: ["Phellodendron (Huang Bai)", "Atractylodes (Cang Zhu)", "Coix (Yi Yi Ren)", "Achyranthes (Niu Xi)"] },
  bitkisel: ["Vişne/kiraz (ekşi) – Avrupa/Anadolu", "Kereviz tohumu – Akdeniz", "Isırgan – Avrupa", "Kahve (düzenli tüketim riski azaltabilir)"],
  uyari: "Ateşle birlikte kızarık eklem septik artrit olabilir – acil değerlendirme."
},
{
  ad: "Bel fıtığı / Siyatik", kat: "Kas / İskelet", aciliyet: 2,
  anahtar: ["bacaga_vuran", "bel_agrisi"],
  sem: ["uyusma"],
  aciklama: "Omurlar arası diskin sinire bası yapması; bacağa yayılan ağrı, uyuşma.",
  tedavi: ["Kısa istirahat sonrası hareketli kalma", "Fizik tedavi, egzersiz", "Ağrı kesici/kas gevşetici (doktor)", "Ağır vakalarda cerrahi"],
  tcm: { sendrom: "Bi sendromu, Kan durgunluğu, Böbrek eksikliği", formuller: ["Du Huo Ji Sheng Tang", "Shen Tong Zhu Yu Tang"], bitkiler: ["Du Huo", "Eucommia (Du Zhong)", "Dipsacus (Xu Duan)", "Corydalis (Yan Hu Suo)"] },
  bitkisel: ["Söğüt kabuğu (Salix) – Avrupa", "Şeytan pençesi – Güney Afrika", "Arnika jeli (dıştan) – Avrupa", "Kapsaisin bandı", "Sıcak uygulama"],
  uyari: "İdrar/dışkı kaçırma, kasık-genital bölgede uyuşma veya bacakta ani güç kaybı ACİL'dir (kauda ekina)."
},
{
  ad: "Mekanik bel / boyun ağrısı (Kas zorlanması)", kat: "Kas / İskelet", aciliyet: 1,
  anahtar: ["bel_agrisi", "boyun_agrisi"],
  sem: ["kas_agrisi", "bas_agrisi"],
  aciklama: "Duruş bozukluğu, ani zorlanma veya uzun oturmaya bağlı kas kaynaklı ağrı.",
  tedavi: ["Aktif kalma, hafif yürüyüş", "İlk 48 saat soğuk, sonra sıcak uygulama", "Germe egzersizleri, ergonomi", "Kısa süreli ağrı kesici"],
  tcm: { sendrom: "Qi ve Kan durgunluğu, Rüzgâr-Soğuk istilası", formuller: ["Ge Gen Tang (boyun)", "Shen Tong Zhu Yu Tang"], bitkiler: ["Kudzu (Ge Gen)", "Notopterygium (Qiang Huo)", "Tarçın dalı (Gui Zhi)"] },
  bitkisel: ["Arnika jeli – Avrupa", "Biberiye yağı masajı – Akdeniz", "Nane yağı – Avrupa", "Sarı kantaron yağı – Anadolu", "Akupunktur/kupa (hacamat) – Çin/Orta Doğu geleneği"],
  uyari: "Ateş, kilo kaybı, gece ağrısı, travma sonrası ağrı veya 6 haftadan uzun sürmesinde doktora."
},
{
  ad: "Kronik yorgunluk / Tükenmişlik", kat: "Genel", aciliyet: 1,
  anahtar: ["yorgunluk"],
  sem: ["uykusuzluk", "konsantrasyon", "kas_agrisi", "bas_agrisi", "mutsuzluk", "kaygi"],
  aciklama: "Dinlenmekle geçmeyen yorgunluk; anemi, tiroid, depresyon, vitamin eksiklikleri dışlanmalıdır.",
  tedavi: ["Kan testleri: hemogram, TSH, ferritin, B12, D vitamini, şeker", "Uyku düzeni, dengeli beslenme", "Kademeli egzersiz, stres yönetimi"],
  tcm: { sendrom: "Qi eksikliği (Dalak-Akciğer), Karaciğer Qi durgunluğu", formuller: ["Bu Zhong Yi Qi Tang", "Si Jun Zi Tang", "Sheng Mai San"], bitkiler: ["Ginseng (Ren Shen)", "Astragalus (Huang Qi)", "Codonopsis (Dang Shen)", "Schisandra (Wu Wei Zi)"] },
  bitkisel: ["Ashwagandha – Ayurveda", "Rhodiola – Sibirya", "Kore/Panax ginseng – Kore/Çin", "Sibirya ginsengi (Eleutherococcus) – Rusya", "Maca – Peru"],
  uyari: "Kilo kaybı, gece terlemesi, ateş, lenf bezi büyümesi eşlik ediyorsa doktora başvurun."
},
{
  ad: "Enfeksiyöz mononükleoz (Öpücük hastalığı)", kat: "Genel", aciliyet: 2,
  anahtar: ["lenf_sislik", "bogaz_agrisi", "yorgunluk"],
  sem: ["ates", "bas_agrisi", "sag_ust_karin", "istahsizlik"],
  aciklama: "EBV virüsü; gençlerde ateş, boğaz ağrısı, boyunda bezler ve haftalarca süren yorgunluk.",
  tedavi: ["Doktor tanısı (kan testi)", "Dinlenme, sıvı, ağrı kesici", "Dalak büyüyebileceği için 3–4 hafta temas sporu yapmama"],
  tcm: { sendrom: "Sıcak-Toksin, Balgam birikimi", formuller: ["Pu Ji Xiao Du Yin"], bitkiler: ["Isatis (Ban Lan Gen)", "Scrophularia (Xuan Shen)", "Prunella (Xia Ku Cao)"] },
  bitkisel: ["Ekinezya – Kuzey Amerika", "Astragalus (iyileşme döneminde) – Çin", "Bal + ıhlamur – Anadolu"],
  uyari: "Sol üst karında ani şiddetli ağrı (dalak yırtılması) veya nefes almada güçlük ACİL'dir."
},
{
  ad: "Kulak çınlaması (Tinnitus)", kat: "Göz / Kulak", aciliyet: 1,
  anahtar: ["kulak_cinlamasi"],
  sem: ["bas_donmesi", "uykusuzluk", "kaygi"],
  aciklama: "Dış ses olmadan kulakta çınlama/uğultu; gürültü, yaş, kulak kiri, ilaçlar, tansiyon ile ilişkili olabilir.",
  tedavi: ["KBB muayenesi ve işitme testi", "Gürültüden korunma", "Ses terapisi, BDT", "Altta yatan neden (kir, tansiyon) tedavisi"],
  tcm: { sendrom: "Karaciğer-Safra ateşi veya Böbrek eksikliği", formuller: ["Er Long Zuo Ci Wan", "Long Dan Xie Gan Tang"], bitkiler: ["Rehmannia (Shu Di Huang)", "Cornus (Shan Zhu Yu)", "Acorus (Shi Chang Pu)"] },
  bitkisel: ["Ginkgo biloba – Çin/Avrupa", "Çinko ve magnezyum", "Melatonin (uyku için)"],
  uyari: "Tek taraflı ani işitme kaybı ile birlikteyse 72 saat içinde KBB'ye – acil tedavi gerekir."
}
]);
