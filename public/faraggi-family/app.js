/* The Faraggi family tree. Plain JavaScript, two canvases (fan and map), Hebrew and English. */
(() => {
const ROOT = document.currentScript.src.replace(/[^/]*$/, ''), pic = id => ROOT + 'photos/' + id + '.jpg';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* language */
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = new URLSearchParams(location.search).get('lang') || store.get('faraggi-lang') || (/^(he|iw)/.test(navigator.language) ? 'he' : 'en'); if (lang !== 'he') lang = 'en';
const he = () => lang === 'he', t = (h, e) => he() ? h : e, T = a => a[he() ? 0 : 1], U = k => T(UI[k]);
const geresh = s => String(s ?? '').replace(/([א-ת])'/g, '$1׳');
const esc = s => geresh(s).replace(/\d{4}–\d{4}/g, '\u2066$&\u2069').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const words = s => String(s || '').replace(/[א-ת][א-ת'"׳־]*/g, w => EN.w[w] || w);
const nm = p => he() ? p.n : words(p.n), mate = p => he() ? p.sp : EN.spouse[p.sp] || words(p.sp), job = p => he() ? p.occ : EN.occ[p.occ] || '', note = p => he() ? p.note : EN.note[p.id] || '', pl = n => he() ? n : EN.pl[n] || n;
const short = p => nm(p).replace(/ \([^)]*\)$/, m => /^(yotam|sefi)$/.test(p.id) ? m : '').replace(/ (פרג'י|פראג'י|Faraggi|Fraggi)$/, '');
const brN = b => he() ? BRANCH[b].n : EN.branch[b][0], brFull = b => he() ? BRANCH[b].full : EN.branch[b][1];
const MON = [['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'], ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']];
const yr = s => +(String(s || '').match(/\d{4}/) || [0])[0] || null;
const say = s => { // "~1820", "5.1931", "1.5.1854"
  s = String(s || '').trim(); if (!s) return ''; if (s[0] === '~') return t('בערך ', 'around ') + s.slice(1);
  const p = s.split('.').map(Number), M = T(MON);
  return p.length === 3 && M[p[1] - 1] ? `${p[0]} ${t('ב', '')}${M[p[1] - 1]} ${p[2]}` : p.length === 2 && M[p[0] - 1] ? `${M[p[0] - 1]} ${p[1]}` : s;
};
const ab = s => (s[0] === '~' ? t('בערך ', 'c. ') : '') + yr(s);
const span = p => p.b && p.d ? `${ab(p.b)}–${yr(p.d)}` : p.b ? t(g(p, 'נולד ', 'נולדה '), 'born ') + (p.b[0] === '~' ? t('בערך ב־', 'c. ') : t('ב־', '')) + yr(p.b) : p.d ? t(g(p, 'נפטר ב־', 'נפטרה ב־'), 'died ') + yr(p.d) : '';
const g = (p, m, f) => p.sx === 'F' ? f : m;

/* people */
const P = new Map(), KIDS = new Map(), mine = new Set(LINE);
for (const r of ROWS.split('\n')) {
  if (!r || r[0] === '#') continue;
  const [id, n, sx, f, c, b, d, sp, occ, pls, nt, fl = ''] = r.split(';'), fs = fl.split(',');
  P.set(id, { id, n, sx, f: f === '-' ? '' : f, c, b, d, sp, occ, pl: pls ? pls.split(',') : [], note: nt, x: fs.includes('x'), s: (fs.find(q => q.startsWith('s:')) || 's:').slice(2) });
}
for (const p of P.values()) if (p.f) (KIDS.get(p.f) || KIDS.set(p.f, []).get(p.f)).push(p);
for (const k of KIDS.values()) k.sort((a, b) => (yr(a.b) || 9999) - (yr(b.b) || 9999));
const branchOf = p => { let i = 0; while (p && i++ < 40) { if (BRANCH[p.f]) return p.f; p = P.get(p.f); } return ''; };
const photo = id => PHOTOS.find(p => p.id === id), photosOf = id => PHOTOS.filter(p => p.who[0] === id).concat(PHOTOS.filter(p => p.who.slice(1).includes(id)));

/* fan layout */
const N = [], AT = new Map(), RIM = [], A0 = -Math.PI * 1.07, A1 = Math.PI * .07, R0 = 84, RB = 96, RW = 116, FR = 56; let BOX, EDGE;
(() => {
  const leaf = new Map(), W = (id, deep) => { if (deep > 30) return 1; let w = 0; for (const k of KIDS.get(id) || []) w += W(k.id, deep + 1); w = w || (id === 'yotam' ? 3.4 : 1); leaf.set(id, w); return w; };
  const order = ['W', 'R', 'V', 'S', 'O', 'I', 'T'], tot = order.reduce((s, b) => s + W(b, 0) + .7, 0); let a = A0;
  const put = (p, lv, a0, a1, br) => {
    const r0 = R0 + RB + (lv - 1) * RW, n = { id: p.id, p, br, lv, a0, a1, r0, r1: r0 + RW - 3 }; N.push(n); AT.set(p.id, n);
    let q = a0; for (const k of KIDS.get(p.id) || []) { const w = (a1 - a0) * leaf.get(k.id) / leaf.get(p.id); put(k, lv + 1, q, q + w, br); q += w; }
  };
  for (const b of order) {
    const w = (A1 - A0) * leaf.get(b) / tot; N.push({ id: '', b, br: b, lv: 0, a0: a, a1: a + w, r0: R0, r1: R0 + RB - 3 });
    let q = a; for (const k of KIDS.get(b) || []) { const v = w * leaf.get(k.id) / leaf.get(b); put(k, 1, q, q + v, b); q += v; } a += w + (A1 - A0) * .7 / tot;
  }
  // portraits stand on the rim, near their cell, spread so that they never touch
  const free = (a, half) => Math.max(...N.filter(n => n.a1 > a - half && n.a0 < a + half).map(n => n.r1), 0) + FR + 26;
  for (const [id, f] of Object.entries(FACES)) { const n = AT.get(id); if (!n) continue; const at = (n.a0 + n.a1) / 2; RIM.push({ id, f, n, a: at, a00: at }); }
  RIM.sort((p, q) => p.a - q.a);
  for (let k = 0; k < 200; k++) {
    for (const m of RIM) { m.r = free(m.a, (FR + 14) / 600); m.x = Math.cos(m.a) * m.r; m.y = Math.sin(m.a) * m.r; }
    let ok = true; for (let i = 0; i < RIM.length; i++) for (let j = i + 1; j < RIM.length; j++) { const p = RIM[i], q = RIM[j]; if (Math.hypot(p.x - q.x, p.y - q.y) < FR * 2 + 30) { p.a -= .012; q.a += .012; ok = false; } } if (ok) break;
  }
  const pts = [...N.flatMap(n => [n.a0, (n.a0 + n.a1) / 2, n.a1].map(a => [Math.cos(a) * n.r1, Math.sin(a) * n.r1])), ...RIM.flatMap(m => [[m.x - FR, m.y - FR], [m.x + FR, m.y + FR]])], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  EDGE = pts.slice(0, N.length * 3); BOX = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(R0, ...ys)];
})();
for (const m of RIM) { const im = new Image(); im.onload = () => { // one small round crop per face
  const [, cx, cy, r] = m.f, c = document.createElement('canvas'), R = r * im.naturalWidth; c.width = c.height = 320; const k = c.getContext('2d'); k.beginPath(); k.arc(160, 160, 160, 0, 7); k.clip();
  k.drawImage(im, cx * im.naturalWidth - R, cy * im.naturalHeight - R, 2 * R, 2 * R, 0, 0, 320, 320); m.im = c; fan?.kick(); }; im.src = pic(m.f[0]); }
const faceCss = (id, d) => { const [f, cx, cy, r] = FACES[id], [w, h] = DIM[f], W = d / (2 * r), H = W * h / w; return `background:url(${pic(f)}) ${(d / 2 - cx * W).toFixed(1)}px ${(d / 2 - cy * H).toFixed(1)}px/${W.toFixed(1)}px auto`; };

/* pan, zoom and flight, shared by the fan and the map */
function zoomer(cv, o) {
  const z = { x: 0, y: 0, s: 1, W: 1, H: 1, cv, ctx: cv.getContext('2d') }, pt = new Map(); let raf = 0, anim = 0, moved = 0, last = null;
  const paint = () => { raf = 0; if (z.W < 2) return; const d = Math.min(devicePixelRatio || 1, 2); z.ctx.setTransform(d, 0, 0, d, 0, 0); z.ctx.clearRect(0, 0, z.W, z.H); o.draw(z); };
  z.kick = () => { raf ||= requestAnimationFrame(paint); };
  z.world = (px, py) => [(px - z.x) / z.s, (py - z.y) / z.s];
  z.by = (k, px = z.W / 2, py = z.H / 2) => { cancelAnimationFrame(anim); z.home = false; const n = Math.max(o.min(z), Math.min(o.max, z.s * k)); k = n / z.s; z.x = px - (px - z.x) * k; z.y = py - (py - z.y) * k; z.s = n; z.kick(); };
  z.center = (cx, cy, s) => { z.s = s; z.x = z.W / 2 - cx * s; z.y = z.H / 2 - cy * s; z.kick(); };
  z.fly = (cx, cy, s, ms = 1500) => { // van Wijk & Nuij smooth zoom
    z.home = false; cancelAnimationFrame(anim); if (calm || document.hidden) return z.center(cx, cy, s);
    const [ax, ay] = z.world(z.W / 2, z.H / 2), w0 = z.W / z.s, w1 = z.W / s, dx = cx - ax, dy = cy - ay, d2 = dx * dx + dy * dy, r = 1.3; let S, f;
    if (d2 < 1e-6) { S = Math.log(w1 / w0) / r; f = q => [0, w0 * Math.exp(r * q * S)]; }
    else {
      const d = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + r ** 4 * d2) / (2 * w0 * r * r * d), b1 = (w1 * w1 - w0 * w0 - r ** 4 * d2) / (2 * w1 * r * r * d), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1); S = (r1 - r0) / r;
      f = q => { const u = q * S, c = Math.cosh(r0); return [w0 / (r * r * d) * (c * Math.tanh(r * u + r0) - Math.sinh(r0)), w0 * c / Math.cosh(r * u + r0)]; };
    }
    const t0 = performance.now(), step = now => { const q = Math.max(0, Math.min(1, (now - t0) / ms)), e = q < .5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2, [u, w] = f(e); z.center(ax + dx * u, ay + dy * u, z.W / w); if (q < 1) anim = requestAnimationFrame(step); else z.center(cx, cy, s); };
    anim = requestAnimationFrame(step);
  };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || (w === z.W && h === z.H)) return; const first = z.W < 2, c = z.world(z.W / 2, z.H / 2); z.W = w; z.H = h; const d = Math.min(devicePixelRatio || 1, 2); cv.width = w * d; cv.height = h * d; first || z.home ? o.fit(z, 0) : z.center(c[0], c[1], z.s); }; size(); new ResizeObserver(size).observe(cv);
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.addEventListener('wheel', e => { e.preventDefault(); z.by(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)), ...pos(e)); }, { passive: false });
  cv.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); cv.setPointerCapture(e.pointerId); pt.set(e.pointerId, pos(e)); moved = pt.size > 1 ? 99 : 0; last = null; });
  cv.addEventListener('pointermove', e => {
    const q = pos(e); if (!pt.has(e.pointerId)) { const h = o.hit(z, ...q); cv.classList.toggle('over', !!h); tip(h && h.label, e.clientX, e.clientY); o.hover?.(h); return; }
    const old = pt.get(e.pointerId); pt.set(e.pointerId, q);
    if (pt.size === 1) { moved += Math.hypot(q[0] - old[0], q[1] - old[1]); if (moved > 5) z.home = false; z.x += q[0] - old[0]; z.y += q[1] - old[1]; z.kick(); }
    else { const [a, b] = [...pt.values()], dist = Math.hypot(a[0] - b[0], a[1] - b[1]), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (last) { z.x += mid[0] - last[1][0]; z.y += mid[1] - last[1][1]; z.by(dist / last[0], ...mid); } last = [dist, mid]; }
  });
  const up = e => { if (!pt.delete(e.pointerId)) return; last = null; if (e.type === 'pointerup' && moved < 6 && !pt.size) { const h = o.hit(z, ...pos(e)); h ? o.click(h) : closePanel(); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => tip());
  return z;
}
function tip(s, x, y) { const e = $('#tip'); e.style.display = s ? 'block' : 'none'; if (s) { e.textContent = geresh(s); e.style.left = Math.max(110, Math.min(innerWidth - 110, x)) + 'px'; e.style.top = Math.max(60, y) + 'px'; } }
const inkOf = v => { const e = $('#tip'), o = e.style.color; e.style.color = `var(${v})`; const c = getComputedStyle(e).color; e.style.color = o; return c; };
let C = {}, fan, map; const recolor = () => { const m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g); C = { dark: +m[0] < 100, ink: inkOf('--ink'), mute: inkOf('--mute'), mine: inkOf('--mine'), bg: inkOf('--bg'), card: inkOf('--card') }; fan?.kick(); map?.kick(); };

