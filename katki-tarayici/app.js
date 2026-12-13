{
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const F = KT.fmt;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};

// Sahte barkod çizgileri (görsel)
$('fakeBars').innerHTML = [3,1,2,1,3,2,1,1,3,1,2,2,1,3,1,2,1,1,3,2,1,2].map((w) => `<i style="width:${w * 3}px"></i>`).join('');

// ---------- Profil ----------
let prof = store.get('kt.profile', { cond: {}, weight: 70 });
if (!prof.cond) prof.cond = {};
const chip = (k, label) => `<label class="chip"><input type="checkbox" data-k="${k}" ${prof.cond[k] ? 'checked' : ''}>${esc(label)}</label>`;
$('condChips').innerHTML = Object.entries(KT.COND).map(([k, v]) => chip(k, v)).join('');
$('dietChips').innerHTML = Object.entries(KT.DIET).map(([k, v]) => chip(k, v)).join('');
$('weight').value = prof.weight || 70;
document.querySelectorAll('#condChips input,#dietChips input').forEach((el) => el.addEventListener('change', () => {
  prof.cond[el.dataset.k] = el.checked; if (!el.checked) delete prof.cond[el.dataset.k]; store.set('kt.profile', prof); if (current) showResult(current);
}));
$('weight').addEventListener('change', () => { prof.weight = KT.num($('weight').value) || 70; store.set('kt.profile', prof); if (current) showResult(current); });

// ---------- Geçmiş ----------
function renderHist() {
  const h = store.get('kt.hist', []);
  $('histEmpty').hidden = h.length > 0;
  $('hist').innerHTML = h.map((x, i) => `<li><button data-i="${i}"><span><b>${esc(x.name || x.code)}</b><br><span class="muted small">${esc(x.code)}</span></span><span class="dot" style="background:${KT.verdictOf(x.score).c}">${esc(x.score)}</span></button></li>`).join('');
  $('hist').querySelectorAll('button').forEach((b) => b.addEventListener('click', () => lookup(h[+b.dataset.i].code)));
}
function addHist(p, score) {
  const h = store.get('kt.hist', []).filter((x) => x.code !== p.code);
  h.unshift({ code: p.code, name: p.name, score, t: Date.now() });
  store.set('kt.hist', h.slice(0, 20)); renderHist();
}
renderHist();

// ---------- Veri deposu (paylaşılan db + cihaz önbelleği) ----------
let DB = null, SAMPLE = null;
if (window.claude && claude.use) {
  claude.use('db').then((d) => { DB = d; }).catch(() => { });
  claude.use('sample').then((s) => { SAMPLE = s; }).catch(() => { });
}
const cache = () => store.get('kt.cache', {});
function timeout(p, ms) { return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]); }
// ---------- Open Food Facts ----------
const OFF_FIELDS = 'code,product_name,product_name_tr,product_name_en,generic_name_tr,brands,quantity,product_quantity,product_quantity_unit,ingredients_text,ingredients_text_tr,ingredients_text_en,additives_tags,allergens_tags,traces_tags,labels_tags,categories_tags,ingredients_analysis_tags,nutriments';
const OFF_HOSTS = ['https://world.openfoodfacts.org', 'https://world.openpetfoodfacts.org'];
function offNum(nm, k) { return KT.num(nm && nm[k]); }
function fromOff(o, code, host) {
  const nm = o.nutriments || {};
  let kcal = offNum(nm, 'energy-kcal_100g');
  if (kcal === null && offNum(nm, 'energy_100g') !== null) kcal = Math.round(offNum(nm, 'energy_100g') / 4.184);
  let salt = offNum(nm, 'salt_100g');
  if (salt === null && offNum(nm, 'sodium_100g') !== null) salt = Math.round(offNum(nm, 'sodium_100g') * 2.5 * 100) / 100;
  const chol = offNum(nm, 'cholesterol_100g');
  const cats = o.categories_tags || [], labs = o.labels_tags || [];
  let qty = KT.num(o.product_quantity);
  const unit = String(o.product_quantity_unit || '').toLowerCase();
  if (qty !== null && unit === 'kg') qty *= 1000; if (qty !== null && unit === 'l') qty *= 1000; if (qty !== null && unit === 'cl') qty *= 10;
  const liquid = /^(ml|l|cl)$/.test(unit) || cats.some((c) => /^en:(beverages|waters|sodas|juices|milks|drinks)/.test(c) || c === 'en:plant-based-beverages');
  const pet = host.indexOf('openpetfoodfacts') >= 0 || cats.some((c) => /pet-food|cat-food|dog-food/.test(c));
  const LAB = { 'en:vegan': 'vegan', 'en:vegetarian': 'vejetaryen', 'en:halal': 'helal', 'en:no-gluten': 'glutensiz', 'en:organic': 'organik', 'en:no-lactose': 'laktozsuz' };
  const labels = labs.map((l) => LAB[l]).filter(Boolean);
  return {
    code, src: 'off',
    name: o.product_name_tr || o.product_name || o.product_name_en || o.generic_name_tr || '',
    brand: String(o.brands || '').split(',')[0].trim(),
    qty: qty !== null ? Math.round(qty) : null, liquid, pet, labels,
    ingredients: o.ingredients_text_tr || o.ingredients_text || o.ingredients_text_en || '',
    addTags: o.additives_tags || [], allergenTags: o.allergens_tags || [], traceTags: o.traces_tags || [], analysisTags: o.ingredients_analysis_tags || [],
    n: { kcal, carbs: offNum(nm, 'carbohydrates_100g'), sugar: offNum(nm, 'sugars_100g'), fat: offNum(nm, 'fat_100g'), sat: offNum(nm, 'saturated-fat_100g'), trans: offNum(nm, 'trans-fat_100g'), fiber: offNum(nm, 'fiber_100g'), protein: offNum(nm, 'proteins_100g'), salt, chol: chol === null ? null : Math.round(chol * 1000) }
  };
}
async function offLookup(code) {
  let reached = false;
  for (const host of OFF_HOSTS) {
    try {
      const res = await timeout(fetch(host + '/api/v2/product/' + encodeURIComponent(code) + '.json?lc=tr&fields=' + OFF_FIELDS), 12000);
      reached = true;
      if (!res.ok) continue;
      const j = await res.json();
      if (j && j.status === 1 && j.product) return { p: fromOff(j.product, code, host), reached };
    } catch (e) { }
  }
  return { p: null, reached };
}
const hasData = (p) => !!(p.ingredients || (p.addTags && p.addTags.length) || (p.n && ['kcal', 'sugar', 'sat', 'salt', 'carbs'].some((k) => p.n[k] !== null && p.n[k] !== undefined)));

