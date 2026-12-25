// The first screen: one 3D scene that moves with the scroll. Paper plan, walls, furniture, sun, and then inside the home.
import * as THREE from "three"; import * as H from "./home.js";
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), part = (p, a, b) => ease(cl((p - a) / (b - a))), IN = .745, PLACE = { lat: 41, lon: 0, tz: "UTC" }, DAY = "2026-06-21";
const KEYS = [[0, .08, 74, 1.5, 0], [.1, .16, 70, 1.5, 0], [.27, .6, 40, 1.55, .5], [.42, .84, 38, 1.42, .4], [.66, 1.62, 34, 1.5, .5], [.76, 1.75, 46, .7, .8]]; // scroll, turn, height in degrees, distance, target height
const HOURS = [[0, 11], [.36, 11], [.44, 6.6], [.66, 17], [IN, 17], [.8, 17.4], [.96, 19.3]], line = (K, p, i = 1, f = (t) => t) => { let k = 0; while (k < K.length - 2 && p > K[k + 1][0]) k++; const t = f(cl((p - K[k][0]) / (K[k + 1][0] - K[k][0]))); return K[k][i] + (K[k + 1][i] - K[k][i]) * t; };

/** The 2D drawing on a sheet of paper, drawn from the same data as the 3D home. */
function paper(V, h, size) {
  const xs = h.walls.flatMap((w) => [w.x1, w.x2]), ys = h.walls.flatMap((w) => [w.y1, w.y2]), M = 1.5, x0 = Math.min(...xs) - M, y0 = Math.min(...ys) - M, W = Math.max(...xs) + M - x0, D = Math.max(...ys) + M - y0, k = 2048 / Math.max(W, D), c = document.createElement("canvas"); c.width = W * k; c.height = D * k;
  const g = c.getContext("2d"), X = (x) => (x - x0) * k, Y = (y) => (y - y0) * k, ink = "#2c3428"; g.fillStyle = "#f4f0e4"; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = "#dcd6c3"; g.lineWidth = 1; for (let i = 0; i < W * 2; i++) { g.beginPath(); g.moveTo(i * k / 2, 0); g.lineTo(i * k / 2, c.height); g.stroke(); } for (let i = 0; i < D * 2; i++) { g.beginPath(); g.moveTo(0, i * k / 2); g.lineTo(c.width, i * k / 2); g.stroke(); }
  g.strokeStyle = ink; g.lineCap = "square"; for (const w of h.walls) { g.lineWidth = (w.kind === "outer" ? .2 : w.kind === "inner" ? .12 : .04) * k; g.beginPath(); g.moveTo(X(w.x1), Y(w.y1)); g.lineTo(X(w.x2), Y(w.y2)); g.stroke(); }
  for (const o of h.openings) { const m = H.wallOf(h, o); if (!m) continue; const v = Math.abs(m.w.x1 - m.w.x2) < .02, a = o.width / 2, win = ["window", "vent", "sliding"].includes(o.kind); g.save(); g.translate(X(o.x), Y(o.y)); if (v) g.rotate(Math.PI / 2); g.fillStyle = "#f4f0e4"; g.fillRect(-a * k, -.13 * k, 2 * a * k, .26 * k); g.strokeStyle = ink; g.lineWidth = .025 * k; g.lineCap = "butt"; if (win) for (const y of [-.09, 0, .09]) { g.beginPath(); g.moveTo(-a * k, y * k); g.lineTo(a * k, y * k); g.stroke(); } else if (o.kind !== "gap") { g.beginPath(); g.moveTo(-a * k, 0); g.lineTo(-a * k, -2 * a * k); g.stroke(); g.lineWidth = .014 * k; g.beginPath(); g.arc(-a * k, 0, 2 * a * k, -Math.PI / 2, 0); g.stroke(); } g.restore(); }
  g.fillStyle = ink; g.textAlign = "center"; for (const r of h.rooms) { const b = H.box(r.poly), q = H.centre(r.poly), s = Math.min(.3, (b.x1 - b.x0) / (r.name.length * .62)); g.font = `600 ${s * k}px DM Sans, sans-serif`; g.fillText(r.name, X(q[0]), Y(q[1])); g.font = `500 ${s * .8 * k}px DM Sans, sans-serif`; g.fillText(size(b.x1 - b.x0, b.y1 - b.y0), X(q[0]), Y(q[1]) + s * 1.15 * k); }
  g.lineWidth = .016 * k; g.font = `600 ${.26 * k}px DM Sans, sans-serif`; const dim = (a, b, y, t) => { g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); for (const x of [a, b]) { g.moveTo(x - .1 * k, y + .1 * k); g.lineTo(x + .1 * k, y - .1 * k); } g.stroke(); g.fillText(t, (a + b) / 2, y - .12 * k); }; dim(X(x0 + M), X(x0 + W - M), .85 * k, single(size)(W - 2 * M)); g.save(); g.translate(0, c.height); g.rotate(-Math.PI / 2); dim(M * k, c.height - M * k, .85 * k, single(size)(D - 2 * M)); g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false })); m.rotation.x = -Math.PI / 2; const p = V.pos(x0 + W / 2, y0 + D / 2, .09); m.position.copy(p); return m;
}

