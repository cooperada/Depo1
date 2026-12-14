(function () {
  "use strict";
  var S = window.SEMPTOMLAR, H = window.HASTALIKLAR, D = window.DETAYLAR || {}, B = window.BITKILER || [];
  // WikiMed: Wikidata + Türkçe Vikipedi'den derlenmiş çevrimdışı tıp ansiklopedisi (js/wikimed.js)
  var WM = window.WIKIMED || [], WME = window.WIKIMED_ESLESME || {}, WMB = window.WIKIMED_BITKI || {};
  var wmQ = {}; WM.forEach(function (w) { wmQ[w.q] = w; });
  var qHastalik = {}; Object.keys(WME).forEach(function (ad) { qHastalik[WME[ad]] = ad; });
  var VIKI = "https://tr.wikipedia.org/wiki/";

  // ICD-10 bölümleri
  var ICD_BOLUM = [
    ["A00", "B99", "Enfeksiyon ve parazit hastalıkları"], ["C00", "D48", "Tümörler (neoplazmlar)"], ["D50", "D89", "Kan ve bağışıklık sistemi"],
    ["E00", "E90", "Endokrin, beslenme ve metabolizma"], ["F00", "F99", "Ruhsal ve davranışsal bozukluklar"], ["G00", "G99", "Sinir sistemi"],
    ["H00", "H59", "Göz"], ["H60", "H95", "Kulak"], ["I00", "I99", "Dolaşım sistemi"], ["J00", "J99", "Solunum sistemi"],
    ["K00", "K93", "Sindirim sistemi"], ["L00", "L99", "Deri ve deri altı"], ["M00", "M99", "Kas-iskelet ve bağ dokusu"],
    ["N00", "N99", "Böbrek, idrar yolları ve üreme"], ["O00", "O99", "Gebelik, doğum ve lohusalık"], ["P00", "P96", "Yenidoğan (perinatal)"],
    ["Q00", "Q99", "Doğumsal anomaliler"], ["R00", "R99", "Semptom ve bulgular"], ["S00", "T98", "Yaralanma ve zehirlenme"],
    ["U00", "U99", "Özel kodlar (COVID-19 vb.)"], ["V01", "Y98", "Dış nedenler"], ["Z00", "Z99", "Sağlık durumunu etkileyen faktörler"]];
  function icdBolum(kod) {
    var k = (kod || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3);
    if (!/^[A-Z]\d\d$/.test(k)) return -1;
    for (var i = 0; i < ICD_BOLUM.length; i++) if (k >= ICD_BOLUM[i][0] && k <= ICD_BOLUM[i][1]) return i;
    return -1;
  }
  function wmBolum(w) { var kods = w.i || []; for (var i = 0; i < kods.length; i++) { var b = icdBolum(kods[i]); if (b > -1) return b; } return -1; }
  var secili = [];
  var profil = { yas: "yetiskin", cins: "", gebe: false };
  H.forEach(function (h, i) { h._i = i; });
  window.medicProfil = function () { return profil; };
  var MUI = window.MedicUI || { sekmeBar: function () { return ""; }, init: function () {}, profilDegisti: function () {} };
  var $ = function (q) { return document.querySelector(q); };
  var $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  // --- İlk sürüm kayıtlarına detayları ekle ---
  H.forEach(function (h, i) {
    h._id = i;
    var d = D[h.ad];
    if (d && !h.neden) { h.neden = d[0]; h.risk = d[1]; h.tani = d[2]; h.korunma = d[3]; h.beslenme = d[4]; h.tcm.akupunktur = d[5]; }
  });

  function norm(t) {
    return (t || "").toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // --- Bitki eşleştirme ---
  B.forEach(function (b, i) { b._id = i; b._es = b.es.map(function (e) { return e.toLocaleLowerCase("tr"); }); });
  function metinBitkileri(metin) {
    var m = metin.toLocaleLowerCase("tr"), r = [];
    B.forEach(function (b) { if (b._es.some(function (e) { return m.indexOf(e) > -1; })) r.push(b); });
    return r;
  }
  // Ters indeks: bitki -> hastalıklar
  var bitkiHastalik = {};
  H.forEach(function (h) {
    var t = h.bitkisel.concat(h.tcm.bitkiler || [], h.tcm.formuller || []).join(" | ");
    metinBitkileri(t).forEach(function (b) { (bitkiHastalik[b._id] = bitkiHastalik[b._id] || []).push(h); });
  });

  // --- Semptom arama ---
  var indeks = Object.keys(S).map(function (id) {
    return { id: id, terimler: [S[id].ad].concat(S[id].es).map(norm) };
  });
  function ara(q) {
    q = norm(q);
    if (!q) return [];
    return indeks.map(function (o) {
      var best = 0;
      o.terimler.forEach(function (t) {
        if (t === q) best = Math.max(best, 100);
        else if (t.indexOf(q) === 0) best = Math.max(best, 80);
        else if (t.indexOf(" " + q) > -1) best = Math.max(best, 70);
        else if (t.indexOf(q) > -1) best = Math.max(best, 55);
        else if (q.length > 3 && q.indexOf(t) > -1) best = Math.max(best, 50);
      });
      return { id: o.id, p: best };
    }).filter(function (r) { return r.p > 0 && secili.indexOf(r.id) < 0; })
      .sort(function (a, b) { return b.p - a.p; }).slice(0, 10);
  }

  var KOKLER = { "öksür": "oksuruk", "kus": "kusma", "ishal": "ishal", "ateş": "ates", "titri": "titreme", "hapşır": "hapsirma", "kaşın": "kasinti", "uyuyam": "uykusuzluk", "yorgun": "yorgunluk", "bulan": "bulanti", "terli": "terleme", "çarp": "carpinti",
    "boğaz": "bogaz_agrisi", "burnum ak": "burun_akintisi", "burun ak": "burun_akintisi", "burnum tık": "burun_tikanikligi", "burnum kapa": "burun_tikanikligi", "burnum kan": "burun_kanama",
    "başım ağrı": "bas_agrisi", "başım dön": "bas_donmesi", "baş dön": "bas_donmesi", "midem ağrı": "karin_agrisi", "karnım ağrı": "karin_agrisi",
    "midem yan": "mide_yanmasi", "nefes alam": "nefes_darligi", "nefesim dar": "nefes_darligi", "göğsüm ağrı": "gogus_agrisi", "göğsümde": "gogus_agrisi",
    "belim ağrı": "bel_agrisi", "boynum": "boyun_agrisi", "eklemler": "eklem_agrisi", "dizim ağrı": "eklem_agrisi", "kulağım ağrı": "kulak_agrisi",
    "kulağım çın": "kulak_cinlamasi", "kulağım ak": "kulak_akinti", "gözüm kaşın": "goz_kasinti", "gözlerim kaşın": "goz_kasinti", "gözüm kızar": "goz_kizarik", "gözlerim kızar": "goz_kizarik", "gözüm kuru": "goz_kuruluk",
    "idrar yaparken": "idrarda_yanma", "sık idrar": "sik_idrar", "üşü": "soguk_intolerans", "kabız": "kabizlik", "gaz": "sisk", "şiş": "sisk",
    "sivilce": "sivilce", "döküntü": "dokuntu", "kızarıklık": "dokuntu", "uyuş": "uyusma", "karıncalan": "uyusma", "endişe": "kaygi", "stres": "kaygi",
    "mutsuz": "mutsuzluk", "halsiz": "yorgunluk", "iştah": "istahsizlik", "kilo ver": "kilo_kaybi", "kilo al": "kilo_artisi", "susa": "susuzluk",
    "terle": "terleme", "regl ağrı": "adet_agrisi", "adet ağrı": "adet_agrisi", "adet sancı": "adet_agrisi", "adetim düzensiz": "adet_duzensiz", "adetim gecik": "adet_duzensiz", "koku alam": "koku_kaybi", "tat alam": "koku_kaybi", "sesim kısıl": "ses_kisikligi",
    "bayıl": "bayilma", "titriyor": "tremor", "unut": "unutkanlik", "horla": "horlama", "kramp": "kramp", "kene": "kene", "kan kus": "kanli_kusma",
    "yutkun": "yutma_guclugu", "yutam": "yutma_guclugu", "aft": "agiz_yarasi", "dişetim kan": "dis_eti_kanama", "diş etim kan": "dis_eti_kanama", "geğir": "gegirme",
    "topuğum": "topuk_agrisi", "omzum": "omuz_kisitli", "saçım dökül": "sac_dokulmesi", "morar": "morluk", "nabzım düzensiz": "duzensiz_nabiz", "panik": "ani_korku",
    "sinirli": "sinirlilik", "öfke": "sinirlilik", "uykum var": "gunduz_uyku", "çift gör": "cift_gorme", "duyam": "isitme_kaybi", "idrar kaçır": "idrar_kacirma", "çiğ süt": "cig_sut", "köy peynir": "cig_sut", "güneşte": "sicak_ortam",
    "yüzüm kay": "tek_taraf_guc", "yüz kay": "tek_taraf_guc", "ağzım kay": "tek_taraf_guc", "kolum tutm": "tek_taraf_guc", "bacağım tutm": "tek_taraf_guc", "felç": "tek_taraf_guc",
    "konuşam": "konusma_bozuklugu", "konuşmam boz": "konusma_bozuklugu", "dilim dolaş": "konusma_bozuklugu", "havale": "nobet", "kasıl": "nobet",
    "kendimden geç": "bilinc_bulanik", "bilincim": "bilinc_bulanik", "göğsüm sıkış": "gogus_agrisi", "göğsümde bask": "gogus_agrisi" };

  function metindenBul(metin) {
    var m = " " + norm(metin) + " ", bulunan = [];
    indeks.forEach(function (o) {
      o.terimler.forEach(function (t) {
        if (t.length >= 3 && m.indexOf(" " + t) > -1 && bulunan.indexOf(o.id) < 0) bulunan.push(o.id);
      });
    });
    Object.keys(KOKLER).forEach(function (k) {
      if (m.indexOf(" " + k) > -1 && bulunan.indexOf(KOKLER[k]) < 0 && S[KOKLER[k]]) bulunan.push(KOKLER[k]);
    });
    return bulunan;
  }

  function ekle(id) { if (S[id] && secili.indexOf(id) < 0) { secili.push(id); ciz(); } }
  function cikar(id) { secili = secili.filter(function (x) { return x !== id; }); ciz(); }

  function kaydet() { try { localStorage.setItem("semptomlar", JSON.stringify(secili)); localStorage.setItem("profil", JSON.stringify(profil)); } catch (e) {} }
  function yukle() {
    try {
      var v = JSON.parse(localStorage.getItem("semptomlar") || "[]"); if (Array.isArray(v)) secili = v.filter(function (x) { return S[x]; });
      var p = JSON.parse(localStorage.getItem("profil") || "null"); if (p) profil = Object.assign(profil, p);
    } catch (e) {}
  }

  function uygun(h) {
    if (h.cins === "k" && profil.cins === "e") return false;
    if (h.cins === "e" && profil.cins === "k") return false;
    return true;
  }

  // --- Puanlama ---
  function puanla() {
    if (!secili.length) return [];
    return H.filter(uygun).map(function (h) {
      var toplam = h.anahtar.length * 3 + h.sem.length, es = 0, anahtarEs = 0, eslesen = [];
      secili.forEach(function (s) {
        if (h.anahtar.indexOf(s) > -1) { es += 3; anahtarEs++; eslesen.push(s); }
        else if (h.sem.indexOf(s) > -1) { es += 1; eslesen.push(s); }
      });
      if (!eslesen.length) return null;
      if (!anahtarEs && eslesen.length < 2) return null;
      var kapsam = es / toplam;
      var uyum = eslesen.length / secili.length;
      var anahtarOran = anahtarEs / h.anahtar.length;
      // kapsam: hastalık tablosunun karşılanan kısmı · uyum: girilen semptomları açıklama oranı
      // anahtarOran + mutlak anahtar sayısı: az belirtili kayıtların öne fırlamasını dengeler
      var puan = 0.35 * kapsam + 0.30 * uyum + 0.20 * anahtarOran + 0.15 * Math.min(anahtarEs, 3) / 3;
      var eksik = h.anahtar.concat(h.sem).filter(function (s) { return secili.indexOf(s) < 0; }).slice(0, 6);
      return { h: h, puan: puan, eslesen: eslesen, eksik: eksik, anahtarOran: anahtarOran };
    }).filter(Boolean).sort(function (a, b) { return b.puan - a.puan || b.h.aciliyet - a.h.aciliyet; }).slice(0, 12);
  }

  // Bir sonraki en ayırt edici semptom: en üstteki adaylar arasında bölücü olan
  function sonrakiSorular(r) {
    var aday = r.slice(0, 6), say = {};
    aday.forEach(function (x) {
      x.h.anahtar.concat(x.h.sem).forEach(function (s) {
        if (secili.indexOf(s) > -1) return;
        say[s] = (say[s] || 0) + (x.h.anahtar.indexOf(s) > -1 ? 2 : 1);
      });
    });
    return Object.keys(say).filter(function (s) { return say[s] < aday.length * 2; })
      .sort(function (a, b) { return say[b] - say[a]; }).slice(0, 8);
  }

  // Tek başına acil değerlendirme gerektiren "kırmızı bayrak" semptomlar
  var KIRMIZI = ["tek_taraf_guc", "konusma_bozuklugu", "bilinc_bulanik", "kanli_kusma", "nobet", "goz_agri_ani", "ust_karin_sirt", "tek_bacak_sislik", "ense_sertligi", "gogus_agrisi", "kanli_balgam"];
  var ACIL = { 1: ["Evde takip edilebilir", "a1"], 2: ["Doktora görünün", "a2"], 3: ["ACİL!", "a3"] };
  var GEBE = { uygun: ["✓ gebelikte genelde güvenli", "g1"], dikkat: ["⚠ gebelikte doktora danışın", "g2"], kacinin: ["⛔ gebelikte kullanmayın", "g3"] };

  function liste(arr) { return arr && arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p class='muted'>—</p>"; }

  function bitkiListe(arr) {
    if (!arr || !arr.length) return "<p class='muted'>—</p>";
    return "<ul>" + arr.map(function (x) {
      var bs = metinBitkileri(x), ek = "";
      if (bs.length) {
        ek = " " + bs.map(function (b) {
          var gebeUyari = profil.gebe && b.gebe === "kacinin" ? " gebe-yok" : "";
          return '<button class="bitki-link' + gebeUyari + '" data-bitki="' + b._id + '" title="Bitki bilgisi">' + (gebeUyari ? "⛔ " : "ℹ️ ") + esc(b.ad) + "</button>";
        }).join(" ");
      }
      return "<li>" + esc(x) + ek + "</li>";
    }).join("") + "</ul>";
  }

  function kart(h, sonuc, acik) {
    var a = ACIL[h.aciliyet];
    var ust = "";
    if (sonuc) {
      ust = '<div class="bar"><span style="width:' + Math.round(sonuc.puan * 100) + '%"></span></div>' +
        '<p class="es">Eşleşen: ' + sonuc.eslesen.map(function (s) { return "<b>" + esc(S[s].ad) + "</b>"; }).join(", ") + ' · Uyum %' + Math.round(sonuc.puan * 100) + '</p>';
    }
    var tipik = h.anahtar.concat(h.sem).map(function (s) { return S[s] ? S[s].ad : s; });
    var sor = sonuc && sonuc.eksik.length ? '<div class="sor"><b>Sizde bunlar da var mı?</b> <span class="muted small">(eklemek için dokunun)</span><div class="chips">' +
      sonuc.eksik.map(function (s) { return '<button class="chip mini" data-ekle="' + s + '">+ ' + esc(S[s].ad) + '</button>'; }).join("") + '</div></div>' : "";
    var bes = h.beslenme || {};
    var t = h.tcm || {};
    return '<details class="kart' + (h.aciliyet === 3 ? " acil" : "") + '"' + (acik ? " open" : "") + '>' +
      '<summary><div class="bas"><h3>' + esc(h.ad) + '</h3><span class="rozet ' + a[1] + '">' + a[0] + '</span></div>' +
      '<p class="kat-etiket">' + esc(h.kat) + (h.cins === "k" ? " · Kadın" : h.cins === "e" ? " · Erkek" : "") + '</p>' + ust + '</summary>' +
      '<div class="icerik">' + MUI.sekmeBar(h) + '<div class="kpane-genel">' +
      '<p>' + esc(h.aciklama) + '</p>' +
      sor +
      '<p class="muted small"><b>Tipik belirtiler:</b> ' + esc(tipik.join(", ")) + '</p>' +
      '<div class="grid">' +
      (h.neden ? '<section><h4>🔎 Nedenler & risk faktörleri</h4><p>' + esc(h.neden) + '</p>' + liste(h.risk) + '</section>' : "") +
      (h.tani ? '<section><h4>🧪 Tanı yöntemleri</h4>' + liste(h.tani) + '</section>' : "") +
      '<section><h4>🩺 Modern tıp yaklaşımı</h4>' + liste(h.tedavi) + '</section>' +
      (h.korunma ? '<section><h4>🛡️ Korunma</h4>' + liste(h.korunma) + '</section>' : "") +
      (bes.iyi || bes.kacin ? '<section><h4>🥗 Beslenme</h4><p><b class="ok">İyi gelir:</b></p>' + liste(bes.iyi) + '<p><b class="no">Kaçının:</b></p>' + liste(bes.kacin) + '</section>' : "") +
      '<section><h4>☯️ Geleneksel Çin Tıbbı</h4><p><b>Sendrom:</b> ' + esc(t.sendrom || "—") + '</p><p><b>Klasik formüller:</b></p>' + bitkiListe(t.formuller) + '<p><b>Bitkiler:</b></p>' + bitkiListe(t.bitkiler) +
        (t.akupunktur && t.akupunktur.length ? '<p><b>Akupunktur / akupresür noktaları:</b></p>' + liste(t.akupunktur) : "") + '</section>' +
      '<section><h4>🌿 Dünyadan bitkisel çözümler</h4>' + bitkiListe(h.bitkisel) + '</section>' +
      wikimedBolum(h) +
      '</div>' +
      '<p class="uyari">⚠️ ' + esc(h.uyari) + '</p>' +
      '</div><div class="kpane-dyn" hidden></div></div></details>';
  }

  function profilUyari() {
    var m = [];
    if (profil.gebe) m.push("🤰 <b>Gebelik/emzirme:</b> Pek çok bitki ve ilaç gebelikte güvenli değildir. ⛔ işaretli bitkileri kullanmayın; her türlü takviye için doktorunuza danışın.");
    if (profil.yas === "cocuk") m.push("🧒 <b>Çocuk:</b> Doz ve tedaviler yetişkinlerden farklıdır. 1 yaş altına bal verilmez, aspirin verilmez, uçucu yağlar yüze sürülmez. Çocuğunuzda ateş + uyuşukluk, beslenememe, nefes güçlüğü varsa hemen doktora başvurun.");
    if (profil.yas === "yasli") m.push("👴 <b>65 yaş üstü:</b> Belirtiler daha silik olabilir (ör. enfeksiyonda ateş olmadan bilinç bulanıklığı). Bitkiler, kullandığınız ilaçlarla etkileşebilir – eczacınıza danışın.");
    $("#profilUyari").innerHTML = m.map(function (x) { return "<p>" + x + "</p>"; }).join("");
    $("#profilUyari").hidden = !m.length;
  }

  function ciz() {
    kaydet();
    profilUyari();
    $("#secililer").innerHTML = secili.length ? secili.map(function (id) {
      return '<button class="chip on" data-cikar="' + id + '">' + esc(S[id].ad) + ' ✕</button>';
    }).join("") : '<span class="muted">Henüz semptom seçilmedi. Yukarıdan arayın, cümle yazın veya aşağıdaki listeden seçin.</span>';

    var kats = {};
    Object.keys(S).forEach(function (id) { (kats[S[id].kat] = kats[S[id].kat] || []).push(id); });
    var acikKat = $$("#kategoriler details[open]").map(function (d) { return d.getAttribute("data-kat"); });
    $("#kategoriler").innerHTML = Object.keys(kats).sort(function (a, b) { return a.localeCompare(b, "tr"); }).map(function (k) {
      var n = kats[k].filter(function (id) { return secili.indexOf(id) > -1; }).length;
      return '<details class="kat" data-kat="' + esc(k) + '"' + (acikKat.indexOf(k) > -1 ? " open" : "") + '><summary>' + esc(k) + ' <span class="muted">(' + kats[k].length + (n ? ", " + n + " seçili" : "") + ')</span></summary><div class="chips">' +
        kats[k].map(function (id) {
          var on = secili.indexOf(id) > -1;
          return '<button class="chip' + (on ? " on" : "") + '" data-' + (on ? "cikar" : "ekle") + '="' + id + '">' + esc(S[id].ad) + '</button>';
        }).join("") + '</div></details>';
    }).join("");

    var r = puanla();
    var kirmizi = secili.some(function (s) { return KIRMIZI.indexOf(s) > -1; });
    var acil = kirmizi || r.slice(0, 5).some(function (x) { return x.h.aciliyet === 3 && x.anahtarOran >= 0.6 && x.puan > 0.4; });
    $("#acilUyari").hidden = !acil;
    var sorular = r.length ? sonrakiSorular(r) : [];
    $("#daralt").hidden = !sorular.length;
    $("#daraltChips").innerHTML = sorular.map(function (s) { return '<button class="chip" data-ekle="' + s + '">+ ' + esc(S[s].ad) + '</button>'; }).join("");
    $("#sonuclar").innerHTML = !secili.length ? "" : (r.length ? r.map(function (x, i) { return kart(x.h, x, i === 0); }).join("") :
      '<p class="muted">Bu semptom kombinasyonu için veritabanında eşleşme bulunamadı. Daha fazla semptom ekleyin veya bir doktora danışın.</p>');
    $("#sonucBaslik").hidden = !secili.length;
    if ($("#bosIpucu")) $("#bosIpucu").hidden = !!secili.length;
  }

  // --- Ansiklopedi ---
  var ansKat = "";
  function ansiklopedi() {
    var f = norm($("#ansAra").value);
    var l = H.filter(function (h) {
      if (ansKat && h.kat !== ansKat) return false;
      if (!f) return true;
      return norm([h.ad, h.kat, h.aciklama, h.neden || "", (h.tcm.bitkiler || []).join(" "), (h.tcm.formuller || []).join(" "), h.bitkisel.join(" ")].join(" ")).indexOf(f) > -1;
    }).sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
    $("#ansSay").textContent = l.length + " kayıt";
    $("#ansListe").innerHTML = l.length ? l.map(function (h) { return kart(h, null, false); }).join("") : '<p class="muted">Sonuç yok.</p>';
  }
  function ansKategoriler() {
    var kats = []; H.forEach(function (h) { if (kats.indexOf(h.kat) < 0) kats.push(h.kat); });
    kats.sort(function (a, b) { return a.localeCompare(b, "tr"); });
    $("#ansKat").innerHTML = '<button class="chip' + (!ansKat ? " on" : "") + '" data-anskat="">Tümü</button>' +
      kats.map(function (k) { return '<button class="chip' + (ansKat === k ? " on" : "") + '" data-anskat="' + esc(k) + '">' + esc(k) + '</button>'; }).join("");
  }

  // --- Bitki rehberi ---
  function etiketler(arr) { return arr && arr.length ? '<div class="etiketler">' + arr.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join("") + '</div>' : ""; }
  function vikiLink(u, metin) { return u ? '<a class="viki" href="' + VIKI + esc(u) + '" target="_blank" rel="noopener">📖 ' + esc(metin || "Vikipedi makalesi") + ' ↗</a>' : ""; }
  function kodlar(w) {
    var p = [];
    if (w.i) p.push('<b>ICD-10:</b> ' + w.i.map(esc).join(", "));
    if (w.m) p.push('<b>MeSH:</b> ' + esc(w.m));
    return p.length ? '<p class="kodlar">' + p.join(' · ') + '</p>' : "";
  }
  function wmIcerik(w) {
    return (w.d ? '<p><i>' + esc(w.d) + '</i></p>' : "") + kodlar(w) +
      (w.e ? '<p class="small"><b>İngilizce / uluslararası adı:</b> ' + esc(w.e) + '</p>' : "") +
      (w.z ? '<p class="small"><b>🏥 Başvurulacak uzmanlık dalı:</b></p>' + etiketler(w.z) : "") +
      (w.b ? '<p class="small"><b>Belirtiler:</b></p>' + etiketler(w.b) : "") +
      (w.n ? '<p class="small"><b>Nedenler:</b></p>' + etiketler(w.n) : "") +
      (w.r ? '<p class="small"><b>Risk faktörleri:</b></p>' + etiketler(w.r) : "") +
      (w.g ? '<p class="small"><b>Tanı yöntemleri:</b></p>' + etiketler(w.g) : "") +
      (w.t ? '<p class="small"><b>Tedavi yöntemleri:</b></p>' + etiketler(w.t) : "") +
      (w.l ? '<p class="small"><b>💊 Kullanılan ilaçlar (etken madde):</b></p>' + etiketler(w.l) : "") +
      (w.s ? '<p class="small"><b>Üst sınıf:</b> ' + esc(w.s.join(", ")) + '</p>' : "");
  }
  function wikimedBolum(h) {
    var w = wmQ[WME[h.ad]];
    if (!w) return "";
    return '<section class="wikimed"><h4>📖 WikiMed – ' + esc(w.a) + '</h4>' + wmIcerik(w) +
      '<p class="kaynak">' + vikiLink(w.u) + ' <span class="muted">· Veri: Wikidata (CC0) · Makale metni internet bağlantısıyla açılır</span></p></section>';
  }

  function bitkiKart(b, acik) {
    var g = GEBE[b.gebe] || GEBE.dikkat;
    var hs = (bitkiHastalik[b._id] || []).map(function (h) { return h.ad; });
    return '<details class="kart bitki"' + (acik ? " open" : "") + ' id="bitki-' + b._id + '"><summary><div class="bas"><h3>🌿 ' + esc(b.ad) + ' <i class="muted small">' + esc(b.latin) + '</i></h3><span class="rozet ' + g[1] + '">' + g[0] + '</span></div>' +
      '<p class="kat-etiket">' + esc(b.gelenek) + ' · ' + esc(b.kisim) + '</p></summary><div class="icerik"><div class="grid">' +
      '<section><h4>Etkileri</h4>' + liste(b.etki) + '</section>' +
      '<section><h4>Kullanım şekli</h4><p>' + esc(b.kullanim) + '</p><p><b>Genel doz aralığı:</b> ' + esc(b.doz) + '</p></section>' +
      '<section><h4>⚠️ Dikkat / Etkileşimler</h4>' + liste(b.dikkat) + '</section>' +
      (hs.length ? '<section><h4>Önerildiği durumlar</h4><p class="small">' + esc(hs.join(" · ")) + '</p></section>' : "") +
      bitkiWiki(b) +
      '</div><p class="uyari small">Dozlar genel bilgi amaçlıdır; çocuk, gebe, yaşlı ve ilaç kullananlarda farklılık gösterir. Kullanmadan önce eczacı/doktora danışın.</p></div></details>';
  }
  function bitkiRehberi() {
    var f = norm($("#bitkiAra").value);
    var l = B.filter(function (b) { return !f || norm([b.ad, b.latin, b.gelenek, b.etki.join(" "), b.es.join(" ")].join(" ")).indexOf(f) > -1; })
      .sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
    $("#bitkiListe").innerHTML = l.length ? l.map(function (b) { return bitkiKart(b, false); }).join("") : '<p class="muted">Sonuç yok.</p>';
  }

  function bitkiWiki(b) {
    var v = WMB[b.ad]; if (!v) return "";
    return '<section class="wikimed"><h4>📖 WikiMed</h4>' + (v.a ? '<p><b>' + esc(v.a) + '</b> <i class="muted">' + esc(v.l) + '</i></p>' : "") +
      (v.d ? '<p><i>' + esc(v.d) + '</i></p>' : "") + (v.e ? '<p class="small"><b>İngilizce:</b> ' + esc(v.e) + '</p>' : "") +
      (v.t ? '<p class="small"><b>Wikidata\'ya göre kullanıldığı durumlar:</b></p>' + etiketler(v.t) : "") +
      '<p class="kaynak">' + vikiLink(v.u) + '</p></section>';
  }

  // --- WikiMed ansiklopedisi ---
  var wmBolumSec = -1, wmSayfa = 60;
  WM.forEach(function (w) {
    w._b = wmBolum(w);
    w._ara = norm([w.a, w.d || "", w.e || "", (w.i || []).join(" "), (w.j || []).join(" "), w.m || "", (w.z || []).join(" "), (w.b || []).join(" "), (w.l || []).join(" "), (w.n || []).join(" ")].join(" "));
  });
  function wmKart(w) {
    var bol = w._b > -1 ? ICD_BOLUM[w._b][2] : "Diğer / sınıflandırılmamış";
    var ic = qHastalik[w.q];
    return '<details class="kart wm"><summary><div class="bas"><h3>' + esc(w.a) + (ic ? ' <span class="ic-isaret" title="Uygulamada ayrıntılı kaydı var">🩺</span>' : "") + '</h3>' + (w.i ? '<span class="rozet kod">' + esc(w.i[0]) + '</span>' : "") + '</div>' +
      '<p class="kat-etiket">' + esc(bol) + (w.z ? ' · ' + esc(w.z.slice(0, 2).join(", ")) : "") + '</p></summary>' +
      '<div class="icerik">' + wmIcerik(w) +
      (ic ? '<p><button class="btn" data-gotur="' + esc(ic) + '">🩺 Uygulamadaki ayrıntılı kayda git (tedavi, TÇM, bitkisel)</button></p>' : "") +
      '<p class="kaynak">' + vikiLink(w.u) + '</p></div></details>';
  }
  function wikimed(ek) {
    if (!WM.length) { $("#wmListe").innerHTML = '<p class="muted">WikiMed verisi bulunamadı (js/wikimed.js).</p>'; return; }
    if (!ek) wmSayfa = 60;
    var f = norm($("#wmAra").value);
    var kelimeler = f ? f.split(" ") : [];
    var l = WM.filter(function (w) {
      if (wmBolumSec === -2) { if (w._b !== -1) return false; } else if (wmBolumSec !== -1 && w._b !== wmBolumSec) return false;
      return kelimeler.every(function (k) { return w._ara.indexOf(k) > -1; });
    });
    if (f) l.sort(function (a, b) { var x = norm(a.a).indexOf(f) === 0 ? 0 : 1, y = norm(b.a).indexOf(f) === 0 ? 0 : 1; return x - y || a.a.localeCompare(b.a, "tr"); });
    $("#wmSay").textContent = l.length + " kayıt" + (l.length > wmSayfa ? " · ilk " + wmSayfa + " gösteriliyor" : "");
    $("#wmListe").innerHTML = l.length ? l.slice(0, wmSayfa).map(wmKart).join("") +
      (l.length > wmSayfa ? '<button class="btn ikincil" id="wmDaha">Daha fazla göster</button>' : "") : '<p class="muted">Sonuç yok.</p>';
  }
  function wmBolumler() {
    var say = {}; WM.forEach(function (w) { say[w._b] = (say[w._b] || 0) + 1; });
    $("#wmBolum").innerHTML = '<option value="-1">Tüm ICD-10 bölümleri (' + WM.length + ')</option>' +
      ICD_BOLUM.map(function (b, i) { return say[i] ? '<option value="' + i + '">' + b[0][0] + ' · ' + esc(b[2]) + ' (' + say[i] + ')</option>' : ""; }).join("") +
      (say[-1] ? '<option value="-2">Sınıflandırılmamış (' + say[-1] + ')</option>' : "");
  }
  function sekmeAc(id) {
    $$(".sekme").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-panel") === id); });
    $$(".panel").forEach(function (p) { p.hidden = p.id !== id; });
    window.scrollTo(0, 0);
  }

  // --- Modal ---
  function bitkiAc(id) {
    var b = B[id]; if (!b) return;
    $("#modalIcerik").innerHTML = bitkiKart(b, true);
    $("#modal").hidden = false;
  }

  // --- Olaylar ---
  var input = $("#ara"), oneri = $("#oneri");
  input.addEventListener("input", function () {
    var r = ara(input.value);
    oneri.innerHTML = r.map(function (x, i) { return '<li data-ekle="' + x.id + '"' + (i === 0 ? ' class="akt"' : "") + '>' + esc(S[x.id].ad) + ' <span class="muted">· ' + esc(S[x.id].kat) + '</span></li>'; }).join("");
    oneri.hidden = !r.length;
  });
  input.addEventListener("keydown", function (e) {
    var items = oneri.querySelectorAll("li"), akt = oneri.querySelector(".akt"), i = Array.prototype.indexOf.call(items, akt);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!items.length) return;
      if (akt) akt.classList.remove("akt");
      i = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items[i].classList.add("akt");
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (akt && !oneri.hidden) ekle(akt.getAttribute("data-ekle"));
      else metinIsle(input.value);
      input.value = ""; oneri.hidden = true;
    } else if (e.key === "Escape") oneri.hidden = true;
  });
  function metinIsle(t) {
    var b = metindenBul(t);
    b.forEach(function (id) { if (secili.indexOf(id) < 0) secili.push(id); });
    $("#metinBilgi").textContent = b.length ? b.length + " semptom tanındı: " + b.map(function (id) { return S[id].ad; }).join(", ") : "Metinden semptom tanınamadı; lütfen listeden seçin.";
    ciz();
  }
  $("#metinBtn").addEventListener("click", function () { metinIsle($("#metin").value); });

  document.addEventListener("click", function (e) {
    var bl = e.target.closest("[data-bitki]");
    if (bl) { e.preventDefault(); e.stopPropagation(); bitkiAc(+bl.getAttribute("data-bitki")); return; }
    var gt = e.target.closest("[data-gotur]");
    if (gt) { sekmeAc("pAns"); ansKat = ""; ansKategoriler(); $("#ansAra").value = gt.getAttribute("data-gotur"); ansiklopedi(); var d = $("#ansListe details"); if (d) d.open = true; return; }
    if (e.target.id === "wmDaha") { wmSayfa += 60; wikimed(true); return; }
    var ak = e.target.closest("[data-anskat]");
    if (ak) { ansKat = ak.getAttribute("data-anskat"); ansKategoriler(); ansiklopedi(); return; }
    if (e.target.id === "modal" || e.target.closest("#modalKapat")) { $("#modal").hidden = true; return; }
    var t = e.target.closest("[data-ekle],[data-cikar]");
    if (!t) { if (!e.target.closest(".arama")) oneri.hidden = true; return; }
    e.preventDefault();
    if (t.hasAttribute("data-ekle")) { ekle(t.getAttribute("data-ekle")); input.value = ""; oneri.hidden = true; }
    else cikar(t.getAttribute("data-cikar"));
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") $("#modal").hidden = true; });

  $("#temizle").addEventListener("click", function () { secili = []; $("#metinBilgi").textContent = ""; ciz(); });
  $("#yazdir").addEventListener("click", function () { $$("#sonuclar details").forEach(function (d) { d.open = true; }); window.print(); });
  $$(".sekme").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".sekme").forEach(function (x) { x.classList.toggle("on", x === b); });
      $$(".panel").forEach(function (p) { p.hidden = p.id !== b.getAttribute("data-panel"); });
    });
  });
  $("#ansAra").addEventListener("input", ansiklopedi);
  $("#bitkiAra").addEventListener("input", bitkiRehberi);
  $("#wmAra").addEventListener("input", function () { wikimed(); });
  $("#wmBolum").addEventListener("change", function () { wmBolumSec = +this.value; wikimed(); });

  // Profil
  function profilYansit() {
    $("#pYas").value = profil.yas; $("#pCins").value = profil.cins; $("#pGebe").checked = profil.gebe;
    $("#pGebeKutu").hidden = profil.cins === "e" || profil.yas === "cocuk";
  }
  ["#pYas", "#pCins", "#pGebe"].forEach(function (q) {
    $(q).addEventListener("change", function () {
      profil.yas = $("#pYas").value; profil.cins = $("#pCins").value; profil.gebe = $("#pGebe").checked;
      if (profil.cins === "e" || profil.yas === "cocuk") profil.gebe = false;
      profilYansit(); ciz(); MUI.profilDegisti();
    });
  });

  $("#istatistik").textContent = H.length + " hastalık · " + Object.keys(S).length + " semptom · " + B.length + " bitki" + (WM.length ? " · WikiMed: " + WM.length + " makale" : "") + " · temel bilgiler internetsiz çalışır";
  yukle(); profilYansit(); ciz(); ansKategoriler(); ansiklopedi(); bitkiRehberi(); wmBolumler(); wikimed(); MUI.init();
})();
