// Aile tarihi raporu: soy ağacı + dosya (dossier.json biçimi) -> tek başına açılan HTML.
// f/family-migration-story projesindeki render_report.py'nin JavaScript karşılığıdır (MIT).
(function () {
  const L = {
    people: "Kişiler", gen: "Kuşak", born: "Doğum", died: "Ölüm", reg: "Nüfus kaydı", places: "Yerler ve tarihleri",
    timeline: "Zaman çizelgesi", sources: "Kaynaklar", open: "Açık sorular", mix: "Köken dağılımı",
    conf: { documented: "belgeli", probable: "güçlü olasılık", tradition: "aile/yerel anlatı", speculative: "tahmin" },
    then: "O zaman", now: "Bugün", names: "Diğer adları", family: "Ailede", world: "Dünya", country: "Ülke", region: "Bölge",
    gens: { 0: "Kendisi", 1: "Ebeveynler", 2: "Büyükanne ve büyükbabalar", 3: "Büyük büyükler" }, living: "yaşıyor", accessed: "erişim"
  };
  const CONF_COL = { documented: "#2f7d4f", probable: "#3a6ea5", tradition: "#a0662b", speculative: "#8a5a9e" };
  const e = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(String(u || "")) ? u : "");

  function render(tree, d, opts = {}) {
    const T = window.TREE, P = T.index(tree), gen = T.generations(tree);
    const srcIds = Object.keys(d.sources || {});
    const num = Object.fromEntries(srcIds.map((s, i) => [s, i + 1]));
    const cite = (ids) => (ids || []).filter((s) => s in num).map((s) => `<a class="cite" href="#src-${e(s)}">[${num[s]}]</a>`).join("");
    const badge = (c) => (c ? `<span class="badge" style="--c:${CONF_COL[c] || "#777"}">${e(L.conf[c] || c)}</span>` : "");

    // köken dağılımı (dosyadaki yer adlarıyla birleştirilir)
    const alias = {};
    Object.entries(d.places || {}).forEach(([pid, pl]) => (pl.raw || []).forEach((r) => { alias[String(r).toLocaleLowerCase("tr")] = pl.name || pid; }));
    const mix = T.origins(tree, (raw) => (raw ? alias[String(raw).toLocaleLowerCase("tr")] || raw : null)).map(([k, w]) => [k === "bilinmiyor" ? "?" : k, w]);
    const pal = ["#3a6ea5", "#a0662b", "#2f7d4f", "#8a5a9e", "#b5485d", "#9a8a2a", "#2f8a86", "#6b7280"];
    const pct = (w) => "%" + String(Math.round(w * 10000) / 100).replace(".", ",");
    const bar = mix.map(([pl, w], i) => `<span style="width:${(w * 100).toFixed(2)}%;background:${pal[i % 8]}" title="${e(pl)} ${pct(w)}"></span>`).join("");
    const legend = mix.map(([pl, w], i) => `<li><i style="background:${pal[i % 8]}"></i>${pct(w)} ${e(pl)}</li>`).join("");

    // kişiler, kuşaklara göre
    const rows = [];
    [...new Set(Object.values(gen))].sort((a, b) => b - a).forEach((g) => {
      const label = L.gens[g] || (g > 0 ? `${g}. kuşak yukarı` : g < 0 ? `${-g}. kuşak aşağı` : L.gen);
      rows.push(`<tr class="gen"><td colspan="5">${e(label)}</td></tr>`);
      Object.keys(gen).filter((k) => gen[k] === g).sort((a, b) => (T.year(P[a].birth.date) || 0) - (T.year(P[b].birth.date) || 0)).forEach((pid) => {
        const p = P[pid], reg = p.registry || {};
        const regs = [reg.province, reg.district, reg.locality].filter(Boolean).join(" / ");
        const died = p.living ? L.living : (p.death && p.death.date) || "?";
        rows.push(`<tr><td>${e(T.name(p))}<div class="rel">${e(p.relation || "")}</div></td><td>${e(p.birth.date)}</td><td>${e(p.birth.place)}</td><td>${e(died)}</td><td>${e(regs)}</td></tr>`);
      });
    });

    // yerler ve iddialar
    const byPlace = {};
    (d.claims || []).forEach((c) => { (byPlace[c.place] = byPlace[c.place] || []).push(c); });
    const sec = Object.entries(d.places || {}).map(([pid, pl]) => {
      const names = Object.values(pl.names || {}).filter((v) => v && v !== pl.name).join(", ");
      const cl = (byPlace[pid] || []).slice().sort((a, b) => String(a.when || "").localeCompare(String(b.when || "")));
      const items = cl.map((c) => `<li><span class="when">${e(c.when)}</span> ${e(c.text)} ${badge(c.confidence)}${cite(c.sources)}</li>`).join("");
      const people = (pl.people || []).filter((x) => P[x]).map((x) => e(T.name(P[x]))).join(", ");
      const dl = [names && `<dt>${L.names}</dt><dd>${e(names)}</dd>`, pl.then && `<dt>${L.then}</dt><dd>${e(pl.then)}</dd>`, pl.now && `<dt>${L.now}</dt><dd>${e(pl.now)}</dd>`, people && `<dt>${L.family}</dt><dd>${people}</dd>`].filter(Boolean).join("");
      return `<section class="place" id="pl-${e(pid)}"><h3>${e(pl.name || pid)}</h3><dl>${dl}</dl>${pl.summary ? `<p>${e(pl.summary)}${cite(pl.summarySources)}</p>` : ""}<ul class="claims">${items}</ul></section>`;
    }).join("");

    // zaman çizelgesi
    const tl = [];
    tree.people.forEach((p) => {
      if (T.year(p.birth.date)) tl.push([String(p.birth.date).replace(/^~/, ""), "family", `${T.name(p)} · doğum · ${p.birth.place || ""}`, []]);
      if (p.death && T.year(p.death.date)) tl.push([String(p.death.date), "family", `${T.name(p)} · ölüm`, []]);
    });
    (tree.events || []).forEach((ev) => {
      if (ev.type === "marriage" && T.year(ev.date)) tl.push([String(ev.date), "family", `${(ev.people || []).filter((x) => P[x]).map((x) => T.name(P[x])).join(" ile ")} · evlilik${ev.place ? " · " + ev.place : ""}`, []]);
    });
    (d.world || []).forEach((w) => tl.push([String(w.date), w.scope || "world", w.text, w.sources]));
    tl.sort((a, b) => a[0].localeCompare(b[0]));
    const tlHtml = tl.map(([dt, k, txt, s]) => `<li class="${e(k)}"><span class="when">${e(dt)}</span><span class="tag">${e(L[k] || k)}</span> ${e(txt)} ${cite(s)}</li>`).join("");

    const srcs = srcIds.map((sid) => {
      const s = d.sources[sid];
      const bits = [e(s.author), `<b>${e(s.title)}</b>`, e(s.where), e(s.year)].filter((b) => b && b !== "<b></b>");
      const link = safeUrl(s.url || (s.doi ? (String(s.doi).startsWith("http") ? s.doi : "https://doi.org/" + s.doi) : ""));
      const meta = link ? ` · <a href="${e(link)}">${e(link)}</a>` : "";
      const acc = s.accessed ? ` (${L.accessed} ${e(s.accessed)})` : "";
      const note = s.note ? `<div class="note">${e(s.note)}</div>` : "";
      return `<li id="src-${e(sid)}"><span class="kind">${e(s.kind)}</span> ${bits.join(". ")}${meta}${acc}${note}</li>`;
    }).join("");
    const oq = (d.open_questions || []).map((q) => `<li>${e(q)}</li>`).join("");
    const made = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });

    return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(d.title || "Aile tarihi")}</title><style>
