(function () {
  "use strict";
  var S = window.SEMPTOMLAR, H = window.HASTALIKLAR;
  var secili = [];
  var $ = function (q) { return document.querySelector(q); };

  function norm(t) {
    return (t || "").toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // Arama indeksi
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
        else if (t.indexOf(q) > -1) best = Math.max(best, 60);
        else if (q.length > 3 && q.indexOf(t) > -1) best = Math.max(best, 50);
      });
      return { id: o.id, p: best };
    }).filter(function (r) { return r.p > 0 && secili.indexOf(r.id) < 0; })
      .sort(function (a, b) { return b.p - a.p; }).slice(0, 8);
  }

  // Serbest metinden semptom çıkarma
  function metindenBul(metin) {
    var m = " " + norm(metin) + " ", bulunan = [];
    indeks.forEach(function (o) {
      o.terimler.forEach(function (t) {
        if (t.length >= 3 && m.indexOf(" " + t) > -1 && bulunan.indexOf(o.id) < 0) bulunan.push(o.id);
      });
    });
    // Kökten eşleşme (ör. "öksürüyorum" -> öksürük)
    var kokler = { "öksür": "oksuruk", "kus": "kusma", "ishal": "ishal", "ateş": "ates", "titri": "titreme", "hapşır": "hapsirma", "kaşın": "kasinti", "uyuyam": "uykusuzluk", "yorgun": "yorgunluk", "bulan": "bulanti", "terli": "terleme", "çarp": "carpinti",
      "boğaz": "bogaz_agrisi", "burnum ak": "burun_akintisi", "burun ak": "burun_akintisi", "burnum tık": "burun_tikanikligi", "burnum kapa": "burun_tikanikligi",
      "başım ağrı": "bas_agrisi", "başım dön": "bas_donmesi", "baş dön": "bas_donmesi", "midem ağrı": "karin_agrisi", "karnım ağrı": "karin_agrisi",
      "midem yan": "mide_yanmasi", "nefes alam": "nefes_darligi", "nefesim dar": "nefes_darligi", "göğsüm ağrı": "gogus_agrisi", "göğsümde": "gogus_agrisi",
      "belim ağrı": "bel_agrisi", "boynum": "boyun_agrisi", "eklemler": "eklem_agrisi", "dizim ağrı": "eklem_agrisi", "kulağım ağrı": "kulak_agrisi",
      "kulağım çın": "kulak_cinlamasi", "gözüm kaşın": "goz_kasinti", "gözlerim kaşın": "goz_kasinti", "gözüm kızar": "goz_kizarik", "gözlerim kızar": "goz_kizarik",
      "idrar yaparken": "idrarda_yanma", "sık idrar": "sik_idrar", "üşü": "soguk_intolerans", "kabız": "kabizlik", "gaz": "sisk", "şiş": "sisk",
      "sivilce": "sivilce", "döküntü": "dokuntu", "kızarıklık": "dokuntu", "uyuş": "uyusma", "karıncalan": "uyusma", "endişe": "kaygi", "stres": "kaygi",
      "mutsuz": "mutsuzluk", "halsiz": "yorgunluk", "iştah": "istahsizlik", "kilo ver": "kilo_kaybi", "kilo al": "kilo_artisi", "susa": "susuzluk",
      "terle": "terleme", "regl": "adet_agrisi", "adet": "adet_agrisi", "koku alam": "koku_kaybi", "tat alam": "koku_kaybi", "sesim kısıl": "ses_kisikligi" };
    Object.keys(kokler).forEach(function (k) {
      if (m.indexOf(" " + k) > -1 && bulunan.indexOf(kokler[k]) < 0) bulunan.push(kokler[k]);
    });
    return bulunan;
  }

  function ekle(id) {
    if (S[id] && secili.indexOf(id) < 0) { secili.push(id); ciz(); }
  }
  function cikar(id) { secili = secili.filter(function (x) { return x !== id; }); ciz(); }

  function kaydet() { try { localStorage.setItem("semptomlar", JSON.stringify(secili)); } catch (e) {} }
  function yukle() {
    try { var v = JSON.parse(localStorage.getItem("semptomlar") || "[]"); if (Array.isArray(v)) secili = v.filter(function (x) { return S[x]; }); } catch (e) {}
  }

  function puanla() {
    if (!secili.length) return [];
    return H.map(function (h) {
      var toplam = h.anahtar.length * 3 + h.sem.length, es = 0, anahtarEs = 0, eslesen = [];
      secili.forEach(function (s) {
        if (h.anahtar.indexOf(s) > -1) { es += 3; anahtarEs++; eslesen.push(s); }
        else if (h.sem.indexOf(s) > -1) { es += 1; eslesen.push(s); }
      });
      if (!eslesen.length) return null;
      if (!anahtarEs && eslesen.length < 2) return null;
      var kapsam = es / toplam;                      // hastalık tablosunun ne kadarı karşılanıyor
      var uyum = eslesen.length / secili.length;     // girilen semptomların ne kadarını açıklıyor
      var anahtarOran = anahtarEs / h.anahtar.length;
      var puan = 0.45 * kapsam + 0.30 * uyum + 0.25 * anahtarOran;
      return { h: h, puan: puan, eslesen: eslesen };
    }).filter(Boolean).sort(function (a, b) { return b.puan - a.puan || b.h.aciliyet - a.h.aciliyet; }).slice(0, 10);
  }

  var ACIL = { 1: ["Evde takip edilebilir", "a1"], 2: ["Doktora görünün", "a2"], 3: ["ACİL!", "a3"] };

  function liste(arr) { return arr && arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p class='muted'>—</p>"; }

  function kart(h, sonuc) {
    var a = ACIL[h.aciliyet];
    var ust = sonuc ? '<div class="bar"><span style="width:' + Math.round(sonuc.puan * 100) + '%"></span></div>' +
      '<p class="es">Eşleşen: ' + sonuc.eslesen.map(function (s) { return "<b>" + esc(S[s].ad) + "</b>"; }).join(", ") + ' · Uyum %' + Math.round(sonuc.puan * 100) + '</p>' : "";
    var digerSem = h.anahtar.concat(h.sem).map(function (s) { return S[s] ? S[s].ad : s; });
    return '<details class="kart' + (h.aciliyet === 3 ? " acil" : "") + '"' + (sonuc && sonuc === ilkSonuc ? " open" : "") + '>' +
      '<summary><div class="bas"><h3>' + esc(h.ad) + '</h3><span class="rozet ' + a[1] + '">' + a[0] + '</span></div>' + ust + '</summary>' +
      '<div class="icerik">' +
      '<p>' + esc(h.aciklama) + '</p>' +
      '<p class="muted small"><b>Tipik semptomlar:</b> ' + esc(digerSem.join(", ")) + '</p>' +
      '<div class="grid">' +
      '<section><h4>🩺 Modern tıp yaklaşımı</h4>' + liste(h.tedavi) + '</section>' +
      '<section><h4>☯️ Geleneksel Çin Tıbbı</h4><p><b>Sendrom:</b> ' + esc(h.tcm.sendrom) + '</p><p><b>Klasik formüller:</b></p>' + liste(h.tcm.formuller) + '<p><b>Bitkiler:</b></p>' + liste(h.tcm.bitkiler) + '</section>' +
      '<section><h4>🌿 Dünyadan bitkisel çözümler</h4>' + liste(h.bitkisel) + '</section>' +
      '</div>' +
      '<p class="uyari">⚠️ ' + esc(h.uyari) + '</p>' +
      '</div></details>';
  }

  var ilkSonuc = null;

  function ciz() {
    kaydet();
    $("#secililer").innerHTML = secili.length ? secili.map(function (id) {
      return '<button class="chip on" data-cikar="' + id + '">' + esc(S[id].ad) + ' ✕</button>';
    }).join("") : '<span class="muted">Henüz semptom seçilmedi. Yukarıdan arayın, cümle yazın veya aşağıdaki listeden seçin.</span>';

    // kategoriler
    var kats = {};
    Object.keys(S).forEach(function (id) { (kats[S[id].kat] = kats[S[id].kat] || []).push(id); });
    $("#kategoriler").innerHTML = Object.keys(kats).map(function (k) {
      return '<details class="kat"><summary>' + esc(k) + ' <span class="muted">(' + kats[k].length + ')</span></summary><div class="chips">' +
        kats[k].map(function (id) {
          var on = secili.indexOf(id) > -1;
          return '<button class="chip' + (on ? " on" : "") + '" data-' + (on ? "cikar" : "ekle") + '="' + id + '">' + esc(S[id].ad) + '</button>';
        }).join("") + '</div></details>';
    }).join("");

    var r = puanla();
    ilkSonuc = r[0] || null;
    var acil = r.some(function (x) { return x.h.aciliyet === 3 && x.puan > 0.35; });
    $("#acilUyari").hidden = !acil;
    $("#sonuclar").innerHTML = !secili.length ? "" : (r.length ? r.map(function (x) { return kart(x.h, x); }).join("") :
      '<p class="muted">Bu semptom kombinasyonu için veritabanında eşleşme bulunamadı. Daha fazla semptom ekleyin veya bir doktora danışın.</p>');
    $("#sonucBaslik").hidden = !secili.length;
  }

  function ansiklopedi(filtre) {
    var f = norm(filtre);
    var l = H.filter(function (h) { return !f || norm(h.ad + " " + h.kat + " " + h.aciklama + " " + h.tcm.bitkiler.join(" ") + " " + h.bitkisel.join(" ")).indexOf(f) > -1; })
      .sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
    $("#ansListe").innerHTML = l.length ? l.map(function (h) { return kart(h, null); }).join("") : '<p class="muted">Sonuç yok.</p>';
  }

  // Olaylar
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
    var t = e.target.closest("[data-ekle],[data-cikar]");
    if (!t) { if (!e.target.closest(".arama")) oneri.hidden = true; return; }
    if (t.hasAttribute("data-ekle")) { ekle(t.getAttribute("data-ekle")); input.value = ""; oneri.hidden = true; }
    else cikar(t.getAttribute("data-cikar"));
  });
  $("#temizle").addEventListener("click", function () { secili = []; $("#metinBilgi").textContent = ""; ciz(); });
  $("#yazdir").addEventListener("click", function () {
    document.querySelectorAll("#sonuclar details").forEach(function (d) { d.open = true; }); window.print();
  });
  document.querySelectorAll(".sekme").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".sekme").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll(".panel").forEach(function (p) { p.hidden = p.id !== b.getAttribute("data-panel"); });
    });
  });
  $("#ansAra").addEventListener("input", function () { ansiklopedi(this.value); });

  $("#istatistik").textContent = H.length + " hastalık · " + Object.keys(S).length + " semptom · tamamen çevrimdışı";
  yukle(); ciz(); ansiklopedi("");
})();
