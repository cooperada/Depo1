// Sayfanın arayüzü: soy ağacı düzenleme, yerler, rapor ve harita videosu.
(function () {
  const $ = (s) => document.querySelector(s);
  const T = window.TREE, G = window.GAZ;
  const KEY = "aileGoc.v1";
  const NOW = new Date().getFullYear();
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = () => new Date().toISOString().slice(0, 10);
  const slug = (s) => G.norm(s).replace(/\s+/g, "-") || "yer";

  // Türkçe ülke adları (ISO 3166 sayısal kod)
  const CC = { 300: "Yunanistan", 100: "Bulgaristan", 807: "Kuzey Makedonya", 8: "Arnavutluk", 688: "Sırbistan", 70: "Bosna-Hersek", 499: "Karadağ", 191: "Hırvatistan", 705: "Slovenya", 642: "Romanya", 498: "Moldova", 804: "Ukrayna", 643: "Rusya", 112: "Belarus", 268: "Gürcistan", 51: "Ermenistan", 31: "Azerbaycan", 364: "İran", 368: "Irak", 760: "Suriye", 422: "Lübnan", 376: "İsrail", 275: "Filistin", 400: "Ürdün", 682: "Suudi Arabistan", 818: "Mısır", 434: "Libya", 788: "Tunus", 12: "Cezayir", 196: "Kıbrıs", 276: "Almanya", 40: "Avusturya", 528: "Hollanda", 56: "Belçika", 250: "Fransa", 826: "Birleşik Krallık", 752: "İsveç", 578: "Norveç", 208: "Danimarka", 756: "İsviçre", 380: "İtalya", 724: "İspanya", 348: "Macaristan", 203: "Çekya", 616: "Polonya", 840: "ABD", 124: "Kanada", 36: "Avustralya", 860: "Özbekistan", 398: "Kazakistan", 795: "Türkmenistan", 417: "Kırgızistan", 762: "Tacikistan", 4: "Afganistan", 586: "Pakistan", 156: "Çin", 32: "Arjantin", 76: "Brezilya", 792: "Türkiye" };
  const CCNAME = { Kosovo: "Kosova", "N. Cyprus": "Kuzey Kıbrıs" };

  // ---------- durum ----------
  let S = load() || { tree: null, dossier: emptyDossier(), placeMap: {}, images: {}, story: null, storyEdited: false, external: null, settings: {} };
  function emptyDossier() { return { title: "", lang: "tr", summary: "", places: {}, claims: [], world: [], sources: {}, open_questions: [] }; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  let saveT = 0;
  function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Tarayıcı belleği dolu; değişiklikler kaydedilemedi."); } }, 300); }
  function toast(t, ms = 3200) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), ms); }
  function download(name, data, type = "application/json") {
    const b = data instanceof Blob ? data : new Blob([data], { type: type + ";charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }

  // ---------- yerler ----------
  function placeCountry(c) {
    const f = window.PLAYER.countryAt(c);
    if (!f) return { cc: null, country: null };
    const cc = Number.isFinite(f.id) ? f.id : null;
    return { cc, country: CC[cc] || CCNAME[f.name] || f.name || null };
  }
  function ensurePlace(key, name, c, raw) {
    const D = S.dossier.places;
    if (!D[key]) D[key] = { name, c, raw: [], people: [] };
    const pl = D[key];
    if (c && !pl.c) pl.c = c;
    if (raw && !pl.raw.includes(raw)) pl.raw.push(raw);
    fillCountry(pl);
    return pl;
  }
  // Bir yer yazısının anahtarı: önce kullanıcı eşlemesi, sonra dosyadaki yerler, sonra hazır liste.
  function keyOf(raw) {
    if (!raw) return null;
    const n = G.norm(raw);
    if (!n) return null;
    if (n in S.placeMap) return S.placeMap[n];
    for (const [k, pl] of Object.entries(S.dossier.places)) {
      if ((pl.raw || []).some((r) => G.norm(r) === n) || G.norm(pl.name || "") === n) { S.placeMap[n] = k; return k; }
    }
    const g = G.lookup(raw);
    if (g) {
      const k = slug(g.n);
      ensurePlace(k, g.n.replace(/\s*\(.*\)$/, ""), g.c, raw);
      S.placeMap[n] = k;
      return k;
    }
    return null;
  }
  function rawPlaces() {
    const out = new Map();
    const add = (raw, who) => { if (!raw) return; const n = G.norm(raw); if (!n) return; const e = out.get(n) || { raw, people: new Set() }; if (who) e.people.add(who); out.set(n, e); };
    (S.tree ? S.tree.people : []).forEach((p) => { add(p.birth && p.birth.place, p.id); (p.residences || []).forEach((r) => add(r.place, p.id)); });
    (S.tree ? S.tree.events : []).forEach((e) => add(e.place));
    return out;
  }
  function placesForStory() {
    const out = {};
    Object.entries(S.dossier.places).forEach(([k, pl]) => { if (pl.c) out[k] = { n: pl.name, c: pl.c, cc: pl.cc, country: pl.country }; });
    return out;
  }
  function fillCountry(pl) {
    if (pl.c && (pl.cc === undefined || (pl.cc === null && !pl.country))) { const r = placeCountry(pl.c); if (r.cc !== null || r.country) Object.assign(pl, r); }
    if (!pl.now && pl.country) pl.now = pl.cc === 792 ? `${pl.name}, Türkiye` : `${pl.name}, ${pl.country}`;
  }
  function fillCountries() { Object.values(S.dossier.places).forEach(fillCountry); }
  function refreshPlacePeople() {
    fillCountries();
    Object.values(S.dossier.places).forEach((pl) => { pl.people = []; });
    (S.tree ? S.tree.people : []).forEach((p) => { const k = keyOf(p.birth && p.birth.place); if (k && S.dossier.places[k] && !S.dossier.places[k].people.includes(p.id)) S.dossier.places[k].people.push(p.id); });
  }

  // ---------- ağaç yükleme ----------
  function setTree(t, msg) {
    S.tree = T.normalize(t);
    S.tree.people.forEach((p) => {
      if (p.death === null && p.living === true && T.year(p.birth.date) && T.year(p.birth.date) < NOW - 100 && !(t.people.find((q) => q.id === p.id) || {}).living) p.living = false;
    });
    S.story = null; S.storyEdited = false; S.external = null;
    refreshPlacePeople();
    if (!S.dossier.title) S.dossier.title = defaultTitle();
    save(); renderAll();
    if (msg) showTreeMsg(msg, "ok");
  }
  function defaultTitle() {
    if (!S.tree) return "Aile tarihi";
    const P = T.index(S.tree), me = P[S.tree.subject];
    const org = T.origins(S.tree, keyOf).filter(([k]) => k !== "bilinmiyor").map(([k]) => (S.dossier.places[k] ? S.dossier.places[k].name : k));
    const tr = window.STORY.TR;
    if (org.length >= 2) return `${tr.abl(org[0])} ${tr.dat(org[1])}: ${me && me.surname ? me.surname + " ailesinin" : "bir ailenin"} hikâyesi`;
    return me && me.surname ? `${me.surname} ailesinin hikâyesi` : "Aile tarihi";
  }
  function showTreeMsg(t, kind = "ok") { $("#treeMsg").innerHTML = `<div class="msg ${kind}">${t}</div>`; }

  async function loadExample() {
    try {
      const [tree, dossier] = await Promise.all(["ornek/familytree.json", "ornek/dossier.json"].map((u) => fetch(u).then((r) => r.json())));
      S = { tree: null, dossier: dossier, placeMap: {}, images: {}, story: null, storyEdited: false, external: null, settings: S.settings || {} };
      Object.values(S.dossier.places).forEach((pl) => { pl.cc = undefined; });
      // örnek dosyadaki fotoğraflar
      const tsv = await fetch("ornek/images.tsv").then((r) => r.text());
      tsv.trim().split("\n").forEach((l) => { const [k, f] = l.split("\t"); if (k && f) S.images[k] = { file: f.trim(), pending: true }; });
      S.exampleImgs = { s0: [[1, "selanik1910", "Selanik, 1910'lar"]], balkan: [[0, "yangin1917", "Yangından sonra Selanik, 1917"]], of: [[0, "trabzon", "Trabzon, Çömlekçi · D. Ermakov, 1916 öncesi", 2]] };
      setTree(tree, "Örnek aile açıldı. Kişiler kurgusaldır; yerlerle ilgili tarih bilgileri gerçektir.");
    } catch (e) { showTreeMsg("Örnek açılamadı: " + esc(e.message), "err"); }
  }
  async function readFile(f, as = "text") { return as === "buf" ? f.arrayBuffer() : f.text(); }

  // ---------- 1. soy ağacı arayüzü ----------
  function renderTree() {
    const t = S.tree;
    const sel = $("#selSubject");
    if (!t) { $("#tblPeople").innerHTML = `<tr><td class="hint">Henüz ağaç yok. Örnek aileyi açın, bir dosya yükleyin ya da boş ağaçla başlayın.</td></tr>`; sel.innerHTML = ""; $("#lstMarriage").innerHTML = ""; $("#lstOral").innerHTML = ""; $("#validate").innerHTML = ""; return; }
    const PT = T.paths(t);
    const opts = (cur, sex) => `<option value="">—</option>` + t.people.filter((p) => !sex || !p.sex || p.sex === sex).map((p) => `<option value="${esc(p.id)}"${p.id === cur ? " selected" : ""}>${esc(T.name(p))}</option>`).join("");
    sel.innerHTML = t.people.map((p) => `<option value="${esc(p.id)}"${p.id === t.subject ? " selected" : ""}>${esc(T.name(p))}</option>`).join("");
    const order = t.people.slice().sort((a, b) => {
      const pa = PT[a.id], pb = PT[b.id];
      const ga = pa === undefined ? 99 : /^-/.test(pa) ? -pa.length : pa.length, gb = pb === undefined ? 99 : /^-/.test(pb) ? -pb.length : pb.length;
      return ga - gb || String(pa || "").localeCompare(String(pb || ""));
    });
    const rows = order.map((p) => {
      const path = PT[p.id], kin = path === undefined ? "ağaca bağlı değil" : T.kin(path, p.sex);
      const res = (p.residences || [])[0] || {};
      const dd = p.death ? p.death.date || "öldü" : p.living ? "" : "?";
      const f = (k, v, ph = "", w = "") => `<input type="text" data-id="${esc(p.id)}" data-f="${k}" value="${esc(v || "")}" placeholder="${ph}"${w ? ` style="min-width:${w}"` : ""}>`;
      return `<tr class="${p.id === t.subject ? "subj" : ""}"><td class="kin">${esc(kin)}</td>
<td>${f("given", p.given, "Ad")}</td><td>${f("surname", p.surname, "Soyadı")}</td>
<td><select data-id="${esc(p.id)}" data-f="sex"><option value="">?</option><option value="M"${p.sex === "M" ? " selected" : ""}>E</option><option value="F"${p.sex === "F" ? " selected" : ""}>K</option></select></td>
<td>${f("birth.date", p.birth.date, "yıl", "70px")}</td><td>${f("birth.place", p.birth.place, "Doğum yeri", "110px")}</td>
<td>${f("death", dd === "?" ? "" : dd, p.living ? "yaşıyor" : "?", "70px")}</td>
<td><select data-id="${esc(p.id)}" data-f="father">${opts(p.father, "M")}</select></td>
<td><select data-id="${esc(p.id)}" data-f="mother">${opts(p.mother, "F")}</select></td>
<td>${f("res.place", res.place, "", "100px")}</td><td>${f("res.date", res.date, "yıl", "60px")}</td>
<td class="acts">${p.father ? "" : `<button data-act="addF" data-id="${esc(p.id)}">+ baba</button>`}${p.mother ? "" : `<button data-act="addM" data-id="${esc(p.id)}">+ anne</button>`}<button data-act="del" data-id="${esc(p.id)}" title="Sil">✕</button></td></tr>`;
    });
    $("#tblPeople").innerHTML = `<tr><th>Yakınlık</th><th>Ad</th><th>Soyadı</th><th>C</th><th>Doğum</th><th>Doğum yeri</th><th>Ölüm</th><th>Babası</th><th>Annesi</th><th>Sonra yaşadığı yer</th><th>Yıl</th><th></th></tr>` + rows.join("");

    $("#lstMarriage").innerHTML = (t.events || []).map((e, i) => e.type !== "marriage" ? "" : `<div class="item"><div class="row wrap">
<select data-ev="${i}" data-f="p0">${opts((e.people || [])[0])}</select> ile <select data-ev="${i}" data-f="p1">${opts((e.people || [])[1])}</select>
<input type="text" data-ev="${i}" data-f="date" value="${esc(e.date || "")}" placeholder="yıl" style="width:70px">
<input type="text" data-ev="${i}" data-f="place" value="${esc(e.place || "")}" placeholder="yer" style="width:120px">
<button data-act="delEv" data-i="${i}">✕</button></div></div>`).join("") || `<p class="hint">Evlilik yılı ve yeri, iki ailenin nerede buluştuğunu gösterir.</p>`;
    $("#lstOral").innerHTML = (t.oral_history || []).map((o, i) => `<div class="item"><textarea data-or="${i}" data-f="text" rows="2">${esc(o.text || "")}</textarea>
<div class="row wrap"><label>Kimin hakkında</label><select data-or="${i}" data-f="a0">${opts((o.about || [])[0])}</select><select data-or="${i}" data-f="a1">${opts((o.about || [])[1])}</select><span class="grow"></span><button data-act="delOr" data-i="${i}">✕</button></div></div>`).join("");

    const v = T.validate(t);
    const rev = (t.review || []).map((r) => `<div class="msg warn">Belgeden okunurken: ${esc(r)}</div>`);
    $("#validate").innerHTML = v.errs.map((x) => `<div class="msg err">${esc(x)}</div>`).join("") + v.warns.map((x) => `<div class="msg warn">${esc(x)}</div>`).join("") + rev.join("") + (!v.errs.length && !v.warns.length && !rev.length ? `<div class="msg ok">Ağaçta sorun görünmüyor.</div>` : "");
  }
  function treeChanged() { S.story = S.storyEdited ? S.story : null; S.dossier.title = S.dossier.title || defaultTitle(); refreshPlacePeople(); save(); renderTree(); }
  function onTreeInput(ev) {
    const el = ev.target, t = S.tree;
    if (!t) return;
    if (el.dataset.id && el.dataset.f) {
      const p = t.people.find((x) => x.id === el.dataset.id), f = el.dataset.f, v = el.value.trim() || null;
      if (f === "birth.date") p.birth.date = v;
      else if (f === "birth.place") p.birth.place = v;
      else if (f === "death") { if (v) { p.death = { date: v }; p.living = false; } else { p.death = null; const by = T.year(p.birth.date); p.living = !by || by > NOW - 100; } }
      else if (f === "res.place" || f === "res.date") { p.residences = p.residences && p.residences.length ? p.residences : [{}]; p.residences[0][f === "res.place" ? "place" : "date"] = v; if (!p.residences[0].place && !p.residences[0].date) p.residences = []; }
      else p[f] = v;
      treeChanged();
    } else if (el.dataset.ev !== undefined) {
      const e = t.events[+el.dataset.ev], f = el.dataset.f;
      if (f === "p0" || f === "p1") { e.people = e.people || [null, null]; e.people[f === "p0" ? 0 : 1] = el.value || null; e.people = e.people.filter((x, i) => x || i < 2); }
      else e[f] = el.value.trim() || null;
      treeChanged();
    } else if (el.dataset.or !== undefined) {
      const o = t.oral_history[+el.dataset.or], f = el.dataset.f;
      if (f === "text") o.text = el.value;
      else { o.about = o.about || []; o.about[f === "a0" ? 0 : 1] = el.value || null; o.about = o.about.filter(Boolean); }
      treeChanged();
    }
  }
  let pid = 0;
  const newId = () => { let id; do { id = "k" + Date.now().toString(36) + (pid++); } while (S.tree.people.some((p) => p.id === id)); return id; };
  function onTreeClick(ev) {
    const b = ev.target.closest("button[data-act]");
    if (!b || !S.tree) return;
    const t = S.tree, a = b.dataset.act;
    if (a === "addF" || a === "addM") {
      const ch = t.people.find((p) => p.id === b.dataset.id), id = newId();
      t.people.push({ id, given: null, surname: a === "addF" ? ch.surname : null, sex: a === "addF" ? "M" : "F", birth: { date: null, place: null }, death: null, living: false, father: null, mother: null, residences: [] });
      ch[a === "addF" ? "father" : "mother"] = id;
    } else if (a === "del") {
      const p = t.people.find((x) => x.id === b.dataset.id);
      if (!confirm(`${T.name(p)} silinsin mi?`)) return;
      t.people = t.people.filter((x) => x.id !== p.id);
      t.people.forEach((x) => { if (x.father === p.id) x.father = null; if (x.mother === p.id) x.mother = null; });
      if (t.subject === p.id) t.subject = t.people[0] ? t.people[0].id : null;
    } else if (a === "delEv") t.events.splice(+b.dataset.i, 1);
    else if (a === "delOr") t.oral_history.splice(+b.dataset.i, 1);
    treeChanged();
  }

  // ---------- 2. yerler ----------
  function renderPlaces() {
    const box = $("#lstPlaces");
    if (!S.tree) { box.innerHTML = `<p class="hint">Önce bir soy ağacı açın.</p>`; return; }
    const raws = rawPlaces();
    const unresolved = [], used = new Set();
    raws.forEach((e, n) => { const k = keyOf(e.raw); if (k) used.add(k); else unresolved.push(e); });
    const P = T.index(S.tree);
    let h = "";
    if (unresolved.length) {
      h += `<div class="msg warn">Haritada yeri bulunamayan ${unresolved.length} yer var. "İnternette ara"yı deneyin ya da enlem ve boylamı elle yazın.</div>`;
      h += unresolved.map((e) => `<div class="place"><h3>${esc(e.raw)} <span class="bad">· bulunamadı</span></h3><div class="meta">${[...e.people].map((x) => P[x] ? esc(T.name(P[x])) : "").filter(Boolean).join(", ")}</div>
<div class="row wrap"><button data-geo="${esc(e.raw)}">İnternette ara</button><input type="text" data-ll="${esc(e.raw)}" placeholder="enlem, boylam (ör. 40.94, 40.26)" style="width:220px"><button data-llset="${esc(e.raw)}">Kaydet</button></div><div data-georesults="${esc(e.raw)}"></div></div>`).join("");
    }
    const keys = Object.keys(S.dossier.places).filter((k) => used.has(k) || (S.dossier.claims || []).some((c) => c.place === k));
    h += keys.map((k) => {
      const pl = S.dossier.places[k];
      const cl = (S.dossier.claims || []).map((c, i) => [c, i]).filter(([c]) => c.place === k);
      const src = (id) => (S.dossier.sources[id] || {});
      return `<div class="place"><div class="row wrap"><h3 class="grow">${esc(pl.name)}</h3>
<span class="meta">${pl.c ? `${pl.c[1].toFixed(3)}, ${pl.c[0].toFixed(3)}` : ""}${pl.country ? " · bugün " + esc(pl.country) : ""}</span>
<button data-wiki="${esc(k)}">Vikipedi özeti</button><button data-addclaim="${esc(k)}">Bulgu ekle</button></div>
<div class="meta">${(pl.raw || []).length > 1 || (pl.raw || [])[0] !== pl.name ? "Kayıtlarda: " + esc((pl.raw || []).join(", ")) + " · " : ""}${(pl.people || []).map((x) => P[x] ? esc(T.name(P[x])) : "").filter(Boolean).join(", ")}</div>
<div class="row wrap" style="margin-top:6px"><label class="grow">O zaman <input type="text" data-pf="then" data-k="${esc(k)}" value="${esc(pl.then || "")}" placeholder="ör. Osmanlı İmparatorluğu, Selanik vilayeti"></label><label class="grow">Bugün <input type="text" data-pf="now" data-k="${esc(k)}" value="${esc(pl.now || "")}"></label></div>
${pl.summary ? `<p>${esc(pl.summary)} <span class="meta">(${esc(((pl.summarySources || []).map((s) => src(s).where).filter(Boolean)[0]) || "kaynak")})</span> <button data-delsum="${esc(k)}" title="Özeti kaldır">✕</button></p>` : ""}
${cl.map(([c, i]) => `<div class="claim"><input type="text" data-cf="when" data-i="${i}" value="${esc(c.when || "")}" placeholder="yıl">
<input type="text" data-cf="text" data-i="${i}" value="${esc(c.text || "")}" placeholder="Bulgu (ör. 1924'te mübadil aileler buraya yerleştirildi.)">
<select data-cf="confidence" data-i="${i}">${Object.entries(window.REPORT.CONF_LABEL).map(([v, l]) => `<option value="${v}"${c.confidence === v ? " selected" : ""}>${l}</option>`).join("")}</select>
<input type="text" data-cf="src" data-i="${i}" value="${esc((c.sources || []).map((s) => src(s).url || src(s).title).filter(Boolean)[0] || "")}" placeholder="kaynak: başlık ya da bağlantı">
<button data-delclaim="${i}">✕</button></div>`).join("")}</div>`;
    }).join("");
    box.innerHTML = h || `<p class="hint">Ağaçta yer adı yok.</p>`;
  }
  function onPlacesInput(ev) {
    const el = ev.target;
    if (el.dataset.pf) { S.dossier.places[el.dataset.k][el.dataset.pf] = el.value.trim(); save(); return; }
    if (el.dataset.cf) {
      const c = S.dossier.claims[+el.dataset.i], f = el.dataset.cf, v = el.value.trim();
      if (f === "src") {
        const sid = "u" + (+el.dataset.i) + "_" + (c.id || "");
        if (!v) { c.sources = []; delete S.dossier.sources[sid]; }
        else { S.dossier.sources[sid] = /^https?:\/\//.test(v) ? { kind: "web", title: v.replace(/^https?:\/\//, "").split("/")[0], url: v, accessed: today() } : { kind: "not", title: v }; c.sources = [sid]; }
      } else c[f] = v;
      S.story = S.storyEdited ? S.story : null; save();
    }
  }
  async function onPlacesClick(ev) {
    const b = ev.target.closest("button");
    if (!b) return;
    if (b.dataset.geo) return geocode(b.dataset.geo);
    if (b.dataset.llset) {
      const raw = b.dataset.llset, inp = [...document.querySelectorAll("input[data-ll]")].find((x) => x.dataset.ll === raw);
      const m = /(-?\d+(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d+(?:[.,]\d+)?)/.exec(inp ? inp.value : "");
      if (!m) return toast("Enlem ve boylamı \"40.94, 40.26\" gibi yazın.");
      const lat = parseFloat(m[1].replace(",", ".")), lon = parseFloat(m[2].replace(",", "."));
      if (Math.abs(lat) > 85 || Math.abs(lon) > 180) return toast("Bu koordinat geçerli görünmüyor.");
      setPlace(raw, raw.split(/[,/]/)[0].trim(), [lon, lat]);
      return;
    }
    if (b.dataset.pick) { const [raw, name, lon, lat] = JSON.parse(b.dataset.pick); setPlace(raw, name, [lon, lat]); return; }
    if (b.dataset.wiki) return wiki(b.dataset.wiki, true);
    if (b.dataset.delsum) { const pl = S.dossier.places[b.dataset.delsum]; delete pl.summary; delete pl.summarySources; save(); renderPlaces(); return; }
    if (b.dataset.addclaim) { S.dossier.claims.push({ id: "c" + Date.now().toString(36), place: b.dataset.addclaim, when: "", text: "", confidence: "documented", sources: [] }); save(); renderPlaces(); return; }
    if (b.dataset.delclaim !== undefined) { S.dossier.claims.splice(+b.dataset.delclaim, 1); S.story = S.storyEdited ? S.story : null; save(); renderPlaces(); }
  }
  function setPlace(raw, name, c) {
    const k = slug(name) + (S.dossier.places[slug(name)] && S.dossier.places[slug(name)].c && window.STORY.dist(S.dossier.places[slug(name)].c, c) > 5 ? "-" + Object.keys(S.dossier.places).length : "");
    ensurePlace(k, name, c, raw);
    S.placeMap[G.norm(raw)] = k;
    S.story = S.storyEdited ? S.story : null;
    refreshPlacePeople(); save(); renderPlaces();
    toast(`${name} haritaya eklendi.`);
  }
  // OpenStreetMap Nominatim: yalnızca yer adı gönderilir, saniyede en çok bir istek.
  let lastGeo = 0;
  async function nominatim(q) {
    const wait = Math.max(0, lastGeo + 1100 - Date.now());
    if (wait) await new Promise((r) => setTimeout(r, wait));
    lastGeo = Date.now();
    const u = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=tr&q=${encodeURIComponent(q)}`;
    const r = await fetch(u, { headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error("Yer arama hizmeti yanıt vermedi (" + r.status + ").");
    return r.json();
  }
  async function geocode(raw, auto = false) {
    const box = [...document.querySelectorAll("[data-georesults]")].find((x) => x.dataset.georesults === raw);
    try {
      if (box) box.innerHTML = `<p class="hint">Aranıyor…</p>`;
      let res = await nominatim(raw);
      if (!res.length && /[,/]/.test(raw)) res = await nominatim(raw.split(/[,/]/).reverse().join(", "));
      if (!res.length) { if (box) box.innerHTML = `<p class="hint">Sonuç çıkmadı. Koordinatı elle yazabilirsiniz.</p>`; return false; }
      if (auto && res.length) { const x = res[0]; setPlace(raw, x.name || raw, [+x.lon, +x.lat]); return true; }
      if (box) box.innerHTML = `<div class="row wrap">${res.map((x) => `<button data-pick='${esc(JSON.stringify([raw, x.name || raw, +x.lon, +x.lat]))}'>${esc(x.display_name)}</button>`).join("")}</div><p class="hint">© OpenStreetMap katkıcıları</p>`;
      return true;
    } catch (e) { if (box) box.innerHTML = `<p class="hint">${esc(e.message || "Bağlantı kurulamadı.")}</p>`; return false; }
  }
  async function geocodeAll() {
    const un = [...rawPlaces().values()].filter((e) => !keyOf(e.raw));
    if (!un.length) return toast("Bütün yerler zaten haritada.");
    toast(`${un.length} yer aranıyor…`);
    let ok = 0;
    for (const e of un) if (await geocode(e.raw, true)) ok++;
    renderPlaces();
    toast(`${ok} yer bulundu${un.length - ok ? ", " + (un.length - ok) + " yer bulunamadı" : ""}.`);
  }
  // Türkçe Vikipedi: yer adıyla arar, koordinatı yakın olan maddeyi seçer.
  async function wiki(k, render) {
    const pl = S.dossier.places[k];
    if (!pl) return false;
    try {
      const u = `https://tr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=6&gsrsearch=${encodeURIComponent(pl.name)}&prop=coordinates|extracts|info&inprop=url&exintro=1&explaintext=1&exsentences=3&colimit=50`;
      const j = await (await fetch(u)).json();
      const pages = Object.values((j.query || {}).pages || {}).sort((a, b) => a.index - b.index);
      const near = (p) => p.coordinates && pl.c && window.STORY.dist(pl.c, [p.coordinates[0].lon, p.coordinates[0].lat]) < 40;
      const pick = pages.find(near) || pages.find((p) => G.norm(p.title).startsWith(G.norm(pl.name)) && !p.coordinates);
      if (!pick || !pick.extract) { if (render) toast(`${pl.name} için uygun Vikipedi maddesi bulunamadı.`); return false; }
      const sid = "wp-" + k;
      S.dossier.sources[sid] = { kind: "web", title: pick.title, where: "Vikipedi", url: pick.fullurl || `https://tr.wikipedia.org/wiki/${encodeURIComponent(pick.title)}`, accessed: today(), note: "Özet, maddenin giriş bölümünden alındı (CC BY-SA)." };
      pl.summary = pick.extract.replace(/\s+/g, " ").trim();
      pl.summarySources = [sid];
      save(); if (render) { renderPlaces(); toast(`${pl.name}: Vikipedi özeti eklendi.`); }
      return true;
    } catch (e) { if (render) toast("Vikipedi'ye bağlanılamadı."); return false; }
  }
  async function wikiAll() {
    const ks = Object.keys(S.dossier.places).filter((k) => !S.dossier.places[k].summary && (S.dossier.places[k].people || []).length);
    if (!ks.length) return toast("Özeti eksik yer yok.");
    toast(`${ks.length} yer için Vikipedi'ye bakılıyor…`);
    let n = 0;
    for (const k of ks) if (await wiki(k, false)) n++;
    renderPlaces(); toast(`${n} yerin özeti eklendi.`);
  }

  // ---------- hikâye ----------
  function buildVideo() {
    if (S.external) return S.external;
    if (!S.tree || !S.tree.people.length) return null;
    if (S.story) return assemble(S.story);
    rawPlaces().forEach((e) => keyOf(e.raw));
    (S.dossier.claims || []).forEach((c) => { const pl = S.dossier.places[c.place]; if (pl) fillCountry(pl); });
    const v = window.STORY.build({ tree: S.tree, places: placesForStory(), keyOf, claims: S.dossier.claims || [], nowYear: NOW });
    // örnek ailede orijinal projenin fotoğrafları uygun sahnelere eklenir
    if (S.exampleImgs) {
      const by = (pred) => v.story.find(pred);
      const a = by((s) => (s.focus || []).includes("selanik") && !s.routes.length), b = by((s) => /Selanik/.test((s.say || []).join(" ")) && /1912|1917/.test(s.years || "")), c = by((s) => (s.places || []).includes("of"));
      if (a) a.imgs = [[Math.min(1, a.say.length - 1), "selanik1910", "Selanik, 1910'lar"]];
      if (b && b !== a) b.imgs = [[Math.min(1, b.say.length - 1), "yangin1917", "Yangından sonra Selanik, 1917"]];
      if (c) c.imgs = [[0, "trabzon", "Trabzon, çömlekçi · D. Ermakov, 1916 öncesi", 2]];
    }
    S.story = { story: v.story, routes: v.routes, places: v.places, context: v.context, branches: v.branches };
    // raporun zaman çizelgesi ve kaynakları için kullanılan dünya olayları
    syncWorld(v.story);
    save();
    return assemble(S.story);
  }
  function syncWorld(story) {
    const used = new Set();
    story.forEach((sc) => (sc.facts || []).forEach((f) => { if (f.startsWith("W|")) used.add(f.slice(2)); }));
    S.dossier.world = (S.dossier.world || []).filter((w) => !w.auto);
    Object.keys(S.dossier.sources).filter((k) => k.startsWith("ev-")).forEach((k) => delete S.dossier.sources[k]);
    window.HISTORY.EVENTS.filter((e) => used.has(e.chip)).forEach((e) => {
      if (S.dossier.world.some((w) => String(w.date).slice(0, 7) === String(e.date).slice(0, 7))) return;
      const sid = "ev-" + e.id;
      S.dossier.sources[sid] = { kind: "web", title: e.wiki, where: "Vikipedi (arama)", url: e.url };
      S.dossier.world.push({ date: e.date, scope: e.scope === "world" ? "world" : e.scope === "country" ? "country" : "region", text: e.chip.split("·").pop().trim(), sources: [sid], auto: true });
    });
  }
  function assemble(st) {
    const imgs = {};
    Object.entries(S.images).forEach(([k, v]) => { imgs[k] = { credit: v.credit || null, img: imgCache[k] || null }; });
    const sub = S.tree ? T.name(T.index(S.tree)[S.tree.subject] || {}) : "";
    return Object.assign({}, st, {
      zones: st.zones || [],
      meta: {
        lang: "tr", title: S.dossier.title || defaultTitle(),
        ui: { sources: "Görseller" },
        sourcesText: (st.meta && st.meta.sourcesText) || "Anlatım soy ağacındaki kayıtlardan ve tarih olaylarından üretildi; \"büyük olasılıkla\" denen yerler çıkarımdır.\nNoktalı yollar temsilidir. Harita: Natural Earth (bugünkü sınırlar).",
        subject: sub
      },
      images: imgs
    });
  }
  const imgCache = {};
  // Commons'taki dosyanın adresini ve lisansını alır; görsel canvas'a çizilebilsin diye crossOrigin ile yüklenir.
  async function commonsInfo(titles, width = 1280) {
    const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=${width}&titles=${encodeURIComponent(titles.join("|"))}`;
    const j = await (await fetch(u)).json();
    return Object.values((j.query || {}).pages || {}).map(credit).filter(Boolean);
  }
  const strip = (h) => { const d = document.createElement("div"); d.innerHTML = String(h || ""); return d.textContent.replace(/\s+/g, " ").trim(); };
  function credit(p) {
    const ii = (p.imageinfo || [])[0];
    if (!ii) return null;
    const m = ii.extmetadata || {};
    return { file: p.title, title: strip((m.ObjectName || {}).value) || p.title.replace(/^File:|\.\w+$/g, ""), author: strip((m.Artist || {}).value).slice(0, 80), license: strip((m.LicenseShortName || {}).value), page: ii.descriptionurl, url: ii.thumburl || ii.url, thumb: ii.thumburl || ii.url };
  }
  function loadImg(k) {
    const v = S.images[k];
    if (!v || !v.url || imgCache[k]) return Promise.resolve();
    return new Promise((res) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { imgCache[k] = im; res(); }; im.onerror = () => res(); im.src = v.url; });
  }
  async function resolveImages() {
    const pend = Object.entries(S.images).filter(([, v]) => !v.url && v.file);
    if (pend.length) {
      try {
        const info = await commonsInfo(pend.map(([, v]) => v.file));
        pend.forEach(([k, v]) => { const i = info.find((x) => G.norm(x.file) === G.norm(v.file)); if (i) { S.images[k] = Object.assign({ credit: { title: i.title, author: i.author, license: i.license, page: i.page } }, i); } });
        save();
      } catch (e) { /* çevrimdışıysa fotoğrafsız oynar */ }
    }
    await Promise.all(Object.keys(S.images).map(loadImg));
  }

  // ---------- 3. rapor ----------
  function openQuestions() {
    const q = [];
    if (!S.tree) return q;
    const v = T.validate(S.tree);
    v.warns.forEach((w) => q.push(w));
    [...rawPlaces().values()].filter((e) => !keyOf(e.raw)).forEach((e) => q.push(`"${e.raw}" haritada bulunamadı.`));
    const st = S.story && S.story.story;
    if (st) st.forEach((sc) => (sc.say || []).forEach((l) => { if (/yolun kendisi belgelenmedi|tam tarihini göstermiyor/.test(l)) q.push(l.replace(/;.*$/, "") + ": ne zaman ve nasıl taşındıkları kayıtlarda yok."); }));
    return q;
  }
  function reportHtml() {
    if (!S.tree) return `<!doctype html><meta charset="utf-8"><body style="font:16px system-ui;padding:40px;color:#666">Önce bir soy ağacı açın.</body>`;
    buildVideo();
    refreshPlacePeople();
    const d = JSON.parse(JSON.stringify(S.dossier));
    d.title = d.title || defaultTitle();
    d.open_questions = [...new Set([...(d.open_questions || []), ...openQuestions()])];
    // yalnızca bu ağaçta geçen yerler
    const used = new Set([...rawPlaces().values()].map((e) => keyOf(e.raw)).filter(Boolean));
    (d.claims || []).forEach((c) => used.add(c.place));
    Object.keys(d.places).forEach((k) => { if (!used.has(k)) delete d.places[k]; });
    d.claims = (d.claims || []).filter((c) => c.text);
    return window.REPORT.render(S.tree, d);
  }
  async function renderReport() {
    await worldReady;
    $("#inTitle").value = S.dossier.title || defaultTitle();
    $("#inSummary").value = S.dossier.summary || "";
    $("#frRep").srcdoc = reportHtml();
  }

  // ---------- 4. video ----------
  const player = new window.PLAYER.Player($("#cv"), {
    onScene: (i) => highlightScene(i),
    onState: (s) => { $("#btnPlay").textContent = s.playing ? "❚❚ Duraklat" : "▶︎ Oynat"; $("#selScene").value = String(s.si); }
  });
  let worldReady = window.PLAYER.loadWorld("data/countries-50m.json").then(() => {
    // haritanın ülke sınırları yüklenince yerlerin bugünkü ülkesi belirlenir
    fillCountries(); S.story = S.storyEdited ? S.story : null;
    save();
  }).catch(() => toast("Harita yüklenemedi."));
  let loadedFor = null;
  async function renderVideo(force) {
    await worldReady;
    const data = buildVideo();
    if (!data) { $("#lstScenes").innerHTML = `<p class="hint">Önce bir soy ağacı açın ya da orijinal video verisini yükleyin.</p>`; $("#selScene").innerHTML = ""; return; }
    renderSceneList(data);
    if (force || loadedFor !== data.story) { player.load(data); loadedFor = data.story; }
    resolveImages().then(() => { if (player.data) { const d2 = assemble(S.external || S.story); player.data.images = d2.images; player.draw(performance.now()); renderSceneList(player.data); } });
  }
  function renderSceneList(data) {
    $("#selScene").innerHTML = data.story.map((sc, i) => `<option value="${i}">${i + 1}. ${esc(sc.credits ? "Kaynaklar" : (sc.years || "") + " " + (sc.title || ""))}</option>`).join("");
    $("#lstScenes").innerHTML = data.story.map((sc, i) => {
      if (sc.credits) return `<div class="scene" data-si="${i}"><div class="h" data-go="${i}"><b>${i + 1}. Kaynaklar</b></div></div>`;
      const imgs = (sc.imgs || []).map(([li, k, cap], j) => { const im = S.images[k]; return `<figure title="${esc(cap)}">${im && im.thumb ? `<img src="${esc(im.thumb)}" alt="${esc(cap)}">` : `<span class="hint">${esc(cap)}</span>`}<button data-delimg="${i}:${j}" title="Kaldır">✕</button></figure>`; }).join("");
      return `<div class="scene" data-si="${i}"><div class="h" data-go="${i}"><b>${i + 1}. ${esc(sc.title || "")}</b><span>${esc(sc.years || "")}${sc.card ? " · " + esc(sc.card) : ""}</span></div>
${(sc.say || []).map((l, j) => `<textarea data-line="${i}:${j}" rows="2">${esc(l)}</textarea>`).join("")}
<div class="row wrap small"><button data-addline="${i}">Satır ekle</button>${S.external ? "" : `<button data-addimg="${i}">Fotoğraf ekle</button>`}</div><div class="imgs">${imgs}</div></div>`;
    }).join("");
    highlightScene(player.state ? player.state.si : 0);
  }
  function highlightScene(i) {
    document.querySelectorAll(".scene").forEach((el) => el.classList.toggle("cur", +el.dataset.si === i));
    $("#selScene").value = String(i);
  }
  function currentStory() { return S.external || S.story; }
  function onScenesInput(ev) {
    const el = ev.target;
    if (!el.dataset.line) return;
    const [i, j] = el.dataset.line.split(":").map(Number), st = currentStory();
    const v = el.value.trim();
    if (v) st.story[i].say[j] = v; else st.story[i].say.splice(j, 1);
    S.storyEdited = true; save();
    player.load(Object.assign({}, player.data, { story: st.story })); loadedFor = st.story;
    player.goto(i, false);
    if (!v) renderSceneList(player.data);
  }
  let pickFor = null;
  function onScenesClick(ev) {
    const t = ev.target.closest("[data-go],button");
    if (!t) return;
    const st = currentStory();
    if (t.dataset.go !== undefined) { player.goto(+t.dataset.go, false); return; }
    if (t.dataset.addline !== undefined) { const sc = st.story[+t.dataset.addline]; sc.say = sc.say || []; sc.say.push("Yeni satır"); S.storyEdited = true; save(); renderVideo(true); return; }
    if (t.dataset.delimg) { const [i, j] = t.dataset.delimg.split(":").map(Number); st.story[i].imgs.splice(j, 1); S.storyEdited = true; save(); renderVideo(true); return; }
    if (t.dataset.addimg !== undefined) {
      pickFor = +t.dataset.addimg;
      const sc = st.story[pickFor], k = (sc.focus || [])[0], pl = k && (S.story.places[k] || {});
      $("#pickScene").textContent = `${sc.years || ""} ${sc.title || ""}`;
      $("#inImgQ").value = pl && pl.n ? `${pl.n} ${String(sc.years || "").slice(0, 3)}0s` : "";
      $("#imgPicker").hidden = false; $("#imgRes").innerHTML = "";
      $("#imgPicker").scrollIntoView({ behavior: "smooth" });
      if ($("#inImgQ").value) searchImages();
    }
  }
  async function searchImages() {
    const q = $("#inImgQ").value.trim();
    if (!q) return;
    $("#imgRes").innerHTML = `<p class="hint">Aranıyor…</p>`;
    try {
      const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=18&gsrsearch=${encodeURIComponent(q + " filetype:bitmap")}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280`;
      const j = await (await fetch(u)).json();
      const res = Object.values((j.query || {}).pages || {}).sort((a, b) => a.index - b.index).map(credit).filter(Boolean);
      $("#imgRes").innerHTML = res.length ? res.map((r, i) => `<figure data-pickimg="${i}"><img src="${esc(r.thumb)}" alt="" loading="lazy"><figcaption>${esc(r.title).slice(0, 70)}<br>${esc(r.license)}</figcaption></figure>`).join("") : `<p class="hint">Sonuç çıkmadı; başka sözcükler deneyin (ör. şehir adı ve "eski").</p>`;
      searchImages.res = res;
    } catch (e) { $("#imgRes").innerHTML = `<p class="hint">Wikimedia Commons'a bağlanılamadı.</p>`; }
  }
  function pickImage(i) {
    const r = searchImages.res[i], st = currentStory();
    if (!r || pickFor === null) return;
    const k = "c" + G.norm(r.file).replace(/\s+/g, "").slice(0, 24) + Date.now().toString(36).slice(-3);
    S.images[k] = { file: r.file, url: r.url, thumb: r.thumb, credit: { title: r.title, author: r.author, license: r.license, page: r.page } };
    const sc = st.story[pickFor];
    sc.imgs = sc.imgs || [];
    sc.imgs.push([Math.min(sc.imgs.length, Math.max(0, (sc.say || []).length - 1)), k, r.title.slice(0, 60), 1]);
    S.storyEdited = true; save();
    $("#imgPicker").hidden = true;
    renderVideo(true).then(() => player.goto(pickFor, false));
    toast("Fotoğraf sahneye eklendi.");
  }

  // ses seçimi
  function voices() {
    if (!window.speechSynthesis) { $("#voiceNote").textContent = "Bu tarayıcı sesli okumayı desteklemiyor; anlatım altyazı olarak akar."; $("#chkSpeak").checked = false; player.opts.speak = false; $("#selVoice").hidden = true; return; }
    const all = speechSynthesis.getVoices(), tr = all.filter((v) => /^tr/i.test(v.lang));
    $("#selVoice").innerHTML = tr.map((v, i) => `<option value="${i}">${esc(v.name)}</option>`).join("") || `<option value="">Türkçe ses yok</option>`;
    voices.tr = tr;
    const saved = S.settings.voice;
    const idx = tr.findIndex((v) => v.name === saved);
    if (idx >= 0) $("#selVoice").value = String(idx);
    player.opts.voice = tr[idx >= 0 ? idx : 0] || null;
    if (all.length && !tr.length) $("#voiceNote").textContent = "Bu cihazda Türkçe okuma sesi bulunamadı. Okuma başka dilde bir sesle yapılabilir; isterseniz Seslendir'i kapatın, anlatım altyazı olarak akar. Windows'ta Ayarlar > Saat ve dil > Konuşma bölümünden Türkçe ses eklenebilir.";
    else $("#voiceNote").textContent = "";
  }

  // kayıt
  let recCtl = null;
  async function startRec() {
    if (recCtl) { recCtl.stop(); return; }
    if (!player.data) return toast("Önce hikâyeyi oluşturun.");
    if (!window.MediaRecorder) return toast("Bu tarayıcı video kaydını desteklemiyor. Chrome, Edge ya da güncel Safari deneyin.");
    $("#recOut").innerHTML = "";
    try {
      recCtl = await window.PLAYER.record(player, {
        mic: $("#chkMic").checked,
        onDone: (blob, type, cues) => {
          recCtl = null;
          $("#btnRec").textContent = "● Videoyu kaydet";
          const ext = /mp4/.test(type) ? "mp4" : "webm";
          const base = slug(S.dossier.title || "aile-goc-hikayesi").slice(0, 40) || "aile-goc";
          const url = URL.createObjectURL(blob);
          const vtt = window.PLAYER.toVTT(cues);
          $("#recState").textContent = `Kayıt hazır: ${(blob.size / 1048576).toFixed(1)} MB, ${ext.toUpperCase()}.`;
          $("#recOut").innerHTML = `<a class="btn" href="${url}" download="${base}.${ext}">Videoyu indir (.${ext})</a><button id="btnVtt">Altyazıyı indir (.vtt)</button>`;
          $("#btnVtt").onclick = () => download(base + ".vtt", vtt, "text/vtt");
        },
        onError: (e) => { recCtl = null; $("#btnRec").textContent = "● Videoyu kaydet"; $("#recState").textContent = "Kayıt durdu: " + (e && e.message ? e.message : "bilinmeyen hata"); }
      });
      $("#btnRec").textContent = "■ Kaydı durdur";
      $("#recState").textContent = `Kaydediliyor (${/mp4/.test(recCtl.mime) ? "MP4" : "WebM"}). Sekmeyi açık tutun.`;
    } catch (e) {
      recCtl = null;
      toast(e && e.name === "NotAllowedError" ? "Mikrofon izni verilmedi." : "Kayıt başlatılamadı: " + (e.message || e));
    }
  }
  function setFormat(f) {
    const cv = $("#cv");
    if (f === "v") { cv.width = 720; cv.height = 1280; cv.classList.add("v"); } else { cv.width = 1280; cv.height = 720; cv.classList.remove("v"); }
    S.settings.format = f; save();
    player.draw(performance.now());
  }

  // orijinal skill'in video verisi
  async function importVideoFiles(files) {
    const parts = {};
    let tsv = null;
    for (const f of files) {
      const n = f.name.toLowerCase().replace(/\.json$/, "");
      if (f.name.toLowerCase().endsWith(".tsv")) { tsv = await f.text(); continue; }
      try { parts[n] = JSON.parse(await f.text()); } catch (e) { return toast(`${f.name} okunamadı.`); }
    }
    let data = parts.story && Array.isArray(parts.story) ? parts : null;
    if (!data) { const one = Object.values(parts).find((x) => x && x.story); data = one || null; }
    if (!data || !data.story) return toast("story.json bulunamadı. Orijinal projenin src/data klasöründeki JSON dosyalarını birlikte seçin.");
    S.external = { story: data.story, places: data.places || {}, routes: data.routes || [], branches: data.branches || {}, context: data.context || {}, zones: data.zones || [], meta: data.meta || {} };
    const cr = data.credits || {};
    Object.entries(cr).forEach(([k, c]) => {
      const file = c.title && /^File:/i.test(c.title) ? c.title : c.page && /commons\.wikimedia\.org\/wiki\/(File:[^?#]+)/.exec(c.page) ? decodeURIComponent(/commons\.wikimedia\.org\/wiki\/(File:[^?#]+)/.exec(c.page)[1]).replace(/_/g, " ") : null;
      if (file) S.images[k] = { file, credit: { title: c.title, author: c.author, license: c.license, page: c.page } };
    });
    if (tsv) tsv.trim().split("\n").forEach((l) => { const [k, f] = l.split("\t"); if (k && f && !S.images[k]) S.images[k] = { file: f.trim() }; });
    save();
    await renderVideo(true);
    toast("Orijinal video verisi yüklendi.");
  }

  // ---------- sekmeler ----------
  function tab(name) {
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
    document.querySelectorAll(".tab").forEach((s) => s.classList.toggle("on", s.id === name));
    if (name !== "video") player.pause();
    if (name === "yerler") renderPlaces();
    if (name === "rapor") renderReport();
    if (name === "video") renderVideo();
    history.replaceState(null, "", "#" + name);
  }
  function renderAll() {
    renderTree();
    const cur = document.querySelector(".tab.on");
    if (cur && cur.id !== "agac") tab(cur.id);
  }

  // ---------- olaylar ----------
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => tab(b.dataset.tab)));
  $("#btnOrnek").onclick = () => { if (S.tree && !confirm("Şu anki ağacın yerine örnek aile açılsın mı?")) return; loadExample(); };
  $("#btnBos").onclick = () => {
    if (S.tree && !confirm("Şu anki ağaç silinip boş bir ağaç açılsın mı?")) return;
    S = { tree: null, dossier: emptyDossier(), placeMap: {}, images: {}, story: null, storyEdited: false, external: null, settings: S.settings || {} };
    setTree({ subject: "p0", people: [{ id: "p0", relation: "Kendisi", birth: {} }] }, "Boş ağaç açıldı. Kendi satırınızı doldurup \"+ baba\", \"+ anne\" ile geriye doğru ekleyin.");
  };
  $("#fPdf").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    showTreeMsg("PDF okunuyor…", "warn");
    try {
      const t = await window.EDEVLET.parse(await readFile(f, "buf"), f.name);
      S.dossier = emptyDossier(); S.placeMap = {}; S.images = {}; delete S.exampleImgs;
      setTree(t, `e-Devlet belgesinden ${t.people.length} kişi okundu. Lütfen adları ve tarihleri kontrol edin.`);
    } catch (err) { showTreeMsg("PDF okunamadı: " + esc(err.message || err), "err"); }
  };
  $("#fGed").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    try {
      const t = T.importGedcom(await readFile(f), f.name);
      S.dossier = emptyDossier(); S.placeMap = {}; S.images = {}; delete S.exampleImgs;
      setTree(t, `GEDCOM dosyasından ${t.people.length} kişi okundu. "Hikâye kimin?" seçimini kontrol edin.`);
    } catch (err) { showTreeMsg("GEDCOM okunamadı: " + esc(err.message || err), "err"); }
  };
  $("#fJson").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    try {
      const t = JSON.parse(await readFile(f));
      if (!t.people) throw new Error("Dosyada kişi listesi (people) yok.");
      setTree(t, `${t.people.length} kişi yüklendi.`);
    } catch (err) { showTreeMsg("Dosya okunamadı: " + esc(err.message || err), "err"); }
  };
  $("#btnTreeDl").onclick = () => S.tree ? download("familytree.json", JSON.stringify(S.tree, null, 1)) : toast("İndirilecek ağaç yok.");
  $("#selSubject").onchange = (e) => { S.tree.subject = e.target.value; treeChanged(); };
  $("#btnAddPerson").onclick = () => { if (!S.tree) return toast("Önce bir ağaç açın."); S.tree.people.push({ id: newId(), given: null, surname: null, sex: null, birth: { date: null, place: null }, death: null, living: true, father: null, mother: null, residences: [] }); treeChanged(); };
  $("#btnAddMarriage").onclick = () => { if (!S.tree) return; S.tree.events.push({ type: "marriage", people: [], date: null, place: null }); treeChanged(); };
  $("#btnAddOral").onclick = () => { if (!S.tree) return; S.tree.oral_history.push({ text: "", about: [], from: "aile" }); treeChanged(); };
  ["#tblPeople", "#lstMarriage", "#lstOral"].forEach((s) => { $(s).addEventListener("change", onTreeInput); $(s).addEventListener("click", onTreeClick); });

  $("#lstPlaces").addEventListener("change", onPlacesInput);
  $("#lstPlaces").addEventListener("click", onPlacesClick);
  $("#btnGeoAll").onclick = geocodeAll;
  $("#btnWikiAll").onclick = wikiAll;
  $("#fDossier").onchange = async (e) => {
    const f = e.target.files[0]; e.target.value = "";
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d.places) throw new Error("Dosyada yerler (places) yok.");
      S.dossier = Object.assign(emptyDossier(), d); S.placeMap = {}; S.story = null; S.storyEdited = false;
      Object.values(S.dossier.places).forEach((pl) => { pl.raw = pl.raw || []; if (pl.c && pl.cc === undefined) Object.assign(pl, placeCountry(pl.c)); });
      refreshPlacePeople(); save(); renderPlaces(); toast("dossier.json yüklendi.");
    } catch (err) { toast("Dosya okunamadı: " + (err.message || err)); }
  };
  $("#btnDossierDl").onclick = () => download("dossier.json", JSON.stringify(S.dossier, null, 1));

  $("#inTitle").onchange = (e) => { S.dossier.title = e.target.value.trim(); save(); renderReport(); };
  $("#inSummary").onchange = (e) => { S.dossier.summary = e.target.value.trim(); save(); renderReport(); };
  $("#btnRepRefresh").onclick = renderReport;
  $("#btnRepDl").onclick = async () => (await worldReady, download((slug(S.dossier.title || "aile-tarihi").slice(0, 50) || "aile-tarihi") + ".html", reportHtml(), "text/html"));
  $("#btnRepPrint").onclick = () => { const w = $("#frRep").contentWindow; if (w) { w.focus(); w.print(); } };

  $("#btnPlay").onclick = () => (player.playing ? player.pause() : player.play());
  $("#btnPrev").onclick = () => player.goto(player.state.si - 1);
  $("#btnNext").onclick = () => player.goto(player.state.si + 1);
  $("#selScene").onchange = (e) => player.goto(+e.target.value, false);
  $("#chkSpeak").onchange = (e) => { player.opts.speak = e.target.checked; if (!e.target.checked && window.speechSynthesis) speechSynthesis.cancel(); };
  $("#selVoice").onchange = (e) => { const v = (voices.tr || [])[+e.target.value]; player.opts.voice = v || null; S.settings.voice = v ? v.name : null; save(); };
  $("#selRate").onchange = (e) => { player.opts.rate = parseFloat(e.target.value); };
  $("#selFormat").onchange = (e) => setFormat(e.target.value);
  $("#btnRec").onclick = startRec;
  $("#btnRegen").onclick = () => {
    if (S.storyEdited && !confirm("Hikâyedeki düzeltmeleriniz ve eklediğiniz fotoğraflar silinecek. Devam edilsin mi?")) return;
    S.external = null; S.story = null; S.storyEdited = false; save(); renderVideo(true);
  };
  $("#fVideo").onchange = (e) => { const fs = [...e.target.files]; e.target.value = ""; if (fs.length) importVideoFiles(fs); };
  $("#btnVideoDl").onclick = () => { const d = player.data; if (!d) return; const { images, ...rest } = d; const credits = {}; Object.entries(S.images).forEach(([k, v]) => { if (v.credit) credits[k] = Object.assign({ file: v.file }, v.credit); }); download("video-data.json", JSON.stringify(Object.assign({}, rest, { credits }), null, 1)); };
  $("#btnTxtDl").onclick = () => { const d = player.data; if (!d) return; download("anlatim.txt", d.story.filter((s) => !s.credits).map((s) => `${s.years || ""} · ${s.title || ""}\n${(s.say || []).join("\n")}`).join("\n\n"), "text/plain"); };
  $("#lstScenes").addEventListener("change", onScenesInput);
  $("#lstScenes").addEventListener("click", onScenesClick);
  $("#btnPickClose").onclick = () => { $("#imgPicker").hidden = true; };
  $("#btnImgQ").onclick = searchImages;
  $("#inImgQ").addEventListener("keydown", (e) => { if (e.key === "Enter") searchImages(); });
  $("#imgRes").addEventListener("click", (e) => { const f = e.target.closest("[data-pickimg]"); if (f) pickImage(+f.dataset.pickimg); });
  if (window.speechSynthesis) { voices(); speechSynthesis.onvoiceschanged = voices; } else voices();
  if (S.settings.format) { $("#selFormat").value = S.settings.format; setFormat(S.settings.format); }

  renderTree();
  const h = location.hash.slice(1);
  if (["agac", "yerler", "rapor", "video"].includes(h)) tab(h);
  if (!S.tree && !S.external) showTreeMsg("Başlamak için örnek aileyi açabilir ya da kendi belgenizi yükleyebilirsiniz.", "ok");

  window.APP = { get state() { return S; }, player, loadExample, tab, buildVideo, keyOf };
})();