async function getProduct(code) {
  const local = cache()[code] || null;
  if (DB) {
    try {
      const snap = await timeout(DB.doc('products/' + code).get(), 9000);
      if (snap && snap.exists) { const d = Object.assign({}, snap.data()); putCache(d); return d; }
    } catch (e) { }
  }
  return local;
}
function putCache(p) { const c = cache(); c[p.code] = p; const keys = Object.keys(c); if (keys.length > 300) delete c[keys[0]]; store.set('kt.cache', c); }
async function saveProduct(p) {
  putCache(p);
  if (DB) { try { await timeout(DB.doc('products/' + p.code).set(p), 9000); return true; } catch (e) { return false; } }
  return false;
}

// ---------- Görünümler ----------
let current = null, editLabels = [];
function view(v) {
  $('vHome').hidden = v !== 'home'; $('vEntry').hidden = v !== 'entry'; $('vRes').hidden = v !== 'res';
  $('bNew').hidden = v === 'home'; window.scrollTo(0, 0);
}
$('bNew').addEventListener('click', () => { current = null; view('home'); });
const st = (t, err) => { $('st').textContent = t || ''; $('st').classList.toggle('err', !!err); };

async function lookup(raw) {
  const code = KT.normCode(raw);
  if (!code) { st('Barkod okunamadı. Numarayı elle yazabilirsin.', true); return; }
  stopLive();
  $('code').value = code;
  if (/^\d+$/.test(code) && KT.ean(code) === false) st('Not: ' + code + ' numarasının kontrol hanesi tutmuyor; yanlış okunmuş olabilir.', true);
  else st('Ürün aranıyor…');
  const p = await getProduct(code);
  if (p) { st(''); showResult(p); return; }
  if (!/^\d{6,14}$/.test(code)) { st(''); openEntry({ code }); return; }
  st('Ürün veritabanında aranıyor…');
  const r = await offLookup(code);
  st('');
  if (r.p && hasData(r.p)) { putCache(r.p); showResult(r.p, 'Bilgiler Open Food Facts veritabanından geldi. Ambalajla karşılaştırıp yanlış ya da eksik bir şey görürsen "Bilgileri düzenle" ile düzeltebilirsin.'); }
  else if (r.p) openEntry(r.p, false, 'Ürün veritabanında bulundu ama içindekiler ve besin değerleri eksik. Ambalajdan bakarak eklersen analizi hemen yaparım.');
  else openEntry({ code }, false, r.reached ? 'Bu barkod Open Food Facts veritabanında yok. İçindekileri ve besin değerlerini ambalajdan bakarak girersen analizi yaparım; bu cihazda saklanır.' : 'Ürün veritabanına şu an ulaşılamadı (internet bağlantısını kontrol et). İstersen bilgileri ambalajdan bakarak girebilirsin.');
}
$('codeForm').addEventListener('submit', (e) => { e.preventDefault(); const v = $('code').value.trim(); if (v) lookup(v); else st('Önce barkod numarasını yaz.', true); });