/* drawing the fan */
let sel = '', hov = '', grow = calm ? 1 : 0; const wide = new Map(), SERIF = '"Frank Ruhl Libre",David,serif', clamp = v => Math.max(0, Math.min(1, v));
const tw = (c, s) => { if (!wide.has(s)) { c.font = `500 100px ${SERIF}`; wide.set(s, c.measureText(s).width / 100); } return wide.get(s); };
function drawFan(z) {
  document.body.classList.toggle('home', !!z.home && view === 'tree');
  const c = z.ctx, s = z.s, path = new Set(); let q = P.get(sel), i = 0; while (q && i++ < 40) { path.add(q.id); q = P.get(q.f); }
  c.save(); c.translate(z.x, z.y); c.scale(s, s); c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = he() ? 'rtl' : 'ltr';
  const [vx0, vy0] = z.world(0, 0), [vx1, vy1] = z.world(z.W, z.H);
  const pk = clamp(grow * 4 - 3), tie = m => { const a = (m.n.a0 + m.n.a1) / 2, r = m.n.r1 - 8; return [Math.cos(a) * r, Math.sin(a) * r]; };
  c.strokeStyle = C.mute; c.lineWidth = 1.4; c.globalAlpha = pk; for (const m of RIM) { c.beginPath(); c.moveTo(...tie(m)); c.lineTo(m.x, m.y); c.stroke(); } c.globalAlpha = 1;
  for (const n of N) {
    const k = 1 - (1 - clamp((grow * 11 - n.lv) / 2)) ** 3; if (!k) continue;
    const r1 = n.r0 + (n.r1 - n.r0) * k, am = (n.a0 + n.a1) / 2, rm = (n.r0 + n.r1) / 2, x = Math.cos(am) * rm, y = Math.sin(am) * rm, arc = (n.a1 - n.a0) * rm, reach = Math.max(arc, RW);
    if (x + reach < vx0 || x - reach > vx1 || y + reach < vy0 || y - reach > vy1) continue;
    const h = BRANCH[n.br].h, me = mine.has(n.id), on = n.id && (n.id === sel || path.has(n.id)), hot = n.id && n.id === hov, up = on || hot;
    const L = C.dark ? 23 + n.lv * 1.5 + (up ? 14 : 0) : 81 + n.lv * 1.4 - (up ? 14 : 0), pad = Math.min(.8 / n.r1, (n.a1 - n.a0) * .08);
    c.beginPath(); c.arc(0, 0, r1, n.a0 + pad, n.a1 - pad); c.arc(0, 0, n.r0, n.a1 - pad, n.a0 + pad, true); c.closePath();
    c.fillStyle = me ? (C.dark ? `hsl(17 48% ${up ? 46 : 36}%)` : `hsl(19 80% ${up ? 67 : 76}%)`) : `hsl(${h} ${C.dark ? 22 : 38}% ${L}%)`; c.fill();
    if (n.p?.c === 'c' && k === 1) { c.beginPath(); c.arc(0, 0, n.r0 + 2.5, n.a0 + pad, n.a1 - pad); c.setLineDash([4, 3.5]); c.lineWidth = 2; c.strokeStyle = C.mine; c.stroke(); c.setLineDash([]); }
    const s1 = geresh(n.p ? short(n.p) : brN(n.b)), m = tw(c, s1), w = n.r1 - n.r0, yrs = n.p && (yr(n.p.b) || yr(n.p.d)), cap = n.p ? 17 : 22, fr = Math.min(arc * (yrs ? .4 : .6), (w - 14) / m, cap), ft = Math.min(w * .3, (arc - 10) / m, cap), rad = fr >= ft, fs = Math.max(fr, ft);
    if (fs * s < 5) continue;
    c.save(); c.translate(x, y); c.rotate(rad ? am + (Math.cos(am) < 0 ? Math.PI : 0) : am + Math.PI / 2);
    const al = Math.min(1, (fs * s - 5) / 2 + .25) * k; c.globalAlpha = al; c.fillStyle = C.ink; c.font = `500 ${fs}px ${SERIF}`;
    const two = yrs && (!rad || arc > fs * 2.1) && fs * s > 7; c.fillText(s1, 0, two ? -fs * .42 : fs * .05);
    if (two) { c.font = `${fs * .66}px Assistant,sans-serif`; c.globalAlpha = al * .78; c.fillText('\u2066' + (n.p.b ? ab(n.p.b) : '?') + (yr(n.p.d) ? '–' + yr(n.p.d) : '') + '\u2069', 0, fs * .55); }
    c.restore();
  }
  if (pk) for (const m of RIM) {
    const up = m.id === hov || m.id === sel, R = FR * (up ? 1.08 : 1) * (.7 + .3 * pk); c.globalAlpha = pk;
    c.beginPath(); c.arc(...tie(m), 3, 0, 7); c.fillStyle = C.ink; c.fill();
    c.beginPath(); c.arc(m.x, m.y, R + 5, 0, 7); c.fillStyle = C.card; c.shadowColor = '#0003'; c.shadowBlur = 16 * s; c.fill(); c.shadowBlur = 0; c.shadowColor = 'transparent';
    if (m.im) c.drawImage(m.im, m.x - R, m.y - R, 2 * R, 2 * R);
  }
  c.globalAlpha = 1; c.beginPath(); c.arc(0, 0, R0 - 7, 0, 7); c.fillStyle = C.card; c.fill(); c.fillStyle = C.ink; c.font = `700 ${he() ? 40 : 32}px ${SERIF}`; c.fillText(t('פרג׳י', 'Faraggi'), 0, -9);
  c.font = '15px Assistant,sans-serif'; c.fillStyle = C.mute; c.fillText(t('סלוניקי, 1544', 'Salonica, 1544'), 0, 22); c.restore();
}
const fanHit = (z, px, py) => {
  const [x, y] = z.world(px, py), f = RIM.find(m => Math.hypot(m.x - x, m.y - y) < FR + 6); if (f) return { id: f.id, label: nm(P.get(f.id)) };
  const r = Math.hypot(x, y); let a = Math.atan2(y, x); if (a > A1 + .02) a -= 2 * Math.PI;
  const n = N.find(n => r >= n.r0 && r <= n.r1 && a >= n.a0 && a <= n.a1); return n && { n, id: n.id, label: n.p ? [nm(n.p), span(n.p)].filter(Boolean).join(', ') : brFull(n.b) };
};
const fitFan = (z, ms = 1300) => { const [x0, y0, x1, y1] = BOX, small = z.W <= 860, low = small && z.H <= 480, s = Math.min((z.W - 20) / (x1 - x0), (z.H - (low ? 80 : small ? 160 : 120)) / (y1 - y0)), a = [(x0 + x1) / 2, (y0 + y1) / 2 + (small ? -10 : 26) / s, s]; clear(z, a, low ? 70 : small ? 150 : 86); ms ? z.fly(...a, ms) : z.center(...a); z.home = true; z.kick(); };
// moves, and if needed shrinks, the whole fan until no cell or portrait is under the title or the top buttons
function clear(z, a, foot) {
  const [x0, y0, x1, y1] = BOX, s0 = a[2], cx = a[0], cy = a[1], wall = [$('#hero'), $('#top')].filter(e => e.offsetWidth).map(e => [e.offsetLeft - 10, e.offsetTop - 10, e.offsetLeft + e.offsetWidth + 10, e.offsetTop + e.offsetHeight + 10]);
  const hit = (X, Y, s) => wall.some(([l, t, r, b]) => RIM.some(m => { const x = X + m.x * s, y = Y + m.y * s; return Math.hypot(x - Math.max(l, Math.min(r, x)), y - Math.max(t, Math.min(b, y))) < (FR + 5) * s; }) || EDGE.some(([p, q]) => { const x = X + p * s, y = Y + q * s; return x > l && x < r && y > t && y < b; }));
  for (let s = s0; s > s0 * .4; s *= .98) {
    const X = z.W / 2 - cx * s, Y = z.H / 2 - cy * s, lx = 10 - x0 * s, hx = z.W - 10 - x1 * s, ly = 10 - y0 * s, hy = z.H - foot - y1 * s, at = []; if (hy < ly) continue;
    for (let i = 0; i <= 24; i++) for (let j = 0; j <= 12; j++) { const x = lx + (hx - lx) * i / 24, y = ly + (hy - ly) * j / 12; at.push([x, y, Math.hypot(x - X, y - Y)]); }
    const ok = [...(Y <= hy + 1 ? [[X, Y, 0]] : []), ...at.sort((p, q) => p[2] - q[2])].find(p => !hit(p[0], p[1], s)); if (ok) { a[0] = (z.W / 2 - ok[0]) / s; a[1] = (z.H / 2 - ok[1]) / s; a[2] = s; return; }
  }
}
function flyTo(id, ms = 1700, tour) {
  const n = AT.get(id); if (!n) return; const am = (n.a0 + n.a1) / 2, rm = (n.r0 + n.r1) / 2, big = innerWidth > 860, s = Math.min(3, Math.max(1.1, (big ? 46 : 34) / Math.min(40, (n.a1 - n.a0) * rm) * 1.4));
  fan.fly(Math.cos(am) * rm + (big && !tour ? 205 / s : 0) * (he() ? -1 : 1), Math.sin(am) * rm + (big ? (tour ? 90 / s : 0) : fan.H * .27 / s), s, ms);
}