/** One length in the unit of the visitor: the second half of "7.20 × 4.20 m". */
const single = (size) => (v) => size(v, v).split(" × ")[1];
export function ride({ $, clock, size }) {
  const box = $("ride"), CH = [...box.querySelectorAll("[data-from]")], rail = [...box.querySelectorAll("#rail button")], still = matchMedia("(prefers-reduced-motion: reduce)"); let V = null, sheet = null, p = 0, inside = false, hour = -1, base = 0, room = null, spot = null;
  const from = (i) => (i ? +CH[i].dataset.from : 0), goal = () => { const r = box.getBoundingClientRect(), l = r.height - innerHeight; return l > 0 ? cl(-r.top / l) : 0; };
  rail.forEach((b) => { b.onclick = () => { const l = box.offsetHeight - innerHeight; scrollTo({ top: box.offsetTop + l * +b.dataset.at, behavior: still.matches ? "auto" : "smooth" }); }; });
  function text() {
    for (const c of CH) { const a = +c.dataset.from, b = +c.dataset.to, o = Math.min(a <= 0 ? 1 : cl((p - a) / .03), b >= 1 ? 1 : cl((b - p) / .03)); c.style.opacity = o; c.style.transform = `translateY(${((p < (a + b) / 2 ? 1 : -1) * (1 - o) * 26).toFixed(1)}px)`; c.inert = o < .5; }
    rail.forEach((b, i) => b.setAttribute("aria-current", p >= from(i) && (i === rail.length - 1 || p < from(i + 1)))); $("rclock").textContent = clock(Math.round(line(HOURS, p) * 4) / 4); $("rveil").style.opacity = cl(1 - Math.abs(p - IN) / .022); $("rhint").style.opacity = cl(1 - p / .04);
  }
  /** One frame. The position of the page decides everything, so the scene also runs backwards. */
  function frame(dt) {
    const g = goal(); p = still.matches ? g : p + (g - p) * Math.min(1, dt * 7); if (Math.abs(g - p) < .0004) p = g; text(); const h = line(HOURS, p); if (Math.abs(h - hour) > .04) { hour = h; V.time(h, PLACE, DAY); const up = V.up; $("rday").style.opacity = part(p, .2, .4) * cl((up - .55) * 2.2); $("rdawn").style.opacity = part(p, .2, .44) * cl(1 - Math.abs(up - .5) * 1.7); }
    if (p >= IN !== inside) { inside = p >= IN; hour = -1; if (inside) { V.cam.clearViewOffset(); V.shell.scale.y = 1; for (const s of V.stage.children) s.scale.setScalar(1); room = V.home.rooms.find((r) => r.type === "living") || V.home.rooms[0]; V.set("walk", room); V.goRoom(room, true); V.fly = null; V.still = true; base = V.yaw; spot = V.cam.position.clone(); } else { V.still = false; V.set("hero"); } }
    if (inside) { const t = part(p, IN, 1); V.yaw = base + (t - .5) * .9; V.pitch = -.05; return; }
    const G = part(p, .1, .25), F = part(p, .27, .4); V.shell.scale.y = Math.max(.012, G); if (sheet) { sheet.material.opacity = 1 - part(p, .15, .25); sheet.visible = p < .25; }
    const st = V.stage.children, n = st.length || 1; V.stage.scale.setScalar(1); st.forEach((s, i) => { s.scale.setScalar(Math.max(.001, ease(cl(F * 1.9 - i / n * .9)))); });
    const a = line(KEYS, p, 1, ease), e = line(KEYS, p, 2, ease) * Math.PI / 180, W = V.canvas.clientWidth, HH = V.canvas.clientHeight, tall = W / HH < 1, d = (V.span || 10) * line(KEYS, p, 3, ease) * (tall ? 2.55 : W / HH < 1.45 ? 1.95 : 1.62), y = line(KEYS, p, 4, ease), z = 1 - part(p, .66, .75);
    V.cam.up.set(0, 1, 0); V.cam.position.set(Math.sin(a) * Math.cos(e) * d, Math.sin(e) * d + y, Math.cos(a) * Math.cos(e) * d); V.cam.lookAt(0, y, 0); tall ? V.cam.setViewOffset(W, HH, 0, -HH * .2 * z, W, HH) : V.cam.setViewOffset(W, HH, (document.documentElement.dir === "rtl" ? W : -W) * .17 * z, 0, W, HH);
  }
  return {
    start(v) { V = v; hour = -1; inside = false; V.still = false; V.grow = 1; p = goal(); sheet = paper(V, V.home, size); V.scene.add(sheet); V.ride = frame; frame(.016); },
    stop() { if (!V?.ride) return; V.ride = null; V.still = false; V.cam.clearViewOffset(); V.shell.scale.y = 1; for (const s of V.stage.children) s.scale.setScalar(1); if (sheet) { sheet.removeFromParent(); sheet.material.map.dispose(); sheet.geometry.dispose(); sheet = null; } }, text,
  };
}