// ---------- Barkod çözme ----------
async function loadImage(file) {
  if (window.createImageBitmap) { try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { } }
  return new Promise((res, rej) => { const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = URL.createObjectURL(file); });
}
function lumOf(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h).data, out = new Uint8ClampedArray(w * h);
  for (let i = 0, j = 0; i < d.length; i += 4, j++) out[j] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
  return out;
}
let detector = null;
try { if ('BarcodeDetector' in window) detector = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'itf', 'qr_code', 'data_matrix'] }); } catch (e) { detector = null; }
async function decodeSource(src, sw, sh) {
  if (detector) { try { const r = await detector.detect(src); if (r && r.length) return r[0].rawValue; } catch (e) { } }
  if (!window.ZXing) return null;
  const c = document.createElement('canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
  for (const max of [1400, 1000, 700, 480]) {
    const s = Math.min(1, max / Math.max(sw, sh)), w = Math.round(sw * s), h = Math.round(sh * s);
    for (const rot of [0, 90]) {
      c.width = rot ? h : w; c.height = rot ? w : h;
      ctx.save(); if (rot) { ctx.translate(h, 0); ctx.rotate(Math.PI / 2); } ctx.drawImage(src, 0, 0, w, h); ctx.restore();
      const t = KT.decodeLuma(ZXing, lumOf(ctx, c.width, c.height), c.width, c.height);
      if (t) return t;
    }
  }
  return null;
}
$('fBar').addEventListener('change', async (e) => {
  const f = e.target.files && e.target.files[0]; e.target.value = '';
  if (!f) return;
  st('Barkod okunuyor…');
  try {
    const img = await loadImage(f);
    const t = await decodeSource(img, img.width, img.height);
    if (t) lookup(t); else st('Bu fotoğrafta barkod bulunamadı. Daha yakından ve net çekmeyi dene ya da numarayı yaz.', true);
  } catch (err) { st('Fotoğraf açılamadı. Numarayı elle yazabilirsin.', true); }
});

// Canlı kamera (tarayıcı izin verirse)
let stream = null, liveTimer = null;
async function startLive() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { st('Bu görünümde canlı kamera kullanılamıyor. "Barkodun fotoğrafını çek" ile devam edebilirsin.', true); return; }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false });
  } catch (e) { st(e && e.name === 'NotAllowedError' ? 'Kamera izni verilmedi. Tarayıcının adres çubuğundaki kamera simgesinden izin verip tekrar dene, ya da "Fotoğrafla oku" ile devam et.' : 'Kamera açılamadı. "Fotoğrafla oku" ile telefonun kamerasını kullanabilir veya numarayı yazabilirsin.', true); return; }
  const v = $('vid'); v.srcObject = stream; v.hidden = false; $('fakeBars').hidden = true; $('bStop').hidden = false; $('vfMsg').textContent = 'Barkodu çerçeveye tut…';
  try { await v.play(); } catch (e) { }
  let busy = false;
  liveTimer = setInterval(async () => {
    if (busy || !v.videoWidth) return; busy = true;
    try { const t = await decodeLiveFrame(v); if (t) { if (navigator.vibrate) navigator.vibrate(80); lookup(t); } } finally { busy = false; }
  }, 350);
}
async function decodeLiveFrame(v) {
  if (detector) { try { const r = await detector.detect(v); if (r && r.length) return r[0].rawValue; } catch (e) { } }
  if (!window.ZXing) return null;
  const c = decodeLiveFrame.c || (decodeLiveFrame.c = document.createElement('canvas')), ctx = c.getContext('2d', { willReadFrequently: true });
  const s = Math.min(1, 900 / v.videoWidth); c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
  ctx.drawImage(v, 0, 0, c.width, c.height);
  return KT.decodeLuma(ZXing, lumOf(ctx, c.width, c.height), c.width, c.height);
}
function stopLive() {
  if (liveTimer) clearInterval(liveTimer); liveTimer = null;
  if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null;
  $('vid').hidden = true; $('fakeBars').hidden = false; $('bStop').hidden = true; $('vfMsg').textContent = 'Barkodu çerçeveye ortalayın, net ve yakın çekin.';
}
$('bLive').addEventListener('click', startLive);
$('bStop').addEventListener('click', stopLive);