/* the map */
let land = null, bub = [], onlyMine = false; const mx = lon => (lon + 180) / 360 * 1000, my = lat => 500 - Math.log(Math.tan(Math.PI / 4 + Math.max(-80, Math.min(80, lat)) * Math.PI / 360)) / Math.PI * 500, where = n => GEO.get(String(n).trim().toLowerCase());
function loadLand() { if (land) return; land = {}; const s = document.createElement('script'); s.src = ROOT + 'land.js'; s.onload = () => { land.path = new Path2D(window.LAND); map?.kick(); }; s.onerror = () => { $('#nomap').textContent = U('noMap'); }; document.head.append(s); }
function drawMap(z) {
  const c = z.ctx, s = z.s, use = p => !onlyMine || mine.has(p.id), W = new Map(), legs = new Map(); c.save(); c.translate(z.x, z.y); c.scale(s, s);
  if (land?.path) { c.fillStyle = C.bg; c.fill(land.path); c.lineWidth = .7 / s; c.strokeStyle = C.dark ? '#ffffff22' : '#00000018'; c.stroke(land.path); } c.restore();
  const xy = n => { const q = where(n); return [mx(q[1]) * s + z.x, my(q[0]) * s + z.y]; };
  for (const p of P.values()) if (use(p)) { const r = p.pl.filter(where); for (const n of new Set(r)) (W.get(n) || W.set(n, []).get(n)).push(p); for (let i = 1; i < r.length; i++) if (r[i] !== r[i - 1]) { const k = r[i - 1] + '|' + r[i], v = legs.get(k) || [0, false]; legs.set(k, [v[0] + 1, v[1] || mine.has(p.id)]); } }
  legs.set('סלוניקי|סרס', [1, true]); // the line's own move between two generations
  for (const [k, [n, me]] of legs) { const [a, b] = k.split('|').map(xy), d = Math.hypot(b[0] - a[0], b[1] - a[1]); c.beginPath(); c.moveTo(...a); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - d * .22, ...b); c.lineWidth = me ? 2.6 : Math.min(3, .8 + n * .3); c.strokeStyle = me ? C.mine : C.mute; c.globalAlpha = me ? .95 : .35; c.stroke(); } c.globalAlpha = 1;
  bub = []; for (const [n, ps] of [...W].sort((a, b) => b[1].length - a[1].length)) { const [x, y] = xy(n), near = bub.find(b => Math.hypot(b.x - x, b.y - y) < b.r + 13); near ? (near.names.push(n), ps.forEach(p => near.ps.add(p))) : bub.push({ x, y, r: 11 + Math.min(15, Math.sqrt(ps.length) * 2), names: [n], ps: new Set(ps) }); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = he() ? 'rtl' : 'ltr'; const taken = [];
  for (const b of bub) { const me = b.names.some(n => LINE.some(i => P.get(i).pl.includes(n))); c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fillStyle = me ? C.mine : C.ink; c.fill(); c.lineWidth = 2; c.strokeStyle = C.bg; c.stroke(); c.fillStyle = C.bg; c.font = '700 13px Assistant,sans-serif'; c.fillText(b.ps.size, b.x, b.y + 1); }
  for (const b of bub) { // a label that would cover another one is left out until you zoom in
    const s1 = pl(b.names[0]) + (b.names.length > 1 ? t(' ועוד ', ' +') + (b.names.length - 1) : ''); c.font = '600 14px Assistant,sans-serif'; const w = c.measureText(s1).width / 2 + 3, clash = ([x, y]) => taken.some(q => Math.abs(q[0] - x) < q[2] + w && Math.abs(q[1] - y) < 17) || bub.some(q => q !== b && Math.abs(q.x - x) < q.r + w && Math.abs(q.y - y) < q.r + 7);
    const at = [[b.x, b.y + b.r + 11], [b.x, b.y - b.r - 11], [b.x + b.r + w + 3, b.y], [b.x - b.r - w - 3, b.y]].find(q => !clash(q)); if (!at) continue; taken.push([...at, w]);
    c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = C.bg; c.strokeText(s1, ...at); c.fillStyle = C.ink; c.fillText(s1, ...at); }
}
const fitMap = (z, ms = 1300) => { const s = Math.min(z.W, z.H * 1.5) / (z.W < 700 ? 62 : 74), a = [mx(26.8), my(36.7), s]; ms ? z.fly(...a, ms) : z.center(...a); z.home = true; };

