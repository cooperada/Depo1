// Hastalık veritabanı (bölüm 2)
window.HASTALIKLAR = (window.HASTALIKLAR || []).concat([
{
  ad: "Migren", kat: "Baş / Sinir", aciliyet: 1,
  anahtar: ["zonklayan_bas", "isik_hassasiyeti"],
  sem: ["bas_agrisi", "bulanti", "kusma", "bas_donmesi", "bulanik_gorme"],
  aciklama: "Tekrarlayan, genellikle tek taraflı, zonklayıcı, ışık/sese hassasiyetle seyreden baş ağrısı.",
  tedavi: ["Karanlık sessiz odada dinlenme", "Atak başında ağrı kesici veya doktor reçeteli triptan", "Tetikleyici günlüğü (uykusuzluk, açlık, stres, bazı yiyecekler)", "Sık ataklarda koruyucu tedavi"],
  tcm: { sendrom: "Karaciğer Yang yükselmesi, Kan durgunluğu", formuller: ["Tian Ma Gou Teng Yin", "Chuan Xiong Cha Tiao San", "Xue Fu Zhu Yu Tang"], bitkiler: ["Gastrodia (Tian Ma)", "Uncaria (Gou Teng)", "Ligusticum (Chuan Xiong)", "Krizantem (Ju Hua)"] },
  bitkisel: ["Gümüşdüğme (Feverfew – Tanacetum parthenium) – Avrupa", "Butterbur (PA'sız) – Avrupa", "Magnezyum ve B2 vitamini", "Nane yağı şakaklara – Avrupa", "Zencefil – Asya"],
  uyari: "Hayatınızın en şiddetli ani baş ağrısı, ateş+ense sertliği, konuşma bozukluğu veya güçsüzlük ACİL'dir."
},
{
  ad: "Gerilim tipi baş ağrısı", kat: "Baş / Sinir", aciliyet: 1,
  anahtar: ["bas_agrisi", "boyun_agrisi"],
  sem: ["kaygi", "uykusuzluk", "yorgunluk", "konsantrasyon"],
  aciklama: "Başın etrafında bant gibi sıkıştırıcı ağrı; stres ve kas gerginliğiyle ilişkili.",
  tedavi: ["Dinlenme, düzenli uyku", "Boyun-omuz germe egzersizleri, masaj", "Kısa süreli basit ağrı kesici", "Ekran molası, su içme"],
  tcm: { sendrom: "Karaciğer Qi durgunluğu", formuller: ["Xiao Yao San", "Chuan Xiong Cha Tiao San"], bitkiler: ["Bupleurum (Chai Hu)", "Krizantem (Ju Hua)", "Ligusticum (Chuan Xiong)"] },
  bitkisel: ["Nane yağı alına – Avrupa", "Lavanta – Akdeniz", "Melisa (oğul otu) – Anadolu/Avrupa", "Papatya – Avrupa"],
  uyari: "Ağrı karakteri değişirse veya nörolojik belirti eşlik ederse doktora görünün."
},
{
  ad: "Menenjit", kat: "Baş / Sinir", aciliyet: 3,
  anahtar: ["ense_sertligi", "ates", "bas_agrisi"],
  sem: ["isik_hassasiyeti", "kusma", "dokuntu", "konsantrasyon"],
  aciklama: "Beyin zarlarının enfeksiyonu – hayati tehlike taşır.",
  tedavi: ["DERHAL ACİL SERVİS", "Hastanede antibiyotik/antiviral tedavi"],
  tcm: { sendrom: "—", formuller: ["Modern tıbbi tedavi şarttır"], bitkiler: [] },
  bitkisel: ["Bitkisel tedavi UYGUN DEĞİLDİR"],
  uyari: "ACİL! Ateş + ense sertliği + şiddetli baş ağrısı / basmakla solmayan döküntü → 112'yi arayın."
},
{
  ad: "Vertigo / İç kulak kaynaklı baş dönmesi", kat: "Baş / Sinir", aciliyet: 2,
  anahtar: ["bas_donmesi"],
  sem: ["bulanti", "kusma", "kulak_cinlamasi", "bulanik_gorme"],
  aciklama: "Etrafın döndüğü hissi; BPPV (kristal oynaması), vestibüler nörit veya Meniere hastalığı olabilir.",
  tedavi: ["KBB/nöroloji muayenesi", "BPPV için Epley manevrası (doktor yapar/öğretir)", "Bulantı için ilaç (kısa süreli)", "Ani kalkmalardan kaçınma"],
  tcm: { sendrom: "Balgam-Nem başı örtüyor veya Karaciğer Yang yükselmesi", formuller: ["Ban Xia Bai Zhu Tian Ma Tang", "Tian Ma Gou Teng Yin"], bitkiler: ["Gastrodia (Tian Ma)", "Pinellia (Ban Xia)", "Atractylodes (Bai Zhu)"] },
  bitkisel: ["Zencefil (bulantı için) – Asya", "Ginkgo biloba – Çin/Avrupa (kan sulandırıcılarla dikkat)"],
  uyari: "Konuşma bozukluğu, yüzde kayma, kol-bacakta güçsüzlük, çift görme ile birlikte ise İNME olabilir – 112!"
},
{
  ad: "Uykusuzluk (İnsomnia)", kat: "Ruh hali", aciliyet: 1,
  anahtar: ["uykusuzluk"],
  sem: ["yorgunluk", "kaygi", "konsantrasyon", "mutsuzluk", "bas_agrisi", "carpinti"],
  aciklama: "Uykuya dalma veya sürdürme güçlüğü ve gündüz yorgunluğu.",
  tedavi: ["Uyku hijyeni: sabit saat, karanlık-serin oda, ekran yasağı", "Öğleden sonra kafein almama", "Bilişsel davranışçı terapi (BDT-İ) en etkili yöntemdir", "Uyku ilacı yalnızca doktor kontrolünde"],
  tcm: { sendrom: "Kalp-Dalak eksikliği veya Kalp-Böbrek uyumsuzluğu / Karaciğer ateşi", formuller: ["Gui Pi Tang", "Suan Zao Ren Tang", "Tian Wang Bu Xin Dan"], bitkiler: ["Hünnap çekirdeği (Suan Zao Ren)", "Biota tohumu (Bai Zi Ren)", "Poria (Fu Ling)", "Albizia kabuğu (He Huan Pi)"] },
  bitkisel: ["Kediotu (Valeriana) – Avrupa", "Melisa – Anadolu", "Papatya – Avrupa", "Lavanta – Akdeniz", "Çarkıfelek (Passiflora) – Amerika", "Ashwagandha – Ayurveda"],
  uyari: "Uykuda nefes durması/horlama varsa uyku apnesi açısından değerlendirilmelisiniz."
},
{
  ad: "Anksiyete (Kaygı bozukluğu)", kat: "Ruh hali", aciliyet: 1,
  anahtar: ["kaygi"],
  sem: ["carpinti", "uykusuzluk", "terleme", "konsantrasyon", "yorgunluk", "nefes_darligi", "bas_donmesi", "uyusma"],
  aciklama: "Kontrol edilemeyen endişe, gerginlik ve beden belirtileri (çarpıntı, terleme).",
  tedavi: ["Psikoterapi (özellikle BDT)", "Nefes egzersizleri, düzenli egzersiz, meditasyon", "Kafein ve alkolü azaltma", "Gerekirse psikiyatrist ilaç tedavisi"],
  tcm: { sendrom: "Karaciğer Qi durgunluğu, Kalp Yin eksikliği", formuller: ["Xiao Yao San / Jia Wei Xiao Yao San", "Gan Mai Da Zao Tang", "Chai Hu Jia Long Gu Mu Li Tang"], bitkiler: ["Bupleurum (Chai Hu)", "Hünnap (Da Zao)", "Buğday (Fu Xiao Mai)", "Albizia (He Huan Pi)"] },
  bitkisel: ["Melisa – Anadolu", "Lavanta (Silexan kapsül) – Avrupa", "Çarkıfelek – Amerika", "Ashwagandha – Ayurveda", "Rhodiola – Sibirya/İskandinavya", "Kava – Pasifik (karaciğer riski!)"],
  uyari: "Kendine zarar verme düşünceleri varsa hemen yardım alın (112). Göğüs ağrısı kalp kaynaklı olabilir – dışlanmalıdır."
},
{
  ad: "Depresyon", kat: "Ruh hali", aciliyet: 2,
  anahtar: ["mutsuzluk"],
  sem: ["yorgunluk", "uykusuzluk", "istahsizlik", "konsantrasyon", "kilo_kaybi", "kilo_artisi", "kaygi"],
  aciklama: "En az 2 hafta süren çökkün ruh hali, ilgi kaybı, enerji düşüklüğü.",
  tedavi: ["Psikiyatri/psikoloji desteği", "Psikoterapi ve/veya antidepresan", "Düzenli egzersiz, güneş ışığı, sosyal destek", "D vitamini ve B12 düzeyi kontrolü"],
  tcm: { sendrom: "Karaciğer Qi durgunluğu, Kalp-Dalak eksikliği", formuller: ["Xiao Yao San", "Chai Hu Shu Gan San", "Gui Pi Tang"], bitkiler: ["Bupleurum (Chai Hu)", "Cyperus (Xiang Fu)", "Albizia çiçeği (He Huan Hua)", "Gül goncası (Mei Gui Hua)"] },
  bitkisel: ["Sarı kantaron (Hypericum) – Avrupa/Anadolu (DİKKAT: doğum kontrol hapı, antidepresan ve birçok ilaçla ciddi etkileşim!)", "Safran – İran/Anadolu", "Rhodiola – Sibirya", "Omega-3 (balık yağı)"],
  uyari: "İntihar düşünceleri varsa derhal 112'yi arayın veya en yakın acile başvurun."
},
{
  ad: "Hipertansiyon (Yüksek tansiyon)", kat: "Kalp / Dolaşım", aciliyet: 2,
  anahtar: ["bas_agrisi", "kulak_cinlamasi"],
  sem: ["bas_donmesi", "bulanik_gorme", "carpinti", "yorgunluk", "nefes_darligi"],
  aciklama: "Çoğu zaman belirti vermez; ensede ağrı, baş dönmesi, kulak çınlaması olabilir. Tansiyon ölçümü şarttır.",
  tedavi: ["Düzenli tansiyon ölçümü", "Tuzu azaltma (günde <5 g), DASH diyeti", "Kilo verme, egzersiz, sigarayı bırakma", "Doktor gerekli görürse ilaç"],
  tcm: { sendrom: "Karaciğer Yang yükselmesi, Karaciğer-Böbrek Yin eksikliği", formuller: ["Tian Ma Gou Teng Yin", "Qi Ju Di Huang Wan"], bitkiler: ["Gastrodia (Tian Ma)", "Uncaria (Gou Teng)", "Krizantem (Ju Hua)", "Prunella (Xia Ku Cao)"] },
  bitkisel: ["Sarımsak – Akdeniz", "Alıç (Crataegus) – Avrupa/Anadolu", "Hibiskus (Bamya çiçeği) çayı – Afrika/Orta Doğu", "Zeytin yaprağı – Akdeniz", "Not: Meyan kökü tansiyonu YÜKSELTİR"],
  uyari: "Tansiyon 180/120 üzeri + göğüs ağrısı, şiddetli baş ağrısı, konuşma bozukluğu varsa ACİL!"
},
{
  ad: "Kalp krizi / Koroner yetmezlik şüphesi", kat: "Kalp / Dolaşım", aciliyet: 3,
  anahtar: ["gogus_agrisi"],
  sem: ["nefes_darligi", "terleme", "bulanti", "uyusma", "carpinti", "bas_donmesi", "kaygi"],
  aciklama: "Göğüste baskı/sıkışma; sol kola, çeneye, sırta yayılabilir; soğuk terleme eşlik edebilir.",
  tedavi: ["HEMEN 112'yi arayın", "Alerjiniz yoksa ve doktor önermişse 1 aspirin çiğneyin", "Hareket etmeyin, yalnız kalmayın"],
  tcm: { sendrom: "Göğüs Bi (Xiong Bi) – Kan durgunluğu", formuller: ["Acil durumda geleneksel tedavi uygulanmaz"], bitkiler: [] },
  bitkisel: ["Bitkisel tedavi UYGUN DEĞİLDİR"],
  uyari: "ACİL! Her dakika önemlidir – 112."
},
{
  ad: "Kalp yetmezliği", kat: "Kalp / Dolaşım", aciliyet: 2,
  anahtar: ["bacak_sislik", "nefes_darligi"],
  sem: ["yorgunluk", "oksuruk", "carpinti", "kilo_artisi", "sik_idrar"],
  aciklama: "Kalbin pompalama gücünün azalması; efor/yatarken nefes darlığı ve bacaklarda ödem.",
  tedavi: ["Kardiyoloji takibi ve ilaç tedavisi", "Tuz ve sıvı kısıtlaması (doktorun önerisiyle)", "Günlük tartılma"],
  tcm: { sendrom: "Kalp-Böbrek Yang eksikliği, Su taşması", formuller: ["Zhen Wu Tang", "Ling Gui Zhu Gan Tang (yalnızca uzman ve kardiyolog uyumuyla)"], bitkiler: ["Poria (Fu Ling)", "Astragalus (Huang Qi)"] },
  bitkisel: ["Alıç (Crataegus) – Avrupa (yalnızca kardiyolog onayıyla; ilaç etkileşimi olabilir)"],
  uyari: "Yatınca artan nefes darlığı, köpüklü balgam, ani kilo artışında ACİL'e gidin."
},
{
  ad: "Demir eksikliği anemisi", kat: "Genel", aciliyet: 2,
  anahtar: ["solukluk", "yorgunluk"],
  sem: ["bas_donmesi", "carpinti", "nefes_darligi", "sac_dokulmesi", "soguk_intolerans", "konsantrasyon", "bas_agrisi"],
  aciklama: "Kanda hemoglobin düşüklüğü; en sık neden demir eksikliğidir (yetersiz alım, kan kaybı).",
  tedavi: ["Kan sayımı ve ferritin testi", "Doktor önerisiyle demir takviyesi (C vitaminiyle, çay/kahveden uzak)", "Kırmızı et, baklagiller, yeşil yapraklılar", "Kan kaybı nedeni araştırılmalı"],
  tcm: { sendrom: "Qi ve Kan eksikliği, Dalak eksikliği", formuller: ["Ba Zhen Tang", "Dang Gui Bu Xue Tang", "Gui Pi Tang"], bitkiler: ["Angelica sinensis (Dang Gui)", "Astragalus (Huang Qi)", "Rehmannia (Shu Di Huang)", "Goji (Gou Qi Zi)", "Hünnap (Da Zao)"] },
  bitkisel: ["Pekmez (üzüm, dut, keçiboynuzu) – Anadolu", "Isırgan otu – Avrupa", "Kuşburnu (C vitamini) – Anadolu", "Moringa – Afrika/Hindistan", "Spirulina"],
  uyari: "Siyah dışkı, yoğun adet kanaması veya hızlı gelişen halsizlik doktor değerlendirmesi gerektirir."
},
{
  ad: "Hipotiroidi (Tiroid az çalışması)", kat: "Genel", aciliyet: 2,
  anahtar: ["soguk_intolerans", "kilo_artisi", "yorgunluk"],
  sem: ["kabizlik", "cilt_kurulugu", "sac_dokulmesi", "mutsuzluk", "konsantrasyon", "adet_duzensiz", "kas_agrisi"],
  aciklama: "Tiroid hormonu yetersizliği (sık neden: Hashimoto).",
  tedavi: ["TSH, sT4, antikor testleri", "Doktor reçetesiyle levotiroksin", "Düzenli kontrol"],
  tcm: { sendrom: "Dalak-Böbrek Yang eksikliği", formuller: ["Jin Gui Shen Qi Wan", "You Gui Wan"], bitkiler: ["Astragalus (Huang Qi)", "Epimedium (Yin Yang Huo)", "Cinnamon (Rou Gui)"] },
  bitkisel: ["Ashwagandha – Ayurveda", "Selenyum (Brezilya cevizi)", "Not: Yosun/iyot takviyesi doktorsuz alınmamalı (Hashimoto'yu kötüleştirebilir)"],
  uyari: "Hormon ilacını bitkisel ürünlerle değiştirmeyin."
},
{
  ad: "Hipertiroidi (Tiroid fazla çalışması)", kat: "Genel", aciliyet: 2,
  anahtar: ["sicak_intolerans", "kilo_kaybi", "carpinti"],
  sem: ["terleme", "kaygi", "uykusuzluk", "ishal", "yorgunluk", "sac_dokulmesi"],
  aciklama: "Aşırı tiroid hormonu (Graves, nodül vb.).",
  tedavi: ["Tiroid testleri ve endokrinoloji", "Antitiroid ilaç, radyoaktif iyot veya cerrahi", "Çarpıntı için beta bloker (doktor)"],
  tcm: { sendrom: "Karaciğer ateşi, Yin eksikliği", formuller: ["Zhi Bai Di Huang Wan (yalnızca destek)"], bitkiler: ["Prunella (Xia Ku Cao)"] },
  bitkisel: ["Oğul otu / Melisa – Avrupa (hafif destek)", "Lycopus (su ayak otu) – Avrupa"],
  uyari: "Yüksek ateş, bilinç bulanıklığı, çok hızlı nabız 'tiroid krizi' olabilir – ACİL."
},
{
  ad: "Tip 2 Diyabet (Şeker hastalığı)", kat: "Genel", aciliyet: 2,
  anahtar: ["susuzluk", "sik_idrar"],
  sem: ["yorgunluk", "kilo_kaybi", "bulanik_gorme", "uyusma", "kasinti"],
  aciklama: "Kan şekerinin yüksek seyretmesi; çok su içme, çok idrar, yorgunluk.",
  tedavi: ["Açlık şekeri ve HbA1c testi", "Diyet (rafine karbonhidrat azaltma), kilo verme, egzersiz", "Doktor tedavisi (metformin vb.)", "Ayak ve göz kontrolleri"],
  tcm: { sendrom: "Xiao Ke (Tüketici susuzluk) – Yin eksikliği, Kuruluk-Sıcaklık", formuller: ["Liu Wei Di Huang Wan", "Yu Quan Wan", "Bai Hu Jia Ren Shen Tang"], bitkiler: ["Dioscorea (Shan Yao)", "Trichosanthes kökü (Tian Hua Fen)", "Kudzu (Ge Gen)", "Ophiopogon (Mai Dong)"] },
  bitkisel: ["Tarçın (Seylan) – Sri Lanka", "Kudret narı (Momordica) – Asya/Hindistan", "Gymnema sylvestre – Ayurveda", "Çemen otu (Trigonella) – Anadolu/Hindistan", "Berberin (Kadın tuzluğu) – Asya/Avrupa", "DİKKAT: İlaçla birlikte şeker aşırı düşebilir"],
  uyari: "Aşırı susuzluk + kusma + bilinç bulanıklığı veya meyve kokulu nefes (ketoasidoz) ACİL'dir."
},
{
  ad: "İdrar yolu enfeksiyonu (Sistit)", kat: "Üriner", aciliyet: 2,
  anahtar: ["idrarda_yanma", "sik_idrar"],
  sem: ["karin_agrisi", "kanli_idrar", "ates", "yan_agrisi"],
  aciklama: "Mesane enfeksiyonu; kadınlarda sık. Yan ağrısı + ateş böbreğe yayılımı gösterir.",
  tedavi: ["İdrar tahlili/kültür", "Doktor reçetesiyle antibiyotik", "Bol su içme", "İdrarı tutmama"],
  tcm: { sendrom: "Mesanede Nem-Sıcaklık (Re Lin)", formuller: ["Ba Zheng San", "Long Dan Xie Gan Tang"], bitkiler: ["Plantago tohumu (Che Qian Zi)", "Dianthus (Qu Mai)", "Akebia (Mu Tong – yalnızca güvenli tür)", "Gardenia (Zhi Zi)"] },
  bitkisel: ["Turna yemişi (Cranberry) – Kuzey Amerika (önleme)", "Ayı üzümü (Uva ursi) – Avrupa (kısa süreli)", "D-mannoz", "Mısır püskülü çayı – Anadolu", "Maydanoz – Akdeniz"],
  uyari: "Yüksek ateş, titreme, bel/yan ağrısı, kusma varsa böbrek enfeksiyonu olabilir – aynı gün doktora."
},
{
  ad: "Böbrek taşı", kat: "Üriner", aciliyet: 2,
  anahtar: ["yan_agrisi"],
  sem: ["kanli_idrar", "bulanti", "kusma", "sik_idrar", "idrarda_yanma"],
  aciklama: "Böğürden kasığa yayılan, dalgalar halinde çok şiddetli (kolik) ağrı.",
  tedavi: ["Doktor/acil: ağrı kesici ve görüntüleme", "Günde 2,5–3 L su", "Küçük taşlar kendiliğinden düşebilir; büyük taşlarda ESWL/cerrahi", "Tuz ve hayvansal proteini azaltma"],
  tcm: { sendrom: "Taş Lin (Shi Lin) – Nem-Sıcaklık", formuller: ["Shi Wei San", "Ba Zheng San + Jin Qian Cao"], bitkiler: ["Lysimachia (Jin Qian Cao)", "Lygodium sporu (Hai Jin Sha)", "Tavuk taşlığı zarı (Ji Nei Jin)", "Pyrrosia (Shi Wei)"] },
  bitkisel: ["Limon suyu (sitrat) – geleneksel", "Kırk kilit otu / At kuyruğu (Equisetum) – Avrupa/Anadolu", "Phyllanthus niruri ('Taş kıran') – Güney Amerika", "Mısır püskülü – Anadolu", "Isırgan – Avrupa"],
  uyari: "Ateş + taş ağrısı, idrar yapamama veya tek böbrek varlığında ACİL'e gidin."
},
{
  ad: "Adet sancısı (Dismenore)", kat: "Kadın sağlığı", aciliyet: 1, cins: "k",
  anahtar: ["adet_agrisi"],
  sem: ["karin_agrisi", "bel_agrisi", "bulanti", "bas_agrisi", "ishal", "yorgunluk"],
  aciklama: "Adet döneminde alt karında kramp tarzı ağrı. Şiddetliyse endometriozis araştırılmalı.",
  tedavi: ["İbuprofen/naproksen (ağrı başlamadan önce)", "Sıcak su torbası", "Düzenli egzersiz", "Şiddetliyse jinekoloji muayenesi"],
  tcm: { sendrom: "Kan durgunluğu, Rahimde Soğuk", formuller: ["Shao Fu Zhu Yu Tang", "Wen Jing Tang", "Dang Gui Shao Yao San"], bitkiler: ["Angelica (Dang Gui)", "Ligusticum (Chuan Xiong)", "Corydalis (Yan Hu Suo)", "Cyperus (Xiang Fu)", "Kuru zencefil (Gan Jiang)"] },
  bitkisel: ["Zencefil – Asya", "Rezene – Akdeniz", "Hayıt (Vitex agnus-castus) – Akdeniz", "Papatya – Avrupa", "Tarçın – Sri Lanka", "Magnezyum"],
  uyari: "Ağrı ani ve çok şiddetli, adet gecikmesi ile birlikte ise dış gebelik olabilir – ACİL."
},
{
  ad: "Menopoz belirtileri", kat: "Kadın sağlığı", aciliyet: 1, cins: "k",
  anahtar: ["sicak_basmasi"],
  sem: ["terleme", "uykusuzluk", "adet_duzensiz", "kaygi", "mutsuzluk", "carpinti", "eklem_agrisi"],
  aciklama: "Östrojen azalmasına bağlı sıcak basmaları, gece terlemesi, uyku ve duygu durum değişiklikleri.",
  tedavi: ["Jinekolog ile hormon tedavisi/alternatiflerin değerlendirilmesi", "Kafein, alkol, acı baharatı azaltma", "Egzersiz, kalsiyum-D vitamini"],
  tcm: { sendrom: "Böbrek Yin (ve/veya Yang) eksikliği", formuller: ["Zhi Bai Di Huang Wan", "Er Xian Tang", "Jia Wei Xiao Yao San"], bitkiler: ["Rehmannia (Shu Di Huang)", "Anemarrhena (Zhi Mu)", "Epimedium (Yin Yang Huo)", "Goji (Gou Qi Zi)"] },
  bitkisel: ["Karayılan otu (Black cohosh) – Kuzey Amerika", "Kırmızı yonca – Avrupa", "Adaçayı (terleme) – Akdeniz", "Soya izoflavonları – Asya", "Maca – Peru"],
  uyari: "Menopoz sonrası vajinal kanama mutlaka doktora danışılmalıdır."
},
{
  ad: "Vajinal mantar enfeksiyonu (Kandidiyaz)", kat: "Kadın sağlığı", aciliyet: 1, cins: "k",
  anahtar: ["vajinal_akinti"],
  sem: ["kasinti", "idrarda_yanma"],
  aciklama: "Peynir kesiği görünümlü akıntı, kaşıntı ve yanma.",
  tedavi: ["Jinekolog muayenesi (ilk kez veya tekrarlıyorsa)", "Antifungal krem/fitil", "Pamuklu iç çamaşırı, nemden kaçınma"],
  tcm: { sendrom: "Alt ısıtıcıda Nem-Sıcaklık", formuller: ["Yi Huang Tang", "Long Dan Xie Gan Tang"], bitkiler: ["Phellodendron (Huang Bai)", "Sophora flavescens (Ku Shen – dıştan)", "Cnidium (She Chuang Zi – dıştan)"] },
  bitkisel: ["Probiyotik (Lactobacillus) – dünya geneli", "Yoğurt – geleneksel", "Çay ağacı yağı (çok seyreltik, dıştan) – Avustralya"],
  uyari: "Kötü kokulu, renkli akıntı, ateş veya kasık ağrısı başka enfeksiyonları düşündürür – doktora."
}
]);
