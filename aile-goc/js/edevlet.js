// e-Devlet "Alt-Üst Soy Bilgisi" PDF'ini soy ağacına çevirir. Dosya bilgisayarınızdan çıkmaz.
// f/family-migration-story projesindeki import_edevlet.py'nin tarayıcı karşılığıdır (MIT).
// PDF bir tablodur: her yazı parçası yatay ortasına göre bir sütuna, en yakın "Sıra" numarasına göre bir satıra konur.
// "Yakınlık Derecesi" zinciri (ör. "Babasının Annesinin Babası") kişinin size göre yolunu verir.
(function () {
  const HEAD = { "Sıra": "sira", "C": "sex", "Yakınlık Derecesi": "rel", "Adı": "given", "Soyadı": "surname", "Baba Adı": "father", "Ana Adı": "mother", "Doğum Yeri ve": "birth", "İl-İlçe-Mahalle/": "registry", "Cilt-Hane-": "cilt", "Medeni": "marital", "Durumu": "status" };
  const STEP = { "babasının": "F", "babası": "F", "annesinin": "M", "annesi": "M", "oğlunun": "S", "oğlu": "S", "kızının": "D", "kızı": "D", "kendisi": "" };
  const DATE = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const SKIP = new Set(["Tarihi", "Köy", "Birey Sıra No", "Hali"]);

  function headKey(t) {
    if (HEAD[t]) return HEAD[t];
    if (t.startsWith("İl-İlçe-Mahalle")) return "registry";
    if (t.startsWith("Doğum Yeri")) return "birth";
    if (t.startsWith("Yakınlık")) return "rel";
    if (t.startsWith("Cilt-Hane")) return "cilt";
    return null;
  }
  const lowerTr = (s) => s.replace(/I/g, "ı").replace(/İ/g, "i").toLocaleLowerCase("tr");
  function trTitle(s) {
    if (!s) return s;
    return lowerTr(s).replace(/(^|[\s/(-])(\p{L})/gu, (m, a, c) => a + ({ i: "İ", ı: "I" }[c] || c.toLocaleUpperCase("tr")));
  }
  function parseDate(s) {
    const m = DATE.exec(s || "");
    if (!m) return null;
    const [, d, mo, y] = m;
    return d === "01" && mo === "07" ? y : `${y}-${mo}-${d}`; // nüfus kaydı yalnız yıl bilindiğinde 01/07 yazar
  }

  let pdfjs = null;
  async function lib() {
    if (pdfjs) return pdfjs;
    pdfjs = await import(new URL("pdf.min.mjs", LIB_BASE).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdf.worker.min.mjs", LIB_BASE).href;
    return pdfjs;
  }
  const LIB_BASE = new URL("lib/", document.baseURI);

  async function pageRuns(page) {
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const out = [];
    tc.items.forEach((it) => {
      const t = (it.str || "").trim();
      if (!t) return;
      const m = pdfjs.Util.transform(vp.transform, it.transform); // y aşağı doğru artar
      const w = Math.abs(it.width * (vp.transform[0] || 1)) || t.length * Math.hypot(m[2], m[3]) * 0.52;
      out.push({ x: m[4], y: m[5], cx: m[4] + w / 2, t });
    });
    return out;
  }

  async function parse(arrayBuffer, fileName) {
    await lib();
    const doc = await pdfjs.getDocument({ data: arrayBuffer, isEvalSupported: false }).promise;
    let centres = null;
    const rows = [];
    for (let pn = 1; pn <= doc.numPages; pn++) {
      const rs = await pageRuns(await doc.getPage(pn));
      const heads = {};
      rs.forEach((r) => { const k = headKey(r.t); if (k) heads[k] = r.cx; });
      if (Object.keys(heads).length >= 10) centres = heads;
      if (!centres || centres.sira === undefined) continue;
      const anchors = rs.filter((r) => /^\d{1,3}$/.test(r.t) && Math.abs(r.cx - centres.sira) < 25);
      if (!anchors.length) continue;
      const top = Math.min(...anchors.map((a) => a.y)) - 80;
      const notes = rs.filter((r) => r.t.toLocaleUpperCase("tr").startsWith("AÇIKLAMALAR")).map((r) => r.y);
      const bottom = notes.length ? Math.min(...notes) : Infinity;
      const cells = anchors.map(() => ({}));
      const cols = Object.keys(centres);
      rs.forEach((r) => {
        if (anchors.includes(r) || r.y < top || r.y >= bottom || headKey(r.t) || SKIP.has(r.t)) return;
        const col = cols.reduce((a, c) => (Math.abs(centres[c] - r.cx) < Math.abs(centres[a] - r.cx) ? c : a), cols[0]);
        if (col === "sira" || Math.abs(centres[col] - r.cx) > 120) return;
        let k = 0;
        anchors.forEach((a, i) => { if (Math.abs(a.y - r.y) < Math.abs(anchors[k].y - r.y)) k = i; });
        if (Math.abs(anchors[k].y - r.y) > 75) return;
        (cells[k][col] = cells[k][col] || []).push(r);
      });
      anchors.forEach((a, i) => {
        const row = { sira: parseInt(a.t, 10) };
        Object.entries(cells[i]).forEach(([col, items]) => {
          items.sort((p, q) => Math.round(p.y) - Math.round(q.y) || p.x - q.x);
          row[col] = items.map((r) => r.t);
        });
        rows.push(row);
      });
    }
    if (!rows.length) throw new Error("Bu PDF'te e-Devlet soy ağacı tablosu bulunamadı. Belgenin \"Alt-Üst Soy Bilgisi\" çıktısı olduğundan emin olun.");

    const people = [], byPath = {}, review = [];
    rows.sort((a, b) => a.sira - b.sira).forEach((row) => {
      const rel = (row.rel || []).join(" ");
      const steps = rel.split(/\s+/).filter(Boolean).map((w) => STEP[lowerTr(w)]);
      if (!steps.length || steps.some((s) => s === undefined)) { review.push(`${row.sira}. satır: yakınlık anlaşılamadı ("${rel}")`); return; }
      const path = steps.join("");
      const val = (k) => (row[k] || []).join(" ").trim();
      const birth = row.birth || [];
      const bd = birth.find((t) => DATE.test(t));
      const bdate = bd ? parseDate(bd) : null;
      const bplace = birth.filter((t) => !DATE.test(t)).join(" ").trim() || null;
      const st = row.status || [];
      const alive = !!st.length && lowerTr(st[0]).startsWith("sağ");
      const dd = st.find((t) => DATE.test(t));
      const reg = (row.registry || []).map((t) => t.replace(/\/$/, ""));
      const nz = (k) => (val(k) && val(k) !== "-" ? trTitle(val(k)) : null);
      const p = {
        id: "p" + (path || "0"), _path: path, relation: rel, given: nz("given"), surname: nz("surname"),
        sex: { E: "M", K: "F" }[val("sex")] || null,
        birth: { date: bdate, date_is_year_only: !!bdate && bdate.length === 4, place: bplace ? trTitle(bplace) : null },
        death: alive ? null : { date: dd ? parseDate(dd) : null, recorded: st.join(" ") },
        living: alive, father_name: nz("father"), mother_name: nz("mother"),
        registry: { province: reg[0] || null, district: reg[1] || null, locality: reg.length > 2 ? trTitle(reg.slice(2).join(" ")) : null, cilt_hane_bsn: val("cilt") || null },
        marital: val("marital") || null
      };
      if (!p.given || !bdate) review.push(`${p.id}: adı ya da doğum tarihi eksik`);
      byPath[path] = p;
      people.push(p);
    });
    people.forEach((p) => {
      p.father = byPath[p._path + "F"] ? byPath[p._path + "F"].id : null;
      p.mother = byPath[p._path + "M"] ? byPath[p._path + "M"].id : null;
    });
    people.forEach((p) => {
      const path = p._path;
      if (path && "SD".includes(path.slice(-1))) {
        const par = byPath[path.slice(0, -1)];
        if (par) p[par.sex === "M" ? "father" : "mother"] = par.id;
      }
      delete p._path;
    });
    return {
      subject: "p0",
      source: { type: "e-Devlet Alt-Üst Soy Belgesi", file: fileName || null, imported: new Date().toISOString().slice(0, 10) },
      people, events: [], oral_history: [], review
    };
  }

  window.EDEVLET = { parse, trTitle };
})();