/* pieces of markup */
const dot = p => FACES[p.id] ? `<span class="dot" style="${faceCss(p.id, 40)}"></span>` : `<span class="dot" style="--h:${(BRANCH[branchOf(p)] || { h: 90 }).h}">${esc(nm(p)[0])}</span>`;
const pRow = (p, extra) => { const s = [extra, span(p)].filter(Boolean).join(', '); return `<button class="row" data-p="${p.id}">${dot(p)}<span>${esc(nm(p))}${s ? `<small>${esc(s)}</small>` : ''}</span></button>`; };
const srcT = k => he() ? SRC[k].t : EN.src[k] || SRC[k].t, srcB = k => he() ? SRC[k].by : SRC[k].e || EN.by[k] || SRC[k].by, srcA = k => `<a href="${esc(SRC[k].u)}" target="_blank" rel="noopener">${esc(srcT(k))}</a>`;
const when = f => (f.c ? t('בערך ', 'c. ') : '') + f.y, img = (f, lazy = true) => `<img src="${pic(f.id)}" width="${DIM[f.id][0]}" height="${DIM[f.id][1]}" alt="${esc(T(f.t))}"${lazy ? ' loading="lazy"' : ''}>`;
const figure = f => `<button class="ph" data-ph="${f.id}" style="--ar:${(DIM[f.id][0] / DIM[f.id][1]).toFixed(3)}">${img(f)}<span><b>${esc(T(f.t))}</b><small>${esc(pl(f.p) + ', ' + when(f))}</small></span></button>`;