// ---------- Ürün girişi ----------
const NF = [['kcal', 'Enerji (kcal)'], ['carbs', 'Karbonhidrat (g)'], ['sugar', 'Şeker (g)'], ['fat', 'Yağ (g)'], ['sat', 'Doymuş yağ (g)'], ['trans', 'Trans yağ (g)'], ['fiber', 'Lif (g)'], ['protein', 'Protein (g)'], ['salt', 'Tuz (g)'], ['chol', 'Kolesterol (mg)']];
$('nFields').innerHTML = NF.map(([k, l]) => `<label>${l}<input id="n_${k}" inputmode="decimal"></label>`).join('');
let photos = [];
let current0 = null;
function openEntry(p, editing, msg) {
  current0 = p; current = null; editLabels = p.labels || []; photos = []; $('thumbs').innerHTML = ''; $('rSt').textContent = ''; $('bRead').disabled = true;
  $('eTitle').textContent = editing ? 'Ürün bilgilerini düzenle' : 'Bu ürün henüz kayıtlı değil';
  $('eSub').textContent = editing ? 'Değişiklikleri kaydettiğinde analiz yeniden yapılır.' : 'Ambalajın içindekiler ve besin değerleri kısmının fotoğrafını çek; bilgileri senin için okuyayım. İstersen elle de girebilirsin.';
  fillForm(p);
  $('photoCard').hidden = !SAMPLE;
  if (!SAMPLE) $('eSub').textContent = editing ? 'Değişiklikleri kaydettiğinde analiz yeniden yapılır.' : 'İçindekiler listesini ve besin değerlerini ambalajdan bakarak gir; analizi hemen yapayım.';
  if (msg) $('eSub').textContent = msg;
  view('entry');
}
function fillForm(p) {
  $('pCode').value = p.code || ''; $('pName').value = p.name || ''; $('pBrand').value = p.brand || ''; $('pQty').value = p.qty === null || p.qty === undefined ? '' : p.qty;
  $('pLiquid').checked = !!p.liquid; $('pPet').checked = !!p.pet; $('pHalal').checked = (p.labels || []).some((x) => /helal|halal/i.test(x));
  $('pIng').value = p.ingredients || '';
  NF.forEach(([k]) => { const v = p.n && p.n[k]; $('n_' + k).value = v === null || v === undefined ? '' : v; });
}
function addPhotos(files) {
  for (const f of files) { if (photos.length >= 4) break; photos.push(f); const u = URL.createObjectURL(f); $('thumbs').insertAdjacentHTML('beforeend', `<img alt="Etiket fotoğrafı ${photos.length}" src="${u}">`); }
  $('bRead').disabled = !photos.length;
}
$('fLab').addEventListener('change', (e) => { addPhotos(e.target.files || []); e.target.value = ''; });
$('fLab2').addEventListener('change', (e) => { addPhotos(e.target.files || []); e.target.value = ''; });
async function shrink(file) {
  const img = await loadImage(file); const s = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85));
}
const PROMPT = `Fotoğraflar bir gıda (ya da evcil hayvan maması) ambalajına ait: ön yüz, içindekiler listesi ve besin değerleri tablosu olabilir.
Yalnızca fotoğrafta okuyabildiğin bilgileri yaz. Göremediğin ya da okuyamadığın değeri tahmin etme, null bırak.
Şu JSON nesnesini döndür, başka hiçbir şey yazma:
{"name": ürün adı, "brand": marka, "qty": net miktar sayı olarak (gram ya da ml), "liquid": içecek/sıvı ise true, "pet": evcil hayvan maması ise true,
"ingredients": içindekiler metni ambalajdaki dilde ve sırasıyla, "içerebilir" uyarısı dahil,
"labels": ambalajda görülen ibareler dizisi (ör. "helal", "vegan", "glutensiz", "organik"),
"barcode": görünüyorsa barkod numarası,
"n": 100 g ya da 100 ml başına {"kcal","carbs","sugar","fat","sat","trans","fiber","protein","salt","chol"} sayılar; tuz yoksa sodyum x 2,5; enerji yalnızca kJ ise 4,184'e böl; kolesterol mg.}`;
$('bRead').addEventListener('click', async () => {
  if (!SAMPLE || !photos.length) return;
  $('bRead').disabled = true; $('rSt').innerHTML = '<span class="spin"></span> Etiket okunuyor, bu biraz sürebilir…';
  try {
    const blobs = await Promise.all(photos.map(shrink));
    let v;
    if (typeof SAMPLE.json === 'function') v = await SAMPLE.json(PROMPT, { images: blobs });
    else { const r = await SAMPLE(PROMPT, { images: blobs }); const m = String(r.text || '').match(/\{[\s\S]*\}/); v = m ? JSON.parse(m[0]) : null; }
    if (!v || typeof v !== 'object') throw new Error('bos');
    const cur = readForm();
    const n = {}; NF.forEach(([k]) => { const x = v.n ? KT.num(v.n[k]) : null; n[k] = x !== null ? x : cur.n[k]; });
    if (Array.isArray(v.labels)) editLabels = v.labels.map(String);
    fillForm({ code: cur.code, name: v.name || cur.name, brand: v.brand || cur.brand, qty: KT.num(v.qty) !== null ? KT.num(v.qty) : cur.qty, liquid: !!v.liquid || cur.liquid, pet: !!v.pet || cur.pet, labels: Array.isArray(v.labels) ? v.labels.map(String) : cur.labels, ingredients: v.ingredients || cur.ingredients, n });
    let msg = 'Okundu. Değerleri ambalajla karşılaştırıp gerekirse düzelt, sonra kaydet.';
    const bc = v.barcode ? String(v.barcode).replace(/\D/g, '') : '';
    if (bc && cur.code && bc !== cur.code) msg += ' Not: fotoğraftaki barkod (' + bc + ') okutulan numarayla aynı değil.';
    $('rSt').textContent = msg;
  } catch (e) {
    $('rSt').textContent = e && e.code === 'not_granted' ? 'Etiket okuma izni verilmedi. Bilgileri elle girebilirsin.' : e && e.code === 'rate_limited' ? 'Şu an çok fazla istek var; biraz sonra tekrar dene ya da elle gir.' : 'Etiket okunamadı. Daha net bir fotoğraf dene ya da bilgileri elle gir.';
  } finally { $('bRead').disabled = !photos.length; }
});
function readForm() {
  const n = {}; NF.forEach(([k]) => { n[k] = KT.num($('n_' + k).value); });
  let labels = (current && current.labels) || [];
  labels = labels.filter((x) => !/helal|halal/i.test(x)); if ($('pHalal').checked) labels.push('helal');
  return { code: $('pCode').value, name: $('pName').value.trim(), brand: $('pBrand').value.trim(), qty: KT.num($('pQty').value), liquid: $('pLiquid').checked, pet: $('pPet').checked, labels, ingredients: $('pIng').value.trim(), n };
}
$('pForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const p = readForm(); p.labels = editLabels.filter((x) => !/helal|halal/i.test(x)).concat($('pHalal').checked ? ['helal'] : []);
  if (!p.name) { $('pName').focus(); return; }
  if (!p.code) p.code = 'x' + Date.now();
  if (current0 && current0.code === p.code) { ['addTags', 'allergenTags', 'traceTags', 'analysisTags'].forEach((k) => { if (current0[k]) p[k] = current0[k]; }); }
  p.savedAt = new Date().toISOString();
  const shared = await saveProduct(p);
  showResult(p, shared ? 'Kaydedildi; bu ürünü bir dahaki taramada diğer cihazlarında da hemen görürsün.' : 'Bu cihaza kaydedildi.');
});
$('bCancel').addEventListener('click', () => view('home'));

