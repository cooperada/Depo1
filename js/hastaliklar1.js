// Hastalık veritabanı (bölüm 1)
// anahtar: tanı için önemli semptomlar (ağırlık 3), sem: diğer olası semptomlar (ağırlık 1)
// aciliyet: 1 = evde takip edilebilir, 2 = doktora görünün, 3 = ACİL
window.HASTALIKLAR = (window.HASTALIKLAR || []).concat([
{
  ad: "Soğuk algınlığı (Nezle)", kat: "Solunum", aciliyet: 1,
  anahtar: ["burun_akintisi", "hapsirma", "burun_tikanikligi"],
  sem: ["bogaz_agrisi", "oksuruk", "bas_agrisi", "yorgunluk", "ates", "ses_kisikligi"],
  aciklama: "Üst solunum yollarının viral enfeksiyonu. Genellikle 7–10 günde kendiliğinden geçer.",
  tedavi: ["Bol sıvı ve dinlenme", "Tuzlu su ile burun yıkama", "Gerekirse parasetamol veya ibuprofen (ağrı/ateş için)", "Antibiyotik gerekmez (viral)"],
  tcm: { sendrom: "Rüzgâr-Soğuk (Feng Han) veya Rüzgâr-Sıcak (Feng Re) istilası", formuller: ["Gui Zhi Tang (rüzgâr-soğuk, terlemeli)", "Yin Qiao San (rüzgâr-sıcak, boğaz ağrılı)", "Jing Fang Bai Du San"], bitkiler: ["Taze zencefil (Sheng Jiang)", "Yeşil soğan sapı (Cong Bai)", "Hanımeli çiçeği (Jin Yin Hua)", "Forsythia (Lian Qiao)", "Nane (Bo He)"] },
  bitkisel: ["Ekinezya (Echinacea purpurea) – Avrupa/Kuzey Amerika", "Mürver (Sambucus nigra) şurubu – Avrupa", "Zencefil + bal + limon çayı – Dünya geneli", "Ihlamur çayı – Türkiye/Anadolu", "Okaliptüs buharı – Avustralya", "Tulsi / Kutsal fesleğen – Ayurveda (Hindistan)"],
  uyari: "Ateş 3 günden uzun sürer, nefes darlığı veya şiddetli boğaz ağrısı olursa doktora başvurun."
},
{
  ad: "Grip (İnfluenza)", kat: "Solunum", aciliyet: 2,
  anahtar: ["ates", "kas_agrisi", "titreme", "yorgunluk"],
  sem: ["bas_agrisi", "oksuruk", "bogaz_agrisi", "burun_akintisi", "istahsizlik", "terleme"],
  aciklama: "İnfluenza virüsünün neden olduğu, ani başlayan yüksek ateş ve yaygın vücut ağrısıyla seyreden enfeksiyon.",
  tedavi: ["Yatak istirahati, bol sıvı", "Ateş ve ağrı için parasetamol/ibuprofen", "Risk grubundaysanız ilk 48 saatte doktor antiviral (oseltamivir) verebilir", "Yıllık grip aşısı ile korunma"],
  tcm: { sendrom: "Dışsal Rüzgâr-Sıcak / Sıcak-Toksin", formuller: ["Yin Qiao San", "Sang Ju Yin", "Lian Hua Qing Wen"], bitkiler: ["Isatis kökü (Ban Lan Gen)", "Hanımeli (Jin Yin Hua)", "Forsythia (Lian Qiao)", "Kudzu kökü (Ge Gen)"] },
  bitkisel: ["Mürver (Sambucus nigra) – Avrupa", "Ekinezya – Kuzey Amerika", "Andrographis paniculata – Hindistan/Güneydoğu Asya", "Sarımsak – Akdeniz", "Kuşburnu çayı (C vitamini) – Anadolu"],
  uyari: "Nefes darlığı, göğüs ağrısı, bilinç bulanıklığı, dudaklarda morarma varsa ACİL'e gidin. Yaşlı, gebe ve kronik hastalar risk altındadır."
},
{
  ad: "COVID-19", kat: "Solunum", aciliyet: 2,
  anahtar: ["koku_kaybi", "ates", "oksuruk"],
  sem: ["yorgunluk", "kas_agrisi", "bas_agrisi", "nefes_darligi", "bogaz_agrisi", "ishal"],
  aciklama: "SARS-CoV-2 virüsünün yol açtığı solunum yolu enfeksiyonu. Koku/tat kaybı tipik olabilir.",
  tedavi: ["Test yaptırın, izolasyon uygulayın", "Dinlenme, sıvı, ateş düşürücü", "Parmak ucu oksimetre ile oksijen takibi (≤%94 ise doktora)", "Risk grubunda doktor antiviral önerebilir"],
  tcm: { sendrom: "Nem-Toksin / Sıcak-Toksin akciğerde", formuller: ["Lian Hua Qing Wen", "Qing Fei Pai Du Tang"], bitkiler: ["Efedra (Ma Huang – sadece uzman gözetiminde)", "Astragalus (Huang Qi – iyileşme döneminde)", "Hanımeli (Jin Yin Hua)"] },
  bitkisel: ["Zencefil ve zerdeçal çayı – Asya", "Tulsi – Ayurveda", "Meyan kökü (kısa süreli) – Orta Doğu/Çin", "Kekik çayı – Anadolu/Akdeniz"],
  uyari: "Nefes darlığı, oksijen satürasyonu %94'ün altı, göğüs ağrısı veya bilinç değişikliğinde ACİL'e başvurun."
},
{
  ad: "Akut bronşit", kat: "Solunum", aciliyet: 2,
  anahtar: ["balgam", "oksuruk"],
  sem: ["hirilti", "yorgunluk", "ates", "gogus_agrisi", "bogaz_agrisi", "nefes_darligi"],
  aciklama: "Bronşların genellikle viral iltihabı; öksürük 2–3 hafta sürebilir.",
  tedavi: ["Bol sıvı, nemli hava", "Balgam söktürücü (doktor/eczacı önerisiyle)", "Sigaradan uzak durma", "Bakteriyel enfeksiyon şüphesinde doktor antibiyotik verir"],
  tcm: { sendrom: "Akciğerde Balgam-Sıcak veya Balgam-Nem", formuller: ["Er Chen Tang (balgam-nem)", "Qing Qi Hua Tan Wan (balgam-sıcak)", "Zhi Sou San"], bitkiler: ["Kayısı çekirdeği (Xing Ren)", "Platycodon (Jie Geng)", "Fritillaria (Chuan Bei Mu)", "Mandalina kabuğu (Chen Pi)"] },
  bitkisel: ["Kekik (Thymus vulgaris) – Akdeniz", "Sarmaşık yaprağı (Hedera helix) ekstresi – Avrupa", "Meyan kökü – Orta Doğu", "Ebegümeci (Malva) – Anadolu", "Hatmi kökü (Althaea) – Avrupa"],
  uyari: "Ateş yüksek ve 3 günden uzun, kanlı balgam ya da belirgin nefes darlığı varsa zatürre açısından doktora görünün."
},
{
  ad: "Zatürre (Pnömoni)", kat: "Solunum", aciliyet: 3,
  anahtar: ["ates", "balgam", "nefes_darligi", "gogus_agrisi"],
  sem: ["titreme", "oksuruk", "yorgunluk", "terleme", "istahsizlik"],
  aciklama: "Akciğer dokusunun enfeksiyonu. Tedavi gerektiren ciddi bir hastalıktır.",
  tedavi: ["Mutlaka doktor muayenesi ve akciğer grafisi", "Bakteriyel ise antibiyotik tedavisi", "Ağır durumlarda hastane yatışı / oksijen"],
  tcm: { sendrom: "Akciğerde Sıcak-Toksin, Balgam-Sıcak", formuller: ["Ma Xing Shi Gan Tang (yalnızca modern tedaviye ek olarak, uzman gözetiminde)"], bitkiler: ["Scutellaria (Huang Qin)", "Houttuynia (Yu Xing Cao)"] },
  bitkisel: ["Bitkisel yöntemler tek başına KULLANILMAMALI; yalnızca iyileşme döneminde destek: kekik çayı, ıhlamur, bal"],
  uyari: "ACİL DEĞERLENDİRME GEREKİR. Özellikle yaşlı, çocuk ve kronik hastalarda hayati tehlike oluşturabilir."
},
{
  ad: "Sinüzit", kat: "Solunum", aciliyet: 2,
  anahtar: ["yuz_agrisi", "burun_tikanikligi"],
  sem: ["bas_agrisi", "burun_akintisi", "koku_kaybi", "ates", "oksuruk", "yorgunluk"],
  aciklama: "Sinüslerin iltihabı; yüzde basınç, koyu burun akıntısı ve tıkanıklık yapar.",
  tedavi: ["Tuzlu su ile burun yıkama", "Buhar soluma", "Kısa süreli dekonjestan sprey (en fazla 3–5 gün)", "10 günden uzun veya şiddetliyse doktor antibiyotik değerlendirir"],
  tcm: { sendrom: "Rüzgâr-Sıcak veya Safra Kesesi/Akciğer Sıcaklığı", formuller: ["Cang Er Zi San", "Xin Yi Qing Fei Yin"], bitkiler: ["Manolya tomurcuğu (Xin Yi Hua)", "Xanthium meyvesi (Cang Er Zi – dozaj dikkat)", "Angelica dahurica (Bai Zhi)", "Nane (Bo He)"] },
  bitkisel: ["Okaliptüs veya nane yağı buharı – Avustralya/Avrupa", "Sinupret (mine çiçeği, çuha çiçeği vb. karışım) – Almanya", "Bromelain (ananas) – Güney Amerika", "Yaban turpu – Doğu Avrupa"],
  uyari: "Göz çevresinde şişlik, görme bozukluğu, şiddetli baş ağrısı veya ense sertliği gelişirse ACİL'e gidin."
},
{
  ad: "Alerjik rinit (Saman nezlesi)", kat: "Solunum", aciliyet: 1,
  anahtar: ["hapsirma", "goz_kasinti", "burun_akintisi"],
  sem: ["burun_tikanikligi", "kasinti", "oksuruk", "yorgunluk", "bas_agrisi"],
  aciklama: "Polen, toz akarı, hayvan tüyü gibi alerjenlere karşı burun mukozasının aşırı tepkisi. Ateş olmaz.",
  tedavi: ["Alerjenden kaçınma", "Antihistaminik ilaçlar", "Nazal steroid spreyler (doktor önerisiyle)", "Tuzlu su ile burun yıkama"],
  tcm: { sendrom: "Akciğer Qi eksikliği ile Rüzgâr-Soğuk", formuller: ["Yu Ping Feng San (bağışıklık güçlendirme)", "Xiao Qing Long Tang"], bitkiler: ["Astragalus (Huang Qi)", "Atractylodes (Bai Zhu)", "Saposhnikovia (Fang Feng)", "Manolya tomurcuğu (Xin Yi Hua)"] },
  bitkisel: ["Isırgan otu (Urtica dioica) – Avrupa/Anadolu", "Butterbur (Petasites – PA'sız ürün) – Avrupa", "Kuersetin içeren besinler (soğan, elma)", "Yerel ham bal – geleneksel"],
  uyari: "Hırıltı ve nefes darlığı eşlik ediyorsa astım açısından değerlendirilmelisiniz."
},
{
  ad: "Astım", kat: "Solunum", aciliyet: 2,
  anahtar: ["hirilti", "nefes_darligi"],
  sem: ["oksuruk", "gogus_agrisi", "yorgunluk", "kaygi"],
  aciklama: "Hava yollarının kronik iltihabı ve daralması; ataklar halinde nefes darlığı ve hırıltı yapar.",
  tedavi: ["Doktor tarafından reçete edilen inhaler (kurtarıcı + koruyucu)", "Tetikleyicilerden kaçınma (duman, toz, soğuk hava)", "Astım eylem planı"],
  tcm: { sendrom: "Akciğer ve Böbrek eksikliği, Balgam birikimi", formuller: ["Ding Chuan Tang", "Su Zi Jiang Qi Tang", "Liu Jun Zi Tang (remisyonda)"], bitkiler: ["Perilla tohumu (Zi Su Zi)", "Kayısı çekirdeği (Xing Ren)", "Cordyceps (Dong Chong Xia Cao)", "Schisandra (Wu Wei Zi)"] },
  bitkisel: ["Boswellia (Akgünlük) – Hindistan/Arabistan", "Zencefil – Asya", "Çörek otu (Nigella sativa) – Orta Doğu", "Meyan kökü – Orta Doğu"],
  uyari: "Konuşamayacak kadar nefes darlığı, morarma veya inhalere yanıtsızlık ACİL durumdur. Bitkiler ilaçların yerine geçmez."
},
{
  ad: "Farenjit / Tonsillit (Boğaz enfeksiyonu)", kat: "Solunum", aciliyet: 2,
  anahtar: ["bogaz_agrisi", "lenf_sislik"],
  sem: ["ates", "bas_agrisi", "ses_kisikligi", "yorgunluk", "kulak_agrisi"],
  aciklama: "Boğaz veya bademciklerin viral ya da bakteriyel (streptokok) iltihabı.",
  tedavi: ["Tuzlu ılık su ile gargara", "Ağrı kesici/ateş düşürücü", "Boğaz kültürü/hızlı test: streptokok ise doktor antibiyotik verir", "Bol sıvı"],
  tcm: { sendrom: "Akciğer/Mide Sıcaklığı, Rüzgâr-Sıcak", formuller: ["Yin Qiao San", "Pu Ji Xiao Du Yin"], bitkiler: ["Hanımeli (Jin Yin Hua)", "Platycodon (Jie Geng)", "Meyan (Gan Cao)", "Arctium tohumu (Niu Bang Zi)"] },
  bitkisel: ["Adaçayı gargarası – Akdeniz/Anadolu", "Propolis spreyi – dünya geneli", "Kayın ağacı kabuğu/kaygan karaağaç (Slippery elm) – Kuzey Amerika", "Bal + tarçın – geleneksel"],
  uyari: "Yutkunamama, salya akıtma, ağız açamama veya nefes güçlüğü ACİL'dir."
},
{
  ad: "Orta kulak iltihabı (Otitis media)", kat: "Göz / Kulak", aciliyet: 2,
  anahtar: ["kulak_agrisi"],
  sem: ["ates", "burun_tikanikligi", "bas_donmesi", "bogaz_agrisi", "kulak_cinlamasi"],
  aciklama: "Orta kulağın genellikle soğuk algınlığı sonrası gelişen enfeksiyonu; çocuklarda sık.",
  tedavi: ["Ağrı kesici", "Doktor muayenesi; gerekirse antibiyotik", "Kulağa kendi başınıza bir şey damlatmayın (zar delik olabilir)"],
  tcm: { sendrom: "Karaciğer/Safra Kesesi Sıcak-Nem", formuller: ["Long Dan Xie Gan Tang (uzman gözetiminde)"], bitkiler: ["Gentiana (Long Dan Cao)", "Scutellaria (Huang Qin)"] },
  bitkisel: ["Kulak dışına ılık kompres", "Sarımsak/mullein yağı damlası – sadece zar sağlamsa ve doktor onayıyla (Avrupa/Kuzey Amerika)"],
  uyari: "Kulak arkasında şişlik, yüksek ateş, şiddetli baş ağrısı veya yüz felci olursa ACİL'e başvurun."
},
{
  ad: "Gastroenterit (Mide-bağırsak enfeksiyonu)", kat: "Sindirim", aciliyet: 2,
  anahtar: ["ishal", "kusma", "bulanti"],
  sem: ["karin_agrisi", "ates", "yorgunluk", "istahsizlik", "kas_agrisi"],
  aciklama: "Virüs, bakteri ya da gıda zehirlenmesine bağlı mide-bağırsak iltihabı.",
  tedavi: ["Sıvı kaybını önleme: ORS (ağızdan sıvı tuz) çözeltisi", "Hafif diyet: pirinç, muz, haşlanmış patates, yoğurt", "Probiyotik", "Kanlı ishal/yüksek ateşte doktora"],
  tcm: { sendrom: "Nem-Sıcak veya Soğuk-Nem bağırsakta", formuller: ["Huo Xiang Zheng Qi San (soğuk-nem, yaz ishali)", "Ge Gen Qin Lian Tang (nem-sıcak)"], bitkiler: ["Agastache (Huo Xiang)", "Kudzu (Ge Gen)", "Coptis (Huang Lian)", "Taze zencefil"] },
  bitkisel: ["Zencefil çayı (bulantı) – Asya", "Nane çayı – Akdeniz", "Papatya – Avrupa", "Pirinç suyu – Asya/geleneksel", "Böğürtlen yaprağı çayı (tanen) – Avrupa", "Kuru karabuğday/keçiboynuzu tozu – Akdeniz"],
  uyari: "Kusmanın durmaması, idrar azalması, kanlı ishal, yüksek ateş, bebek/yaşlıda sıvı kaybı belirtileri ACİL'dir."
},
{
  ad: "Gastrit", kat: "Sindirim", aciliyet: 2,
  anahtar: ["hazimsizlik", "karin_agrisi"],
  sem: ["bulanti", "mide_yanmasi", "sisk", "istahsizlik", "kusma"],
  aciklama: "Mide iç yüzeyinin iltihabı; H. pylori, ağrı kesiciler, alkol ve stres sık nedenlerdir.",
  tedavi: ["Doktor: mide koruyucu (PPI) ve H. pylori testi", "Ağrı kesici (NSAİİ), alkol, sigara, baharattan kaçınma", "Az ve sık beslenme"],
  tcm: { sendrom: "Dalak-Mide Qi eksikliği veya Karaciğer Qi'nin Mideye saldırması", formuller: ["Xiang Sha Liu Jun Zi Tang", "Chai Hu Shu Gan San", "Ban Xia Xie Xin Tang"], bitkiler: ["Mandalina kabuğu (Chen Pi)", "Saussurea (Mu Xiang)", "Amomum (Sha Ren)", "Meyan (Gan Cao)"] },
  bitkisel: ["DGL meyan kökü – Avrupa", "Papatya – Avrupa/Anadolu", "Mastika (Sakız ağacı reçinesi) – Ege/Sakız Adası", "Aloe vera jeli (iç kullanıma uygun) – Kuzey Afrika", "Hatmi kökü – Avrupa"],
  uyari: "Kahve telvesi gibi kusma, siyah dışkı veya şiddetli ani karın ağrısı ACİL'dir."
},
{
  ad: "Reflü (GÖRH)", kat: "Sindirim", aciliyet: 1,
  anahtar: ["mide_yanmasi"],
  sem: ["hazimsizlik", "oksuruk", "ses_kisikligi", "gogus_agrisi", "bogaz_agrisi", "bulanti"],
  aciklama: "Mide asidinin yemek borusuna geri kaçması; göğüste yanma ve ağza ekşi su gelmesi.",
  tedavi: ["Yemekten sonra 3 saat yatmama, yatak başını yükseltme", "Kilo verme, küçük porsiyonlar", "Kahve, çikolata, alkol, yağlı yemekleri azaltma", "Antiasit / PPI (doktor önerisiyle)"],
  tcm: { sendrom: "Karaciğer-Mide uyumsuzluğu, Mide Sıcaklığı", formuller: ["Zuo Jin Wan", "Xuan Fu Dai Zhe Tang"], bitkiler: ["Coptis (Huang Lian)", "Evodia (Wu Zhu Yu)", "Mürekkep balığı kemiği (Hai Piao Xiao)"] },
  bitkisel: ["DGL meyan kökü – Avrupa", "Aloe vera – Kuzey Afrika", "Papatya – Avrupa", "Zencefil (az miktar) – Asya", "Not: Nane reflüyü artırabilir"],
  uyari: "Yutma güçlüğü, kilo kaybı, kusma veya göğüs ağrısı kalp kaynaklı olabilir – doktora başvurun."
},
{
  ad: "İrritabl bağırsak sendromu (İBS)", kat: "Sindirim", aciliyet: 1,
  anahtar: ["sisk", "karin_agrisi"],
  sem: ["ishal", "kabizlik", "kaygi", "yorgunluk", "bulanti"],
  aciklama: "Bağırsak hareketlerinin işlevsel bozukluğu; stresle artan şişkinlik, ishal-kabızlık atakları.",
  tedavi: ["Düşük FODMAP diyeti", "Lif desteği (psyllium)", "Stres yönetimi, düzenli egzersiz", "Doktor gerekirse antispazmodik önerebilir"],
  tcm: { sendrom: "Karaciğer Qi durgunluğu – Dalak eksikliği", formuller: ["Tong Xie Yao Fang", "Xiao Yao San", "Shen Ling Bai Zhu San"], bitkiler: ["Beyaz şakayık kökü (Bai Shao)", "Atractylodes (Bai Zhu)", "Saposhnikovia (Fang Feng)", "Mandalina kabuğu (Chen Pi)"] },
  bitkisel: ["Nane yağı kapsülü (enterik kaplı) – Avrupa", "Rezene çayı – Akdeniz", "Papatya – Avrupa", "Psyllium (karnıyarık otu) – Hindistan", "Triphala – Ayurveda"],
  uyari: "50 yaş üstü yeni başlangıç, kanlı dışkı, kilo kaybı veya gece uyandıran ağrı varsa doktora görünün."
},
{
  ad: "Kabızlık (Fonksiyonel)", kat: "Sindirim", aciliyet: 1,
  anahtar: ["kabizlik"],
  sem: ["sisk", "karin_agrisi", "makat_agri", "istahsizlik"],
  aciklama: "Haftada 3'ten az, sert ve zor dışkılama.",
  tedavi: ["Günde 25–30 g lif, bol su", "Düzenli hareket", "Tuvalet alışkanlığı", "Gerekirse eczacı/doktor önerisiyle laksatif"],
  tcm: { sendrom: "Bağırsakta Kuruluk / Sıcaklık veya Qi eksikliği", formuller: ["Ma Zi Ren Wan", "Run Chang Wan"], bitkiler: ["Kenevir tohumu (Huo Ma Ren)", "Badem/kayısı çekirdeği", "Rheum – Ravent (Da Huang, kısa süreli)"] },
  bitkisel: ["Kuru erik ve incir – Akdeniz/Anadolu", "Keten tohumu – Avrupa", "Psyllium – Hindistan", "Triphala – Ayurveda", "Zeytinyağı (aç karnına 1 kaşık) – Akdeniz"],
  uyari: "Kanlı dışkı, ince kalem şeklinde dışkı, ani başlayan değişim veya kilo kaybında doktora başvurun."
},
{
  ad: "Apandisit", kat: "Sindirim", aciliyet: 3,
  anahtar: ["sag_alt_karin", "karin_agrisi"],
  sem: ["ates", "bulanti", "kusma", "istahsizlik"],
  aciklama: "Apendiksin iltihabı. Ağrı göbek çevresinde başlayıp sağ alt karına yerleşir.",
  tedavi: ["DERHAL ACİL SERVİS – genellikle cerrahi gerekir", "Ağrı kesici, yiyecek, sıcak uygulama veya müshil KULLANMAYIN"],
  tcm: { sendrom: "Bağırsak çıbanı (Chang Yong)", formuller: ["Modern tıbbi tedavi şarttır"], bitkiler: [] },
  bitkisel: ["Bitkisel tedavi UYGUN DEĞİLDİR – acil cerrahi değerlendirme gerekir"],
  uyari: "ACİL! Patlama riski hayati tehlike oluşturur."
},
{
  ad: "Safra kesesi taşı / Kolesistit", kat: "Sindirim", aciliyet: 2,
  anahtar: ["sag_ust_karin"],
  sem: ["bulanti", "kusma", "sisk", "hazimsizlik", "ates", "sarilik"],
  aciklama: "Özellikle yağlı yemekten sonra sağ üst karında, sırta/omza yayılan ağrı.",
  tedavi: ["Doktor muayenesi ve ultrason", "Az yağlı diyet", "Tekrarlayan ataklarda cerrahi (kolesistektomi)"],
  tcm: { sendrom: "Karaciğer-Safra Kesesi Nem-Sıcaklığı, Qi durgunluğu", formuller: ["Da Chai Hu Tang", "Li Dan Pai Shi Pian"], bitkiler: ["Bupleurum (Chai Hu)", "Lysimachia (Jin Qian Cao)", "Artemisia capillaris (Yin Chen Hao)", "Zerdeçal (Yu Jin)"] },
  bitkisel: ["Enginar yaprağı – Akdeniz", "Deve dikeni (Silybum) – Avrupa", "Karahindiba kökü – Avrupa/Anadolu", "Zerdeçal – Hindistan", "Not: Taş varken safra söktürücüler kanal tıkanmasına yol açabilir; doktora danışın"],
  uyari: "Ateş + sarılık + şiddetli ağrı birlikte ise ACİL'e gidin."
},
{
  ad: "Hepatit (Karaciğer iltihabı)", kat: "Sindirim", aciliyet: 2,
  anahtar: ["sarilik", "koyu_idrar"],
  sem: ["yorgunluk", "istahsizlik", "bulanti", "sag_ust_karin", "ates", "eklem_agrisi"],
  aciklama: "Viral (A, B, C, E), alkol, ilaç veya otoimmün nedenli karaciğer iltihabı.",
  tedavi: ["Kan testleri (karaciğer enzimleri, hepatit serolojisi)", "Alkol ve gereksiz ilaçlardan (parasetamol dahil) kaçınma", "Tipine göre doktor tedavisi (B ve C için antiviraller)"],
  tcm: { sendrom: "Karaciğer-Safra Nem-Sıcaklığı (Yang sarılık)", formuller: ["Yin Chen Hao Tang", "Xiao Chai Hu Tang"], bitkiler: ["Artemisia capillaris (Yin Chen Hao)", "Gardenia (Zhi Zi)", "Bupleurum (Chai Hu)", "Schisandra (Wu Wei Zi)"] },
  bitkisel: ["Deve dikeni / Silimarin – Avrupa", "Enginar – Akdeniz", "Phyllanthus amarus – Ayurveda", "UYARI: Birçok bitki karaciğere zarar verebilir; doktor onayı olmadan kullanmayın"],
  uyari: "Bilinç bulanıklığı, kanama eğilimi, şiddetli karın ağrısı ACİL'dir."
},
{
  ad: "Hemoroid (Basur)", kat: "Sindirim", aciliyet: 1,
  anahtar: ["makat_agri"],
  sem: ["kanli_diski", "kabizlik", "kasinti"],
  aciklama: "Makat bölgesindeki damarların genişlemesi; ağrı, kaşıntı, parlak kırmızı kanama.",
  tedavi: ["Lifli beslenme, bol su", "Ilık oturma banyosu", "Eczane kremleri/fitiller", "Uzun süre tuvalette oturmama"],
  tcm: { sendrom: "Bağırsakta Nem-Sıcaklık, Kan durgunluğu", formuller: ["Huai Hua San", "Yi Zi Tang"], bitkiler: ["Sophora çiçeği (Huai Hua)", "Sanguisorba (Di Yu)"] },
  bitkisel: ["At kestanesi (Aesculus) – Avrupa", "Cadı fındığı (Hamamelis) kompresi – Kuzey Amerika", "Sarı kantaron yağı – Anadolu", "Aloe vera – Kuzey Afrika"],
  uyari: "Koyu/siyah kanama, dışkı alışkanlığında değişiklik veya 40 yaş üstü ilk kanamada kolon kanseri dışlanmalıdır."
}
]);