/* person, place and document panels */
let shown = null;
function panel(h, again) { const e = $('#panel'); shown = again; e.innerHTML = `<button class="x" data-a="close" aria-label="${U('close')}">×</button>` + h; e.classList.add('on'); e.scrollTop = 0; document.body.classList.add('side'); }
function closePanel() { $('#panel').classList.remove('on'); document.body.classList.remove('side'); sel = ''; shown = null; fan?.kick(); }
function openPerson(id, fly = true) {
  const p = P.get(id); if (!p) return; sel = id; fan.kick(); const f = P.get(p.f), kids = KIDS.get(id) || [], sib = f ? KIDS.get(f.id).filter(q => q !== p) : [], b = branchOf(p), up = []; for (let q = f, i = 0; q && i++ < 30; q = P.get(q.f)) up.push(q);
  const docs = DOCS.filter(d => d[5].includes(id)), ph = photosOf(id), link = mine.has(id) ? T(SURE[id]) : p.c === 'c' && f ? t(`קשר משוער. הרשימה נותנת רק את שם האב, ו${nm(f)} הוא המועמד הסביר ביותר.`, `Inferred. The list gives only the father’s first name, and ${nm(f)} is the most likely candidate.`) : p.c === 'b' && f ? t(`קשר סביר. שם האב, המקום והתאריכים מתאימים ל${nm(f)}.`, `Likely. The father’s name, place and dates fit ${nm(f)}.`) : '';
  const facts = [[t(g(p, 'נולד', 'נולדה'), 'Born'), say(p.b)], [p.x ? t(g(p, 'נרצח', 'נרצחה'), 'Murdered') : t(g(p, 'נפטר', 'נפטרה'), 'Died'), say(p.d)], [t(g(p, 'נישא ל', 'נישאה ל'), 'Married'), mate(p)], [U('places'), p.pl.map(pl).join(', ')]].filter(q => q[1]);
  panel(`${ph.length ? `<button class="hero" data-ph="${ph[0].id}">${img(ph[0], false)}</button>` : ''}<h2>${esc(nm(p))}</h2><p class="sub">${esc([job(p), b ? brFull(b) : U('unbranched')].filter(Boolean).join(' · '))}</p>
  ${mine.has(id) ? `<p>${esc(T(LIFE[id]))}</p>` : ''}${note(p) ? `<p>${esc(note(p))}</p>` : ''}${ph.length > 1 ? `<div class="strip">${ph.slice(1).map(f => `<button data-ph="${f.id}">${img(f)}</button>`).join('')}</div>` : ''}
  ${facts.length ? `<dl>${facts.map(q => `<dt>${q[0]}</dt><dd>${esc(q[1])}</dd>`).join('')}</dl>` : ''}${AT.has(id) && view !== 'tree' ? `<p><button class="btn" data-fly="${id}">${U('show')}</button></p>` : ''}
  <h3>${U('fam')}</h3>${f ? pRow(f, f.sx === 'F' ? t('אם', 'Mother') : t('אב', 'Father')) : `<p class="sub">${U('noParents')}</p>`}${kids.map(k => pRow(k, t(g(k, 'בן', 'בת'), g(k, 'Son', 'Daughter')))).join('')}${sib.length ? `<details><summary>${U('sibs')} (${sib.length})</summary>${sib.map(k => pRow(k)).join('')}</details>` : ''}
  ${link ? `<h3>${U('how')}</h3><p>${esc(link)}${/[.]$/.test(link) ? '' : '.'}</p>` : ''}
  ${docs.length ? `<h3>${U('papers')}</h3>${docs.map(d => `<button class="row" data-d="${d[0]}"><span class="dot yr">${d[1]}</span><span>${esc(T(d[2]))}<small>${esc(T(d[3]))}</small></span></button>`).join('')}` : ''}
  <h3>${U('srcs')}</h3><ul class="src">${[...new Set(['list', ...(p.s ? p.s.split(' ') : [])])].map(k => `<li>${srcA(k)}</li>`).join('')}</ul>`, () => openPerson(id, false));
  if (view === 'tree') { if (fly) flyTo(id); try { history.replaceState(null, '', '#' + id); } catch {} }
}
function openPlace(b) { const ps = [...b.ps].sort((a, c) => (yr(a.b) || 9999) - (yr(c.b) || 9999)); panel(`<h2>${esc(b.names.slice(0, 3).map(pl).join(', '))}</h2><p class="sub">${ps.length === 1 ? t('אדם אחד', 'One person') : ps.length + t(' אנשים', ' people')}</p>${ps.map(p => pRow(p)).join('')}`, () => openPlace(b)); }
function openDoc(id) { const d = DOCS.find(q => q[0] === id); panel(`<h2>${esc(T(d[2]))}</h2><p class="sub">${esc(d[1] + ' · ' + T(d[3]))}</p><p>${esc(T(d[4]))}</p>${d[5].length ? d[5].map(i => pRow(P.get(i))).join('') : ''}<h3>${U('srcs')}</h3><p>${srcA(d[6])}</p>`, () => openDoc(id)); }