:root{--bg:#fbfaf7;--ink:#1d1c1a;--muted:#6b665e;--line:#e4e0d8;--card:#fff}
@media (prefers-color-scheme:dark){:root{--bg:#141517;--ink:#ecebe7;--muted:#a19c93;--line:#2c2d31;--card:#1b1c1f}}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 Georgia,"Iowan Old Style",serif}
main{max-width:900px;margin:0 auto;padding:48px 20px 80px} h1{font-size:2.3em;line-height:1.15;margin:0 0 .2em}
h2{font:600 1.05em/1.3 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:3em 0 1em;border-top:1px solid var(--line);padding-top:1.2em}
h3{font-size:1.35em;margin:1.6em 0 .3em} .lede{font-size:1.15em;color:var(--muted)}
.mix{display:flex;height:22px;border-radius:6px;overflow:hidden;margin:.6em 0} .mix span{display:block}
ul.legend{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:6px 18px;font:14px system-ui,sans-serif} ul.legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
table{width:100%;border-collapse:collapse;font:14px/1.4 system-ui,sans-serif} td{padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top}
tr.gen td{font-weight:700;color:var(--muted);padding-top:18px;text-transform:uppercase;letter-spacing:.06em;font-size:12px} .rel{color:var(--muted);font-size:12px}
dl{display:grid;grid-template-columns:max-content 1fr;gap:2px 14px;font:14px system-ui,sans-serif;margin:.4em 0 .8em} dt{color:var(--muted)} dd{margin:0}
ul.claims,ul.tl{padding-left:1.1em} ul.claims li,ul.tl li{margin:.35em 0} .when{font:600 13px system-ui,sans-serif;color:var(--muted);margin-right:6px}
.badge{font:600 11px system-ui,sans-serif;color:var(--c);border:1px solid var(--c);border-radius:99px;padding:0 7px;margin-left:4px;white-space:nowrap}
.cite{font:12px system-ui,sans-serif;vertical-align:super;text-decoration:none;margin-left:2px} .tag{font:11px system-ui,sans-serif;text-transform:uppercase;color:var(--muted);margin-right:6px}
ul.tl li.family{font-weight:600} ol.src{font-size:14px;line-height:1.45} ol.src li{margin:.5em 0} .kind{font:11px system-ui,sans-serif;text-transform:uppercase;color:var(--muted)} .note{color:var(--muted)}
footer{margin-top:4em;font:13px/1.5 system-ui,sans-serif;color:var(--muted)}
a{color:#3a6ea5} @media (max-width:600px){td:nth-child(5){display:none}} @media print{h2{break-after:avoid}section.place{break-inside:avoid}}
</style></head><body><main>
<h1>${e(d.title || "Aile tarihi")}</h1><p class="lede">${e(d.summary || "")}</p>
<h2>${L.mix}</h2><div class="mix">${bar}</div><ul class="legend">${legend}</ul>
<h2>${L.people}</h2><table>${rows.join("")}</table>
<h2>${L.places}</h2>${sec}
<h2>${L.timeline}</h2><ul class="tl">${tlHtml}</ul>
${oq ? `<h2>${L.open}</h2><ul>${oq}</ul>` : ""}
${srcs ? `<h2>${L.sources}</h2><ol class="src">${srcs}</ol>` : ""}
<footer>${e(made)} tarihinde, tarayıcıda çalışan Aile Göç Hikâyesi sayfasıyla hazırlandı. Rozetler her bilginin ne kadar sağlam olduğunu gösterir: belgeli, güçlü olasılık, aile anlatısı ya da tahmin. Bu rapor yalnızca sizin bilgisayarınızda üretildi; aile adları hiçbir yere gönderilmedi.${opts.footer ? " " + e(opts.footer) : ""}</footer>
</main></body></html>`;
  }

  window.REPORT = { render, CONF_LABEL: L.conf, CONF_COL };
})();
