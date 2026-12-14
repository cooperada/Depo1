// index.html ve js/ dosyalarını tek bir HTML dosyasında birleştirir (telefona aktarmak için).
// Kullanım: node tools/tek_dosya.js   -> medic-destek-tek-dosya.html
const fs = require("fs"), path = require("path");
const kok = path.join(__dirname, "..");
let html = fs.readFileSync(path.join(kok, "index.html"), "utf8");
html = html.replace(/<script src="([^"?]+)(\?[^"]*)?"><\/script>/g, (m, s) => "<script>\n" + fs.readFileSync(path.join(kok, s), "utf8").replace(/<\/script/gi, "<\\/script") + "\n</script>");
fs.writeFileSync(path.join(kok, "medic-destek-tek-dosya.html"), html);
console.log("medic-destek-tek-dosya.html", Math.round(html.length / 1024) + " KB");