/* the photograph viewer */
const box = $('#box'); let pi = -1;
function openPhoto(id) {
  pi = PHOTOS.findIndex(p => p.id === id); const f = PHOTOS[pi]; box.innerHTML = `<div class="pic">${img(f, false)}</div><div class="cap"><time>${esc(when(f))}</time><h2>${esc(T(f.t))}</h2><p>${esc(T(f.x))}</p><div class="who">${f.who.map(i => pRow(P.get(i))).join('')}</div>
  <p class="credit">${f.by ? esc(f.by) + ', ' : ''}${esc(pl(f.p) + ', ' + when(f))}. Bibliothèque de l’Alliance Israélite Universelle, <a href="https://www.bibliotheque-numerique-aiu.org/idurl/1/${f.item}" target="_blank" rel="noopener">${f.cote}</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></p>
  <div class="acts"><button class="btn2" data-step="-1">${t('הקודמת', 'Previous')}</button><button class="btn2" data-step="1">${t('הבאה', 'Next')}</button><button class="btn2" data-a="shut">${U('close')}</button></div></div>`;
  if (!box.open) box.showModal();
}
const step = d => openPhoto(PHOTOS[(pi + d + PHOTOS.length) % PHOTOS.length].id);

/* pages */
let tlAll = 0;
const drawAlbum = () => { $('#v-album').innerHTML = `<div class="wrap"><h1>${U('album')}</h1><p class="lead">${esc(U('albumLead'))}</p><div class="grid">${PHOTOS.map(figure).join('')}</div><h2>${U('docs')}</h2><p class="lead">${esc(U('docsLead'))}</p><div class="docs">${DOCS.map(d => `<button class="doc" data-d="${d[0]}"><time>${d[1]}</time><span><b>${esc(T(d[2]))}</b>${esc(T(d[4]))}</span><small>${esc(T(d[3]))}</small></button>`).join('')}</div></div>`; };
function drawTl() {
  let E; if (!tlAll) E = EVENTS.map(([y, a, h, x, p, s, id, f]) => ({ y, a, h: T(h), x: T(x), s: pl(p), k: s, id, f }));
  else { E = []; for (const p of P.values()) { if (yr(p.b)) E.push({ y: yr(p.b), a: p.b[0] === '~', h: nm(p) + t(g(p, ' נולד', ' נולדה'), ' is born'), s: pl(p.pl[0] || ''), id: p.id }); if (yr(p.d)) E.push({ y: yr(p.d), a: p.d[0] === '~', h: nm(p) + (p.x ? t(g(p, ' נרצח בשואה', ' נרצחה בשואה'), ' is murdered in the Holocaust') : t(g(p, ' נפטר', ' נפטרה'), ' dies')), s: pl(p.pl.at(-1) || ''), id: p.id }); } E.sort((a, b) => a.y - b.y); }
  $('#v-timeline').innerHTML = `<div class="tl"><h1>${U('timeline')}</h1><div class="seg" role="group">${['stories', 'allEv'].map((k, i) => `<button data-tl="${i}" aria-pressed="${i === tlAll}">${U(k)}</button>`).join('')}</div>${E.map(e => `<div class="ev${tlAll ? ' sm' : ''}${mine.has(e.id) ? ' me' : ''}"><time>${e.a ? '~' : ''}${e.y}</time><div><h3>${e.id ? `<button data-p="${e.id}">${esc(e.h)}</button>` : esc(e.h)}</h3>${e.x ? `<p>${esc(e.x)}</p>` : ''}${e.f ? `<button class="evp" data-ph="${e.f}">${img(photo(e.f))}</button>` : ''}<small>${[esc(e.s), e.k && srcA(e.k)].filter(Boolean).join(' · ')}</small></div></div>`).join('')}</div>`;
}
function drawStory() {
  const order = []; const rich = s => esc(s).replace(/\{(\w+)\}/g, (_, k) => { if (!order.includes(k)) order.push(k); return `<sup><a href="#src-${k}" data-src="${k}">${order.indexOf(k) + 1}</a></sup>`; }).replace(/\[(\w+)\|([^\]]+)\]/g, '<a href="#$1" data-p="$1">$2</a>');
  const dead = [...P.values()].filter(p => p.x).sort((a, b) => nm(a).localeCompare(nm(b), lang));
  const part = {
    '*line': () => `<p>${rich(t('השמות והשנים באים מרשימה שאספו משה אלי פרג׳י ואן־מארי ריכנר־פרג׳י.{list} היא רושמת ליד כל אדם את שם אביו, ומזה שחזרתי את השרשרת.', 'The names and years come from a list compiled by Moshe Elie Faraggi and Anne-Marie Rychner-Faraggi.{list} It gives each person’s father by name, and the chain is rebuilt from that.'))}</p><ol class="steps">${LINE.map(i => P.get(i)).map(p => `<li><time>${p.b ? ab(p.b) : ''}</time><div><button data-p="${p.id}">${esc(nm(p))}</button><p>${esc(T(LIFE[p.id]))}</p><small>${esc(T(SURE[p.id]))}</small></div></li>`).join('')}</ol>`,
    '*names': () => `<p>${dead.length}${t(' מבני המשפחה שבעץ נרצחו בשואה. אלה השמות שנמצאו, וייתכן שיש עוד.', ' members of the family in this tree were murdered in the Holocaust. These are the names found so far. There may be more.')}</p><div class="names">${dead.map(p => `<button data-p="${p.id}">${esc(nm(p))}<small>${esc([p.b && t(g(p, 'נולד ', 'נולדה '), 'born ') + (p.b[0] === '~' ? t('בערך ב־', 'c. ') : t('ב־', '')) + yr(p.b), pl(p.pl.at(-1) || '')].filter(Boolean).join(', '))}</small></button>`).join('')}</div>`,
    '*sources': () => { for (const k of Object.keys(SRC)) if (!order.includes(k)) order.push(k); return `<ol class="srcs">${order.map(k => `<li id="src-${k}">${srcA(k)}, ${esc(srcB(k))}</li>`).join('')}</ol>`; }
  };
  $('#v-story').innerHTML = `<article><h1>${U('title')}</h1><p class="lead">${esc(U('lead'))}</p>${STORY.map(([h, ...b]) => `<h2>${esc(T(h))}</h2>${b.map(q => typeof q === 'string' ? (q[0] === '@' ? `<div class="figs">${q.slice(1).split(' ').map(i => figure(photo(i))).join('')}</div>` : part[q]()) : `<p>${rich(T(q))}</p>`).join('')}`).join('')}</article>`;
}

