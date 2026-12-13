/* Katkı Tarayıcı: veri tabloları ve analiz (DOM kullanmaz) */
var KT = (function () {
  // Sağlık durumu / diyet anahtarları
  var COND = {
    diyabet: 'Diyabet', tansiyon: 'Yüksek tansiyon', kalp: 'Kalp-damar / yüksek kolesterol',
    bobrek: 'Böbrek hastalığı', hamile: 'Hamilelik / emzirme', cocuk: 'Çocuk (12 yaş altı)',
    pku: 'Fenilketonüri (PKU)', colyak: 'Çölyak / gluten hassasiyeti', laktoz: 'Laktoz intoleransı',
    astim: 'Astım / sülfit-aspirin hassasiyeti', ibs: 'Hassas bağırsak (IBS)', gut: 'Gut',
    migren: 'Migren', alerji: 'Gıda alerjisi'
  };
  var DIET = { vegan: 'Vegan', vejetaryen: 'Vejetaryen', helal: 'Helal hassasiyeti' };

  // Katkı tablosu: [kod, ad, görev, zarar 0-10, ADI mg/kg/gün (null: belirlenmemiş), kaçınması gerekenler, vegan y/n/m, helal h/x/s, not, türkçe adlar]
  var A = [
    ['E100','Kurkumin','Renklendirici',1,3,[],'y','h','Zerdeçaldan elde edilir.',['kurkumin']],
    ['E101','Riboflavin (B2 vitamini)','Renklendirici',0,null,[],'y','h','Vitamin.',['riboflavin']],
    ['E102','Tartrazin','Sentetik sarı boya',7,7.5,['cocuk','astim','alerji'],'y','h','AB\'de "çocuklarda aktivite ve dikkat üzerinde olumsuz etkisi olabilir" uyarısı zorunlu.',['tartrazin']],
    ['E104','Kinolin sarısı','Sentetik sarı boya',7,0.5,['cocuk','alerji'],'y','h','Çocuklarda hiperaktivite uyarısı gerektiren boyalardan.',['kinolin sarısı']],
    ['E110','Gün batımı sarısı FCF','Sentetik turuncu boya',7,4,['cocuk','astim','alerji'],'y','h','Çocuklarda hiperaktivite uyarısı gerektiren boyalardan.',['gün batımı sarısı','sunset yellow']],
    ['E120','Karmin (koşnil)','Kırmızı boya',4,5,['alerji'],'n','x','Böceklerden elde edilir; çoğu helal sertifika kuruluşu kabul etmez, vegan değildir.',['karmin','koşnil','koşinil']],
    ['E122','Azorubin (karmosin)','Sentetik kırmızı boya',7,4,['cocuk','alerji'],'y','h','Çocuklarda hiperaktivite uyarısı gerektiren boyalardan.',['azorubin','karmosin']],
    ['E123','Amarant','Sentetik kırmızı boya',8,0.15,['cocuk','alerji'],'y','h','ABD\'de gıdada yasak.',['amarant']],
    ['E124','Ponso 4R','Sentetik kırmızı boya',7,0.7,['cocuk','astim','alerji'],'y','h','Çocuklarda hiperaktivite uyarısı gerektiren boyalardan.',['ponso 4r','ponceau']],
    ['E127','Eritrozin','Sentetik pembe boya',6,0.1,['cocuk'],'y','h','Yüksek dozda tiroidi etkileyebilir.',['eritrozin']],
    ['E129','Allura kırmızısı AC','Sentetik kırmızı boya',7,7,['cocuk','alerji'],'y','h','Çocuklarda hiperaktivite uyarısı gerektiren boyalardan.',['allura kırmızısı']],
    ['E131','Patent mavisi V','Sentetik mavi boya',5,5,['alerji'],'y','h','Nadiren alerjik tepki.',['patent mavisi']],
    ['E132','İndigotin','Sentetik mavi boya',4,5,['alerji'],'y','h','',['indigotin','indigo karmin']],
    ['E133','Parlak mavi FCF','Sentetik mavi boya',3,6,[],'y','h','',['parlak mavi','brilliant blue']],
    ['E140','Klorofil','Yeşil renklendirici',0,null,[],'y','h','Bitkisel.',['klorofil']],
    ['E141','Bakır klorofil','Yeşil renklendirici',1,15,[],'y','h','',['bakır klorofil']],
    ['E150a','Sade karamel','Renklendirici',1,null,[],'y','h','',[]],
    ['E150b','Kostik sülfit karamel','Renklendirici',2,300,[],'y','h','',[]],
    ['E150c','Amonyak karamel','Renklendirici',4,100,['cocuk'],'y','h','Üretimde 4-MEI yan ürünü oluşabilir.',[]],
    ['E150d','Sülfit amonyak karamel','Renklendirici (kola vb.)',4,300,['cocuk'],'y','h','Üretimde 4-MEI yan ürünü oluşabilir.',['karamel renklendirici']],
    ['E151','Parlak siyah BN','Sentetik siyah boya',6,5,['cocuk','alerji'],'y','h','',['parlak siyah']],
    ['E153','Bitkisel karbon','Siyah renklendirici',2,null,[],'y','h','',['bitkisel karbon']],
    ['E155','Kahverengi HT','Sentetik kahverengi boya',6,1.5,['cocuk','alerji'],'y','h','',['kahverengi ht']],
    ['E160a','Karotenler','Renklendirici',0,null,[],'y','h','A vitamini öncüsü.',['beta karoten','beta-karoten','karoten']],
    ['E160b','Annatto (biksin)','Renklendirici',3,12,['alerji'],'y','h','Nadiren alerji yapabilir.',['annatto','biksin']],
    ['E160c','Kırmızı biber ekstraktı','Renklendirici',0,24,[],'y','h','',['paprika ekstraktı','kırmızı biber ekstraktı']],
    ['E160d','Likopen','Renklendirici',0,0.5,[],'y','h','Domatesten.',['likopen']],
    ['E160e','Beta-apo-8\'-karotenal','Renklendirici',1,0.3,[],'y','h','',[]],
    ['E161b','Lutein','Renklendirici',0,1,[],'y','h','',['lutein']],
    ['E162','Pancar kırmızısı','Renklendirici',0,null,[],'y','h','Kırmızı pancardan.',['pancar kırmızısı','betanin']],
    ['E163','Antosiyaninler','Renklendirici',0,null,[],'y','h','Meyve ve sebzelerden.',['antosiyanin']],
    ['E170','Kalsiyum karbonat','Renklendirici / asitlik düzenleyici',0,null,[],'y','h','',['kalsiyum karbonat']],
    ['E171','Titanyum dioksit','Beyaz renklendirici',9,null,['hamile','cocuk'],'y','h','Genetik hasar şüphesi nedeniyle AB\'de 2022\'den beri gıdada yasak.',['titanyum dioksit']],
    ['E172','Demir oksitler','Renklendirici',1,null,[],'y','h','',['demir oksit']],
    ['E173','Alüminyum','Gümüş renklendirici',7,null,['bobrek','cocuk'],'y','h','Alüminyum birikimi böbrek hastalarında sorun olabilir.',[]],
    ['E174','Gümüş','Renklendirici',3,null,[],'y','h','',[]],
    ['E175','Altın','Renklendirici',2,null,[],'y','h','',[]],
    ['E200','Sorbik asit','Koruyucu',1,11,[],'y','h','',['sorbik asit']],
    ['E202','Potasyum sorbat','Koruyucu',1,11,[],'y','h','',['potasyum sorbat']],
    ['E203','Kalsiyum sorbat','Koruyucu',1,11,[],'y','h','',['kalsiyum sorbat']],
    ['E210','Benzoik asit','Koruyucu',5,5,['astim','cocuk','alerji'],'y','h','Astım ve aspirin hassasiyetinde tepki yapabilir.',['benzoik asit']],
    ['E211','Sodyum benzoat','Koruyucu',5,5,['astim','cocuk','alerji'],'y','h','C vitamini ile birlikte az miktarda benzen oluşabilir; boyalarla birlikte çocuklarda hiperaktiviteyle ilişkilendirildi.',['sodyum benzoat']],
    ['E212','Potasyum benzoat','Koruyucu',5,5,['astim','cocuk'],'y','h','',['potasyum benzoat']],
    ['E213','Kalsiyum benzoat','Koruyucu',5,5,['astim','cocuk'],'y','h','',['kalsiyum benzoat']],
    ['E214','Etil paraben','Koruyucu',5,10,['hamile','cocuk'],'y','h','Hormon benzeri etki şüphesi.',['etil paraben']],
    ['E218','Metil paraben','Koruyucu',5,10,['hamile','cocuk'],'y','h','Hormon benzeri etki şüphesi.',['metil paraben']],
    ['E220','Kükürt dioksit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfitler astımlılarda nefes darlığı yapabilir; zorunlu alerjen.',['kükürt dioksit']],
    ['E221','Sodyum sülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',['sodyum sülfit']],
    ['E222','Sodyum bisülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',['sodyum bisülfit']],
    ['E223','Sodyum metabisülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',['sodyum metabisülfit']],
    ['E224','Potasyum metabisülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',['potasyum metabisülfit']],
    ['E226','Kalsiyum sülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',[]],
    ['E228','Potasyum bisülfit','Koruyucu',6,0.7,['astim','alerji'],'y','h','Sülfit.',[]],
    ['E234','Nisin','Koruyucu',1,1,[],'y','h','',['nisin']],
    ['E235','Natamisin','Koruyucu (küf önleyici)',2,0.3,[],'y','h','',['natamisin']],
    ['E249','Potasyum nitrit','Koruyucu (et ürünleri)',8,0.07,['hamile','cocuk','migren'],'y','h','Pişirmede kanserojen nitrozaminler oluşabilir; işlenmiş et grubundadır.',['potasyum nitrit']],
    ['E250','Sodyum nitrit','Koruyucu (et ürünleri)',8,0.07,['hamile','cocuk','migren'],'y','h','Pişirmede kanserojen nitrozaminler oluşabilir; işlenmiş et grubundadır.',['sodyum nitrit']],
    ['E251','Sodyum nitrat','Koruyucu',6,3.7,['hamile','cocuk'],'y','h','Vücutta nitrite dönüşebilir.',['sodyum nitrat']],
    ['E252','Potasyum nitrat','Koruyucu',6,3.7,['hamile','cocuk'],'y','h','Vücutta nitrite dönüşebilir.',['potasyum nitrat']],
    ['E260','Asetik asit','Asitlik düzenleyici',0,null,[],'y','h','Sirke asidi.',['asetik asit']],
    ['E261','Potasyum asetat','Asitlik düzenleyici',0,null,[],'y','h','',['potasyum asetat']],
    ['E262','Sodyum asetatlar','Asitlik düzenleyici',0,null,[],'y','h','',['sodyum asetat','sodyum diasetat']],
    ['E263','Kalsiyum asetat','Asitlik düzenleyici',0,null,[],'y','h','',['kalsiyum asetat']],
    ['E270','Laktik asit','Asitlik düzenleyici',0,null,[],'y','h','Genelde bitkisel fermantasyonla üretilir.',['laktik asit']],
    ['E280','Propiyonik asit','Koruyucu (ekmek)',2,null,[],'y','h','',['propiyonik asit']],
    ['E281','Sodyum propiyonat','Koruyucu',2,null,[],'y','h','',['sodyum propiyonat']],
    ['E282','Kalsiyum propiyonat','Koruyucu (ekmek)',2,null,[],'y','h','',['kalsiyum propiyonat']],
    ['E290','Karbondioksit','Gaz',0,null,[],'y','h','',['karbondioksit']],
    ['E296','Malik asit','Asitlik düzenleyici',0,null,[],'y','h','',['malik asit']],
    ['E297','Fumarik asit','Asitlik düzenleyici',0,6,[],'y','h','',['fumarik asit']],
    ['E300','Askorbik asit (C vitamini)','Antioksidan',0,null,[],'y','h','',['askorbik asit']],
    ['E301','Sodyum askorbat','Antioksidan',0,null,[],'y','h','',['sodyum askorbat']],
    ['E302','Kalsiyum askorbat','Antioksidan',0,null,[],'y','h','',['kalsiyum askorbat']],
    ['E304','Askorbil palmitat','Antioksidan',0,null,[],'y','h','',['askorbil palmitat']],
    ['E306','Tokoferoller (E vitamini)','Antioksidan',0,null,[],'y','h','',['tokoferol']],
    ['E307','Alfa-tokoferol','Antioksidan',0,null,[],'y','h','',['alfa-tokoferol','alfa tokoferol']],
    ['E310','Propil gallat','Antioksidan',5,0.5,['astim','cocuk','alerji'],'y','h','',['propil gallat']],
    ['E319','TBHQ','Antioksidan',6,0.7,['cocuk'],'y','h','',['tbhq','tersiyer bütil hidrokinon']],
    ['E320','BHA','Antioksidan',7,1,['hamile','cocuk'],'y','h','IARC tarafından "insanlar için olası kanserojen" (2B) grubunda.',['bha','bütillenmiş hidroksianisol']],
    ['E321','BHT','Antioksidan',5,0.25,['hamile','cocuk'],'y','h','',['bht','bütillenmiş hidroksitoluen']],
    ['E322','Lesitin','Emülgatör',0,null,[],'m','h','Genelde soya veya ayçiçeğinden; yumurtadan da elde edilebilir.',['lesitin','lecithin']],
    ['E325','Sodyum laktat','Asitlik düzenleyici',0,null,[],'y','h','',['sodyum laktat']],
    ['E326','Potasyum laktat','Asitlik düzenleyici',0,null,[],'y','h','',['potasyum laktat']],
    ['E327','Kalsiyum laktat','Asitlik düzenleyici',0,null,[],'y','h','',['kalsiyum laktat']],
    ['E330','Sitrik asit','Asitlik düzenleyici',0,null,[],'y','h','Limon tuzu; diş minesini aşındırabilir.',['sitrik asit','limon tuzu']],
    ['E331','Sodyum sitratlar','Asitlik düzenleyici',0,null,[],'y','h','',['sodyum sitrat','trisodyum sitrat']],
    ['E332','Potasyum sitratlar','Asitlik düzenleyici',0,null,[],'y','h','',['potasyum sitrat']],
    ['E333','Kalsiyum sitratlar','Asitlik düzenleyici',0,null,[],'y','h','',['kalsiyum sitrat']],
    ['E334','Tartarik asit','Asitlik düzenleyici',0,240,[],'y','h','Üzümden elde edilir, alkol içermez.',['tartarik asit']],
    ['E335','Sodyum tartaratlar','Asitlik düzenleyici',0,240,[],'y','h','',['sodyum tartarat']],
    ['E336','Potasyum tartaratlar (krem tartar)','Kabartıcı',0,240,[],'y','h','',['potasyum tartarat','krem tartar']],
    ['E338','Fosforik asit','Asitlik düzenleyici (kola)',4,40,['bobrek'],'y','h','Fazlası böbrek ve kemik sağlığı için sakıncalı olabilir.',['fosforik asit']],
    ['E339','Sodyum fosfatlar','Asitlik düzenleyici / emülgatör',3,40,['bobrek'],'y','h','Fosfat katkıları böbrek hastalarında kısıtlanır.',['sodyum fosfat','disodyum fosfat','trisodyum fosfat']],
    ['E340','Potasyum fosfatlar','Asitlik düzenleyici',3,40,['bobrek'],'y','h','',['potasyum fosfat','dipotasyum fosfat']],
    ['E341','Kalsiyum fosfatlar','Asitlik düzenleyici / kabartıcı',3,40,['bobrek'],'y','h','',['kalsiyum fosfat','monokalsiyum fosfat','trikalsiyum fosfat']],
    ['E343','Magnezyum fosfatlar','Topaklanmayı önleyici',3,40,['bobrek'],'y','h','',[]],
    ['E385','Kalsiyum disodyum EDTA','Koruyucu / antioksidan',4,1.9,['bobrek'],'y','h','',['edta']],
    ['E392','Biberiye ekstraktı','Antioksidan',0,1,[],'y','h','',['biberiye ekstraktı']],
    ['E400','Aljinik asit','Kıvam verici',0,null,[],'y','h','Deniz yosunundan.',['aljinik asit']],
    ['E401','Sodyum aljinat','Kıvam verici',0,null,[],'y','h','',['sodyum aljinat']],
    ['E406','Agar','Jelleştirici',0,null,[],'y','h','Deniz yosunundan.',['agar']],
    ['E407','Karragenan','Kıvam verici',4,75,['ibs'],'y','h','Hassas bağırsak ve iltihabi bağırsak hastalığında sakıncalı olabilir.',['karragenan','karagenan']],
    ['E407a','İşlenmiş Eucheuma yosunu','Kıvam verici',4,75,['ibs'],'y','h','',[]],
    ['E410','Keçiboynuzu gamı','Kıvam verici',0,null,[],'y','h','',['keçiboynuzu gamı','keçiboynuzu zamkı','harnup gamı']],
    ['E412','Guar gamı','Kıvam verici',0,null,[],'y','h','',['guar gam','guar zamkı']],
    ['E413','Kitre zamkı','Kıvam verici',1,null,[],'y','h','',['kitre']],
    ['E414','Arap zamkı','Kıvam verici',0,null,[],'y','h','',['arap zamkı','akasya gamı']],
    ['E415','Ksantan gamı','Kıvam verici',0,null,[],'y','h','',['ksantan']],
    ['E417','Tara gamı','Kıvam verici',0,null,[],'y','h','',['tara gamı']],
    ['E418','Gellan gamı','Kıvam verici',0,null,[],'y','h','',['gellan']],
    ['E420','Sorbitol','Tatlandırıcı (şeker alkolü)',2,null,['ibs'],'y','h','Fazlası ishal ve gaz yapabilir.',['sorbitol']],
    ['E421','Mannitol','Tatlandırıcı (şeker alkolü)',2,null,['ibs'],'y','h','Fazlası ishal yapabilir.',['mannitol']],
    ['E422','Gliserol','Nem tutucu',1,null,[],'m','s','Bitkisel ya da hayvansal yağdan elde edilebilir; kaynağı belirtilmez.',['gliserol','gliserin']],
    ['E425','Konjak','Kıvam verici',2,null,['cocuk'],'y','h','Mini jölelerde boğulma riski nedeniyle kısıtlanır.',['konjak']],
    ['E432','Polisorbat 20','Emülgatör',3,25,['ibs'],'m','s','Hayvansal yağ asidi içerebilir.',[]],
    ['E433','Polisorbat 80','Emülgatör',3,25,['ibs'],'m','s','Bağırsak florasına etkisi araştırılıyor; hayvansal yağ asidi içerebilir.',['polisorbat']],
    ['E440','Pektin','Jelleştirici',0,null,[],'y','h','Meyveden.',['pektin']],
    ['E441','Jelatin','Jelleştirici',1,null,[],'n','s','Hayvan derisi ve kemiğinden; domuz kaynaklı olabilir. Kaynağı ve helal belgesi belirtilmedikçe şüphelidir.',['jelatin']],
    ['E450','Difosfatlar','Kabartıcı / emülgatör',3,40,['bobrek'],'y','h','Fosfat katkıları böbrek hastalarında kısıtlanır.',['difosfat','pirofosfat','disodyum difosfat','sodyum asit pirofosfat']],
    ['E451','Trifosfatlar','Emülgatör',3,40,['bobrek'],'y','h','',['trifosfat','sodyum tripolifosfat']],
    ['E452','Polifosfatlar','Emülgatör',3,40,['bobrek'],'y','h','',['polifosfat']],
    ['E460','Selüloz','Dolgu / kıvam verici',0,null,[],'y','h','',['selüloz','mikrokristal selüloz']],
    ['E461','Metil selüloz','Kıvam verici',1,null,[],'y','h','',['metil selüloz']],
    ['E464','Hidroksipropil metil selüloz','Kıvam verici',1,null,[],'y','h','',['hidroksipropil metil selüloz','hpmc']],
    ['E466','Karboksimetil selüloz (CMC)','Kıvam verici',3,null,['ibs'],'y','h','Bağırsak florasını bozabileceğine dair bulgular var.',['karboksimetil selüloz','sodyum karboksimetil selüloz','cmc']],
    ['E470a','Yağ asidi tuzları','Topaklanmayı önleyici',1,null,[],'m','s','Hayvansal yağdan elde edilebilir.',[]],
    ['E471','Yağ asitlerinin mono- ve digliseritleri','Emülgatör',2,null,[],'m','s','Bitkisel ya da hayvansal (domuz dahil) yağdan elde edilebilir; az miktarda trans yağ içerebilir.',['mono ve digliserit','mono- ve digliserit','monogliserit']],
    ['E472a','Mono- ve digliseritlerin asetik asit esterleri','Emülgatör',2,null,[],'m','s','Kaynağı hayvansal olabilir.',[]],
    ['E472b','Mono- ve digliseritlerin laktik asit esterleri','Emülgatör',2,null,[],'m','s','Kaynağı hayvansal olabilir.',[]],
    ['E472c','Mono- ve digliseritlerin sitrik asit esterleri','Emülgatör',2,null,[],'m','s','Kaynağı hayvansal olabilir.',[]],
    ['E472e','DATEM','Emülgatör (ekmek)',2,null,[],'m','s','Kaynağı hayvansal olabilir.',['datem']],
    ['E473','Sakaroz esterleri','Emülgatör',2,40,[],'m','s','',[]],
    ['E475','Poligliserol esterleri','Emülgatör',2,25,[],'m','s','',[]],
    ['E476','Poligliserol polirisinoleat (PGPR)','Emülgatör (çikolata)',2,25,[],'y','h','Hint yağından.',['pgpr','poligliserol polirisinoleat']],
    ['E477','Propilen glikol esterleri','Emülgatör',2,25,[],'m','s','',[]],
    ['E481','Sodyum stearoil laktilat','Emülgatör',2,22,[],'m','s','Kaynağı hayvansal olabilir.',['sodyum stearoil laktilat','sodyum stearoil-2-laktilat']],
    ['E482','Kalsiyum stearoil laktilat','Emülgatör',2,22,[],'m','s','Kaynağı hayvansal olabilir.',['kalsiyum stearoil laktilat']],
    ['E491','Sorbitan monostearat','Emülgatör',2,10,[],'m','s','',['sorbitan monostearat']],
    ['E492','Sorbitan tristearat','Emülgatör',2,10,[],'m','s','',['sorbitan tristearat']],
    ['E500','Sodyum karbonatlar (karbonat)','Kabartıcı',0,null,[],'y','h','Sodyum bikarbonat; tuz alımına az katkı yapar.',['sodyum bikarbonat','sodyum hidrojen karbonat','sodyum karbonat']],
    ['E501','Potasyum karbonatlar','Kabartıcı',0,null,[],'y','h','',['potasyum karbonat']],
    ['E503','Amonyum karbonatlar','Kabartıcı',0,null,[],'y','h','',['amonyum bikarbonat','amonyum karbonat','amonyum hidrojen karbonat']],
    ['E504','Magnezyum karbonatlar','Topaklanmayı önleyici',0,null,[],'y','h','',['magnezyum karbonat']],
    ['E508','Potasyum klorür','Tuz ikamesi',1,null,['bobrek'],'y','h','Böbrek hastalarında potasyum yükü oluşturabilir.',['potasyum klorür']],
    ['E509','Kalsiyum klorür','Sertleştirici',0,null,[],'y','h','',['kalsiyum klorür']],
    ['E511','Magnezyum klorür','Pıhtılaştırıcı',0,null,[],'y','h','',['magnezyum klorür']],
    ['E516','Kalsiyum sülfat','Pıhtılaştırıcı',0,null,[],'y','h','',['kalsiyum sülfat']],
    ['E524','Sodyum hidroksit','Asitlik düzenleyici',0,null,[],'y','h','',['sodyum hidroksit']],
    ['E535','Sodyum ferrosiyanür','Topaklanmayı önleyici (tuz)',2,0.03,[],'y','h','',['sodyum ferrosiyanür']],
    ['E536','Potasyum ferrosiyanür','Topaklanmayı önleyici (tuz)',2,0.03,[],'y','h','',['potasyum ferrosiyanür']],
    ['E551','Silisyum dioksit','Topaklanmayı önleyici',2,null,[],'y','h','Nano parçacık içeriği yeniden değerlendiriliyor.',['silisyum dioksit','silikon dioksit']],
    ['E552','Kalsiyum silikat','Topaklanmayı önleyici',1,null,[],'y','h','',['kalsiyum silikat']],
    ['E553b','Talk','Topaklanmayı önleyici',2,null,[],'y','h','',['talk']],
    ['E554','Sodyum alüminyum silikat','Topaklanmayı önleyici',5,null,['bobrek'],'y','h','Alüminyum içerir.',['sodyum alüminyum silikat']],
    ['E556','Kalsiyum alüminyum silikat','Topaklanmayı önleyici',5,null,['bobrek'],'y','h','Alüminyum içerir.',[]],
    ['E559','Alüminyum silikat','Topaklanmayı önleyici',5,null,['bobrek'],'y','h','Alüminyum içerir.',[]],
    ['E570','Stearik asit','Topaklanmayı önleyici',1,null,[],'m','s','Hayvansal yağdan elde edilebilir.',['stearik asit']],
    ['E575','Glukono delta lakton','Asitlik düzenleyici',0,null,[],'y','h','',['glukono delta lakton']],
    ['E620','Glutamik asit','Lezzet artırıcı',3,30,['migren'],'y','h','Glutamatlar için grup ADI 30 mg/kg; hassas kişilerde baş ağrısı yapabilir.',['glutamik asit']],
    ['E621','Monosodyum glutamat (MSG)','Lezzet artırıcı',3,30,['migren','tansiyon'],'y','h','Hassas kişilerde baş ağrısı, çarpıntı bildirilmiştir; sodyum içerir. Glutamatlar için grup ADI 30 mg/kg.',['monosodyum glutamat','msg','çin tuzu']],
    ['E622','Monopotasyum glutamat','Lezzet artırıcı',3,30,['migren','bobrek'],'y','h','',['monopotasyum glutamat']],
    ['E627','Disodyum guanilat','Lezzet artırıcı',3,null,['gut','astim'],'m','s','Pürin içerir; balık veya etten elde edilebilir.',['disodyum guanilat','disodyum 5\'-guanilat']],
    ['E631','Disodyum inozinat','Lezzet artırıcı',3,null,['gut','astim'],'m','s','Pürin içerir; et veya balıktan elde edilebilir.',['disodyum inozinat','disodyum inosinat']],
    ['E635','Disodyum 5\'-ribonükleotitler','Lezzet artırıcı',3,null,['gut','astim'],'m','s','Pürin içerir; hayvansal kaynaklı olabilir.',['disodyum ribonükleotit','ribonükleotit']],
    ['E640','Glisin','Lezzet artırıcı',0,null,[],'m','s','',['glisin']],
    ['E900','Dimetil polisiloksan','Köpük önleyici',1,17,[],'y','h','',['dimetil polisiloksan']],
    ['E901','Balmumu','Parlatıcı',0,null,[],'n','h','Arı ürünü; vejetaryenler için uygundur.',['balmumu','bal mumu']],
    ['E903','Karnauba mumu','Parlatıcı',0,null,[],'y','h','Palmiye yaprağından.',['karnauba']],
    ['E904','Şellak','Parlatıcı',1,null,[],'n','s','Böcek salgısından.',['şellak']],
    ['E905','Mikrokristal mum','Parlatıcı',2,null,[],'y','h','Petrol kökenli.',['mikrokristal mum']],
    ['E920','L-sistein','Un işlem maddesi',1,null,[],'m','s','Kuş tüyü veya insan saçından elde edilebilir; mikrobiyal olanı da var.',['l-sistein','sistein']],
    ['E941','Azot','Ambalaj gazı',0,null,[],'y','h','',['azot']],
    ['E950','Asesülfam K','Tatlandırıcı',4,15,['hamile','cocuk'],'y','h','Çocuklar için tatlandırıcılı ürün önerilmez.',['asesülfam','acesulfame']],
    ['E951','Aspartam','Tatlandırıcı',5,40,['pku','hamile','cocuk','migren'],'y','h','Fenilalanin kaynağıdır, PKU hastaları tüketmemeli. IARC 2023\'te "olası kanserojen" (2B) grubuna aldı.',['aspartam']],
    ['E952','Siklamat','Tatlandırıcı',5,7,['hamile','cocuk'],'y','h','ABD\'de gıdada yasak.',['siklamat','sodyum siklamat']],
    ['E953','İzomalt','Tatlandırıcı (şeker alkolü)',2,null,['ibs'],'y','h','Fazlası ishal yapabilir.',['izomalt']],
    ['E954','Sakarin','Tatlandırıcı',4,9,['hamile','cocuk'],'y','h','',['sakarin']],
    ['E955','Sukraloz','Tatlandırıcı',4,15,['hamile','cocuk','ibs'],'y','h','Yüksek ısıda pişirmede sakıncalı bileşikler oluşabileceği tartışılıyor.',['sukraloz']],
    ['E957','Taumatin','Tatlandırıcı',1,null,[],'y','h','',['taumatin']],
    ['E959','Neohesperidin DC','Tatlandırıcı',1,5,[],'y','h','',['neohesperidin']],
    ['E960','Steviol glikozitleri (stevia)','Tatlandırıcı',1,4,[],'y','h','',['steviol','stevia']],
    ['E961','Neotam','Tatlandırıcı',3,2,['cocuk'],'y','h','',['neotam']],
    ['E962','Aspartam-asesülfam tuzu','Tatlandırıcı',5,null,['pku','hamile','cocuk'],'y','h','Fenilalanin kaynağıdır.',[]],
    ['E965','Maltitol','Tatlandırıcı (şeker alkolü)',2,null,['ibs','diyabet'],'y','h','Kan şekerini bir miktar yükseltir; fazlası ishal yapabilir.',['maltitol']],
    ['E966','Laktitol','Tatlandırıcı (şeker alkolü)',2,null,['ibs','laktoz'],'n','h','Sütten elde edilir; vejetaryenler için uygundur.',['laktitol']],
    ['E967','Ksilitol','Tatlandırıcı (şeker alkolü)',2,null,['ibs'],'y','h','Köpekler için çok küçük miktarda bile öldürücüdür.',['ksilitol']],
    ['E968','Eritritol','Tatlandırıcı (şeker alkolü)',3,null,['kalp','ibs'],'y','h','2023 çalışmalarında yüksek kan düzeyleri pıhtılaşma riskiyle ilişkilendirildi.',['eritritol']],
    ['E969','Advantam','Tatlandırıcı',2,5,['cocuk'],'y','h','',['advantam']],
    ['E1105','Lizozim','Koruyucu',1,null,['alerji'],'n','h','Yumurtadan elde edilir; vejetaryenler için uygundur.',['lizozim']],
    ['E1200','Polidekstroz','Dolgu',1,null,['ibs'],'y','h','',['polidekstroz']],
    ['E1404','Okside nişasta','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1412','Distarch fosfat','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1414','Asetile distarch fosfat','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1420','Asetile nişasta','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1422','Asetile distarch adipat','Modifiye nişasta',1,null,[],'y','h','',['modifiye nişasta','modifiye mısır nişastası']],
    ['E1442','Hidroksipropil distarch fosfat','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1450','Nişasta sodyum oktenil süksinat','Modifiye nişasta',1,null,[],'y','h','',[]],
    ['E1510','Etanol (alkol)','Taşıyıcı / çözücü',3,null,['hamile','cocuk'],'y','x','Alkoldür.',['etanol','etil alkol']],
    ['E1518','Gliseril triasetat (triasetin)','Nem tutucu',1,null,[],'m','s','',['triasetin']],
    ['E1520','Propilen glikol','Nem tutucu / taşıyıcı',2,25,['cocuk'],'y','h','',['propilen glikol']],
    ['E542','Kemik fosfatı','Topaklanmayı önleyici',2,null,[],'n','s','Hayvan kemiğinden elde edilir.',['kemik fosfatı']],
    ['E913','Lanolin','Parlatıcı',1,null,[],'n','s','Koyun yünü yağından; vejetaryenler için uygundur.',['lanolin']]
  ];
  var VEG_OK = { E901: 1, E904: 1, E913: 1, E966: 1, E1105: 1 };
  var ADD = {};
  A.forEach(function (r) { ADD[r[0]] = { code: r[0], name: r[1], fn: r[2], harm: r[3], adi: r[4], avoid: r[5], vegan: r[6], halal: r[7], note: r[8], alias: r[9] }; });

  function low(s) { return String(s || '').toLocaleLowerCase('tr'); }
  var L = 'a-zçğıöşüâîûéè0-9';
  function rx(word) {
    var full = word.charAt(word.length - 1) === '$';
    var w = (full ? word.slice(0, -1) : word).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^' + L + '])' + w + (full ? '(?![' + L + '])' : ''), 'i');
  }
  var rxCache = {};
  function has(text, words) {
    var out = [];
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var r = rxCache[w] || (rxCache[w] = rx(w));
      if (r.test(text)) out.push(w.replace(/\$$/, ''));
    }
    return out;
  }

  // İçerik anahtar kelimeleri (küçük harf, Türkçe)
  var KW = {
    meat: ['et$', 'eti$', 'etli$', 'et suyu', 'tavuk', 'hindi', 'sığır', 'dana', 'kuzu', 'koyun eti', 'domuz', 'jambon', 'sucuk', 'salam', 'sosis', 'pastırma', 'kavurma', 'ciğer', 'hayvansal yağ', 'iç yağı', 'kuyruk yağı', 'kolajen', 'kemik suyu', 'tavuk suyu', 'chicken', 'beef', 'pork', 'chicken', 'beef$', 'pork$', 'bacon', 'ham$', 'meat$', 'lamb$', 'veal$'],
    fish: ['balık', 'ton balığı', 'somon', 'hamsi', 'sardalya', 'ançüez', 'karides', 'midye', 'kalamar', 'yengeç', 'ıstakoz', 'havyar', 'balık yağı', 'kabuklu deniz', 'fish$', 'tuna$', 'salmon', 'anchov', 'shrimp', 'prawn', 'crustacean', 'mollusc'],
    dairy: ['süt', 'laktoz', 'peynir', 'peyniraltı', 'peynir altı', 'kazein', 'kazeinat', 'tereyağ', 'krema', 'kaymak', 'yoğurt', 'ayran', 'whey', 'laktoserum', 'sütlü', 'milk', 'cheese', 'butter$', 'cream$', 'casein', 'lactose', 'yoghurt', 'yogurt'],
    egg: ['yumurta', 'egg$', 'eggs$', 'albumen'],
    honey: ['bal$', 'balı$', 'arı sütü', 'propolis', 'polen', 'honey'],
    gelatin: ['jelatin', 'gelatin'],
    pork: ['domuz', 'pork', 'lard$', 'bacon'],
    alcohol: ['alkol', 'ethanol', 'şarap', 'bira$', 'rom$', 'likör', 'konyak', 'viski', 'votka', 'brendi', 'wine', 'rum$'],
    alcoholFree: ['alkolsüz', 'alkol içermez', 'alkolden arındırılmış', 'alcohol free', 'non-alcoholic'],
    gluten: ['buğday', 'arpa$', 'arpa unu', 'arpa malt', 'çavdar', 'gluten', 'irmik', 'bulgur', 'kepek', 'kavılca', 'spelt', 'malt$', 'malt ekstrakt', 'malt unu', 'galeta', 'kuskus', 'şehriye', 'wheat', 'barley', 'rye'],
    oats: ['yulaf', 'oat$', 'oats$'],
    glutenFree: ['glutensiz', 'gluten içermez', 'gluten free'],
    lactoseFree: ['laktozsuz', 'laktoz içermez', 'lactose free', 'lactose-free'],
    palm: ['palm yağı', 'palm$', 'palmiye yağı', 'palm çekirdek', 'palm stearin', 'palm olein', 'palm oil', 'palm kernel', 'palm fat'],
    hydro: ['hidrojenize', 'hidrojene', 'kısmen hidrojen', 'hydrogenated'],
    caffeine: ['kafein', 'kahve', 'guarana', 'mate$', 'çay ekstrakt', 'yeşil çay ekstrakt', 'enerji içeceği', 'caffeine', 'coffee'],
    pheny: ['fenilalanin'],
    nuts: ['fındık', 'yer fıstığı', 'fıstık', 'badem', 'ceviz', 'kaju', 'antep fıstığı', 'pekan', 'macadamia', 'makadamya', 'hazelnut', 'almond', 'walnut', 'cashew', 'pistachio', 'peanut', 'pecan'],
    sesame: ['susam', 'sesame'], soy: ['soya', 'soy$', 'soybean'], mustard: ['hardal', 'mustard'], celery: ['kereviz', 'celery'], lupin: ['acı bakla', 'lupin'],
    sweetSyrup: ['glikoz şurubu', 'glukoz şurubu', 'fruktoz şurubu', 'glikoz-fruktoz', 'mısır şurubu', 'nişasta bazlı şeker', 'invert şeker', 'früktoz', 'glucose syrup', 'glucose-fructose', 'fructose syrup', 'corn syrup', 'invert sugar'],
    petToxic: { 'kakao': 'Kakao (teobromin)', 'çikolata': 'Çikolata (teobromin)', 'kafein': 'Kafein', 'kahve': 'Kahve (kafein)', 'ksilitol': 'Ksilitol', 'üzüm': 'Üzüm / kuru üzüm', 'kuru üzüm': 'Kuru üzüm', 'soğan': 'Soğan', 'sarımsak': 'Sarımsak', 'avokado': 'Avokado', 'makadamya': 'Makadamya cevizi', 'macadamia': 'Makadamya cevizi', 'alkol': 'Alkol', 'muskat': 'Muskat' },
    petFood: ['kedi maması', 'köpek maması', 'kedi için', 'köpek için', 'evcil hayvan', 'pet food', 'mama$']
  };

  function splitTraces(text) {
    var parts = String(text || '').replace(/([.;\n])/g, '$1\u0001').split('\u0001');
    var main = [], tr = [];
    parts.forEach(function (p) { if (/içerebilir|eser miktar|may contain|traces/i.test(p)) tr.push(p); else main.push(p); });
    return { main: main.join(' '), traces: tr.join(' ') };
  }

  function findAdditives(text, tags) {
    var found = {}, order = [];
    function add(key, raw) {
      if (!found[key]) { found[key] = { key: key, raw: raw, info: ADD[key] || null }; order.push(key); }
    }
    var re = /\b(?:[Ee]-?|E\s-?\s?)(\d{3,4})\s?([a-i](?![a-zçğıöşü]))?(?:\s?\((?:i{1,3}|iv|v|vi)\))?(?![0-9])/g, m;
    var t = String(text || '');
    while ((m = re.exec(t))) {
      var base = 'E' + m[1], letter = (m[2] || '').toLowerCase();
      var key = base + letter;
      if (ADD[key]) add(key, m[0]);
      else if (ADD[base]) add(base, m[0]);
      else if (letter && ADD[base + 'a']) add(base + 'a', m[0]);
      else add(key, m[0]);
    }
    (tags || []).forEach(function (tg) {
      var mm = /^(?:[a-z]{2}:)?e(\d{3,4})([a-i])?/i.exec(String(tg));
      if (!mm) return;
      var b = 'E' + mm[1], l = (mm[2] || '').toLowerCase();
      if (ADD[b + l]) add(b + l, b + l); else if (ADD[b]) add(b, b); else if (l && ADD[b + 'a']) add(b + 'a', b + l); else add(b + l, b + l);
    });
    var lt = low(t);
    A.forEach(function (r) {
      if (found[r[0]]) return;
      var hit = has(lt, r[9]);
      if (hit.length) add(r[0], hit[0]);
    });
    return order.map(function (k) { return found[k]; });
  }

  function num(v) { if (v === '' || v === null || v === undefined) return null; var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; }

  var LIMITS = { sugar: 50, salt: 5, sat: 20, trans: 2.2, kcal: 2000 };

  function analyze(p, prof) {
    prof = prof || {}; var c = prof.cond || {}; var weight = num(prof.weight) || 70;
    var ing = String(p.ingredients || '');
    var labels = low((p.labels || []).join(' ') + ' ' + (p.name || ''));
    var st = splitTraces(ing);
    var plantButter = /(cocoa|shea|peanut|nut|almond|kakao) butter/g;
    var lt = low(st.main).replace(plantButter, ''), ltr = low(st.traces).replace(plantButter, ''), all = low(ing);
    var n = p.n || {}; var qty = num(p.qty);
    var N = {}; ['kcal', 'carbs', 'sugar', 'fat', 'sat', 'trans', 'fiber', 'protein', 'salt', 'chol'].forEach(function (k) { N[k] = num(n[k]); });
    var pack = function (k) { return N[k] === null || !qty ? null : N[k] * qty / 100; };
    var pet = !!p.pet || has(labels + ' ' + all, KW.petFood).length > 0;

    var adds = findAdditives(ing, p.addTags);
    var hits = {};
    ['meat', 'fish', 'dairy', 'egg', 'honey', 'gelatin', 'pork', 'alcohol', 'alcoholFree', 'gluten', 'oats', 'glutenFree', 'lactoseFree', 'palm', 'hydro', 'caffeine', 'pheny', 'nuts', 'sesame', 'soy', 'mustard', 'celery', 'lupin', 'sweetSyrup'].forEach(function (k) { hits[k] = has(lt, KW[k]); });
    // "alkolsüz" gibi ifadeler alkol sayılmaz
    if (hits.alcoholFree.length) hits.alcohol = has(lt.replace(/alkolsüz|alkol içermez|alkolden arındırılmış/g, ''), KW.alcohol);
    if (hits.glutenFree.length) hits.gluten = [];
    if (hits.lactoseFree.length) hits.dairy = hits.dairy.filter(function (w) { return w !== 'laktoz'; });
    var trHits = { gluten: has(ltr, KW.gluten), dairy: has(ltr, KW.dairy), nuts: has(ltr, KW.nuts), egg: has(ltr, KW.egg), sesame: has(ltr, KW.sesame), soy: has(ltr, KW.soy) };

    // Veritabanından gelen alerjen etiketleri (Open Food Facts)
    var TAGMAP = { 'en:gluten': 'gluten', 'en:milk': 'dairy', 'en:eggs': 'egg', 'en:nuts': 'nuts', 'en:peanuts': 'nuts', 'en:sesame-seeds': 'sesame', 'en:soybeans': 'soy', 'en:fish': 'fish', 'en:crustaceans': 'fish', 'en:molluscs': 'fish', 'en:mustard': 'mustard', 'en:celery': 'celery', 'en:lupin': 'lupin' };
    var TAGNAME = { gluten: 'gluten', dairy: 'süt', egg: 'yumurta', nuts: 'kabuklu yemiş', sesame: 'susam', soy: 'soya', fish: 'balık / kabuklu deniz ürünü', mustard: 'hardal', celery: 'kereviz', lupin: 'acı bakla' };
    (p.allergenTags || []).forEach(function (tg) { var k = TAGMAP[tg]; if (k && !hits[k].length && !(k === 'gluten' && hits.glutenFree.length)) hits[k] = [TAGNAME[k]]; });
    (p.traceTags || []).forEach(function (tg) { var k = TAGMAP[tg]; if (k && trHits[k] && !trHits[k].length && !hits[k].length) trHits[k] = [TAGNAME[k]]; });
    if ((p.analysisTags || []).indexOf('en:palm-oil') >= 0 && !hits.palm.length) hits.palm = ['palm yağı'];

    // Katkılar
    var addList = adds.map(function (a) {
      var i = a.info;
      if (i && (i.vegan === 'm' || i.halal === 's')) {
        var pos = all.indexOf(low(a.raw));
        var ctx = '';
        if (pos >= 0) {
          var st0 = Math.max(all.lastIndexOf(',', pos), all.lastIndexOf(';', pos), all.lastIndexOf('(', pos)) + 1;
          var en = all.slice(pos).search(/[,;]/); en = en < 0 ? all.length : pos + en;
          ctx = all.slice(st0, en);
        }
        if (/bitkisel|bitki kaynaklı|soya|ayçiçe|kolza|palm/.test(ctx)) i = Object.assign({}, i, { vegan: i.vegan === 'm' ? 'y' : i.vegan, halal: i.halal === 's' ? 'h' : i.halal, note: i.note + ' Etikette bitkisel kaynaklı olduğu belirtilmiş.' });
      }
      var adi = i && i.adi ? { per: i.adi, day: Math.round(i.adi * weight) } : null;
      var mine = i ? i.avoid.filter(function (k) { return c[k]; }) : [];
      return { code: a.key, raw: a.raw, known: !!i, name: i ? i.name : 'Tabloda bulunmayan katkı', fn: i ? i.fn : '', harm: i ? i.harm : null, adi: adi, avoid: i ? i.avoid : [], mine: mine, vegan: i ? i.vegan : 'm', halal: i ? i.halal : 's', note: i ? i.note : 'Bu katkı için kayıtlı bilgi yok; etiketi kontrol edin.' };
    });

    // Diyet uygunluğu
    var animal = [].concat(hits.meat, hits.fish, hits.gelatin);
    var vegan, vegNote = [];
    var addVeganN = addList.filter(function (a) { return a.vegan === 'n'; });
    var addVeganM = addList.filter(function (a) { return a.vegan === 'm'; });
    if (animal.length || hits.dairy.length || hits.egg.length || hits.honey.length || addVeganN.length) {
      vegan = 'n'; vegNote = [].concat(animal, hits.dairy, hits.egg, hits.honey, addVeganN.map(function (a) { return a.code; }));
    } else if (addVeganM.length) { vegan = 'm'; vegNote = addVeganM.map(function (a) { return a.code; }); }
    else vegan = 'y';
    var vegetarian, vtNote = [];
    var addVegN = addList.filter(function (a) { return a.vegan === 'n' && !VEG_OK[a.code]; });
    if (animal.length || addVegN.length) { vegetarian = 'n'; vtNote = animal.concat(addVegN.map(function (a) { return a.code; })); }
    else if (addVeganM.length) { vegetarian = 'm'; vtNote = addVeganM.map(function (a) { return a.code; }); }
    else vegetarian = 'y';

    var halalLabel = /helal|halal/.test(labels) || /helal sertifika|helal belge/.test(all);
    var haram = [].concat(hits.pork, hits.alcohol, addList.filter(function (a) { return a.halal === 'x'; }).map(function (a) { return a.code + ' ' + a.name; }));
    var doubt = addList.filter(function (a) { return a.halal === 's'; }).map(function (a) { return a.code; });
    var meatNoCert = hits.meat.filter(function (w) { return w !== 'domuz'; });
    if (meatNoCert.length) doubt.push('et ürünü (kesim şekli)');
    var halal;
    if (haram.length) halal = { s: 'x', t: 'Haram içerik', d: 'İçerikte görülen: ' + haram.join(', ') };
    else if (halalLabel) halal = { s: 'y', t: 'Helal', d: 'Pakette helal ibaresi var.' + (doubt.length ? ' Kaynağı belirsiz katkılar (' + doubt.join(', ') + ') sertifikaya dahil kabul edilir.' : '') };
    else if (doubt.length) halal = { s: 'm', t: 'Şüpheli', d: 'Kaynağı hayvansal olabilecek içerik: ' + doubt.join(', ') + '. Helal sertifikasına bakın.' };
    else halal = { s: 'y', t: 'Haram içerik görülmedi', d: 'Sertifika bilgisi yok; içerikte haram madde bulunmadı.' };

    var gluten = hits.gluten.length ? { s: 'n', d: 'İçerir: ' + hits.gluten.join(', ') } : (hits.oats.length ? { s: 'm', d: 'Yulaf içerir (gluten bulaşması olabilir).' } : (trHits.gluten.length ? { s: 'm', d: 'Eser miktarda içerebilir.' } : { s: 'y', d: hits.glutenFree.length ? 'Glutensiz olarak belirtilmiş.' : 'Gluten kaynağı görülmedi.' }));
    var lactose = (hits.dairy.length) ? { s: 'n', d: 'Süt ürünü: ' + hits.dairy.join(', ') } : (addList.some(function (a) { return a.code === 'E966'; }) ? { s: 'n', d: 'Laktitol (sütten).' } : (trHits.dairy.length ? { s: 'm', d: 'Eser miktarda süt içerebilir.' } : { s: 'y', d: hits.lactoseFree.length ? 'Laktozsuz olarak belirtilmiş.' : 'Süt kaynağı görülmedi.' }));
    var palm = hits.palm.length ? { s: 'n', d: 'Palm yağı içerir.' } : { s: 'y', d: 'Palm yağı görülmedi.' };

    var allergens = [];
    [['gluten', 'Gluten'], ['dairy', 'Süt'], ['egg', 'Yumurta'], ['nuts', 'Kabuklu yemiş / fıstık'], ['sesame', 'Susam'], ['soy', 'Soya'], ['fish', 'Balık / kabuklu'], ['mustard', 'Hardal'], ['celery', 'Kereviz'], ['lupin', 'Acı bakla']].forEach(function (x) { if (hits[x[0]] && hits[x[0]].length) allergens.push({ n: x[1], t: 'İçerir' }); else if (trHits[x[0]] && trHits[x[0]].length) allergens.push({ n: x[1], t: 'Eser miktarda olabilir' }); });
    if (addList.some(function (a) { return /^E22[0-8]$/.test(a.code); })) allergens.push({ n: 'Sülfit', t: 'İçerir' });

    // İnsan / hayvan
    var petTox = [];
    Object.keys(KW.petToxic).forEach(function (w) { if (has(lt, [w]).length) petTox.push(KW.petToxic[w]); });
    if (addList.some(function (a) { return a.code === 'E967'; })) petTox.push('Ksilitol (E967)');
    petTox = petTox.filter(function (v, i, s) { return s.indexOf(v) === i; });
    var human = pet ? { s: 'n', d: 'Evcil hayvan maması; insan tüketimi için üretilmemiştir.' } : { s: 'y', d: 'İnsan gıdası.' };
    var animalFit;
    if (pet) animalFit = { s: 'y', d: 'Evcil hayvanlar için üretilmiş.' };
    else if (petTox.length) animalFit = { s: 'n', d: 'Kedi ve köpekler için zehirli: ' + petTox.join(', ') + '.' };
    else if ((N.salt || 0) > 1.5 || (N.sugar || 0) > 12.5 || addList.some(function (a) { return a.harm >= 5; })) animalFit = { s: 'm', d: 'Bilinen zehirli madde yok ama tuz, şeker veya katkı yüksek; hayvanlara verilmemeli.' };
    else animalFit = { s: 'm', d: 'Bilinen zehirli madde görülmedi; yine de insan gıdası hayvanlara düzenli verilmemeli.' };

    // Puanlama
    var score = 100, minus = [], plus = [];
    function sub(v, why) { if (v > 0) { score -= v; minus.push({ v: v, t: why }); } }
    var addPenalty = 0;
    addList.forEach(function (a) {
      var h = a.harm === null ? 4 : a.harm;
      addPenalty += h >= 7 ? 16 : h >= 5 ? 9 : h >= 3 ? 4 : h >= 2 ? 1.5 : 0;
    });
    addPenalty = Math.min(45, Math.round(addPenalty));
    if (addPenalty) sub(addPenalty, 'Katkı maddeleri (' + addList.filter(function (a) { return (a.harm === null ? 4 : a.harm) >= 3; }).length + ' tanesi orta-yüksek riskli)');
    if (addList.length >= 5) sub(6, 'Çok sayıda katkı: ileri derecede işlenmiş ürün');
    else if (addList.length >= 3) sub(3, 'Birden fazla katkı');
    var hasNut = ['kcal', 'sugar', 'sat', 'salt', 'fat'].some(function (k) { return N[k] !== null; });
    var liq = !!p.liquid, u = liq ? ' / 100 ml' : ' / 100 g';
    if (N.sugar !== null) {
      if (liq) { if (N.sugar > 8) sub(30, 'Şekerli içecek (' + fmt(N.sugar) + ' g şeker' + u + ')'); else if (N.sugar > 5) sub(20, 'Şekerli içecek (' + fmt(N.sugar) + ' g şeker' + u + ')'); else if (N.sugar > 2.5) sub(8, 'Orta düzey şeker'); }
      else { if (N.sugar > 22.5) sub(20, 'Çok yüksek şeker (' + fmt(N.sugar) + ' g' + u + ')'); else if (N.sugar > 12.5) sub(12, 'Yüksek şeker (' + fmt(N.sugar) + ' g' + u + ')'); else if (N.sugar > 5) sub(5, 'Orta düzey şeker'); }
    }
    if (N.sat !== null) { if (N.sat > 5) sub(15, 'Yüksek doymuş yağ (' + fmt(N.sat) + ' g' + u + ')'); else if (N.sat > 1.5) sub(6, 'Orta düzey doymuş yağ'); }
    if (N.salt !== null) { if (N.salt > 1.5) sub(15, 'Yüksek tuz (' + fmt(N.salt) + ' g' + u + ')'); else if (N.salt > 0.3) sub(5, 'Orta düzey tuz'); }
    if (N.fat !== null && N.fat > 17.5) sub(4, 'Yüksek yağ (' + fmt(N.fat) + ' g' + u + ')');
    if ((N.trans !== null && N.trans > 0.2) || hits.hydro.length) sub(15, 'Trans yağ / hidrojenize yağ');
    if (N.kcal !== null && N.kcal > 450) sub(3, 'Çok yüksek enerji (' + fmt(N.kcal) + ' kcal' + u + ')');
    if (hits.caffeine.length) sub(3, 'Kafein içerir');
    if (addList.some(function (a) { return /^E2(49|50|51|52)$/.test(a.code); }) && (hits.meat.length || hits.fish.length)) sub(10, 'Nitritli işlenmiş et (IARC: kanserojen grup 1)');
    if (hits.sweetSyrup.length) sub(4, 'Glikoz-fruktoz şurubu');
    if (hits.palm.length) sub(2, 'Palm yağı');
    if (N.fiber !== null && N.fiber >= 3) { score += 4; plus.push('Lif kaynağı'); }
    if (N.protein !== null && N.protein >= 8) { score += 3; plus.push('Protein kaynağı'); }
    score = Math.max(0, Math.min(100, Math.round(score)));
    var general = score;

    // Kişisel uyarılar
    var warn = [], cap = 100;
    function w(level, text, capTo) { warn.push({ l: level, t: text }); if (capTo !== undefined) cap = Math.min(cap, capTo); }
    var sugarPack = pack('sugar'), saltPack = pack('salt'), satPack = pack('sat'), carbsPack = pack('carbs');
    if (pet && !prof.forPet) w(3, 'Bu ürün evcil hayvan maması; insanlar tüketmemeli.', 0);
    if (c.pku && (hits.pheny.length || addList.some(function (a) { return a.code === 'E951' || a.code === 'E962'; }))) w(3, 'Fenilalanin kaynağı (aspartam) içerir: PKU hastaları tüketmemeli.', 0);
    if (c.colyak) { if (hits.gluten.length) w(3, 'Gluten içerir: çölyak hastaları tüketmemeli.', 0); else if (hits.oats.length || trHits.gluten.length) w(2, 'Gluten bulaşması olabilir; çölyakta glutensiz sertifikası arayın.', 30); }
    if (c.laktoz) { if (hits.dairy.length) w(2, 'Süt ürünü içerir: laktoz intoleransında sorun yapabilir.', 25); }
    if (c.alerji && allergens.length) w(2, 'Alerjen içerir: ' + allergens.map(function (a) { return a.n + ' (' + a.t.toLowerCase() + ')'; }).join(', ') + '.', 60);
    if (c.diyabet) { if ((N.sugar || 0) > 12.5) w(3, 'Şeker yüksek: kan şekerini hızla yükseltir.', 20); else if ((N.sugar || 0) > 5) w(2, 'Şeker orta düzeyde: porsiyonu küçük tutun.', 50); if (hits.sweetSyrup.length) w(2, 'Glikoz-fruktoz şurubu içerir.', 40); }
    if (c.tansiyon) { if ((N.salt || 0) > 1.5) w(3, 'Tuz yüksek: tansiyonu yükseltebilir.', 20); else if ((N.salt || 0) > 0.3) w(2, 'Tuz orta düzeyde.', 55); }
    if (c.kalp) { if ((N.sat || 0) > 5) w(3, 'Doymuş yağ yüksek: LDL kolesterolü artırır.', 25); if ((N.trans || 0) > 0.2 || hits.hydro.length) w(3, 'Trans/hidrojenize yağ içerir: kalp hastaları kaçınmalı.', 15); if ((N.salt || 0) > 1.5) w(2, 'Tuz yüksek.', 40); }
    if (c.bobrek) { if ((N.salt || 0) > 1.5) w(2, 'Tuz yüksek.', 40); }
    if (c.hamile && (hits.caffeine.length)) w(2, 'Kafein içerir: hamilelikte günlük 200 mg\'ı geçmeyin.', 50);
    if (c.hamile && hits.alcohol.length) w(3, 'Alkol içerir: hamilelikte tüketilmemeli.', 0);
    if (c.cocuk && hits.caffeine.length) w(3, 'Kafein içerir: çocuklar için uygun değil.', 10);
    if (c.vegan && vegan === 'n') w(3, 'Vegan değil: ' + vegNote.join(', ') + '.', 0);
    else if (c.vegan && vegan === 'm') w(1, 'Vegan olup olmadığı belirsiz katkı: ' + vegNote.join(', ') + '.');
    if (c.vejetaryen && vegetarian === 'n') w(3, 'Vejetaryen değil: ' + vtNote.join(', ') + '.', 0);
    if (c.helal && halal.s === 'x') w(3, 'Helal değil: ' + halal.d, 0);
    else if (c.helal && halal.s === 'm') w(2, 'Helal durumu şüpheli: ' + halal.d, 40);
    addList.forEach(function (a) {
      if (!a.mine.length) return;
      var lvl = a.harm >= 5 ? 3 : 2;
      w(lvl, a.code + ' ' + a.name + ': ' + a.mine.map(function (k) { return COND[k]; }).join(', ') + ' durumunda önerilmez.', lvl === 3 ? 20 : 45);
    });
    var personal = Math.min(score, cap);

    // Günlük en fazla
    var lim = { sugar: c.diyabet ? 25 : LIMITS.sugar, salt: c.tansiyon || c.bobrek ? 3.75 : LIMITS.salt, sat: c.kalp ? 13 : LIMITS.sat, trans: LIMITS.trans, kcal: LIMITS.kcal };
    var maxPacks = null, limiter = null, ratios = [];
    var names = { sugar: 'şeker', salt: 'tuz', sat: 'doymuş yağ', trans: 'trans yağ', kcal: 'enerji' };
    ['sugar', 'salt', 'sat', 'trans', 'kcal'].forEach(function (k) {
      var v = pack(k); if (v === null) return;
      ratios.push({ k: k, n: names[k], v: v, lim: lim[k], pct: v / lim[k] * 100 });
      if (v > 0) { var m = lim[k] / v; if (maxPacks === null || m < maxPacks) { maxPacks = m; limiter = names[k]; } }
    });
    if (hits.hydro.length && (N.trans === null)) { /* trans yağ miktarı belli değil */ }

    // Kan şekeri tahmini
    var bs = null;
    var avail = carbsPack !== null ? carbsPack : sugarPack;
    if (avail !== null) {
      var gi = 55;
      var sRatio = (N.carbs && N.sugar !== null) ? N.sugar / N.carbs : 0;
      if (sRatio > 0.5) gi = 65; else if (sRatio < 0.15 && N.carbs > 40) gi = 70;
      if ((N.fiber || 0) >= 6) gi -= 12; else if ((N.fiber || 0) >= 3) gi -= 6;
      if ((N.fat || 0) + (N.protein || 0) > 25) gi -= 8;
      if (pet || p.liquid) gi += 0;
      gi = Math.max(25, Math.min(80, gi));
      var gl = avail * gi / 100;
      var band = gl < 10 ? [5, 20, 'Düşük'] : gl < 20 ? [15, 35, 'Orta'] : gl < 30 ? [25, 50, 'Yüksek'] : [40, 70, 'Çok yüksek'];
      bs = { carbs: avail, gi: gi, gl: gl, lo: band[0], hi: band[1], lvl: band[2], dLo: Math.round(avail * 3), dHi: Math.round(avail * 4) };
    }
    // Kolesterol tahmini (Mensink 2016: doymuş yağ ve trans yağın karbonhidrat yerine alınması)
    var ch = null;
    if (satPack !== null || pack('trans') !== null) {
      var s = satPack || 0, tr = pack('trans') || 0;
      ch = { sat: s, trans: tr, satPct: s / lim.sat * 100, ldl: (s / 2.22) * 1.24 + (tr / 2.22) * 1.74, chol: pack('chol'), hydro: hits.hydro.length > 0 };
    }

    var verdict = verdictOf(personal);
    return { p: p, qty: qty, N: N, pack: pack, pet: pet, adds: addList, vegan: vegan, vegNote: vegNote, vegetarian: vegetarian, vtNote: vtNote, halal: halal, gluten: gluten, lactose: lactose, palm: palm, allergens: allergens, human: human, animalFit: animalFit, score: personal, general: general, minus: minus, plus: plus, warn: warn, maxPacks: maxPacks, limiter: limiter, ratios: ratios, bs: bs, ch: ch, verdict: verdict, hasNut: hasNut, lim: lim, caffeine: hits.caffeine.length > 0 };
  }

  function verdictOf(s) {
    if (s >= 80) return { k: 5, t: 'Gönül rahatlığıyla tüketebilirsin', c: '#1a9a4b' };
    if (s >= 60) return { k: 4, t: 'Ölçülü tüket', c: '#7cb518' };
    if (s >= 40) return { k: 3, t: 'Ara sıra ve az tüket', c: '#f2b705' };
    if (s >= 20) return { k: 2, t: 'Zorda kalırsan, çok az', c: '#f26b1d' };
    return { k: 1, t: 'Tüketme', c: '#d62828' };
  }
  function harmColor(h) {
    if (h === null) return '#8a8f98';
    var stops = ['#1a9a4b', '#4cae3e', '#7cb518', '#a8c512', '#d4c20a', '#f2b705', '#f59a0f', '#f26b1d', '#e84a24', '#d62828', '#b01e1e'];
    return stops[Math.max(0, Math.min(10, Math.round(h)))];
  }
  function harmLabel(h) { if (h === null) return 'Bilinmiyor'; if (h <= 1) return 'Güvenli'; if (h <= 2) return 'Düşük risk'; if (h <= 4) return 'Orta risk'; if (h <= 6) return 'Dikkat'; return 'Yüksek risk'; }
  function fmt(v, d) { if (v === null || v === undefined || !isFinite(v)) return '–'; return Number(v).toLocaleString('tr-TR', { maximumFractionDigits: d === undefined ? 1 : d }); }

  function ean(code) {
    var s = String(code || '').replace(/\D/g, '');
    if (!(s.length === 8 || s.length === 12 || s.length === 13 || s.length === 14)) return null;
    var d = s.split('').map(Number), chk = d.pop(), sum = 0;
    d.reverse().forEach(function (x, i) { sum += x * (i % 2 === 0 ? 3 : 1); });
    return (10 - sum % 10) % 10 === chk;
  }
  function normCode(text) {
    var t = String(text || '').trim();
    var m = t.match(/\/01\/(\d{14})/); if (m) t = m[1];
    if (/^\d{14}$/.test(t) && t.charAt(0) === '0') t = t.slice(1);
    if (/^\d{8,14}$/.test(t)) return t;
    return t.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  }

  // ZXing ile gri tonlu görüntüden barkod çöz
  function decodeLuma(Z, lum, w, h) {
    var F = Z.BarcodeFormat;
    var hints = new Map();
    hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128, F.CODE_39, F.ITF, F.QR_CODE, F.DATA_MATRIX]);
    hints.set(Z.DecodeHintType.TRY_HARDER, true);
    var r = new Z.MultiFormatReader(); r.setHints(hints);
    var src = new Z.RGBLuminanceSource(lum, w, h);
    try { return r.decode(new Z.BinaryBitmap(new Z.HybridBinarizer(src))).getText(); } catch (e) { }
    try { return r.decode(new Z.BinaryBitmap(new Z.GlobalHistogramBinarizer(src))).getText(); } catch (e) { }
    return null;
  }

  return { COND: COND, DIET: DIET, ADD: ADD, analyze: analyze, findAdditives: findAdditives, harmColor: harmColor, harmLabel: harmLabel, verdictOf: verdictOf, fmt: fmt, ean: ean, normCode: normCode, decodeLuma: decodeLuma, num: num };
})();
if (typeof module !== 'undefined') module.exports = KT;
