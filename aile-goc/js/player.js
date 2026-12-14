// Harita oynatıcı: video verisini (story, places, routes, branches, context) bir <canvas> üzerinde
// canlandırır, satırları tarayıcının Türkçe sesiyle okur ve isterseniz ekranı video olarak kaydeder.
(function () {
  const D2R = Math.PI / 180;
  const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * D2R / 2)) / D2R;
  const P = ([lon, lat]) => [lon, merc(lat)];
  const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const lineDur = (s) => Math.max(2.8, s.length / 14 + 0.7);
  const CARD = 2.6, TAIL = 0.9, CAMT = 1.8;

  const COL = {
    sea: "#0b1522", land: "#26384a", land2: "#243444", border: "rgba(150,170,190,0.22)", coast: "rgba(170,195,220,0.35)",
    text: "#eef2f6", dim: "rgba(220,230,240,0.55)", faint: "rgba(220,230,240,0.32)", panel: "rgba(8,14,22,0.72)", accent: "#e9a25a"
  };
  const SERIF = 'Georgia, "Times New Roman", serif', SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

  let WORLD = null;
  async function loadWorld(url) {
    if (WORLD) return WORLD;
    const topo = await (await fetch(url)).json();
    const obj = topo.objects.countries;
    const borders = new Path2D(), coast = new Path2D();
    const addRing = (path, ring) => {
      let prev = null;
      ring.forEach((pt, i) => {
        const [x, y] = P(pt);
        // tarih çizgisini aşan kenarları atla
        if (i === 0 || (prev && Math.abs(x - prev[0]) > 180)) path.moveTo(x, y); else path.lineTo(x, y);
        prev = [x, y];
      });
    };
    const fc = window.topojson.feature(topo, obj);
    // tarih çizgisini kesen halkalar (Antarktika, Çukotka) çizimi bozar; atlanır
    const okRing = (ring) => ring.every((pt, i) => i === 0 || Math.abs(pt[0] - ring[i - 1][0]) < 180);
    const feats = fc.features.map((f) => {
      const g = f.geometry; if (!g || f.id === "010") return null;
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      let w = 999, s = 999, e = -999, n = -999;
      const path = new Path2D();
      polys.forEach((poly) => {
        if (!okRing(poly[0])) return;
        poly.forEach((ring) => {
          if (!okRing(ring)) return;
          ring.forEach(([lon, lat]) => { w = Math.min(w, lon); e = Math.max(e, lon); s = Math.min(s, lat); n = Math.max(n, lat); });
          addRing(path, ring); path.closePath();
        });
      });
      if (w > e) return null;
      return { id: +f.id, name: f.properties && f.properties.name, path, bb: [w, s, e, n] };
    }).filter(Boolean);
    const mb = window.topojson.mesh(topo, obj, (a, b) => a !== b);
    mb.coordinates.forEach((l) => addRing(borders, l));
    const mc = window.topojson.mesh(topo, obj, (a, b) => a === b);
    mc.coordinates.forEach((l) => addRing(coast, l));
    WORLD = { borders, coast, feats };
    return WORLD;
  }
  // Bir noktanın hangi ülkede olduğunu bulur (ISO sayısal kod); sesli anlatımdaki "bugün X sınırları içinde" için.
  function countryAt(c) {
    if (!WORLD) return null;
    const cv = countryAt.cv || (countryAt.cv = document.createElement("canvas").getContext("2d"));
    // kıyıdaki yerler haritanın kaba sınırında denizde kalabilir: yakın noktalar da denenir
    const offs = [[0, 0]];
    [0.04, 0.1, 0.2].forEach((r) => { for (let a = 0; a < 8; a++) offs.push([r * Math.cos(a * Math.PI / 4), r * Math.sin(a * Math.PI / 4)]); });
    for (const [dx, dy] of offs) {
      const q = [c[0] + dx, c[1] + dy], [x, y] = P(q);
      for (const f of WORLD.feats) {
        const b = f.bb;
        if (q[0] < b[0] || q[0] > b[2] || q[1] < b[1] || q[1] > b[3]) continue;
        if (cv.isPointInPath(f.path, x, y, "evenodd")) return { id: f.id, name: f.name };
      }
    }
    return null;
  }

  function wrap(ctx, text, maxW) {
    const words = String(text).split(/\s+/), out = [];
    let line = "";
    words.forEach((w) => {
      const t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    });
    if (line) out.push(line);
    return out;
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }

  class Player {
    constructor(canvas, opts = {}) {
      this.cv = canvas; this.ctx = canvas.getContext("2d");
      this.opts = Object.assign({ speak: true, rate: 1, voice: null, onScene: null, onLine: null, onEnd: null, onState: null }, opts);
      this.data = null; this.playing = false; this.raf = 0; this.cues = null;
      this.state = { si: 0, phase: "idle", li: -1, t0: 0, sceneT0: 0, speaking: false, spoken: false };
      this.cam = null;
    }
    load(data) {
      this.stop();
      this.data = data;
      const S = data.story;
      // her sahnenin planlanan süresi ve satır başlangıçları
      this.plan = S.map((sc) => {
        const card = sc.card ? CARD : 0;
        const lines = (sc.say || []).map(lineDur);
        const total = sc.credits ? (sc.dur || 8) : card + lines.reduce((a, b) => a + b, 0) + TAIL + (lines.length ? 0 : 2.5);
        return { card, lines, total };
      });
      // yerlerin ilk göründüğü sahne
      this.firstSeen = {};
      S.forEach((sc, i) => (sc.places || []).concat(sc.focus || []).forEach((k) => { if (!(k in this.firstSeen)) this.firstSeen[k] = i; }));
      this.routeScene = {};
      S.forEach((sc, i) => (sc.routes || []).forEach(([id]) => { if (!(id in this.routeScene)) this.routeScene[id] = i; }));
      this.routes = {};
      (data.routes || []).forEach((r) => { this.routes[r.id] = r; });
      this.state = { si: 0, phase: "idle", li: -1, t0: performance.now(), sceneT0: performance.now() };
      this.cam = this.camOf(0);
      this.camFrom = this.cam; this.camTo = this.cam; this.camT0 = 0;
      this.preview(0);
    }
    color(b) {
      if (!b) return COL.accent;
      if (b[0] === "#") return b;
      const br = this.data.branches && this.data.branches[b];
      return br ? br.color : COL.accent;
    }
    camOf(i) {
      const S = this.data.story;
      let sc = S[i];
      while (sc && !sc.cam && i > 0) sc = S[--i];
      const c = (sc && sc.cam) || [20, 35, 45, 43];
      const [x0, y0] = P([c[0], c[1]]), [x1, y1] = P([c[2], c[3]]);
      return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: Math.max(0.5, x1 - x0), h: Math.max(0.3, y1 - y0) };
    }
    view(now) {
      const t = this.camT0 ? ease((now - this.camT0) / 1000 / CAMT) : 1;
      const a = this.camFrom, b = this.camTo || this.cam;
      if (!a || !b) return this.cam;
      const lw = Math.exp(Math.log(a.w) + (Math.log(b.w) - Math.log(a.w)) * t);
      const lh = Math.exp(Math.log(a.h) + (Math.log(b.h) - Math.log(a.h)) * t);
      return { cx: a.cx + (b.cx - a.cx) * t, cy: a.cy + (b.cy - a.cy) * t, w: lw, h: lh };
    }
    // ---------- oynatma ----------
    play() {
      if (!this.data) return;
      if (this.state.phase === "end") this.goto(0, false);
      this.playing = true;
      if (this.state.phase === "idle") this.enterScene(this.state.si);
      else if (this.paused) { const d = performance.now() - this.paused; this.state.t0 += d; this.state.sceneT0 += d; if (this.camT0) this.camT0 += d; this.paused = 0; if (window.speechSynthesis) speechSynthesis.resume(); }
      this.loop();
      this.emitState();
    }
    pause() {
      if (!this.playing) return;
      this.playing = false; this.paused = performance.now();
      if (window.speechSynthesis) speechSynthesis.pause();
      cancelAnimationFrame(this.raf);
      this.emitState();
    }
    stop() {
      this.playing = false; this.paused = 0;
      cancelAnimationFrame(this.raf);
      if (window.speechSynthesis) speechSynthesis.cancel();
      if (this.state) this.state.phase = "idle";
      this.emitState();
    }
    goto(i, autoplay = this.playing) {
      if (window.speechSynthesis) speechSynthesis.cancel();
      this.paused = 0;
      this.state.si = Math.max(0, Math.min(this.data.story.length - 1, i));
      this.state.phase = "idle";
      this.camFrom = this.view(performance.now()); this.camTo = this.camOf(this.state.si); this.camT0 = performance.now();
      if (autoplay) { this.playing = true; this.enterScene(this.state.si); this.loop(); }
      else { this.playing = false; this.preview(this.state.si); }
      this.emitState();
    }
    preview(i) {
      // duraklatılmış önizleme: sahnenin tamamlanmış hâli
      const now = performance.now();
      this.state.sceneT0 = now - this.plan[i].total * 1000;
      this.state.li = (this.data.story[i].say || []).length - 1;
      this.state.phase = "preview";
      const tick = () => { this.draw(performance.now()); if (this.camT0 && performance.now() - this.camT0 < CAMT * 1000 + 50 && !this.playing) requestAnimationFrame(tick); };
      tick();
      this.opts.onScene && this.opts.onScene(i);
    }
    emitState() { this.opts.onState && this.opts.onState({ playing: this.playing, si: this.state.si, phase: this.state.phase }); }
    enterScene(i) {
      const now = performance.now(), sc = this.data.story[i];
      this.state.si = i; this.state.sceneT0 = now; this.state.li = -1;
      this.camFrom = this.view(now); this.camTo = this.camOf(i); this.camT0 = now;
      this.opts.onScene && this.opts.onScene(i);
      if (this.cues) this.cues.scene(i, sc);
      if (this.plan[i].card) { this.state.phase = "card"; this.state.t0 = now; }
      else this.nextLine();
    }
    nextLine() {
      const st = this.state, sc = this.data.story[st.si], now = performance.now();
      st.li++;
      if (st.li >= (sc.say || []).length) {
        st.phase = "tail"; st.t0 = now;
        return;
      }
      st.phase = "line"; st.t0 = now; st.spoken = false;
      const text = sc.say[st.li];
      this.opts.onLine && this.opts.onLine(st.si, st.li, text);
      if (this.cues) this.cues.line(text);
      if (this.opts.speak && window.speechSynthesis) {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "tr-TR"; u.rate = this.opts.rate || 1;
        if (this.opts.voice) u.voice = this.opts.voice;
        st.speaking = true;
        const done = () => { if (st.utt === u) st.speaking = false; };
        u.onend = done; u.onerror = done;
        st.utt = u;
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
        // bazı tarayıcılar onend göndermez: güvenlik için üst sınır
        st.speakLimit = now + (lineDur(text) * 2.2 + 3) * 1000;
      } else st.speaking = false;
    }
    loop() {
      const step = () => {
        if (!this.playing) return;
        const now = performance.now(), st = this.state, pl = this.plan[st.si];
        const el = (now - st.t0) / 1000;
        if (st.phase === "card" && el >= pl.card) this.nextLine();
        else if (st.phase === "line") {
          const need = pl.lines[st.li] / (this.opts.speak ? Math.max(0.6, this.opts.rate || 1) : 1);
          if (st.speaking && now > st.speakLimit) st.speaking = false;
          if (el >= need && !st.speaking) this.nextLine();
        } else if (st.phase === "tail") {
          const sc = this.data.story[st.si];
          const tl = sc.credits ? sc.dur || 8 : (sc.say || []).length ? TAIL : 2.5;
          if (el >= tl) {
            if (st.si + 1 < this.data.story.length) this.enterScene(st.si + 1);
            else { st.phase = "end"; this.playing = false; this.draw(now); this.emitState(); this.opts.onEnd && this.opts.onEnd(); return; }
          }
        }
        this.draw(now);
        this.raf = requestAnimationFrame(step);
      };
      cancelAnimationFrame(this.raf);
      this.raf = requestAnimationFrame(step);
    }
    sceneProgress(now) {
      const st = this.state, pl = this.plan[st.si];
      if (st.phase === "preview" || st.phase === "end") return 1;
      return Math.min(1, (now - st.sceneT0) / 1000 / pl.total);
    }

    // ---------- çizim ----------
    draw(now) {
      if (!this.data) return;
      const ctx = this.ctx, W = this.cv.width, H = this.cv.height, S = this.data.story, st = this.state;
      const sc = S[st.si] || {};
      const k = Math.min(W, H) / 720; // yazı ölçeği
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = COL.sea; ctx.fillRect(0, 0, W, H);
      if (sc.credits) { this.drawCredits(ctx, W, H, k, now); return; }

      const v = this.view(now);
      const pad = 1.08, sx = W / (v.w * pad), sy = H / (v.h * pad), s = Math.min(sx, sy);
      const tx = W / 2 - v.cx * s, ty = H / 2 + v.cy * s;
      const toS = (c) => { const [x, y] = P(c); return [tx + x * s, ty - y * s]; };
      this.toS = toS;

      // kara: görünüm değişmedikçe önceden çizilmiş katman kullanılır
      if (WORLD) {
        const key = [v.cx, v.cy, v.w, v.h].map((x) => x.toFixed(5)).join(",") + W + "x" + H;
        if (!this.base || this.base.width !== W || this.base.height !== H) { this.base = document.createElement("canvas"); this.base.width = W; this.base.height = H; this.baseKey = null; }
        if (this.baseKey !== key) {
          const b = this.base.getContext("2d");
          b.setTransform(1, 0, 0, 1, 0, 0);
          b.fillStyle = COL.sea; b.fillRect(0, 0, W, H);
          b.setTransform(s, 0, 0, -s, tx, ty);
          b.fillStyle = COL.land;
          const vw = W / s / 2, vh = H / s / 2, lonA = v.cx - vw - 2, lonB = v.cx + vw + 2;
          WORLD.feats.forEach((f) => {
            const bb = f.bb;
            if (bb[2] < lonA || bb[0] > lonB) return;
            if (merc(bb[3]) < v.cy - vh - 2 || merc(bb[1]) > v.cy + vh + 2) return;
            b.fill(f.path, "evenodd");
          });
          b.lineJoin = "round";
          b.strokeStyle = COL.border; b.lineWidth = 1 / s; b.stroke(WORLD.borders);
          b.strokeStyle = COL.coast; b.lineWidth = 1.1 / s; b.stroke(WORLD.coast);
          this.baseKey = key;
        }
        ctx.drawImage(this.base, 0, 0);
      }
      const prog = this.sceneProgress(now);
      const ctxData = this.data.context || {};
      // denizler
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      (ctxData.seas || []).forEach((se) => {
        const [x, y] = toS(se.c);
        if (x < -100 || x > W + 100 || y < -50 || y > H + 50) return;
        ctx.font = `italic ${Math.round((se.minor ? 13 : 16) * k)}px ${SERIF}`;
        ctx.fillStyle = "rgba(140,175,210,0.42)";
        ctx.fillText(se.n, x, y);
      });
      // bağlam şehirleri
      (ctxData.labels || []).forEach((lb) => {
        if (lb.hideIn && lb.hideIn.includes(sc.id)) return;
        const [x, y] = toS(lb.c);
        if (x < 0 || x > W || y < 0 || y > H) return;
        ctx.fillStyle = COL.faint; ctx.beginPath(); ctx.arc(x, y, 2.2 * k, 0, 7); ctx.fill();
        ctx.font = `${Math.round(12 * k)}px ${SANS}`; ctx.textAlign = lb.anchor === "end" ? "right" : lb.anchor === "middle" ? "center" : "left";
        ctx.fillText(lb.n, x + (lb.dx || 8) * k * 0.7, y + (lb.dy || 0) * k * 0.7);
      });

      // yollar
      Object.values(this.routes).forEach((r) => {
        const ri = this.routeScene[r.id];
        if (ri === undefined || ri > st.si) return;
        let f = 1;
        if (ri === st.si) {
          const spec = (sc.routes || []).find((x) => x[0] === r.id) || [r.id, 0, 1];
          f = ease((prog - spec[1]) / Math.max(0.05, spec[2] - spec[1]));
          if (f <= 0) return;
        }
        this.drawRoute(ctx, r, f, ri === st.si || sc.all, k, toS);
      });

      // yerler
      const focus = new Set(sc.focus || []);
      Object.entries(this.data.places || {}).forEach(([key, pl]) => {
        const fi = this.firstSeen[key];
        if (fi === undefined || fi > st.si) return;
        let a = 1;
        if (fi === st.si && (sc.places || []).includes(key)) a = ease((now - st.sceneT0) / 1000 / 1.2 - 0.3);
        if (st.phase === "preview" || st.phase === "end") a = 1;
        const on = focus.has(key) || sc.all;
        const [x, y] = toS(pl.c);
        const col = this.color(pl.b);
        ctx.globalAlpha = a * (on ? 1 : 0.5);
        if (on) {
          const pulse = 1 + 0.25 * Math.sin(now / 380);
          ctx.fillStyle = col; ctx.globalAlpha = a * 0.22;
          ctx.beginPath(); ctx.arc(x, y, 11 * k * pulse, 0, 7); ctx.fill();
          ctx.globalAlpha = a;
        }
        ctx.fillStyle = col; ctx.strokeStyle = "#0b1420"; ctx.lineWidth = 2 * k;
        ctx.beginPath(); ctx.arc(x, y, (on ? 6 : 4) * k, 0, 7); ctx.fill(); ctx.stroke();
        ctx.font = `${on ? "600 " : ""}${Math.round((on ? 17 : 13) * k)}px ${SANS}`;
        ctx.textAlign = pl.anchor === "end" ? "right" : pl.anchor === "middle" ? "center" : "left";
        ctx.textBaseline = "middle";
        const lx = x + (pl.dx || 12) * k, ly = y + (pl.dy || 0) * k;
        ctx.lineWidth = 4 * k; ctx.strokeStyle = "rgba(8,14,22,0.85)"; ctx.strokeText(pl.n, lx, ly);
        ctx.fillStyle = on ? COL.text : COL.dim; ctx.fillText(pl.n, lx, ly);
        ctx.globalAlpha = 1;
      });

      this.drawOverlay(ctx, W, H, k, now, sc);
    }

    routePts(r, toS) {
      const pts = r.pts.map(toS);
      if (pts.length === 2 && r.bend) {
        const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const cx = mx - dy * r.bend, cy = my + dx * r.bend, out = [];
        for (let i = 0; i <= 40; i++) {
          const t = i / 40, u = 1 - t;
          out.push([u * u * a[0] + 2 * u * t * cx + t * t * b[0], u * u * a[1] + 2 * u * t * cy + t * t * b[1]]);
        }
        return out;
      }
      return pts;
    }
    drawRoute(ctx, r, f, bright, k, toS) {
      const pts = this.routePts(r, toS);
      let len = 0; const seg = [];
      for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); len += d; }
      const want = len * f;
      ctx.save();
      ctx.strokeStyle = this.color(r.b); ctx.globalAlpha = bright ? 0.95 : 0.45;
      ctx.lineWidth = (bright ? 3 : 2) * k; ctx.lineCap = "round";
      if (r.dotted !== false) ctx.setLineDash([2 * k, 7 * k]);
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      let acc = 0, head = pts[0];
      for (let i = 1; i < pts.length; i++) {
        if (acc + seg[i - 1] >= want) {
          const t = (want - acc) / (seg[i - 1] || 1);
          head = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
          ctx.lineTo(head[0], head[1]);
          break;
        }
        acc += seg[i - 1]; head = pts[i]; ctx.lineTo(head[0], head[1]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      if (f < 1 && bright) {
        ctx.globalAlpha = 1; ctx.fillStyle = "#fff";
        if (r.boat) {
          ctx.font = `${Math.round(18 * k)}px ${SANS}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText("⛴", head[0], head[1] - 2 * k);
        } else { ctx.beginPath(); ctx.arc(head[0], head[1], 4 * k, 0, 7); ctx.fill(); }
      }
      ctx.restore();
    }

    drawOverlay(ctx, W, H, k, now, sc) {
      const st = this.state, M = 28 * k;
      const fadeIn = st.phase === "preview" || st.phase === "end" ? 1 : ease((now - st.sceneT0) / 600);
      // başlık
      ctx.globalAlpha = fadeIn;
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = this.color(sc.b === "all" ? null : sc.b);
      ctx.font = `600 ${Math.round(13 * k)}px ${SANS}`;
      ctx.fillText(String(sc.part || "").toLocaleUpperCase("tr"), M, M + 10 * k);
      ctx.fillStyle = COL.text; ctx.font = `${Math.round(34 * k)}px ${SERIF}`;
      ctx.lineWidth = 5 * k; ctx.strokeStyle = "rgba(8,14,22,0.7)";
      ctx.strokeText(sc.years || "", M, M + 48 * k); ctx.fillText(sc.years || "", M, M + 48 * k);
      if (sc.title) {
        ctx.font = `italic ${Math.round(19 * k)}px ${SERIF}`; ctx.fillStyle = COL.dim;
        ctx.strokeText(sc.title, M, M + 76 * k); ctx.fillText(sc.title, M, M + 76 * k);
      }
      ctx.globalAlpha = 1;

      // olgular paneli (sağ üst)
      const facts = (sc.facts || []);
      const vert = H > W;
      if (facts.length) {
        const pw = (vert ? W - 2 * M : 300 * k), px = vert ? M : W - pw - M, py = vert ? M + 96 * k : M;
        ctx.font = `${Math.round(14 * k)}px ${SANS}`;
        const rows = [];
        facts.forEach((f) => {
          if (f[0] === "#") rows.push({ t: "h", s: f.slice(1) });
          else if (f.startsWith("W|")) wrap(ctx, f.slice(2), pw - 44 * k).forEach((l, i) => rows.push({ t: "w", s: l, first: i === 0 }));
          else wrap(ctx, f, pw - 30 * k).forEach((l) => rows.push({ t: "p", s: l }));
        });
        const lh = 21 * k, ph = rows.length * lh + 22 * k;
        ctx.globalAlpha = fadeIn;
        ctx.fillStyle = COL.panel; rrect(ctx, px, py, pw, ph, 10 * k); ctx.fill();
        rows.forEach((r, i) => {
          const y = py + 14 * k + lh * (i + 0.7);
          if (r.t === "h") { ctx.font = `600 ${Math.round(13 * k)}px ${SANS}`; ctx.fillStyle = this.color(sc.b === "all" ? null : sc.b); ctx.fillText(r.s.toLocaleUpperCase("tr"), px + 15 * k, y); }
          else if (r.t === "w") {
            ctx.font = `${Math.round(14 * k)}px ${SANS}`;
            if (r.first) { ctx.fillStyle = COL.accent; ctx.beginPath(); ctx.arc(px + 21 * k, y - 5 * k, 4 * k, 0, 7); ctx.fill(); }
            ctx.fillStyle = "#f3d9b8"; ctx.fillText(r.s, px + 34 * k, y);
          } else { ctx.font = `${Math.round(14 * k)}px ${SANS}`; ctx.fillStyle = COL.text; ctx.fillText(r.s, px + 15 * k, y); }
        });
        ctx.globalAlpha = 1;
      }

      // fotoğraf
      const li = st.li;
      const im = (sc.imgs || []).find(([idx, , , span]) => li >= idx && li < idx + (span || 1));
      if (im && this.data.images && this.data.images[im[1]] && this.data.images[im[1]].img && this.data.images[im[1]].img.complete) {
        const I = this.data.images[im[1]], img = I.img;
        const maxW = vert ? W - 2 * M : W * 0.34, maxH = vert ? H * 0.3 : H * 0.42;
        const r = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
        const iw = img.naturalWidth * r, ih = img.naturalHeight * r;
        const ix = vert ? (W - iw) / 2 : W - iw - M, iy = vert ? H * 0.42 : H - ih - 150 * k;
        ctx.fillStyle = "#f4efe6"; ctx.fillRect(ix - 8 * k, iy - 8 * k, iw + 16 * k, ih + 44 * k);
        try { ctx.drawImage(img, ix, iy, iw, ih); } catch (e) { /* çizilemeyen görsel atlanır */ }
        ctx.fillStyle = "#2a2a2a"; ctx.font = `${Math.round(12 * k)}px ${SANS}`; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
        ctx.fillText(im[2] || "", ix, iy + ih + 18 * k);
        ctx.fillStyle = "#666"; ctx.font = `${Math.round(10 * k)}px ${SANS}`;
        const cr = I.credit ? [I.credit.author, I.credit.license].filter(Boolean).join(" · ") : "";
        ctx.fillText(cr.slice(0, 80), ix, iy + ih + 31 * k);
      }

      // köken çubukları
      if (sc.origins && sc.origins.length) {
        const bw = vert ? W - 2 * M : 320 * k, bx = vert ? M : W - bw - M, by0 = vert ? H * 0.42 : M + (facts.length ? 40 * k + facts.length * 22 * k + 30 * k : 0);
        ctx.fillStyle = COL.panel; rrect(ctx, bx, by0, bw, 30 * k + sc.origins.length * 34 * k, 10 * k); ctx.fill();
        ctx.font = `600 ${Math.round(13 * k)}px ${SANS}`; ctx.fillStyle = COL.dim; ctx.textAlign = "left";
        ctx.fillText("KÖKLER", bx + 15 * k, by0 + 22 * k);
        const grow = st.phase === "preview" || st.phase === "end" ? 1 : ease((now - st.sceneT0) / 1800);
        sc.origins.forEach(([n, pct, b], i) => {
          const y = by0 + 34 * k + i * 34 * k;
          ctx.fillStyle = COL.text; ctx.font = `${Math.round(14 * k)}px ${SANS}`; ctx.textAlign = "left";
          ctx.fillText(n, bx + 15 * k, y + 12 * k);
          ctx.textAlign = "right"; ctx.fillText(`%${String(Math.round(pct * 10) / 10).replace(".", ",")}`, bx + bw - 15 * k, y + 12 * k);
          ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(bx + 15 * k, y + 18 * k, bw - 30 * k, 6 * k);
          ctx.fillStyle = this.color(b); ctx.fillRect(bx + 15 * k, y + 18 * k, (bw - 30 * k) * (pct / 100) * grow, 6 * k);
        });
      }

      // altyazı
      const text = st.li >= 0 && sc.say ? sc.say[st.li] : "";
      if (text && st.phase !== "card") {
        ctx.font = `${Math.round(22 * k)}px ${SERIF}`;
        const lines = wrap(ctx, text, Math.min(W - 2 * M, 1000 * k) - 40 * k);
        const lh = 30 * k, bh = lines.length * lh + 26 * k, bw2 = Math.min(W - 2 * M, 1000 * k);
        const bx = (W - bw2) / 2, by = H - bh - M;
        const a = st.phase === "line" ? ease((now - st.t0) / 300) : 1;
        ctx.globalAlpha = a;
        ctx.fillStyle = "rgba(6,10,16,0.82)"; rrect(ctx, bx, by, bw2, bh, 12 * k); ctx.fill();
        ctx.fillStyle = COL.text; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        lines.forEach((l, i) => ctx.fillText(l, W / 2, by + 13 * k + lh * (i + 0.78)));
        ctx.globalAlpha = 1;
      }

      // bölüm kartı
      if (sc.card && st.phase === "card") {
        const t = (now - st.t0) / 1000, a = Math.min(1, t / 0.5, (CARD - t) / 0.5);
        ctx.globalAlpha = Math.max(0, a) * 0.9; ctx.fillStyle = "#070c13"; ctx.fillRect(0, 0, W, H);
        ctx.globalAlpha = Math.max(0, a);
        ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillStyle = this.color(sc.b === "all" ? null : sc.b); ctx.font = `600 ${Math.round(15 * k)}px ${SANS}`;
        ctx.fillText(String(sc.cardKick || "").toLocaleUpperCase("tr"), W / 2, H / 2 - 52 * k);
        ctx.fillStyle = COL.text; ctx.font = `${Math.round(54 * k)}px ${SERIF}`; ctx.fillText(sc.card, W / 2, H / 2 + 8 * k);
        ctx.fillStyle = COL.dim; ctx.font = `italic ${Math.round(20 * k)}px ${SERIF}`; ctx.fillText(sc.cardSub || "", W / 2, H / 2 + 48 * k);
        ctx.globalAlpha = 1;
      }
      // ilerleme çizgisi
      const tot = this.data.story.length;
      ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(0, H - 3 * k, W, 3 * k);
      ctx.fillStyle = COL.accent; ctx.fillRect(0, H - 3 * k, W * ((st.si + this.sceneProgress(now)) / tot), 3 * k);
    }

    drawCredits(ctx, W, H, k, now) {
      const d = this.data, meta = d.meta || {}, st = this.state;
      const t = st.phase === "preview" || st.phase === "end" ? 99 : (now - st.sceneT0) / 1000;
      ctx.globalAlpha = Math.min(1, t / 0.8);
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.fillStyle = COL.text; ctx.font = `${Math.round(36 * k)}px ${SERIF}`;
      let y = H * 0.2;
      wrap(ctx, meta.title || "Aile göç hikâyesi", W - 120 * k).forEach((l) => { ctx.fillText(l, W / 2, y); y += 44 * k; });
      y += 10 * k;
      ctx.font = `${Math.round(15 * k)}px ${SANS}`; ctx.fillStyle = COL.dim;
      const lines = [];
      String(meta.sourcesText || "").split("\n").forEach((p) => lines.push(...wrap(ctx, p, Math.min(W - 120 * k, 900 * k))));
      const imgs = Object.values(d.images || {}).filter((x) => x.credit);
      if (imgs.length) {
        lines.push("", (meta.ui && meta.ui.sources) || "Görseller");
        imgs.forEach((x) => lines.push(...wrap(ctx, [x.credit.title, x.credit.author, x.credit.license, "Wikimedia Commons"].filter(Boolean).join(" · "), Math.min(W - 120 * k, 900 * k))));
      }
      lines.forEach((l) => { ctx.fillText(l, W / 2, y); y += 23 * k; });
      ctx.globalAlpha = 1;
    }
  }

  // ---------- kayıt ----------
  function pickMime() {
    const c = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
    if (!window.MediaRecorder) return null;
    return c.find((m) => MediaRecorder.isTypeSupported(m)) || "";
  }
  async function record(player, { mic = false, onDone, onError } = {}) {
    if (!window.MediaRecorder || !player.cv.captureStream) throw new Error("Bu tarayıcı ekran kaydını desteklemiyor.");
    const stream = player.cv.captureStream(30);
    let micStream = null;
    if (mic) {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } });
      micStream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
    }
    const mime = pickMime();
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6e6 } : { videoBitsPerSecond: 6e6 });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const t0 = performance.now(), cues = [];
    let cur = null;
    const stamp = () => (performance.now() - t0) / 1000;
    player.cues = {
      scene() {},
      line(text) { if (cur) cur.end = stamp(); cur = { start: stamp(), end: null, text }; cues.push(cur); }
    };
    rec.onstop = () => {
      if (cur && !cur.end) cur.end = stamp();
      player.cues = null;
      if (micStream) micStream.getTracks().forEach((t) => t.stop());
      const type = (rec.mimeType || mime || "video/webm").split(";")[0];
      onDone && onDone(new Blob(chunks, { type }), type, cues);
    };
    rec.onerror = (e) => onError && onError(e.error || e);
    const prevEnd = player.opts.onEnd;
    player.opts.onEnd = () => { player.opts.onEnd = prevEnd; setTimeout(() => rec.state !== "inactive" && rec.stop(), 600); prevEnd && prevEnd(); };
    rec.start(1000);
    player.goto(0, false);
    setTimeout(() => player.play(), 400);
    return { stop: () => { player.opts.onEnd = prevEnd; player.stop(); if (rec.state !== "inactive") rec.stop(); }, mime };
  }
  function toVTT(cues) {
    const f = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = (s % 60).toFixed(3).padStart(6, "0"); return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${x}`; };
    return "WEBVTT\n\n" + cues.map((c, i) => `${i + 1}\n${f(c.start)} --> ${f(c.end || c.start + 3)}\n${c.text}\n`).join("\n");
  }

  window.PLAYER = { Player, loadWorld, countryAt, record, toVTT, pickMime, lineDur };
})();
