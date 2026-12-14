// Hikâye üretici: soy ağacından, yerlerden ve tarih olaylarından sahneler kurar.
// Sahne biçimi, f/family-migration-story projesindeki story.json ile aynıdır (MIT), böylece
// orijinal skill'in ürettiği video verisi de bu sayfada oynatılabilir.
(function () {
  // ---------- Türkçe ekler ----------
  const VOW = "aeıioöuü", BACK = "aıou", HARD = "fstkçşhp";
  const ONES = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  const TENS = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  function spoken(w) {
    w = String(w).trim().replace(/\s*\(.*\)$/, "");
    const m = /(\d+)\D*$/.exec(w);
    if (m && /\d$/.test(w)) {
      const n = parseInt(m[1], 10);
      if (n % 10) return ONES[n % 10];
      if (n % 100) return TENS[(n % 100) / 10];
      if (n % 1000) return "yüz";
      return "bin";
    }
    return w.toLocaleLowerCase("tr");
  }
  function lastVowel(w) { const s = spoken(w); for (let i = s.length - 1; i >= 0; i--) if (VOW.includes(s[i])) return s[i]; return "e"; }
  const endsVowel = (w) => VOW.includes(spoken(w).slice(-1));
  const hard = (w) => HARD.includes(spoken(w).slice(-1));
  const a2 = (w) => (BACK.includes(lastVowel(w)) ? "a" : "e");
  const i4 = (w) => ({ a: "ı", ı: "ı", o: "u", u: "u", e: "i", i: "i", ö: "ü", ü: "ü" }[lastVowel(w)] || "i");
  const base = (w) => String(w).replace(/\s*\(.*\)$/, "");
  const loc = (w, ap = "'") => base(w) + ap + (endsVowel(w) ? "d" : hard(w) ? "t" : "d") + a2(w);
  const abl = (w, ap = "'") => loc(w, ap) + "n";
  const dat = (w, ap = "'") => base(w) + ap + (endsVowel(w) ? "y" : "") + a2(w);
  const gen = (w, ap = "'") => base(w) + ap + (endsVowel(w) ? "n" : "") + i4(w) + "n";
  const de = (w) => (BACK.includes(lastVowel(w)) ? "da" : "de");
  const cap = (s) => (s ? s.charAt(0).toLocaleUpperCase("tr") + s.slice(1) : s);
  const TR = { loc, abl, dat, gen, de, cap };

  // ---------- coğrafya ----------
  const R = 6371;
  function dist(a, b) {
    const t = Math.PI / 180, dLat = (b[1] - a[1]) * t, dLon = (b[0] - a[0]) * t;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * t) * Math.cos(b[1] * t) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function dir(a, b) {
    const t = Math.PI / 180;
    const y = Math.sin((b[0] - a[0]) * t) * Math.cos(b[1] * t);
    const x = Math.cos(a[1] * t) * Math.sin(b[1] * t) - Math.sin(a[1] * t) * Math.cos(b[1] * t) * Math.cos((b[0] - a[0]) * t);
    const deg = (Math.atan2(y, x) / t + 360) % 360;
    return ["kuzey", "kuzeydoğu", "doğu", "güneydoğu", "güney", "güneybatı", "batı", "kuzeybatı"][Math.round(deg / 45) % 8];
  }
  const km = (d) => (d < 1000 ? Math.round(d / 50) * 50 : Math.round(d / 100) * 100).toLocaleString("tr-TR");

  const ERAS = [
    [-9999, 1911, "İmparatorluk", "Osmanlı yılları"], [1912, 1922, "Savaş yılları", "1912 – 1922"],
    [1923, 1949, "Cumhuriyet", "1923 – 1949"], [1950, 1989, "Yeni şehirler", "1950 – 1989"], [1990, 9999, "Bugüne doğru", "1990 – bugün"]
  ];
  const eraOf = (y) => ERAS.findIndex((e) => y >= e[0] && y <= e[1]);
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
  const MIG = new Set(["1864", "1878", "1913", "1923-01-30", "1924", "1944-05-18", "1944-11", "1950-08", "1961-10-30", "1989-06"]);
  const CONF = { documented: "", probable: "Büyük olasılıkla ", tradition: "Ailede anlatılana göre ", speculative: "Belki de " };

  /**
   * build({tree, places, keyOf, claims, nowYear}) -> video verisi
   * places: key -> {n, c:[lon,lat], cc, country}
   * keyOf(rawPlace) -> key | null
   */
  function build({ tree, places, keyOf, claims = [], nowYear = new Date().getFullYear(), maxWorld = 12 }) {
    const T = window.TREE, Y = T.year;
    const P = T.index(tree), PT = T.paths(tree);
    const direct = tree.people.filter((p) => p.id in PT);
    const info = {};
    direct.forEach((p) => {
      const path = PT[p.id];
      info[p.id] = {
        p, path, kin: T.kin(path, p.sex), b: T.branchOf(path), side: path === "" || /^-/.test(path) ? "S" : path[0],
        by: Y(p.birth && p.birth.date), dy: Y(p.death && p.death.date), key: keyOf(p.birth && p.birth.place)
      };
    });
    const nm = (id) => T.first(P[id]);
    const who = (id) => { const k = info[id].kin; return k === "sen" ? "sen" : `${k} ${nm(id)}`; };
    const pname = (k) => (places[k] ? base(places[k].n) : k);

    // ---------- yolculuklar ve kişilerin yer çizelgesi ----------
    // kayıtlı evlilik yeri, iki eş için de o yılki ikamet sayılır
    (tree.events || []).forEach((e) => {
      if (e.type !== "marriage" || !e.place || !Y(e.date)) return;
      (e.people || []).forEach((id) => { const p = P[id]; if (p && !(p.residences || []).some((r) => r.place === e.place)) p._res = (p._res || []).concat([{ place: e.place, date: e.date, marriage: true }]); });
    });
    const children = {};
    direct.forEach((c) => ["father", "mother"].forEach((k) => { if (c[k] && info[c[k]]) (children[c[k]] = children[c[k]] || []).push(c.id); }));
    const moves = new Map(); // "a>b" -> move
    const segs = {}; // id -> [{from, to, key, inferred}]
    direct.forEach((p) => {
      const I = info[p.id];
      if (!I.by || !I.key) return;
      const end = I.dy || (p.living ? nowYear : I.by + 75);
      const s = [{ from: I.by, key: I.key }];
      const kids = (children[p.id] || []).map((c) => info[c]).filter((c) => c.by && c.key).sort((a, b) => a.by - b.by);
      kids.forEach((c) => { if (c.key !== s[s.length - 1].key && c.by > I.by) s.push({ from: c.by - 0.5, key: c.key, viaChild: c.p.id }); });
      (p.residences || []).concat(p._res || []).forEach((r) => {
        const k = keyOf(r.place), y = Y(r.date);
        if (k && y && y > I.by) s.push({ from: y, key: k, residence: r });
      });
      s.sort((a, b) => a.from - b.from);
      s.forEach((x, i) => { x.to = i + 1 < s.length ? s[i + 1].from : end; });
      segs[p.id] = s;
      for (let i = 1; i < s.length; i++) {
        if (s[i].key === s[i - 1].key) continue;
        const pa = places[s[i - 1].key], pb = places[s[i].key];
        if (pa && pb && dist(pa.c, pb.c) < 35) continue; // aynı şehrin içinde taşınma yol sayılmaz
        const id = `${s[i - 1].key}>${s[i].key}`;
        const mv = moves.get(id) || { id, from: s[i - 1].key, to: s[i].key, people: [], start: s[i - 1].from, year: s[i].from, explicit: !!(s[i].residence && !s[i].residence.marriage), byMarriage: !!(s[i].residence && s[i].residence.marriage), b: I.b, side: I.side };
        mv.people.push(p.id);
        mv.start = Math.max(mv.start, s[i - 1].from);
        mv.year = Math.min(mv.year, s[i].from);
        if (s[i].viaChild) mv.child = s[i].viaChild;
        moves.set(id, mv);
      }
    });
    const whereAt = (id, y) => { const s = segs[id]; if (!s) return null; return s.find((x) => y >= x.from && y < x.to) || null; };

    // ---------- aile anlatıları ----------
    const oral = (tree.oral_history || []).map((o) => ({ ...o, year: Y(o.text), boat: /vapur|gemi|kayık|tekne|ship|steamer/i.test(o.text) }));

    // ---------- anlar ----------
    const moments = [];
    // doğumlar
    direct.forEach((p) => {
      const I = info[p.id];
      if (!I.by || !I.key) return;
      moments.push({ kind: "birth", year: I.by, order: 2, b: I.b, side: I.side, keys: [I.key], person: p.id });
    });
    // yolculuklar
    let bendSign = 1;
    const routes = [];
    moves.forEach((mv) => {
      const A = places[mv.from], B = places[mv.to];
      if (!A || !B) return;
      const ppl = mv.people;
      const or = oral.find((o) => (o.about || []).some((a) => ppl.includes(a)));
      const yr = or && or.year && or.year <= Math.ceil(mv.year) ? or.year : null;
      const lo = Math.ceil(mv.start), hi = Math.floor(mv.year);
      let ev = null;
      if (!yr && !mv.explicit) {
        ev = window.HISTORY.EVENTS.filter((e) => MIG.has(e.date) && e.year >= lo && e.year <= hi + 1 && window.HISTORY.touches(e, A))
          .sort((a, b) => b.year - a.year)[0] || null;
      }
      const ry = yr || (mv.explicit ? hi : ev ? ev.year : null);
      const rid = "r" + routes.length;
      routes.push({ id: rid, b: mv.b, pts: [A.c, B.c], dotted: true, boat: !!(or && or.boat), bend: 0.16 * (bendSign *= -1) });
      moments.push({ kind: "move", year: ry || mv.year, lo, hi, order: 1, b: mv.b, side: mv.side, keys: [mv.from, mv.to], move: mv, route: rid, oral: or, ev, exactYear: ry });
    });
    // evlilikler (yalnızca kayıtlı olanlar)
    (tree.events || []).forEach((e) => {
      if (e.type !== "marriage") return;
      const ppl = (e.people || []).filter((x) => info[x]);
      const y = Y(e.date);
      if (ppl.length < 2 || !y) return;
      const k = keyOf(e.place);
      moments.push({ kind: "marriage", year: y, order: 1.5, b: info[ppl[0]].b, side: info[ppl[0]].side, keys: k ? [k] : [], people: ppl, key: k });
    });
    // kullanıcının eklediği bulgular
    const claimDates = new Set();
    claims.forEach((c) => {
      const y = Y(c.when);
      if (!y || !c.text) return;
      // aile anlatısının aynısı olan bulgu iki kez okunmaz
      if ((c.people || []).length && oral.some((o) => (o.about || []).some((a) => c.people.includes(a)) && (!o.year || o.year === y))) return;
      if (/^\d{4}-\d{2}/.test(String(c.when))) claimDates.add(String(c.when).slice(0, 7));
      const k = c.place && places[c.place] ? c.place : null;
      const ppl = Object.keys(segs).filter((id) => { const w = whereAt(id, y); return w && w.key === k; });
      const I = ppl.length ? info[ppl[0]] : null;
      const mo = /^\d{4}-(\d{2})/.exec(String(c.when));
      moments.push({ kind: "claim", year: mo ? y + parseInt(mo[1], 10) / 12 - 0.04 : y, order: 1.8, b: I ? I.b : "S", side: I ? I.side : "S", keys: k ? [k] : [], claim: c });
    });
    // tarih olayları: o yıl ailenin bulunduğu yerleri ilgilendirenler
    const cand = [];
    window.HISTORY.EVENTS.forEach((e) => {
      if (e.year > nowYear) return;
      if (claimDates.has(String(e.date).slice(0, 7))) return; // kullanıcının bulgusu aynı olayı anlatıyor
      const hits = [];
      Object.keys(segs).forEach((id) => {
        const I = info[id], w = whereAt(id, e.year + 0.5);
        if (w && places[w.key] && window.HISTORY.touches(e, places[w.key])) hits.push({ id, key: w.key, since: w.from });
        else if (!w && I.by && e.year < I.by && e.year >= I.by - 12 && !(P[id].father || P[id].mother) && places[I.key] && window.HISTORY.touches(e, places[I.key]))
          hits.push({ id, key: I.key, before: true });
      });
      if (!hits.length) return;
      const score = (e.w || 1) * (e.scope === "region" ? 1.6 : e.scope === "world" ? 0.8 : 1) + Math.min(hits.length, 4) * 0.1;
      cand.push({ e, hits, score });
    });
    // aynı yıla düşen benzer olaylardan birini tut, sonra puana göre seç
    const seen = new Set();
    const chosen = cand.sort((a, b) => b.score - a.score).filter((c) => {
      const k = c.e.chip;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    }).slice(0, maxWorld);
    chosen.forEach(({ e, hits }) => {
      const h = hits.find((x) => !x.before) || hits[0];
      const I = info[h.id];
      moments.push({ kind: "world", year: e.year + (e.date.length > 4 ? (parseInt(e.date.slice(5, 7), 10) || 6) / 12 - 0.04 : 0.45), order: 0, b: I.b, side: I.side, keys: [h.key], ev: e, hits });
    });

    moments.sort((a, b) => a.year - b.year || a.order - b.order);

    // ---------- sahneler ----------
    const scenes = [];
    const introduced = new Set(), drawn = new Set(), sideSeen = new Set(), countryTold = new Set();
    let cur = null, lastScene = null;
    const close = () => { if (cur) { scenes.push(cur); lastScene = cur; cur = null; } };
    const open = (m) => {
      cur = { id: "s" + scenes.length, b: m.b, side: m.side, y0: Math.floor(m.year), y1: Math.floor(m.year), keys: new Set(), newKeys: [], routes: [], facts: [], say: [], kinds: [m.kind], titleHint: null };
      return cur;
    };
    const near = (k, scene) => [...scene.keys].every((x) => !places[x] || !places[k] || dist(places[x].c, places[k].c) < 450);
    const addKey = (k) => { if (!k || !places[k]) return; cur.keys.add(k); if (!introduced.has(k)) { introduced.add(k); cur.newKeys.push(k); } };
    const tellCountry = (k) => {
      const pl = places[k];
      if (!pl || !pl.country || pl.cc === 792 || countryTold.has(pl.country)) return;
      countryTold.add(pl.country);
      cur.say.push(`${cap(pname(k))} bugün ${pl.country} sınırları içinde.`);
    };
    const crossCut = (m, k) => {
      if (!lastScene || lastScene.side === m.side || lastScene.side === "S" || m.side === "S" || !places[k]) return "";
      const prevKeys = [...lastScene.keys].filter((x) => places[x]);
      if (!prevKeys.length || Math.abs(m.year - lastScene.y1) > 14) return "";
      const from = places[prevKeys[0]].c, d = dist(from, places[k].c);
      if (d < 120) return "";
      return `O sırada, yaklaşık ${km(d)} kilometre ${loc(dir(from, places[k].c), "")}, `;
    };

    for (const m of moments) {
      const k0 = m.keys[0];
      const needNew = !cur || m.kind === "move" || cur.kinds.includes("move") && m.kind !== "birth" ||
        (m.side !== cur.side && m.kind !== "world") || m.year - cur.y1 > 9 || cur.say.length >= 4 ||
        (k0 && !near(k0, cur)) || (m.kind === "world" && m.side !== cur.side && !m.hits.some((h) => info[h.id].side === cur.side));
      if (needNew) { close(); open(m); }
      else cur.kinds.push(m.kind);
      cur.y1 = Math.max(cur.y1, Math.floor(m.year));
      if (!sideSeen.has(m.side) && m.kind !== "world") {
        sideSeen.add(m.side);
        const lbl = m.side === "F" ? "Baba tarafı" : m.side === "M" ? "Anne tarafı" : "Sen";
        if (m.side !== "S") cur.facts.push("#" + lbl);
      }

      if (m.kind === "birth") {
        const I = info[m.person], pl = pname(I.key), first = scenes.length === 0 && cur.say.length === 0;
        addKey(I.key);
        const sameSceneSibling = cur.say.length && cur.kinds.filter((x) => x === "birth").length > 1;
        let line;
        if (first) line = `Hikâyen ${loc(I.by)}, ${loc(pl)} başlıyor. ${cap(who(m.person))} burada doğdu.`;
        else if (I.path === "") line = `${loc(I.by)}, ${loc(pl)} sen doğdun.`;
        else if (sameSceneSibling) line = `${loc(I.by)} ${who(m.person)} ${de(nm(m.person))} ${loc(pl)} dünyaya geldi.`;
        else {
          const cc = crossCut(m, I.key);
          line = cc ? `${cc}${loc(I.by)} ${loc(pl)} ${who(m.person)} doğdu.` : `${loc(I.by)} ${loc(pl)} ${who(m.person)} doğdu.`;
        }
        cur.say.push(cap(line));
        cur.facts.push(`${nm(m.person)} · d. ${I.by}, ${pl}`);
        tellCountry(I.key);
        // aile anlatısı yolculuğa bağlanmadıysa doğumun yanında söylenir
        oral.filter((o) => !o.used && (o.about || []).includes(m.person)).forEach((o) => {
          if ([...moves.values()].some((mv) => mv.people.some((x) => (o.about || []).includes(x)))) return;
          o.used = true;
          cur.say.push(`Ailede anlatılana göre: ${o.text.trim()}`);
        });
        if (!cur.titleHint) cur.titleHint = first ? "Her şeyin başladığı yer" : I.path === "" ? "Ve sen" : `${pl}`;
      } else if (m.kind === "move") {
        const mv = m.move, A = pname(mv.from), B = pname(mv.to);
        addKey(mv.from); addKey(mv.to);
        const ppl = mv.people.map((id) => who(id));
        const sideW = /^(baba|anne) tarafından /.exec(ppl[0]);
        if (sideW && ppl.every((x) => x.startsWith(sideW[0]))) for (let j = 1; j < ppl.length; j++) ppl[j] = ppl[j].slice(sideW[0].length);
        const subj = ppl.length > 1 ? `${ppl.slice(0, -1).join(", ")} ile ${ppl[ppl.length - 1]}` : ppl[0];
        const cc = crossCut(m, mv.from);
        if (m.ev) {
          cur.say.push(cap(`${cc}${m.ev.say}`));
          cur.facts.push("W|" + m.ev.chip);
          cur.say.push(cap(`${subj}, büyük olasılıkla bu göç sırasında ${abl(A)} ${dat(B)} geldi; kayıtlar yolculuğun tam tarihini göstermiyor.`));
        } else if (m.exactYear) {
          cur.say.push(cap(`${cc}${loc(m.exactYear)} ${subj} ${abl(A)} ${dat(B)} geçti.`));
        } else {
          const span = m.hi > m.lo ? `${m.lo} ile ${m.hi} arasında bir tarihte` : `${m.hi} dolaylarında`;
          const why = mv.byMarriage ? (ppl.length > 1 ? `; ${loc(mv.year)} evlendiklerinde ${loc(B)} oldukları kayıtlı` : `; ${loc(mv.year)} evlendiğinde ${loc(B)} olduğu kayıtlı`) : "; yolun kendisi belgelenmedi";
          cur.say.push(cap(`${cc}${span} ${subj} ${abl(A)} ${dat(B)} taşındı${why}.`));
        }
        if (m.oral) { m.oral.used = true; cur.say.push(`Ailede anlatılana göre: ${m.oral.text.trim()}`); }
        cur.facts.unshift(`#${A} → ${B}`);
        cur.routes.push(m.route);
        tellCountry(mv.to);
        cur.titleHint = cur.titleHint || `${abl(A)} ${dat(B)}`;
        cur.isMove = true;
      } else if (m.kind === "marriage") {
        const [a, b] = m.people;
        addKey(m.key);
        cur.say.push(cap(`${loc(m.year)}${m.key ? " " + loc(pname(m.key)) : ""} ${who(a)} ile ${who(b)} evlendi.`));
        cur.facts.push(`Evlilik · ${m.year}${m.key ? ", " + pname(m.key) : ""}`);
        cur.titleHint = cur.titleHint || (info[a].side !== info[b].side ? "İki çizgi buluşuyor" : "Bir evlilik");
      } else if (m.kind === "claim") {
        addKey(k0);
        const pre = CONF[m.claim.confidence] || "";
        let txt = m.claim.text.trim();
        if (pre && !/olasılıkla|anlatılan|belki|göre/i.test(txt)) txt = pre + txt.charAt(0).toLocaleLowerCase("tr") + txt.slice(1);
        cur.say.push(cap(txt));
      } else if (m.kind === "world") {
        addKey(k0);
        const e = m.ev;
        cur.say.push(e.say);
        cur.facts.push("W|" + e.chip);
        // aileden biri o sırada oradaysa yaşı söylenir
        cur.aged = cur.aged || new Set();
        const h = m.hits.find((x) => !x.before && info[x.id].by && info[x.id].by <= e.year && !cur.aged.has(x.id));
        if (h && info[h.id].path !== "") {
          cur.aged.add(h.id);
          const age = e.year - info[h.id].by, pl = pname(h.key);
          if (age <= 0) cur.say.push(`${cap(who(h.id))} o sırada henüz bebekti.`);
          else if (e.year - h.since <= 6) cur.say.push(`${cap(who(h.id))} o sırada ${age} yaşındaydı.`);
          else cur.say.push(`O sırada ${age} yaşında olan ${who(h.id)}, büyük olasılıkla hâlâ ${loc(pl)} yaşıyordu.`);
        }
        cur.titleHint = cur.titleHint || e.chip.split("·").pop().trim();
        cur.hasWorld = true;
      }
    }
    close();

    // ---------- sahneleri biçimle ----------
    const out = [];
    let lastEra = -1, chap = 0;
    const allKeys = [...introduced];
    scenes.forEach((s, i) => {
      const keys = [...s.keys].filter((k) => places[k]);
      const pts = keys.map((k) => places[k].c);
      const era = eraOf(s.y0);
      const sc = {
        id: "s" + i,
        part: (T.BRANCHES[s.b] || T.BRANCHES.S).label.split(" · ")[0] + (keys.length ? " · " + pname(keys[keys.length - 1]) : ""),
        b: s.b,
        years: s.y1 > s.y0 ? `${s.y0} – ${s.y1}` : String(s.y0),
        title: s.titleHint || (s.hasWorld ? "Dünya değişiyor" : keys.length ? pname(keys[keys.length - 1]) : ""),
        cam: camFor(pts, s.routes.length > 0),
        places: s.newKeys.filter((k) => places[k]),
        focus: keys,
        routes: s.routes.map((r) => [r, 0.12, 0.88]),
        facts: s.facts.slice(0, 6),
        say: s.say,
        imgs: []
      };
      if (era !== lastEra) {
        chap++;
        sc.cardKick = "Bölüm " + (ROMAN[chap - 1] || chap);
        sc.card = ERAS[era][2];
        sc.cardSub = ERAS[era][3];
        lastEra = era;
      }
      out.push(sc);
    });

    // kapanış: bütün yerler ve köken dağılımı
    const org = T.origins(tree, keyOf).filter(([k]) => k !== "bilinmiyor");
    const tot = org.reduce((a, [, w]) => a + w, 0) || 1;
    const origins = org.slice(0, 6).map(([k, w]) => [pname(k), Math.round((w / tot) * 1000) / 10, places[k] ? Object.values(info).find((I) => I.key === k)?.b || "S" : "S"]);
    if (allKeys.length) {
      const years = Object.values(info).map((I) => I.by).filter(Boolean);
      const y0 = Math.min(...years), span = nowYear - y0;
      const say = [];
      if (origins.length >= 2) say.push(`Bir yanın ${loc(origins[0][0])}, bir yanın ${loc(origins[1][0])} başlıyor.`);
      else if (origins.length === 1) say.push(`Bilinen bütün kökler ${loc(origins[0][0])} buluşuyor.`);
      say.push(`Senin hikâyen, ${allKeys.length} yerin ve ${span > 100 ? "yüz yılı aşkın bir zamanın" : span + " yılın"} buluştuğu yerde.`);
      out.push({ id: "hepsi", part: "Bütün aile", b: "all", years: `${y0} – bugün`, title: "Bir harita, bir aile", cam: camFor(allKeys.map((k) => places[k].c), false), all: true, focus: allKeys, origins, say });
    }
    out.push({ id: "son", credits: true, dur: 8, say: [] });

    // ---------- harita verisi ----------
    const vplaces = {};
    allKeys.forEach((k, i) => {
      const pl = places[k];
      const owner = Object.values(info).find((I) => I.key === k);
      const close = allKeys.slice(0, i).some((x) => dist(places[x].c, pl.c) < 40);
      vplaces[k] = { n: base(pl.n), c: pl.c, b: owner ? owner.b : "S", dx: close ? -14 : 14, dy: close ? -10 : 10, anchor: close ? "end" : "start" };
    });
    const bb = bbox(allKeys.map((k) => places[k].c), 4);
    const labels = window.GAZ.PLACES.filter((g) => g.ctx && inBB(g.c, bb) && !allKeys.some((k) => dist(places[k].c, g.c) < 60))
      .map((g) => ({ n: g.n, c: g.c, dx: -12, dy: -12, anchor: "end" }));
    const seas = window.GAZ.SEAS.map(([n, lon, lat, minor]) => ({ n, c: [lon, lat], minor: !!minor }));
    const branches = {};
    Object.entries(T.BRANCHES).forEach(([k, v]) => { branches[k] = { ...v }; });

    return { story: out, places: vplaces, routes, branches, context: { labels, seas }, zones: [], meta: { lang: "tr" }, info };
  }

  function bbox(pts, pad = 0) {
    if (!pts.length) return [20, 35, 45, 43];
    let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
    pts.forEach(([x, y]) => { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y); });
    return [w - pad, s - pad, e + pad, n + pad];
  }
  const inBB = (c, b) => c[0] >= b[0] && c[0] <= b[2] && c[1] >= b[1] && c[1] <= b[3];
  function camFor(pts, travel) {
    let [w, s, e, n] = bbox(pts);
    const cx = (w + e) / 2, cy = (s + n) / 2;
    let dx = Math.max(e - w, travel ? 3 : 1.8), dy = Math.max(n - s, travel ? 1.8 : 1.0);
    dx *= 1.35; dy *= 1.45;
    return [cx - dx / 2, cy - dy / 2, cx + dx / 2, cy + dy / 2].map((v) => Math.round(v * 100) / 100);
  }

  window.STORY = { build, TR, dist, dir, km, bbox };
})();