/* walking the line */
let wi = -1;
function walk(i) {
  if (i < 0 || i >= LINE.length) return endWalk(true); if (view !== 'tree') go('tree'); closePanel(); wi = i; const p = P.get(LINE[i]); sel = p.id; flyTo(p.id, i ? 1500 : 2300, true);
  $('#walk').innerHTML = `<div class="dots">${LINE.map((_, k) => `<button data-w="${k}" aria-label="${esc(short(P.get(LINE[k])))}"${k === i ? ' aria-current="step"' : ''}${k <= i ? ' class="did"' : ''}></button>`).join('')}</div><h2>${esc(nm(p))}</h2><p class="sub">${esc([p.b && say(p.b), p.pl.map(pl).join(', ')].filter(Boolean).join(' · '))}</p><p class="say">${esc(T(LIFE[p.id]))}</p><small>${esc(T(SURE[p.id]))}</small>
  <div class="acts"><button class="btn" data-w="${i === LINE.length - 1 ? -1 : i + 1}">${i === LINE.length - 1 ? U('done') : U('next')}</button>${i ? `<button class="btn2" data-w="${i - 1}">${U('prev')}</button>` : ''}<button class="btn2" data-w="-1">${U('close')}</button></div>`;
  $('#walk').classList.add('on'); document.body.classList.add('walking');
}
function endWalk(fit) { if (wi < 0) return; wi = -1; sel = ''; $('#walk').classList.remove('on'); document.body.classList.remove('walking'); if (fit) fitFan(fan, 2000); }

/* views */
let view = 'tree'; const VIEWS = ['tree', 'album', 'timeline', 'places', 'story'];
function go(v, push = true) {
  if (!VIEWS.includes(v)) v = 'tree'; view = v; $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v)); $$('#nav button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('#ctl').hidden = v !== 'tree' && v !== 'places'; labelGo(); tip(); if (v !== 'tree') endWalk(false); if (push) closePanel(); fan?.kick(); document.body.classList.toggle('home', v === 'tree' && !!fan?.home);
  if (v === 'places') { loadLand(); map ||= zoomer($('#map'), { draw: drawMap, fit: fitMap, min: () => .8, max: 400, hit: (z, x, y) => { const b = bub.find(b => Math.hypot(b.x - x, b.y - y) < b.r + 5); return b && { b, label: b.names.slice(0, 4).map(pl).join(', ') }; }, click: h => h.b.names.length > 3 && map.s < 60 ? map.fly(...map.world(h.b.x, h.b.y), map.s * 3.5, 900) : openPlace(h.b) }); map.kick(); }
  if (push) try { history.pushState(null, '', '#' + v); } catch {}
}
const labelGo = () => { $('#ctl .go').textContent = view === 'places' ? U(onlyMine ? 'all' : 'onlyLine') : U('walk'); };
function setLang(l) {
  lang = l; store.set('faraggi-lang', l); const r = document.documentElement; r.lang = l; r.dir = he() ? 'rtl' : 'ltr'; document.title = geresh(U('title')); wide.clear();
  $('#hero h1').textContent = $('#brand').textContent = U('title'); $('#hero p').textContent = U('lead'); $('#hero .k1').textContent = U('key'); $('#hero .k2').textContent = U('key2');
  $$('#nav button').forEach(b => { b.textContent = U(b.dataset.v); }); $('#find').textContent = U('search'); $('#lang').textContent = U('other'); $('#lang').lang = he() ? 'en' : 'he'; const h = $('#home'); if (h) { h.textContent = U('back'); h.href = h.dataset[l]; }
  for (const [s, k] of [['in', 'zoomIn'], ['out', 'zoomOut'], ['fit', 'fit']]) { const b = $(`#ctl [data-a=${s}]`); b.setAttribute('aria-label', U(k)); b.title = U(k); } $('#fan').setAttribute('aria-label', U('title')); $('#map').setAttribute('aria-label', U('places'));
  labelGo(); drawAlbum(); drawTl(); drawStory(); if (fan?.home) fitFan(fan, 0); fan?.kick(); map?.kick(); if (wi >= 0) walk(wi); else shown?.();
}

