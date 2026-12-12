// tools/wikidata_ham.json + eslesme.json + wikidata_bitki.json → js/wikimed.js (çevrimdışı veri)
// Kullanım: node tools/wikimed_derle.js
const fs = require("fs");
const W = JSON.parse(fs.readFileSync(__dirname + "/wikidata_ham.json", "utf8"));
const E = JSON.parse(fs.readFileSync(__dirname + "/eslesme.json", "utf8"));
const BB = fs.existsSync(__dirname + "/wikidata_bitki.json") ? JSON.parse(fs.readFileSync(__dirname + "/wikidata_bitki.json", "utf8")) : {};
const PREFIX = "https://tr.wikipedia.org/wiki/";
// Geçerli ICD biçimi: J45, J45.9, I10-I15 (Wikidata'daki bozuk girdiler ayıklanır)
const ICD = /^[A-Z]\d\d(\.\d{1,2})?(-[A-Z]\d\d(\.\d{1,2})?)?$/;
const temiz = a => (a || []).filter(x => x && !/^Q\d+$/.test(x)).slice(0, 25);
const kisa = w => {
  const o = { q: w.q, a: w.ad };
  if (w.acik) o.d = w.acik;
  o.u = w.url.startsWith(PREFIX) ? w.url.slice(PREFIX.length) : w.url;
  const i10 = (w.icd10 || []).filter(x => ICD.test(x)); if (i10.length) o.i = i10.slice(0, 8);
  // Not: P7807 ICD-11 'foundation' kimliğidir, kullanıcıya gösterilecek kod değildir; dahil edilmez.
  if (w.mesh) o.m = w.mesh;
  if (w.en && w.en.toLowerCase() !== w.ad.toLowerCase()) o.e = w.en;
  for (const [k, s] of [["uzmanlik", "z"], ["belirti", "b"], ["neden", "n"], ["risk", "r"], ["ilac", "l"], ["tedavi", "t"], ["tani", "g"], ["ust", "s"]]) {
    const v = temiz(w[k]); if (v.length) o[s] = v;
  }
  return o;
};
const veri = W.filter(w => w.ad && !/^Q\d+$/.test(w.ad)).map(kisa);
const bitki = {};
for (const [ad, b] of Object.entries(BB)) {
  const o = { q: b.q, l: b.latin };
  if (b.ad) o.a = b.ad; if (b.acik) o.d = b.acik; if (b.en) o.e = b.en;
  if (b.url) o.u = b.url.slice(PREFIX.length);
  if (b.tedavi && b.tedavi.length) o.t = b.tedavi;
  bitki[ad] = o;
}
const out = "// Otomatik üretildi: tools/wikimed_derle.js — elle düzenlemeyin.\n" +
  "// Kaynak: Wikidata (CC0) ve Türkçe Vikipedi makale bağlantıları. Derleme: " + new Date().toISOString().slice(0, 10) + "\n" +
  "window.WIKIMED = " + JSON.stringify(veri) + ";\n" +
  "window.WIKIMED_ESLESME = " + JSON.stringify(E) + ";\n" +
  "window.WIKIMED_BITKI = " + JSON.stringify(bitki) + ";\n";
fs.writeFileSync(__dirname + "/../js/wikimed.js", out);
console.log("WikiMed kayıt:", veri.length, "| eşleşme:", Object.keys(E).length, "| bitki:", Object.keys(bitki).length, "| boyut:", (out.length / 1024).toFixed(0) + " KB");
