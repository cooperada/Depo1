// Medic-Destek arayüz eklentisi: hastalık kartı sekmeleri (tedavi, ilaçlar, tetkik, görseller,
// geleneksel tıp, kaynaklar), canlı Wikimedia Commons görselleri ve PubMed makaleleri,
// ve "Tetkik Karşılaştır" sekmesi.
(function () {
  "use strict";
  var M = window.MEDIC || {}, L = window.LAB_REF || {}, K = window.MEDIC_KAYNAK || [], H = window.HASTALIKLAR || [];
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function profil() { return (window.medicProfil && window.medicProfil()) || {}; }
  function duzMetin(html) { var d = document.createElement("div"); d.innerHTML = html || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); }

  var SEKME = [["genel", "📋 Genel"], ["tedavi", "💊 Tedavi & ilaçlar"], ["tetkik", "🧪 Tetkik & görseller"], ["gelenek", "🌏 Geleneksel tıp"], ["kaynak", "📚 Kaynaklar & makaleler"]];
  var RECETE = { R: ["Reçeteli", "r"], OTC: ["Reçetesiz", "otc"], H: ["Hastanede / uzman", "h"] };
  var DURUM = { "Onaylı": "onay", "Araştırma": "arast", "Deneysel": "deney" };
  var KANIT = { A: "A · klinik çalışma / meta-analiz desteği", B: "B · sınırlı klinik çalışma", C: "C · laboratuvar / gözlemsel veri", D: "D · yalnızca geleneksel kullanım" };
  var GELENEK = [["kampo", "🇯🇵 Japon geleneksel tıbbı (Kampo)"], ["isvec", "🇸🇪 İsveç / İskandinav halk tıbbı"], ["ortaAsya", "🏔️ Orta Asya geleneği (İbn Sina, Kazak, Özbek, Kırgız)"], ["lokman", "🌿 Lokman Hekim geleneği (Anadolu halk tıbbı)"]];

  // ---------- Kart sekmeleri ----------
  function sekmeBar(h) {
    if (!M[h.ad]) return "";
    return '<div class="ksekme" role="tablist" aria-label="Kart bölümleri">' + SEKME.map(function (s, i) {
      return '<button type="button" role="tab" class="' + (i ? "" : "on") + '" data-ktab="' + s[0] + '" data-h="' + h._i + '" aria-selected="' + (i ? "false" : "true") + '">' + s[1] + '</button>';
    }).join("") + '</div>';
  }
  function aralik(r) {
    if (!r) return "";
    if (r.nitel) return "Negatif";
    var p = profil(), a = r.k && r.e ? (p.cins === "e" ? r.e : p.cins === "k" ? r.k : null) : [r.min, r.max];
    var metin;
    if (!a) metin = "K: " + r.k[0] + "–" + kisalt(r.k[1]) + " · E: " + r.e[0] + "–" + kisalt(r.e[1]);
    else metin = a[0] + "–" + kisalt(a[1]);
    return metin + (r.birim ? " " + r.birim : "");
  }
  function kisalt(x) { return x >= 999 ? "…" : x; }
  function yonRozet(y) {
    var m = { "↑": ["↑ yüksek", "yuk"], "↓": ["↓ düşük", "dus"], "+": ["+ pozitif", "yuk"], "-": ["− negatif", "nor"], "~": ["~ normal/değişken", "nor"] }[y];
    return m ? '<span class="yon ' + m[1] + '">' + m[0] + '</span>' : "";
  }
  function tetkikTablo(baslik, satirlar) {
    if (!satirlar || !satirlar.length) return "";
    return '<h4>' + baslik + '</h4><div class="tablo-sar"><table class="mt"><thead><tr><th>Test</th><th>Bu hastalıkta tipik bulgu</th><th>Referans</th></tr></thead><tbody>' +
      satirlar.map(function (r) {
        var ref = L[r[0]];
        return '<tr><td><b>' + esc(ref ? ref.ad : r[0]) + '</b></td><td>' + yonRozet(r[2]) + ' ' + esc(r[1]) + '</td><td class="muted small">' + esc(aralik(ref)) + '</td></tr>';
      }).join("") + '</tbody></table></div>';
  }
  function liste2(satirlar) {
    if (!satirlar || !satirlar.length) return "";
    return '<ul class="duz">' + satirlar.map(function (r) { return '<li><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + '</li>'; }).join("") + '</ul>';
  }
  var KAYNAK_NOTU = '<p class="kaynak-notu">📑 Bu özet; MSD Manuals, StatPearls, MedlinePlus ve Cochrane/PubMed derlemelerindeki genel tedavi bilgisiyle uyumlu olacak şekilde derlenmiştir. Ayrıntı ve güncel sürüm için <b>Kaynaklar & makaleler</b> sekmesindeki bağlantıları açın.</p>';

  function pane(h, tab) {
    var m = M[h.ad]; if (!m) return "";
    if (tab === "tedavi") {
      return '<section class="blok"><h4>🧭 Tedavi seçeneklerinin özeti</h4><p>' + esc(m.ozet) + '</p>' + KAYNAK_NOTU + '</section>' +
        '<section class="blok"><h4>💊 İlaçlar ve etken maddeler <span class="muted small">(kılavuzlardaki genel basamak sırasıyla)</span></h4><div class="tablo-sar"><table class="mt ilac"><thead><tr><th>#</th><th>Etken madde</th><th>Grup</th><th>Nerede kullanılır</th><th>Durum</th></tr></thead><tbody>' +
        m.ilac.map(function (r, i) { var rc = RECETE[r[3]] || ["", ""]; return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(r[0]) + '</b></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td><span class="rc ' + rc[1] + '">' + rc[0] + '</span></td></tr>'; }).join("") +
        '</tbody></table></div><p class="muted small">Doz, ilaç seçimi ve süre kişiye göre değişir; yalnızca doktor veya eczacı belirler. Reçeteli ilaçları kendi başınıza başlamayın.</p></section>' +
        '<section class="blok"><h4>🚀 Yenilikçi ve yeni yaklaşımlar</h4><ul class="duz">' +
        m.yeni.map(function (r) { return '<li><span class="durum ' + (DURUM[r[1]] || "") + '">' + esc(r[1]) + '</span> <b>' + esc(r[0]) + '</b><br><span class="small">' + esc(r[2]) + '</span></li>'; }).join("") +
        '</ul><p class="muted small">"Araştırma" ve "Deneysel" yaklaşımlar henüz standart tedavi değildir; uygunluğu uzman hekim değerlendirir.</p></section>';
    }
    if (tab === "tetkik") {
      var t = m.tetkik || {};
      var aramalar = (m.gorsel || []).concat([m.en]);
      return '<section class="blok"><h4>🧪 Kan, idrar ve görüntüleme bulguları</h4>' +
        tetkikTablo("🩸 Kan testleri", t.kan) + tetkikTablo("🫙 İdrar testleri", t.idrar) +
        (t.goruntu && t.goruntu.length ? '<h4>🩻 Görüntüleme (radyoloji)</h4>' + liste2(t.goruntu) : "") +
        (t.diger && t.diger.length ? '<h4>🔬 Diğer testler</h4>' + liste2(t.diger) : "") +
        '<p><button class="btn ikincil" data-sekmeye="pTetkik">🧪 Kendi tahlil sonuçlarımı karşılaştır</button></p>' +
        '<p class="muted small">Referans aralıkları yetişkinler için yaklaşık değerlerdir; sonuç kâğıdınızdaki aralık önceliklidir. Profilde cinsiyet seçerseniz cinsiyete özel aralık gösterilir.</p></section>' +
        '<section class="blok"><h4>🖼️ Karşılaştırma görselleri <span class="muted small">(Wikimedia Commons, özgür lisanslı)</span></h4>' +
        '<div class="chips gterim">' + aramalar.map(function (g, i) { return '<button class="chip mini' + (i ? "" : " on") + '" data-gara="' + esc(g) + '">' + esc(g) + '</button>'; }).join("") + '</div>' +
        '<div class="galeri" data-galeri="' + esc(aramalar[0]) + '"><p class="muted small">Görseller yükleniyor…</p></div>' +
        '<p class="small">Telif koşulları nedeniyle bu sitelerin görselleri uygulamaya kopyalanmadı; kaynağında açılır: ' +
        '<a href="' + K[4].url(m.en) + '" target="_blank" rel="noopener">🩻 Radiopaedia olguları ↗</a>' +
        (m.derm || h.kat === "Cilt" ? ' · <a href="' + K[5].url(m.en) + '" target="_blank" rel="noopener">🧴 DermNet fotoğrafları ↗</a>' : "") + '</p>' +
        '<details class="kiyas"><summary>📷 Kendi fotoğrafımı bir görselle yan yana karşılaştır</summary>' +
        '<p class="small muted">Fotoğrafınız yalnızca bu cihazda gösterilir, hiçbir yere yüklenmez. Önce yukarıdan bir görsel seçin (dokunun), sonra fotoğrafınızı ekleyin. Benzerlik bir tanı değildir.</p>' +
        '<input type="file" accept="image/*" data-kendi>' +
        '<div class="yanyana"><figure><div class="kutu-gorsel" data-ref-gorsel><span class="muted small">Seçili görsel yok</span></div><figcaption class="small">Kaynak görsel</figcaption></figure>' +
        '<figure><div class="kutu-gorsel" data-kendi-gorsel><span class="muted small">Fotoğraf eklenmedi</span></div><figcaption class="small">Sizin fotoğrafınız</figcaption></figure></div></details></section>';
    }
    if (tab === "gelenek") {
      return '<p class="bilgi small">Bu bölüm geleneksel kullanımı anlatır; kanıtlanmış tedavi değildir. Kanıt düzeyi her satırda belirtilmiştir. Bitkiler ilaçlarla etkileşebilir; gebelik, emzirme, çocuklar ve ilaç kullananlarda önce doktor veya eczacıya danışın. Geleneksel Çin Tıbbı ve dünyadan bitkisel çözümler <b>Genel</b> sekmesindedir.</p>' +
        '<div class="grid2">' + GELENEK.map(function (g) {
          var satir = (m.gelenek || {})[g[0]] || [];
          return '<section class="blok"><h4>' + g[1] + '</h4><ul class="duz">' + satir.map(function (r) {
            return '<li><b>' + esc(r[0]) + '</b> <span class="kanit k' + esc(r[2]) + '" title="' + esc(KANIT[r[2]] || "") + '">Kanıt ' + esc(r[2]) + '</span><br><span class="small">' + esc(r[1]) + '</span>' +
              (r[3] ? '<br><span class="small risk">⚠️ ' + esc(r[3]) + '</span>' : "") + '</li>';
          }).join("") + '</ul></section>';
        }).join("") + '</div>' +
        '<p class="muted small">Kanıt düzeyi: ' + Object.keys(KANIT).map(function (k) { return KANIT[k]; }).join(" · ") + '</p>';
    }
    if (tab === "kaynak") {
      return '<section class="blok"><h4>📚 Bu hastalık için kaynaklar <span class="muted small">(arama: ' + esc(m.en) + ')</span></h4><ul class="kaynaklar">' +
        K.filter(function (k) { return !k.derm || m.derm || h.kat === "Cilt"; }).map(function (k) {
          return '<li><a href="' + k.url(k.ad.indexOf("PubMed") === 0 || k.ad === "Cochrane Library" ? m.mesh || m.en : m.en) + '" target="_blank" rel="noopener">' + esc(k.ad) + ' ↗</a> <span class="muted small">' + esc(k.not) + '</span></li>';
        }).join("") + '</ul></section>' +
        '<section class="blok"><h4>🔬 Güncel bilimsel makaleler <span class="muted small">(PubMed, son 5 yıl, canlı)</span></h4><div data-makale="' + esc(m.mesh || m.en) + '" data-en="' + esc(m.en) + '"><p class="muted small">Makaleler yükleniyor…</p></div></section>';
    }
    return "";
  }

  // ---------- Canlı: Wikimedia Commons görselleri ----------
  var onbellek = {};
  var GENEL = /^(illustration|diagram|histology|normal|image|photo|photograph|picture|medical|disease|syndrome|chronic|acute|lesion|patient|human|clinical|sign|signs|view|with|from|and|the)$/i;
  function commonsAra(sorgu) {
    var u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=40" +
      "&gsrsearch=" + encodeURIComponent(sorgu + " filetype:bitmap") +
      "&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=480&iiextmetadatafilter=LicenseShortName|Artist|ImageDescription|ObjectName|LicenseUrl";
    return fetch(u).then(function (r) { return r.json(); }).then(function (j) {
      var p = (j.query && j.query.pages) || {};
      return Object.keys(p).map(function (k) { return p[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); }).map(function (x) {
        var ii = (x.imageinfo || [])[0] || {}, md = ii.extmetadata || {};
        var v = function (k) { return md[k] ? duzMetin(md[k].value) : ""; };
        return { dosya: x.title, baslik: v("ObjectName") || x.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, ""), aciklama: v("ImageDescription"), yazar: v("Artist"), lisans: v("LicenseShortName"), thumb: ii.thumburl, buyuk: ii.url, sayfa: ii.descriptionurl };
      });
    });
  }
  function commons(terim) {
    if (onbellek["c:" + terim]) return Promise.resolve(onbellek["c:" + terim]);
    var kel = terim.toLowerCase().split(/[^a-z0-9çğıöşü-]+/i).filter(function (w) { return w.length > 2 && !GENEL.test(w); });
    var ana = kel.slice().sort(function (a, b) { return b.length - a.length; }).slice(0, 2);
    // Tam metin araması taranmış kitap/dergi sayfalarını da getirdiği için dosya adında hastalık sözcüğü geçenleri alıyoruz
    var istekler = [commonsAra(terim)];
    if (ana.length) istekler.unshift(commonsAra(ana.map(function (w) { return "intitle:" + w; }).join(" ")));
    return Promise.all(istekler.map(function (p) { return p.catch(function () { return null; }); })).then(function (sonuclar) {
      if (sonuclar.every(function (x) { return x === null; })) throw new Error("ağ");
      var gor = {}, l = [];
      sonuclar.forEach(function (liste) { (liste || []).forEach(function (x) { if (!gor[x.dosya]) { gor[x.dosya] = 1; l.push(x); } }); });
      l = l.filter(function (x) {
        if (!x.thumb || !x.lisans || /fair use/i.test(x.lisans)) return false;
        if (/Internet Archive Book Images/i.test(x.yazar) || /\(\d{10,}\)/.test(x.dosya) || /\(page[ _]\d+\)|DPLA/i.test(x.dosya)) return false;
        var b = x.dosya.toLowerCase();
        x._p = kel.filter(function (w) { return b.indexOf(w) >= 0; }).length;
        return kel.length ? x._p > 0 : true;
      });
      l = l.map(function (x, i) { x._i = i; return x; }).sort(function (a, b) { return b._p - a._p || a._i - b._i; }).slice(0, 12);
      onbellek["c:" + terim] = l; return l;
    });
  }
  function galeriYukle(el, terim) {
    el.setAttribute("data-galeri", terim);
    el.innerHTML = '<p class="muted small">Görseller yükleniyor…</p>';
    commons(terim).then(function (l) {
      if (el.getAttribute("data-galeri") !== terim) return;
      el.innerHTML = l.length ? l.map(function (g, i) {
        return '<figure class="gorsel"><button type="button" class="gsec" data-gbuyuk="' + esc(g.buyuk) + '" data-gthumb="' + esc(g.thumb) + '" data-gsayfa="' + esc(g.sayfa) + '" data-gbaslik="' + esc(g.baslik) + '" data-glisans="' + esc(g.lisans + (g.yazar ? " · " + g.yazar : "")) + '"><img loading="lazy" src="' + esc(g.thumb) + '" alt="' + esc(g.baslik) + '"></button>' +
          '<figcaption><span class="gb">' + esc(g.baslik.slice(0, 90)) + '</span><span class="muted">' + esc(g.lisans) + (g.yazar ? " · " + esc(g.yazar.slice(0, 60)) : "") + '</span> <a href="' + esc(g.sayfa) + '" target="_blank" rel="noopener">kaynak ↗</a></figcaption></figure>';
      }).join("") : '<p class="muted small">Bu arama için özgür lisanslı görsel bulunamadı. Başka bir terim deneyin veya Radiopaedia/DermNet bağlantısını açın.</p>';
    }).catch(function () {
      el.innerHTML = '<p class="muted small">Görseller için internet bağlantısı gerekir. Çevrimdışıyken kaynak bağlantılarını daha sonra açabilirsiniz.</p>';
    });
  }

  // ---------- Canlı: PubMed / Europe PMC makaleleri ----------
  var EU = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/";
  function json(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function pubmedAra(sorgu, adet) {
    return json(EU + "esearch.fcgi?db=pubmed&retmode=json&sort=pub_date&retmax=" + adet + "&term=" + encodeURIComponent(sorgu)).then(function (j) {
      var ids = (j.esearchresult && j.esearchresult.idlist) || [];
      if (!ids.length) return [];
      return json(EU + "esummary.fcgi?db=pubmed&retmode=json&id=" + ids.join(",")).then(function (s) {
        var r = s.result || {};
        return ids.map(function (id) { var x = r[id] || {}; return { id: id, baslik: x.title || "", dergi: x.source || "", tarih: (x.pubdate || "").slice(0, 4), url: "https://pubmed.ncbi.nlm.nih.gov/" + id + "/" }; });
      });
    });
  }
  function europePmc(sorgu, adet) {
    return json("https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&resultType=lite&sort=P_PDATE_D%20desc&pageSize=" + adet + "&query=" + encodeURIComponent(sorgu)).then(function (j) {
      return ((j.resultList || {}).result || []).map(function (x) {
        return { id: x.pmid || x.id, baslik: x.title || "", dergi: x.journalTitle || x.bookOrReportDetails && x.bookOrReportDetails.publisher || "", tarih: x.pubYear || "", url: x.pmid ? "https://pubmed.ncbi.nlm.nih.gov/" + x.pmid + "/" : "https://europepmc.org/article/" + x.source + "/" + x.id };
      });
    });
  }
  var yil = new Date().getFullYear();
  function makaleler(mesh, en) {
    var anahtar = "m:" + mesh;
    if (onbellek[anahtar]) return Promise.resolve(onbellek[anahtar]);
    var tur = ' AND (systematic[sb] OR "randomized controlled trial"[pt])', donem = ' AND ' + (yil - 5) + ':3000[dp]';
    // Önce hastalığın tam adı (başlık/özet), az sonuç çıkarsa ana konu MeSH başlığı (alt başlıklara genişletmeden)
    var dar = '"' + en + '"[Title/Abstract]', genis = '("' + en + '"[Title/Abstract] OR "' + mesh + '"[Majr:NoExp])';
    function ikiAsama(ek, adet) {
      return pubmedAra(dar + ek, adet).then(function (l) { return l.length >= 3 ? l : pubmedAra(genis + ek, adet).then(function (g) { return g.length ? g : l; }); });
    }
    var p = ikiAsama(tur + donem, 8).then(function (l) {
      return ikiAsama(' AND "Cochrane Database Syst Rev"[jour]', 5).then(function (c) { return { son: l, cochrane: c, kaynak: "PubMed" }; });
    }).catch(function () {
      var q = '"' + en + '" AND (PUB_TYPE:"systematic-review" OR PUB_TYPE:"Randomized Controlled Trial") AND PUB_YEAR:[' + (yil - 5) + ' TO ' + yil + ']';
      return europePmc(q, 8).then(function (l) {
        return europePmc('"' + en + '" AND JOURNAL:"Cochrane Database Syst Rev"', 5).then(function (c) { return { son: l, cochrane: c, kaynak: "Europe PMC" }; });
      });
    });
    return p.then(function (r) { onbellek[anahtar] = r; return r; });
  }
  function makaleListe(l) {
    return l.length ? '<ol class="makale">' + l.map(function (x) {
      return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.baslik) + '</a> <span class="muted small">' + esc(x.dergi) + (x.tarih ? ", " + esc(x.tarih) : "") + '</span></li>';
    }).join("") + '</ol>' : '<p class="muted small">Kayıt bulunamadı.</p>';
  }
  function makaleYukle(el) {
    makaleler(el.getAttribute("data-makale"), el.getAttribute("data-en")).then(function (r) {
      el.innerHTML = '<h5>Son sistematik derlemeler ve randomize kontrollü çalışmalar</h5>' + makaleListe(r.son) +
        '<h5>Cochrane Library derlemeleri</h5>' + makaleListe(r.cochrane) +
        '<p class="muted small">Liste ' + esc(r.kaynak) + ' üzerinden canlı alınır ve İngilizcedir. Başlıklar bilgi içindir; bir makale tek başına tedavi önerisi değildir.</p>';
    }).catch(function () {
      el.innerHTML = '<p class="muted small">Makaleler için internet bağlantısı gerekir. Yukarıdaki PubMed ve Cochrane bağlantıları da aynı listeyi açar.</p>';
    });
  }

  // ---------- Olaylar ----------
  var secGorsel = null;
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ktab]");
    if (b) {
      e.preventDefault();
      var kart = b.closest(".icerik"), tab = b.getAttribute("data-ktab"), h = H[+b.getAttribute("data-h")];
      $$("[data-ktab]", kart).forEach(function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", on); });
      var genel = $(".kpane-genel", kart), dyn = $(".kpane-dyn", kart);
      if (tab === "genel") { genel.hidden = false; dyn.hidden = true; return; }
      genel.hidden = true; dyn.hidden = false; dyn.innerHTML = pane(h, tab);
      var g = $("[data-galeri]", dyn); if (g) galeriYukle(g, g.getAttribute("data-galeri"));
      var mk = $("[data-makale]", dyn); if (mk) makaleYukle(mk);
      return;
    }
    var ga = e.target.closest("[data-gara]");
    if (ga) {
      var blok = ga.closest(".blok");
      $$("[data-gara]", blok).forEach(function (x) { x.classList.toggle("on", x === ga); });
      galeriYukle($("[data-galeri]", blok), ga.getAttribute("data-gara"));
      return;
    }
    var gs = e.target.closest("[data-gbuyuk]");
    if (gs) {
      var bl = gs.closest(".blok"), hedef = $("[data-ref-gorsel]", bl);
      $$(".gsec", bl).forEach(function (x) { x.classList.toggle("on", x === gs); });
      secGorsel = gs;
      if (hedef) hedef.innerHTML = '<img src="' + esc(gs.getAttribute("data-gthumb")) + '" alt="">';
      var kz = $("details.kiyas", bl); if (kz && kz.open) return;
      var md = document.getElementById("modal");
      document.getElementById("modalIcerik").innerHTML = '<figure class="buyuk"><img src="' + esc(gs.getAttribute("data-gthumb")) + '" alt="' + esc(gs.getAttribute("data-gbaslik")) + '">' +
        '<figcaption><b>' + esc(gs.getAttribute("data-gbaslik")) + '</b><br><span class="small muted">' + esc(gs.getAttribute("data-glisans")) + '</span><br>' +
        '<a href="' + esc(gs.getAttribute("data-gsayfa")) + '" target="_blank" rel="noopener">Wikimedia Commons sayfası (lisans ve yazar) ↗</a> · <a href="' + esc(gs.getAttribute("data-gbuyuk")) + '" target="_blank" rel="noopener">Tam boyut ↗</a></figcaption></figure>';
      md.hidden = false;
      return;
    }
    var sk = e.target.closest("[data-sekmeye]");
    if (sk) { var btn = document.querySelector('.sekme[data-panel="' + sk.getAttribute("data-sekmeye") + '"]'); if (btn) btn.click(); window.scrollTo(0, 0); }
  });
  document.addEventListener("change", function (e) {
    if (!e.target.matches("[data-kendi]")) return;
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var hedef = $("[data-kendi-gorsel]", e.target.closest(".kiyas"));
    var u = URL.createObjectURL(f);
    hedef.innerHTML = '<img src="' + u + '" alt="Sizin fotoğrafınız">';
  });

  // ---------- Tetkik Karşılaştır sekmesi ----------
  var DEGER_KEY = "medic.tetkik";
  var degerler = {};
  try { degerler = JSON.parse(localStorage.getItem(DEGER_KEY) || "{}") || {}; } catch (e) { degerler = {}; }
  function aralikSayi(r) { var p = profil(); if (r.k && r.e) return p.cins === "e" ? r.e : p.cins === "k" ? r.k : [Math.min(r.k[0], r.e[0]), Math.max(r.k[1], r.e[1])]; return [r.min, r.max]; }
  function durum(key) {
    var r = L[key], v = degerler[key];
    if (v === undefined || v === "") return null;
    if (r.nitel) return v === "+" ? "+" : v === "-" ? "-" : null;
    var x = parseFloat(String(v).replace(",", ".")); if (isNaN(x)) return null;
    var a = aralikSayi(r); return x < a[0] ? "↓" : x > a[1] ? "↑" : "~";
  }
  function tetkikFormu() {
    var gruplar = {};
    Object.keys(L).forEach(function (k) { (gruplar[L[k].grup] = gruplar[L[k].grup] || []).push(k); });
    $("#tkForm").innerHTML = Object.keys(gruplar).map(function (g) {
      return '<fieldset><legend>' + esc(g) + '</legend><div class="tk-grid">' + gruplar[g].map(function (k) {
        var r = L[k], v = degerler[k] == null ? "" : degerler[k];
        var giris = r.nitel ? '<select data-tk="' + k + '"><option value="">—</option><option value="-"' + (v === "-" ? " selected" : "") + '>Negatif</option><option value="+"' + (v === "+" ? " selected" : "") + '>Pozitif</option></select>'
          : '<input data-tk="' + k + '" inputmode="decimal" value="' + esc(v) + '" placeholder="' + esc(aralik(r)) + '">';
        return '<label><span>' + esc(r.ad) + (r.birim ? ' <i class="muted">' + esc(r.birim) + '</i>' : "") + '</span>' + giris + '<b class="tk-d" data-tkd="' + k + '"></b></label>';
      }).join("") + '</div></fieldset>';
    }).join("");
    tetkikSonuc();
  }
  function tetkikSonuc() {
    var anormal = [];
    Object.keys(L).forEach(function (k) {
      var d = durum(k), el = document.querySelector('[data-tkd="' + k + '"]');
      if (el) { el.textContent = d === "↑" ? "↑ yüksek" : d === "↓" ? "↓ düşük" : d === "+" ? "+ pozitif" : d === "~" ? "✓ aralıkta" : d === "-" ? "✓ negatif" : ""; el.className = "tk-d " + (d === "↑" || d === "↓" || d === "+" ? "kotu" : d ? "iyi" : ""); }
      if (d === "↑" || d === "↓" || d === "+") anormal.push([k, d]);
    });
    var out = $("#tkSonuc");
    if (!anormal.length) { out.innerHTML = '<p class="muted">Değer girdikçe referans dışı sonuçlar ve bunlarla uyumlu olabilecek durumlar burada listelenir.</p>'; return; }
    var puan = [];
    H.forEach(function (h) {
      var m = M[h.ad]; if (!m) return;
      var satir = (m.tetkik.kan || []).concat(m.tetkik.idrar || []), es = [];
      anormal.forEach(function (a) { satir.forEach(function (r) { if (r[0] === a[0] && r[2] === a[1]) es.push(r); }); });
      if (es.length) puan.push({ h: h, es: es });
    });
    puan.sort(function (a, b) { return b.es.length - a.es.length || b.h.aciliyet - a.h.aciliyet; });
    out.innerHTML = '<h3>Referans dışı sonuçlar</h3><div class="etiketler">' + anormal.map(function (a) { return '<span>' + esc(L[a[0]].ad) + ' ' + (a[1] === "+" ? "pozitif" : a[1]) + '</span>'; }).join("") + '</div>' +
      '<h3>Bu bulguları içeren durumlar <span class="muted small">(en çok eşleşen önce)</span></h3>' +
      (puan.length ? '<ul class="tk-liste">' + puan.slice(0, 15).map(function (p) {
        return '<li><button class="btn ikincil" data-gotur="' + esc(p.h.ad) + '">' + esc(p.h.ad) + '</button> <span class="small">' + p.es.map(function (r) { return esc((L[r[0]] || {}).ad || r[0]) + ": " + esc(r[1]); }).join(" · ") + '</span></li>';
      }).join("") + '</ul>' : '<p class="muted">Veritabanındaki hastalıklarla eşleşen bulgu yok.</p>') +
      '<p class="feragat small">Bu liste yalnızca bilgi içindir; aynı bulgu pek çok farklı durumda görülebilir ve tahlil sonuçları muayene ile birlikte değerlendirilir. Sonuçlarınızı mutlaka doktorunuzla konuşun.</p>';
  }
  document.addEventListener("input", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-tk"); if (!k) return;
    degerler[k] = e.target.value;
    try { localStorage.setItem(DEGER_KEY, JSON.stringify(degerler)); } catch (x) {}
    tetkikSonuc();
  });
  document.addEventListener("change", function (e) { if (e.target.matches && e.target.matches("select[data-tk]")) { degerler[e.target.getAttribute("data-tk")] = e.target.value; try { localStorage.setItem(DEGER_KEY, JSON.stringify(degerler)); } catch (x) {} tetkikSonuc(); } });

  window.MedicUI = {
    sekmeBar: sekmeBar,
    init: function () {
      if ($("#tkForm")) {
        tetkikFormu();
        $("#tkTemizle").addEventListener("click", function () { degerler = {}; try { localStorage.removeItem(DEGER_KEY); } catch (x) {} tetkikFormu(); });
      }
    },
    profilDegisti: function () { if ($("#tkForm")) tetkikFormu(); }
  };
})();