/* search */
const dlg = $('#dlg');
function searchForm() {
  dlg.innerHTML = `<label>${U('find')}<input id="s-q" type="search" autocomplete="off"></label><div id="s-r"></div>`; if (!dlg.open) dlg.showModal(); const q = $('#s-q'), hay = p => [p.n, p.occ, p.sp, ...p.pl, words(p.n), EN.occ[p.occ], words(p.sp), ...p.pl.map(n => EN.pl[n])].join(' ').toLowerCase();
  const run = () => { const w = q.value.trim().toLowerCase().replace(/[׳’]/g, "'").split(/\s+/).filter(Boolean), r = [...P.values()].filter(p => w.length ? w.every(s => hay(p).includes(s)) : mine.has(p.id) || FACES[p.id]).slice(0, 40); $('#s-r').innerHTML = r.map(p => pRow(p, pl(p.pl.at(-1) || ''))).join('') || `<p>${U('none')}</p>`; };
  q.oninput = run; q.onkeydown = e => { if (e.key === 'Enter') $('#s-r button')?.click(); }; run(); q.focus();
}

/* events */
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.v) go(d.v);
  else if (d.p) { e.preventDefault(); if (dlg.open) dlg.close(); if (box.open) box.close(); if (b.closest('dialog') && view !== 'tree' && AT.has(d.p)) go('tree'); endWalk(false); openPerson(d.p); }
  else if (d.fly) { go('tree'); openPerson(d.fly); }
  else if (d.ph) openPhoto(d.ph); else if (d.step) step(+d.step); else if (d.d) openDoc(d.d);
  else if (d.w) { const i = +d.w; i < 0 ? endWalk(true) : walk(i); }
  else if (d.tl) { tlAll = +d.tl; drawTl(); }
  else if (d.src) { e.preventDefault(); $('#src-' + d.src).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }
  else if (d.a) { const z = view === 'places' ? map : fan; ({ close: closePanel, shut: () => box.close(), search: searchForm, lang: () => setLang(he() ? 'en' : 'he'), in: () => z.by(1.5), out: () => z.by(1 / 1.5), fit: () => { closePanel(); endWalk(false); view === 'places' ? fitMap(z) : fitFan(z); }, walk: () => { if (view === 'places') { onlyMine = !onlyMine; labelGo(); closePanel(); map.kick(); } else walk(0); } })[d.a]?.(); }
});
for (const d of [dlg, box]) d.addEventListener('click', e => { if (e.target === d) d.close(); });
box.addEventListener('keydown', e => { const k = { ArrowRight: he() ? -1 : 1, ArrowLeft: he() ? 1 : -1 }[e.key]; if (k) step(k); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return searchForm(); } if (dlg.open || box.open || e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') { if (wi >= 0) endWalk(true); else closePanel(); }
  const f = he() ? 'ArrowLeft' : 'ArrowRight', bk = he() ? 'ArrowRight' : 'ArrowLeft';
  if (wi >= 0 && e.key === f) walk(wi + 1); else if (wi > 0 && e.key === bk) walk(wi - 1);
  else if (sel && wi < 0 && view === 'tree' && e.key.startsWith('Arrow')) { const p = P.get(sel), s = KIDS.get(p.f) || [], i = s.indexOf(p), q = { ArrowDown: P.get(p.f), ArrowUp: (KIDS.get(sel) || [])[0], ArrowRight: s[i + 1], ArrowLeft: s[i - 1] }[e.key]; if (q) { e.preventDefault(); openPerson(q.id); } }
});
const route = () => { const h = decodeURIComponent(location.hash.slice(1)); if (P.has(h)) { go('tree', false); openPerson(h); } else { go(h, false); closePanel(); } };
addEventListener('popstate', route);

/* start */
fan = zoomer($('#fan'), { draw: drawFan, fit: fitFan, min: z => Math.min(z.W, z.H) / 6000, max: 9, hit: fanHit, hover: h => { const i = h?.id || ''; if (i !== hov) { hov = i; fan.kick(); } }, click: h => { endWalk(false); if (h.id) openPerson(h.id); else { const n = h.n, a = (n.a0 + n.a1) / 2; fan.fly(Math.cos(a) * 420, Math.sin(a) * 420, .95 * Math.min(1, fan.W / 900), 1300); } } });
recolor(); setLang(lang); new MutationObserver(recolor).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', recolor);
if (location.hash) { grow = 1; route(); } else go('tree', false);
const bloom = () => { if (grow >= 1) return; const t0 = performance.now(), f = now => { grow = clamp((now - t0) / 2300); fan.kick(); if (grow < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(() => { grow = 1; fan.kick(); }, 2600); };
Promise.race([document.fonts?.load(`500 20px ${SERIF}`, 'Aא'), new Promise(r => setTimeout(r, 900))]).catch(() => {}).then(() => { wide.clear(); bloom(); }); document.fonts?.ready.then(() => { wide.clear(); if (fan.home) fitFan(fan, 0); fan.kick(); });
})();