// ---------- Sonuç ----------
const S = { y: ['Uygun', 'y'], m: ['Belirsiz', 'm'], n: ['Uygun değil', 'n'], x: ['Uygun değil', 'n'] };
function fitBox(title, s, text, word) { const k = S[s] || S.m; return `<div class="${k[1]}"><b>${esc(title)}: ${esc(word || k[0])}</b><span class="small muted">${esc(text)}</span></div>`; }
function bar(pct, color) { const w = Math.max(2, Math.min(100, pct)); return `<div class="track"><i style="width:${w}%;background:${color}"></i></div>`; }
const pctColor = (p) => p >= 50 ? '#d62828' : p >= 25 ? '#f2b705' : '#1a9a4b';

function showResult(p, note) {
  current = p; editLabels = p.labels || [];
  const r = KT.analyze(p, prof);
  addHist(p, r.score);
  const v = r.verdict, unit = p.liquid ? 'ml' : 'g';
  const anyProf = Object.keys(prof.cond).length > 0;
  $('vband').style.background = v.c;
  $('vband').innerHTML = `<div class="wrap">
    <div class="score">${r.score}<small>/100</small></div>
    <div>
      <p class="pname">${esc(p.name)}${p.brand ? ' · ' + esc(p.brand) : ''}${r.qty ? ' · ' + F(r.qty) + ' ' + unit : ''}</p>
      <h2>${esc(v.t)}</h2>
      <div class="scale" aria-hidden="true"><b style="left:${r.score}%"></b></div>
      <div class="scalel"><span>Tüketme</span><span>Zorda kalırsan</span><span>Ara sıra</span><span>Ölçülü</span><span>Rahatça</span></div>
      <p class="sub">${anyProf && r.general !== r.score ? 'Genel puan ' + r.general + '; sağlık profiline göre ' + r.score + '. ' : ''}${r.maxPacks !== null ? 'Günde en fazla ' + packText(r.maxPacks) + ' (' + esc(r.limiter) + ' sınırına göre).' : ''}</p>
      <div class="acts"><button class="pri" id="bAgain">Yeni ürün tara</button><button id="bEdit">Bilgileri düzenle</button></div>
    </div></div>`;
  $('bAgain').addEventListener('click', () => { current = null; view('home'); });
  $('bEdit').addEventListener('click', () => openEntry(p, true));

  let h = '';
  if (note) h += `<p class="status" style="margin-top:20px">${esc(note)}</p>`;
  // Kişisel uyarılar
  h += `<section class="sec" style="padding-top:8px"><h2>Senin için uyarılar</h2>`;
  if (r.warn.length) h += `<ul class="warn" style="margin-top:12px">${r.warn.sort((a, b) => b.l - a.l).map((w) => `<li class="l${w.l}">${esc(w.t)}</li>`).join('')}</ul>`;
  else h += `<p class="muted" style="margin-top:8px">${anyProf ? 'Seçtiğin sağlık durumları için özel bir uyarı yok.' : 'Sağlık profilini doldurursan (ana ekranda) uyarılar sana göre ayarlanır.'}</p>`;
  h += `</section>`;

  // Katkılar
  h += `<section class="sec" style="padding-top:0"><h2>Katkı maddeleri (${r.adds.length})</h2><p class="muted">Zarar değeri 0 (güvenli) ile 10 (yüksek risk) arasındadır. ADI: ömür boyu her gün alınsa bile güvenli kabul edilen miktar.</p>`;
  if (!r.adds.length) h += `<p>${p.ingredients ? 'İçindekiler listesinde E kodlu ya da bilinen bir katkı maddesi bulunmadı.' : 'İçindekiler listesi girilmediği için katkılar bilinmiyor.'}</p>`;
  else h += `<div class="adds">${r.adds.sort((a, b) => (b.harm === null ? 4 : b.harm) - (a.harm === null ? 4 : a.harm)).map(addHtml).join('')}</div>`;
  h += `</section>`;

  // Uygunluk
  h += `<section class="sec" style="padding-top:0"><h2>Kimler tüketebilir?</h2><p class="muted">Helal ve vegan durumu içindekiler listesine göre çıkarılır; kesin bilgi için sertifikaya bakın.</p><div class="fit">
    ${fitBox('İnsan tüketimi', r.human.s, r.human.d)}
    ${fitBox('Kedi / köpek', r.animalFit.s, r.animalFit.d, r.animalFit.s === 'm' ? 'Önerilmez' : null)}
    ${fitBox('Vegan', r.vegan, r.vegan === 'y' ? 'Hayvansal içerik görülmedi.' : (r.vegan === 'n' ? 'Hayvansal: ' : 'Kaynağı belirsiz: ') + r.vegNote.join(', '))}
    ${fitBox('Vejetaryen', r.vegetarian, r.vegetarian === 'y' ? 'Et, balık ve jelatin görülmedi.' : (r.vegetarian === 'n' ? 'İçerir: ' : 'Kaynağı belirsiz: ') + r.vtNote.join(', '))}
    ${fitBox('Helal', r.halal.s === 'x' ? 'n' : r.halal.s, r.halal.d, r.halal.t)}
    ${fitBox('Glutensiz', r.gluten.s, r.gluten.d)}
    ${fitBox('Laktozsuz', r.lactose.s, r.lactose.d)}
    ${fitBox('Palm yağsız', r.palm.s, r.palm.d)}
  </div>${r.allergens.length ? `<p style="margin-top:12px"><b>Alerjenler:</b> ${r.allergens.map((a) => esc(a.n) + ' <span class="muted">(' + esc(a.t.toLocaleLowerCase('tr')) + ')</span>').join(', ')}</p>` : ''}</section>`;

  // Besin ve günlük sınır
  h += `<section class="sec grid2" style="padding-top:0">`;
  h += `<div class="card"><h2>Günlük en fazla</h2>`;
  if (r.maxPacks !== null) {
    h += `<p class="big" style="margin-top:12px">${packText(r.maxPacks)}</p><p class="muted small" style="margin-top:6px">Bir yetişkin için, gün içinde başka hiçbir şey yemediği varsayımıyla; sınırı belirleyen: ${esc(r.limiter)}.</p>`;
    h += `<div class="rows">${r.ratios.map((x) => `<div class="row"><span>${esc(cap(x.n))}</span>${bar(x.pct, pctColor(x.pct))}<span class="v">%${F(x.pct, 0)}</span></div>`).join('')}</div>`;
    h += `<p class="small muted" style="margin-top:10px">1 paketin günlük sınıra oranı. Sınırlar: şeker ${r.lim.sugar} g, tuz ${F(r.lim.salt)} g, doymuş yağ ${r.lim.sat} g, trans yağ ${F(r.lim.trans)} g, enerji ${r.lim.kcal} kcal${anyProf ? ' (profiline göre ayarlandı)' : ''}.</p>`;
  } else h += `<p class="muted" style="margin-top:10px">${r.qty ? 'Besin değerleri girilmediği için hesaplanamadı.' : 'Paket miktarı ve besin değerleri girilirse hesaplanır.'}</p>`;
  const adiAdds = r.adds.filter((a) => a.adi && a.harm >= 3);
  if (adiAdds.length) h += `<p class="small" style="margin-top:12px"><b>Katkı sınırları:</b> ${adiAdds.map((a) => esc(a.code) + ' için günde ' + F(a.adi.day, 0) + ' mg').join(', ')} (${F(KT.num(prof.weight) || 70, 0)} kg için). Ambalajlar katkı miktarını yazmadığı için paket sayısına çevrilemez.</p>`;
  h += `</div>`;
  h += `<div class="card"><h2>Besin değerleri</h2>`;
  if (r.hasNut) {
    h += `<table style="margin-top:10px"><thead><tr><th></th><th class="n">100 ${unit}</th><th class="n">1 paket${r.qty ? ' (' + F(r.qty) + ' ' + unit + ')' : ''}</th></tr></thead><tbody>`;
    NF.forEach(([k, l]) => { if (r.N[k] === null) return; h += `<tr><td>${esc(l)}</td><td class="n">${F(r.N[k])}</td><td class="n">${r.pack(k) === null ? '–' : F(r.pack(k))}</td></tr>`; });
    h += `</tbody></table>`;
  } else h += `<p class="muted" style="margin-top:10px">Besin değerleri girilmedi.</p>`;
  h += `</div></section>`;

  // Kan şekeri ve kolesterol
  h += `<section class="sec grid2" style="padding-top:0">`;
  h += `<div class="card"><h2>Kan şekerine etkisi</h2>`;
  if (r.bs) {
    h += `<p class="big" style="margin-top:12px">+${r.bs.lo}–${r.bs.hi} mg/dL</p><p class="muted small" style="margin-top:6px">Sağlıklı bir yetişkinde 1 paketten sonra 30–60 dakikada beklenen geçici yükselme, tahmini.</p>
    <div class="rows"><div class="row"><span>Glisemik yük</span>${bar(r.bs.gl / 40 * 100, r.bs.gl < 10 ? '#1a9a4b' : r.bs.gl < 20 ? '#f2b705' : '#d62828')}<span class="v">${F(r.bs.gl, 0)}</span></div></div>
    <p class="small" style="margin-top:10px">${F(r.bs.carbs, 0)} g karbonhidrat, tahmini glisemik indeks ${r.bs.gi}. Glisemik yük: <b>${esc(r.bs.lvl)}</b> (10 altı düşük, 20 üstü yüksek).</p>
    <p class="small" style="margin-top:6px">İlaç ya da insülin kullanmayan bir diyabet hastasında yükselme kabaca ${r.bs.dLo > 150 ? '150 mg/dL\'nin üzerinde' : '+' + r.bs.dLo + '–' + r.bs.dHi + ' mg/dL'} olabilir.</p>`;
  } else h += `<p class="muted" style="margin-top:10px">Karbonhidrat ve paket miktarı girilirse hesaplanır.</p>`;
  h += `</div><div class="card"><h2>Kolesterole etkisi</h2>`;
  if (r.ch) {
    h += `<p class="big" style="margin-top:12px">${F(r.ch.sat)} g doymuş yağ</p><p class="muted small" style="margin-top:6px">1 pakette; günlük sınırın %${F(r.ch.satPct, 0)}'i.</p>
    <div class="rows"><div class="row"><span>Doymuş yağ</span>${bar(r.ch.satPct, pctColor(r.ch.satPct))}<span class="v">%${F(r.ch.satPct, 0)}</span></div></div>
    <p class="small" style="margin-top:10px">Tek paket kan kolesterolünü hemen değiştirmez. Her gün 1 paket yenirse LDL ("kötü") kolesterolün yaklaşık <b>+${F(r.ch.ldl)} mg/dL</b> artması beklenir (doymuş ve trans yağın karbonhidrat yerine alınmasına göre tahmin).</p>
    ${r.ch.hydro ? '<p class="small" style="margin-top:6px"><b>Hidrojenize yağ içeriyor:</b> trans yağ LDL\'yi en çok artıran yağdır.</p>' : ''}
    ${r.ch.chol !== null ? `<p class="small" style="margin-top:6px">Besinsel kolesterol: ${F(r.ch.chol, 0)} mg (etkisi doymuş yağdan azdır).</p>` : ''}`;
  } else h += `<p class="muted" style="margin-top:10px">Doymuş yağ ve paket miktarı girilirse hesaplanır.</p>`;
  h += `</div></section>`;

  // Puanın gerekçesi
  h += `<section class="sec" style="padding-top:0"><h2>Puan nasıl hesaplandı</h2><p class="muted">100 puandan başlanır; aşağıdakiler düşülür.${r.plus.length ? ' Artı: ' + esc(r.plus.join(', ')) + '.' : ''}</p>`;
  h += r.minus.length ? `<ul class="minus">${r.minus.map((m) => `<li><span>${esc(m.t)}</span><b>−${m.v}</b></li>`).join('')}</ul>` : `<p>Puanı düşüren bir şey bulunmadı.</p>`;
  if (anyProf && r.general !== r.score) h += `<p class="small" style="margin-top:8px">Sağlık profilindeki uyarılar nedeniyle puan ${r.score}'e indirildi.</p>`;
  if (p.ingredients) h += `<details style="margin-top:14px"><summary>İçindekiler</summary><p class="small" style="margin-top:8px">${esc(p.ingredients)}</p></details>`;
  h += `<p class="disc">Bu bilgiler ambalajdaki içindekiler ve besin değerlerinden yapılan genel tahminlerdir, tıbbi tavsiye değildir. Kan şekeri ve kolesterol etkisi kişiden kişiye çok değişir. Bir sağlık sorunun varsa doktoruna ya da diyetisyenine danış. Katkı değerlendirmeleri EFSA ve IARC değerlendirmeleri esas alınarak özetlenmiştir.</p></section>`;
  $('resBody').innerHTML = h;
  view('res');
}
function addHtml(a) {
  const hv = a.harm, col = KT.harmColor(hv);
  const seg = Array.from({ length: 10 }, (_, i) => `<i style="${hv !== null && i < Math.max(1, hv) ? 'background:' + col : ''}"></i>`).join('');
  const adi = a.adi ? `ADI ${F(a.adi.per, 2)} mg/kg · ${F(KT.num(prof.weight) || 70, 0)} kg için günde en fazla ${F(a.adi.day, 0)} mg` : (a.known ? (hv <= 1 ? 'ADI gerekmiyor, güvenli kabul edilir' : 'ADI belirlenmemiş') : '');
  const tags = [];
  a.avoid.forEach((k) => tags.push(`<span class="tag ${a.mine.includes(k) ? 'bad' : ''}">${esc(KT.COND[k] || k)} kaçınmalı</span>`));
  tags.push(`<span class="tag ${a.vegan === 'n' ? 'bad' : a.vegan === 'm' ? 'mid' : 'ok'}">${a.vegan === 'n' ? 'Vegan değil' : a.vegan === 'm' ? 'Vegan: belirsiz' : 'Vegan'}</span>`);
  tags.push(`<span class="tag ${a.halal === 'x' ? 'bad' : a.halal === 's' ? 'mid' : 'ok'}">${a.halal === 'x' ? 'Haram' : a.halal === 's' ? 'Helal: şüpheli' : 'Helal'}</span>`);
  return `<div class="add"><div class="code" style="background:${col}">${esc(a.code)}</div><div>
    <h3>${esc(a.name)}</h3><p class="small muted">${esc(a.fn)}</p>
    <div class="hbar" aria-hidden="true">${seg}</div>
    <p class="small"><b style="color:${col}">${hv === null ? '?' : hv}/10 · ${esc(KT.harmLabel(hv))}</b>${adi ? ' · ' + esc(adi) : ''}</p>
    ${a.note ? `<p class="small" style="margin-top:4px">${esc(a.note)}</p>` : ''}
    <div class="tags">${tags.join('')}</div></div></div>`;
}
function packText(m) {
  if (m >= 10) return '10 paketten fazla';
  if (m >= 1) return F(Math.floor(m * 2) / 2) + ' paket';
  if (m >= 0.5) return 'yarım paket';
  const pct = Math.round(m * 100);
  return pct >= 5 ? 'paketin %' + pct + ' kadarı' : 'birkaç lokma';
}
function cap(s) { return s.charAt(0).toLocaleUpperCase('tr') + s.slice(1); }
}
