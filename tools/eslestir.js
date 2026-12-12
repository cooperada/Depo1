// Uygulamadaki hastalıkları Wikidata kayıtlarıyla eşleştirir (ad + parantez/eğik çizgi parçaları)
const fs = require("fs");
global.window = {};
for (const f of ["semptomlar","semptomlar2","hastaliklar1","hastaliklar2","hastaliklar3","hastaliklar4","hastaliklar5","hastaliklar6","hastaliklar7","hastaliklar8","hastaliklar9"]) require("../js/" + f + ".js");
const W = JSON.parse(fs.readFileSync(__dirname + "/wikidata_ham.json", "utf8"));
const n = s => s.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const idx = {}; W.forEach(w => { idx[n(w.ad)] = w; });
const elle = JSON.parse(fs.readFileSync(__dirname + "/elle_eslesme.json", "utf8"));
const sonuc = {}, eksik = [];
for (const h of window.HASTALIKLAR) {
  if (elle[h.ad] !== undefined) { if (elle[h.ad]) sonuc[h.ad] = elle[h.ad]; continue; }
  const parca = [h.ad].concat(h.ad.split(/[()\/]/)).map(n).filter(x => x.length > 2);
  const w = parca.map(p => idx[p]).find(Boolean);
  if (w) sonuc[h.ad] = w.q; else eksik.push(h.ad);
}
fs.writeFileSync(__dirname + "/eslesme.json", JSON.stringify(sonuc, null, 1));
console.log("eşleşen", Object.keys(sonuc).length, "eksik", eksik.length); console.log(eksik.join("\n"));
for (const [k, q] of Object.entries(sonuc)) { const w = W.find(x => x.q === q); if (!w) console.log("YOK", k, q); else if (process.argv[2]) console.log(k, "=>", w.ad); }
