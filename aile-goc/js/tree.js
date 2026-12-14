// Soy ağacı: içe aktarma (GEDCOM, familytree.json), doğrulama, kuşaklar, akrabalık adları, köken dağılımı.
// GEDCOM okuyucu ve doğrulama kuralları, f/family-migration-story projesindeki (MIT lisansı)
// import_gedcom.py ve tree_tool.py betiklerinden JavaScript'e çevrildi.
(function () {
  const year = (d) => { const m = /\d{4}/.exec(String(d || "")); return m ? parseInt(m[0], 10) : null; };
  const name = (p) => [p.given, p.surname].filter(Boolean).join(" ") || p.id;
  const first = (p) => p.given || name(p);

  // ---------- GEDCOM ----------
  const MONTHS = Object.fromEntries("JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ").map((m, i) => [m, i + 1]));
  function gedDate(s) {
    if (!s) return null;
    s = s.toUpperCase().trim();
    const bet = /BET\s+(.*?)\s+AND\s+(.*)/.exec(s);
    if (bet) {
      const a = gedDate(bet[1]), b = gedDate(bet[2]);
      return `${(a || "").replace(/^~/, "").slice(0, 4)}/${(b || "").replace(/^~/, "").slice(0, 4)}`;
    }
    const approx = /^(ABT|EST|CAL|BEF|AFT)\b/.test(s);
    s = s.replace(/^(ABT|EST|CAL|BEF|AFT|FROM|TO|INT)\s+/, "");
    const parts = s.split(/\s+/);
    const y = [...parts].reverse().find((p) => /^\d{3,4}$/.test(p));
    if (!y) return null;
    let out = y;
    if (parts.length === 3 && MONTHS[parts[1]] && /^\d+$/.test(parts[0])) out = `${y}-${String(MONTHS[parts[1]]).padStart(2, "0")}-${String(+parts[0]).padStart(2, "0")}`;
    return (approx ? "~" : "") + out;
  }

  function importGedcom(text, fileName) {
    const lines = text.replace(/^﻿/, "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const blocks = [];
    let cur = [];
    for (const ln of lines) {
      if (ln.startsWith("0 ") && cur.length) { blocks.push(cur); cur = []; }
      cur.push(ln);
    }
    if (cur.length) blocks.push(cur);
    const indi = {}, fams = {};
    for (const blk of blocks) {
      const m = /^0 (@[^@]+@) (INDI|FAM)/.exec(blk[0]);
      if (!m) continue;
      const [, xref, kind] = m;
      const rec = { xref, notes: [] };
      let ctx = [];
      for (const ln of blk.slice(1)) {
        const mm = /^(\d+) (\S+)(?: (.*))?$/.exec(ln);
        if (!mm) continue;
        const lvl = +mm[1], tag = mm[2], val = (mm[3] || "").trim();
        ctx = ctx.slice(0, lvl - 1).concat(tag);
        const path = ctx.join(".");
        if (kind === "INDI") {
          if (path === "NAME" && !rec.name) rec.name = val;
          else if (path === "NAME.GIVN") rec.given = val;
          else if (path === "NAME.SURN") rec.surname = val;
          else if (path === "SEX") rec.sex = val.slice(0, 1);
          else if (["BIRT.DATE", "DEAT.DATE", "BIRT.PLAC", "DEAT.PLAC"].includes(path)) rec[path] = val;
          else if (tag === "DEAT" && lvl === 1) rec.dead = true;
          else if (path === "FAMC") (rec.famc = rec.famc || []).push(val);
          else if (["NOTE", "NOTE.CONT", "NOTE.CONC"].includes(path) && !val.startsWith("@")) {
            if (path === "NOTE.CONC" && rec.notes.length) rec.notes[rec.notes.length - 1] += val; else rec.notes.push(val);
          } else if (["RESI.PLAC", "EMIG.PLAC", "IMMI.PLAC", "NATU.PLAC"].includes(path)) (rec.residences = rec.residences || []).push({ type: ctx[0].toLowerCase(), place: val });
          else if (["RESI.DATE", "EMIG.DATE", "IMMI.DATE", "NATU.DATE"].includes(path) && rec.residences && rec.residences.length) rec.residences[rec.residences.length - 1].date = gedDate(val);
        } else {
          if (path === "HUSB" || path === "WIFE") rec[path.toLowerCase()] = val;
          else if (path === "CHIL") (rec.chil = rec.chil || []).push(val);
          else if (path === "MARR.DATE" || path === "MARR.PLAC") rec[path] = val;
        }
      }
      (kind === "INDI" ? indi : fams)[xref] = rec;
    }
    const ids = Object.fromEntries(Object.keys(indi).map((x) => [x, "p" + x.replace(/\W/g, "")]));
    const people = Object.entries(indi).map(([x, r]) => {
      let given = r.given, surname = r.surname;
      if (!given && r.name) {
        const nm = /([^/]*)\/?([^/]*)\/?/.exec(r.name);
        given = nm[1].trim() || null; surname = nm[2].trim() || null;
      }
      let father = null, mother = null;
      for (const f of r.famc || []) {
        const fam = fams[f] || {};
        father = father || ids[fam.husb] || null;
        mother = mother || ids[fam.wife] || null;
      }
      const dead = r.dead || r["DEAT.DATE"];
      return {
        id: ids[x], given: given || null, surname: surname || null, sex: { M: "M", F: "F" }[r.sex] || null,
        birth: { date: gedDate(r["BIRT.DATE"]), place: r["BIRT.PLAC"] || null },
        death: dead ? { date: gedDate(r["DEAT.DATE"]), place: r["DEAT.PLAC"] || null } : null,
        living: !dead, father, mother, residences: r.residences || [], notes: r.notes.join(" ") || null
      };
    });
    const events = [];
    for (const f of Object.values(fams)) {
      if (f["MARR.DATE"] || f["MARR.PLAC"]) events.push({ type: "marriage", people: [f.husb, f.wife].filter((k) => ids[k]).map((k) => ids[k]), date: gedDate(f["MARR.DATE"]), place: f["MARR.PLAC"] || null });
    }
    const withP = people.filter((p) => p.father || p.mother);
    const pool = withP.length ? withP : people;
    const subj = pool.reduce((a, b) => ((b.birth.date || "").replace(/^~/, "") > (a.birth.date || "").replace(/^~/, "") ? b : a), pool[0]);
    return { subject: subj ? subj.id : null, source: { type: "GEDCOM", file: fileName || null, imported: new Date().toISOString().slice(0, 10) }, people, events, oral_history: [], review: [] };
  }

  // ---------- yapı ----------
  function index(t) { return Object.fromEntries(t.people.map((p) => [p.id, p])); }

  // Kişinin kendisine göre yolu: "" kendisi, "F" babası, "MF" annesinin babası; çocuklar için "-1" vb.
  function paths(t) {
    const P = index(t), out = {};
    if (!P[t.subject]) return out;
    out[t.subject] = "";
    const todo = [t.subject];
    while (todo.length) {
      const id = todo.shift(), p = P[id];
      [["father", "F"], ["mother", "M"]].forEach(([k, s]) => {
        if (p[k] && P[p[k]] && !(p[k] in out) && !/^-/.test(out[id])) { out[p[k]] = out[id] + s; todo.push(p[k]); }
      });
    }
    // çocuklar ve torunlar
    const down = [t.subject];
    while (down.length) {
      const id = down.shift();
      t.people.forEach((c) => {
        if ((c.father === id || c.mother === id) && !(c.id in out)) {
          out[c.id] = (/^-/.test(out[id]) ? out[id] : "") + "-";
          down.push(c.id);
        }
      });
    }
    return out;
  }

  function generations(t) {
    const pt = paths(t), g = {};
    for (const [id, p] of Object.entries(pt)) g[id] = /^-/.test(p) ? -p.length : p.length;
    return g;
  }

  // Anlatımda kullanılan akrabalık adı ("baban", "babaannen", "büyük deden"). Hitap: ikinci tekil kişi.
  function kin(path, sex) {
    if (path === undefined || path === null) return "";
    if (path === "") return "sen";
    if (/^-/.test(path)) return path.length === 1 ? (sex === "F" ? "kızın" : sex === "M" ? "oğlun" : "çocuğun") : "torunun";
    const g = path.length, side = path[0] === "F" ? "baba tarafından" : "anne tarafından";
    const male = path[path.length - 1] === "F";
    if (g === 1) return male ? "baban" : "annen";
    if (g === 2) {
      if (path === "FM") return "babaannen";
      if (path === "MM") return "anneannen";
      return `${side} deden`;
    }
    const big = "büyük ".repeat(g - 2);
    return `${side} ${big}${male ? "deden" : "ninen"}`.replace(/\s+/g, " ");
  }

  // Resmî zincir ("Babasının Annesinin Babası"), olgu kartlarında kullanılır.
  function chain(path) {
    if (!path) return "Kendisi";
    if (/^-/.test(path)) return path.length === 1 ? "Çocuğu" : "Torunu";
    const W = { F: ["Babasının", "Babası"], M: ["Annesinin", "Annesi"] };
    return path.split("").map((c, i, a) => W[c][i === a.length - 1 ? 1 : 0]).join(" ");
  }

  // Kollar: büyükanne ve büyükbabalara göre dört kol, ebeveynler, kendisi.
  const BRANCHES = {
    FF: { label: "Baba tarafı · dedenin kolu", color: "#7fb1e6" },
    FM: { label: "Baba tarafı · babaannenin kolu", color: "#b9a0e6" },
    MF: { label: "Anne tarafı · dedenin kolu", color: "#78cf95" },
    MM: { label: "Anne tarafı · anneannenin kolu", color: "#f0c060" },
    F: { label: "Baba tarafı", color: "#5f8fc4" },
    M: { label: "Anne tarafı", color: "#4fb07a" },
    S: { label: "Sen ve ailen", color: "#e9a25a" }
  };
  function branchOf(path) {
    if (path === undefined || path === null || path === "" || /^-/.test(path)) return "S";
    return path.length >= 2 ? path.slice(0, 2) : path;
  }

  // Köken dağılımı: kendisinden geriye doğru bilinen en eski atalara pay dağıtılır (tree_tool.py origins).
  function origins(t, placeKeyOf) {
    const P = index(t), share = {};
    const add = (p, w) => { const k = placeKeyOf(p.birth && p.birth.place) || (p.birth && p.birth.place) || "bilinmiyor"; share[k] = (share[k] || 0) + w; };
    (function walk(id, w, seen) {
      const p = P[id];
      if (!p || seen.has(id)) return;
      seen.add(id);
      const par = ["father", "mother"].map((k) => p[k]).filter((x) => x && P[x]);
      if (!par.length) { add(p, w); return; }
      if (par.length === 1) add(p, w / 2);
      par.forEach((q) => walk(q, w / 2, new Set(seen)));
    })(t.subject, 1, new Set());
    return Object.entries(share).sort((a, b) => b[1] - a[1]);
  }

  function validate(t) {
    const P = index(t), errs = [], warns = [], seen = new Set();
    if (!P[t.subject]) errs.push("Ağacın kime ait olduğu (kendisi) seçilmemiş.");
    for (const p of t.people) {
      if (seen.has(p.id)) errs.push(`${p.id} kimliği iki kez geçiyor.`);
      seen.add(p.id);
      ["father", "mother"].forEach((k) => { if (p[k] && !P[p[k]]) errs.push(`${name(p)}: ${k === "father" ? "babası" : "annesi"} listede yok.`); });
      const b = p.birth || {};
      if (!b.place) warns.push(`${name(p)}: doğum yeri yok.`);
      if (!year(b.date)) warns.push(`${name(p)}: doğum yılı yok.`);
      const by = year(b.date), dy = year((p.death || {}).date);
      ["father", "mother"].forEach((k) => {
        const par = P[p[k]];
        if (par && by && year(par.birth && par.birth.date)) {
          const gap = by - year(par.birth.date);
          if (gap < 13 || gap > 70) warns.push(`${name(p)}: ${k === "father" ? "babası" : "annesi"} ${gap} yaş büyük görünüyor (tarihleri kontrol edin).`);
        }
      });
      if (by && dy && dy < by) errs.push(`${name(p)}: ölüm yılı doğumdan önce.`);
    }
    const g = generations(t);
    const loose = t.people.filter((p) => !(p.id in g));
    if (loose.length) warns.push(`Ağaca bağlanmayan kişiler: ${loose.map(name).join(", ")}.`);
    return { errs, warns };
  }

  // Elle girilen ya da başka yerden gelen ağacı eksik alanlarla tamamlar.
  function normalize(t) {
    t.people = (t.people || []).map((p, i) => ({
      id: p.id || "p" + i, given: p.given || null, surname: p.surname || null, sex: p.sex || null,
      relation: p.relation || null, birth: { date: (p.birth && p.birth.date) || null, place: (p.birth && p.birth.place) || null },
      death: p.death || null, living: p.living !== undefined ? p.living : !p.death,
      father: p.father || null, mother: p.mother || null, residences: p.residences || [], registry: p.registry || null, notes: p.notes || null
    }));
    t.events = t.events || [];
    t.oral_history = t.oral_history || [];
    t.review = t.review || [];
    if (!t.subject && t.people.length) t.subject = t.people[0].id;
    return t;
  }

  window.TREE = { year, name, first, importGedcom, gedDate, index, paths, generations, kin, chain, BRANCHES, branchOf, origins, validate, normalize };
})();
