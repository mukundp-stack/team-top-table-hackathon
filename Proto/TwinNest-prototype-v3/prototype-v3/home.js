// TwinNest prototype: home data and geometry. No 3D code here.
// Units: metres. Origin: top left of the plan. x goes right, y goes down.

export const SAMPLE = {
  id: "sample", name: "Sample 2-bedroom flat", sample: true, height: 2.8, northDeg: 0, scaleFrom: "plan",
  walls: [
    ["w1", 0, 0, 10.8, 0, "outer"], ["w2", 10.8, 0, 10.8, 7.8, "outer"], ["w3", 0, 7.8, 10.8, 7.8, "outer"], ["w4", 0, 0, 0, 7.8, "outer"],
    ["w5", 3.6, 0, 3.6, 3.6, "inner"], ["w6", 5.6, 0, 5.6, 3.6, "inner"], ["w7", 3.6, 2.4, 5.6, 2.4, "inner"], ["w8", 9, 0, 9, 3.6, "inner"],
    ["w9", 9, 2.4, 10.8, 2.4, "inner"], ["w10", 0, 3.6, 10.8, 3.6, "inner"], ["w11", 7.2, 3.6, 7.2, 7.8, "inner"], ["w12", 7.2, 6.6, 10.8, 6.6, "inner"],
    ["w13", 0, 7.8, 0, 9.2, "railing"], ["w14", 0, 9.2, 4, 9.2, "railing"], ["w15", 4, 7.8, 4, 9.2, "railing"],
  ].map(([id, x1, y1, x2, y2, kind]) => ({ id, x1, y1, x2, y2, kind })),
  openings: [
    ["d1", "entry", 10.8, 7.2, .95], ["o1", "gap", 7.2, 7.2, 1], ["d2", "door", 3.6, 3, .9], ["d3", "door", 4.6, 2.4, .75], ["o2", "gap", 4.6, 3.6, 1.4],
    ["d4", "door", 5.6, 3, .9], ["d5", "door", 9, 1.4, .75], ["d6", "door", 7.2, 5.1, .9], ["d7", "door", 9.9, 3.6, .8], ["d8", "sliding", 2, 7.8, 1.8],
    ["n1", "window", 1.8, 0, 1.5], ["n2", "vent", 4.6, 0, .6], ["n3", "window", 7.3, 0, 1.5], ["n4", "vent", 9.9, 0, .6], ["n5", "window", 0, 5.4, 1.8],
    ["n6", "window", 10.8, 5.1, 1.2], ["n7", "vent", 10.8, 3, .6], ["n8", "window", 5.6, 7.8, 1.5],
  ].map(([id, kind, x, y, width]) => ({ id, kind, x, y, width })),
  rooms: [
    ["r1", "Bedroom 1", "bedroom", 0, 0, 3.6, 3.6], ["r2", "Bathroom", "bathroom", 3.6, 0, 5.6, 2.4], ["r3", "Passage", "passage", 3.6, 2.4, 5.6, 3.6],
    ["r4", "Main bedroom", "bedroom", 5.6, 0, 9, 3.6], ["r5", "Main bathroom", "bathroom", 9, 0, 10.8, 2.4], ["r6", "Utility", "utility", 9, 2.4, 10.8, 3.6],
    ["r7", "Living and dining", "living", 0, 3.6, 7.2, 7.8], ["r8", "Kitchen", "kitchen", 7.2, 3.6, 10.8, 6.6], ["r9", "Foyer", "foyer", 7.2, 6.6, 10.8, 7.8],
    ["r10", "Balcony", "balcony", 0, 7.8, 4, 9.2],
  ].map(([id, name, type, a, b, c, d]) => ({ id, name, type, poly: [[a, b], [c, b], [c, d], [a, d]] })),
  // Furniture for the look of the sample: type, centre x, centre y, turn (0 = back to the top of the plan), width, depth, height
  staging: [
    ["bed", 1.12, 1.5, 90, 1.6, 2, .95], ["wardrobe", 1.1, 3.22, 180, 1.5, .6, 2.1], ["bed", 7.2, 1.3, 0, 1.6, 2, .95], ["wardrobe", 7.8, 3.22, 180, 1.8, .6, 2.1],
    ["rug", 2.25, 5.4, 90, 2.4, 1.7, .02], ["sofa", .76, 5.4, 90, 2.1, .9, .82], ["table", 2.15, 5.4, 90, 1.1, .55, .4], ["armchair", 3.55, 5.4, 270, .8, .8, .8],
    ["tv", 2.4, 3.9, 0, 1.6, .4, 1.3], ["dining", 5.5, 6.1, 0, 1.6, .9, .75], ["plant", .42, 7.38, 0, .45, .45, 1.3], ["plant", 6.8, 4, 0, .4, .4, 1.1],
    ["stove", 10.38, 5.5, 270, 2, .6, .9], ["counter", 9, 6.22, 180, 2, .6, .9], ["fridge", 7.64, 6.16, 180, .7, .7, 1.8],
    ["wc", 4.02, .6, 90, .4, .65, .8], ["basin", 3.92, 1.45, 90, .55, .45, .85], ["shower", 5.08, .55, 0, .85, .85, 2],
    ["wc", 10.36, 1.6, 270, .4, .65, .8], ["shower", 10.24, .56, 0, .85, .85, 2], ["basin", 9.6, 2.11, 180, .55, .45, .85],
    ["washer", 9.42, 2.8, 90, .6, .6, .85], ["cabinet", 8.1, 6.82, 0, .9, .3, .9], ["plant", .45, 8.8, 0, .45, .45, 1.2], ["armchair", 3.3, 8.6, 270, .7, .7, .75],
  ].map(([type, x, y, turn, w, d, h]) => ({ type, x, y, turn, w, d, h })),
};

export const TYPES = ["living", "bedroom", "kitchen", "bathroom", "balcony", "passage", "foyer", "utility", "study", "dining", "prayer", "other"];
export const OPEN = {
  entry: { sill: 0, h: 2.1, label: "main door" }, door: { sill: 0, h: 2.1, label: "door" }, sliding: { sill: 0, h: 2.2, label: "sliding door" },
  gap: { sill: 0, h: 2.3, label: "open passage" }, window: { sill: .9, h: 1.25, label: "window" }, vent: { sill: 1.6, h: .5, label: "small window" },
};
export const PRESETS = [
  ["Sofa, 3 seats", "sofa", 2.1, .9, .82], ["Bed, queen", "bed", 1.6, 2, .95], ["Bed, king", "bed", 1.8, 2, .95], ["Bed, single", "bed", .9, 2, .9],
  ["Wardrobe", "wardrobe", 1.8, .6, 2.1], ["Dining table", "dining", 1.6, .9, .75], ["Desk", "table", 1.2, .6, .75], ["Fridge", "fridge", .75, .7, 1.8], ["Washing machine", "washer", .6, .6, .85],
].map(([name, type, w, d, h]) => ({ name, type, w, d, h }));

export const copy = (o) => JSON.parse(JSON.stringify(o));
export const thick = (w) => (w.kind === "outer" ? .2 : w.kind === "railing" ? .08 : .12);
export const len = (w) => Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
export const box = (p) => { const x = p.map((q) => q[0]), y = p.map((q) => q[1]); return { x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...y), y1: Math.max(...y) }; };
export const homeBox = (h) => (h.walls.length ? wallBox(h) : { x0: 0, y0: 0, x1: h.canvas?.[0] || 12, y1: h.canvas?.[1] || 9 });
const wallBox = (h) => box(h.walls.flatMap((w) => [[w.x1, w.y1], [w.x2, w.y2]]));
export const area = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0) / 2);
export const centre = (p) => { // the middle for a rectangle; a point well inside for other shapes
  const b = box(p), m = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2]; if (inside(m, p)) return m;
  let best = p[0], v = -1; for (let i = 1; i < 12; i++) for (let j = 1; j < 12; j++) { const q = [b.x0 + (b.x1 - b.x0) * i / 12, b.y0 + (b.y1 - b.y0) * j / 12]; if (inside(q, p)) { const d = edgeDist(q, p); if (d > v) v = d, best = q; } } return best;
};
export function inside([x, y], p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [m, n] = p[j]; if (b > y !== n > y && x < (m - a) * (y - b) / (n - b) + a) c = !c; } return c; }
export function near(px, py, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L)) : 0; const x = x1 + t * dx, y = y1 + t * dy; return { x, y, t, d: Math.hypot(px - x, py - y) }; }
const edgeDist = ([x, y], p) => Math.min(...p.map((a, i) => { const b = p[(i + 1) % p.length]; return near(x, y, a[0], a[1], b[0], b[1]).d; }));
export const roomAt = (h, x, y) => h.rooms.find((r) => inside([x, y], r.poly));
export function wallOf(h, o) { let best = null; for (const w of h.walls) { if (w.kind === "railing" && o.kind !== "gap") continue; const n = near(o.x, o.y, w.x1, w.y1, w.x2, w.y2); if (n.d < .35 && (!best || n.d < best.n.d)) best = { w, n }; } return best; }

/** Walls cut at every crossing, each with its openings. offset = distance from the start to the middle of the opening. */
export function pieces(h) {
  const out = [];
  for (const w of h.walls) {
    const L = len(w); if (L < .05) continue; const ux = (w.x2 - w.x1) / L, uy = (w.y2 - w.y1) / L, cuts = [0, L];
    const os = h.openings.filter((o) => wallOf(h, o)?.w === w).map((o) => ({ ...o, at: (o.x - w.x1) * ux + (o.y - w.y1) * uy }));
    for (const v of h.walls) if (v !== w) for (const [x, y] of [[v.x1, v.y1], [v.x2, v.y2]]) { const n = near(x, y, w.x1, w.y1, w.x2, w.y2), at = n.t * L; if (n.d < .06 && at > .15 && at < L - .15 && !os.some((o) => Math.abs(o.at - at) < o.width / 2)) cuts.push(at); }
    cuts.sort((a, b) => a - b); const c = cuts.filter((v, i) => !i || v - cuts[i - 1] > .05);
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      out.push({ id: `${w.id}.${i}`, wall: w, ux, uy, x: w.x1 + ux * a, y: w.y1 + uy * a, L: b - a, t: thick(w), first: i === 0, last: i === c.length - 2,
        openings: os.filter((o) => o.at >= a && o.at < b).map((o) => { const width = Math.min(o.width, b - a - .06); return { ...o, width, offset: Math.max(width / 2 + .03, Math.min(b - a - width / 2 - .03, o.at - a)) }; }).sort((p, q) => p.offset - q.offset) });
    }
  }
  return out;
}

/** Lines that stop a person who walks. Doors and gaps are open; the main door is closed. */
export function solids(h) {
  const s = []; for (const p of pieces(h)) { let at = 0; const add = (a, b) => b - a > .02 && s.push({ x1: p.x + p.ux * a, y1: p.y + p.uy * a, x2: p.x + p.ux * b, y2: p.y + p.uy * b, r: p.t / 2 }); for (const o of p.openings) if (["door", "gap", "sliding"].includes(o.kind)) { add(at, o.offset - o.width / 2); at = o.offset + o.width / 2; } add(at, p.L); }
  return s;
}

/** The buyer corrects a room size. The plan stretches along that line, so walls stay joined. */
export function resize(h, roomId, axis, size) {
  const b = box(h.rooms.find((r) => r.id === roomId).poly), a0 = axis === "x" ? b.x0 : b.y0, a1 = axis === "x" ? b.x1 : b.y1, d = size - (a1 - a0);
  const f = (v) => v <= a0 + .001 ? v : v >= a1 - .001 ? v + d : a0 + (v - a0) * size / (a1 - a0); return mapAxis(h, axis, f);
}
export function mapAxis(h, axis, f) {
  const n = copy(h), X = axis !== "y", Y = axis !== "x", R = (v) => Math.round(v * 1000) / 1000;
  for (const w of n.walls) { if (X) w.x1 = R(f(w.x1)), w.x2 = R(f(w.x2)); if (Y) w.y1 = R(f(w.y1)), w.y2 = R(f(w.y2)); }
  for (const o of [...n.openings, ...(n.staging || [])]) { if (X) o.x = R(f(o.x)); if (Y) o.y = R(f(o.y)); }
  for (const r of n.rooms) r.poly = r.poly.map(([x, y]) => [X ? R(f(x)) : x, Y ? R(f(y)) : y]);
  if (n.photo) { const p = n.photo; if (axis === "xy") p.m = p.m.map((v) => v * f(1)); else p.off = true; }
  if (n.canvas && axis === "xy") n.canvas = n.canvas.map((v) => R(f(v)));
  return n;
}

// ---- Furniture Fit Check ----
export const WALK = .6; // free space to walk, in metres. An assumption from the feature card.
const half = (i) => (i.turn % 180 ? [i.d / 2, i.w / 2] : [i.w / 2, i.d / 2]);
export const foot = (i, m = 0) => { const [a, b] = half(i); return { x0: i.x - a - m, x1: i.x + a + m, y0: i.y - b - m, y1: i.y + b + m }; };
const hit = (a, b) => a.x0 < b.x1 - .005 && a.x1 > b.x0 + .005 && a.y0 < b.y1 - .005 && a.y1 > b.y0 + .005;
const inRoom = (h, room, i) => { // inside the wall faces, not the wall centre lines
  const f = foot(i), c = [[f.x0, f.y0], [f.x1, f.y0], [f.x1, f.y1], [f.x0, f.y1]]; if (!c.every((q) => inside([q[0] + (q[0] < i.x ? .001 : -.001), q[1] + (q[1] < i.y ? .001 : -.001)], room.poly))) return false;
  if (room.poly.some(([x, y]) => x > f.x0 + .01 && x < f.x1 - .01 && y > f.y0 + .01 && y < f.y1 - .01)) return false;
  for (const w of h.walls) { const t = thick(w) / 2; if (hit(f, { x0: Math.min(w.x1, w.x2) - t, x1: Math.max(w.x1, w.x2) + t, y0: Math.min(w.y1, w.y2) - t, y1: Math.max(w.y1, w.y2) + t })) return false; } return true;
};
export function doorsOf(h, room) { return h.openings.filter((o) => ["door", "entry", "gap", "sliding"].includes(o.kind)).map((o) => { const m = wallOf(h, o); if (!m) return null; const v = Math.abs(m.w.x2 - m.w.x1) < Math.abs(m.w.y2 - m.w.y1); const touch = [-.3, .3].some((s) => inside(v ? [o.x + s, o.y] : [o.x, o.y + s], room.poly)); return touch ? { ...o, zone: v ? { x0: o.x - .7, x1: o.x + .7, y0: o.y - o.width / 2, y1: o.y + o.width / 2 } : { x0: o.x - o.width / 2, x1: o.x + o.width / 2, y0: o.y - .7, y1: o.y + .7 } } : null; }).filter(Boolean); }
/** Checks one position. Returns a problem, or null. */
export function clash(h, room, item, others = [], doors = doorsOf(h, room)) {
  if (!inRoom(h, room, item)) return "wall"; const f = foot(item);
  if (doors.some((d) => hit(f, d.zone))) return "door"; if (others.some((o) => o !== item && hit(f, foot(o)))) return "item"; return null;
}
/** Free space on the best open side of the piece, up to 2 m. */
function walkSpace(h, room, item, others, doors) { let best = 0; for (const [sx, sy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { let g = 0; while (g < 2) { const s = g + .05, t = { ...item, x: item.x + sx * s, y: item.y + sy * s }; const c = clash(h, room, t, others, []); if (c) break; g = s; } best = Math.max(best, g); } return best; }
export function fit(h, room, piece, others = []) {
  const b = box(room.poly), doors = doorsOf(h, room), found = []; let blocked = null;
  for (const turn of [0, 90, 180, 270]) {
    const [a, c] = half({ ...piece, turn });
    for (let x = b.x0 + a; x <= b.x1 - a + .001; x += .1) for (let y = b.y0 + c; y <= b.y1 - c + .001; y += .1) {
      const i = { ...piece, turn, x, y }, back = turn === 0 ? y - c - b.y0 : turn === 180 ? b.y1 - y - c : turn === 90 ? x - a - b.x0 : b.x1 - x - a; if (back > .22) continue;
      const why = clash(h, room, i, others, doors); if (!why) found.push({ i, back, mid: turn % 180 ? Math.abs(y - (b.y0 + b.y1) / 2) : Math.abs(x - (b.x0 + b.x1) / 2) }); else if (why !== "wall") blocked = blocked === "door" ? "door" : why;
    }
  }
  const pass = doors.filter((d) => d.kind !== "sliding" || room.type === "balcony"), own = Math.max(0, ...pass.map((d) => d.width)), main = h.openings.find((o) => o.kind === "entry"), wide = main ? Math.min(own, main.width) : own, dims = [piece.w, piece.d, piece.h].sort((p, q) => p - q);
  const through = !pass.length ? null : { ok: dims[0] <= wide - .02 && dims[1] <= 2.08, wide }, W = b.x1 - b.x0 - .16, D = b.y1 - b.y0 - .16;
  if (!found.length) return { ok: false, blocked, through, inner: [W, D], over: Math.max(0, Math.min(Math.max(piece.w - W, piece.d - D), Math.max(piece.w - D, piece.d - W))) };
  found.sort((p, q) => p.mid + p.back * 2 - q.mid - q.back * 2); let best = null;
  for (const f of found.slice(0, 60)) { const g = walkSpace(h, room, f.i, others, doors); if (!best || g > best.gap + .25) best = { item: f.i, gap: g }; if (best.gap >= 1.2) break; }
  return { ok: true, item: best.item, gap: best.gap, tight: best.gap < WALK, through, inner: [W, D] };
}

/** A place to stand: the point of the room that is farthest from walls and furniture. */
export function freeSpot(h, room, items = []) {
  const b = box(room.poly); let best = centre(room.poly), v = -9;
  for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) { const q = [b.x0 + (b.x1 - b.x0) * i / 20, b.y0 + (b.y1 - b.y0) * j / 20]; if (!inside(q, room.poly)) continue; let d = Math.min(edgeDist(q, room.poly), .9); for (const k of items) { if (k.type === "rug") continue; const f = foot(k); d = Math.min(d, Math.hypot(Math.max(f.x0 - q[0], 0, q[0] - f.x1), Math.max(f.y0 - q[1], 0, q[1] - f.y1))); } if (d > v) v = d, best = q; } return best;
}

/** Direction of the sun: degrees from north (clockwise) and height, for a local solar hour. */
export function sun(lat, day, hour) { const r = Math.PI / 180, dec = -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365) * r, H = (hour - 12) * 15 * r, p = lat * r; const alt = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H)); const az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.sin(dec) * Math.cos(p) - Math.cos(dec) * Math.sin(p) * Math.cos(H)); return { alt: alt / r, az: (az / r + 360) % 360 }; }

// ---- From the answer of the AI (pixels) to a clean home (metres) ----
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
/** A photo of paper is often turned. Finds the turn of the horizontal and of the vertical walls, and makes the plan straight. */
export function straighten(raw) {
  const turn = (up) => { const a = (raw.walls || []).map((w) => { let dx = up ? w.y2 - w.y1 : w.x2 - w.x1, dy = up ? w.x2 - w.x1 : w.y2 - w.y1; if (dx < 0) dx = -dx, dy = -dy; return [Math.atan2(dy, dx), Math.hypot(dx, dy)]; }).filter(([t, l]) => l > 0 && Math.abs(t) < .35).sort((p, q) => p[0] - q[0]); let s = a.reduce((x, q) => x + q[1], 0) / 2; for (const [t, l] of a) if ((s -= l) <= 0) return t; return 0; };
  const p = turn(false), q = turn(true); if (Math.abs(p) < .006 && Math.abs(q) < .006) return { raw, m: [1, 0, 0, 1] }; // Image point = X * (cos p, sin p) + Y * (sin q, cos q)
  const a = Math.cos(p), b = Math.sin(p), c = Math.sin(q), d = Math.cos(q), D = a * d - b * c, m = [d / D, -b / D, -c / D, a / D], f = (x, y) => [m[0] * x + m[2] * y, m[1] * x + m[3] * y], n = copy(raw);
  for (const w of n.walls) { [w.x1, w.y1] = f(+w.x1, +w.y1); [w.x2, w.y2] = f(+w.x2, +w.y2); } for (const o of n.openings || []) [o.x, o.y] = f(+o.x, +o.y); for (const k of n.rooms || []) if (Array.isArray(k.corners)) k.corners = k.corners.map((e) => (Array.isArray(e) ? f(+e[0], +e[1]) : e)); return { raw: n, m };
}
export function fromReading(given, name = "Your home") {
  const { raw, m: M } = straighten(given), num = (v) => (Number.isFinite(+v) && v !== null ? +v : NaN), walls = (raw.walls || []).map((w) => ({ kind: w.kind === "outer" ? "outer" : w.kind === "railing" ? "railing" : "inner", x1: num(w.x1), y1: num(w.y1), x2: num(w.x2), y2: num(w.y2) })).filter((w) => [w.x1, w.y1, w.x2, w.y2].every(Number.isFinite));
  const rooms = (raw.rooms || []).filter((r) => Array.isArray(r.corners) && r.corners.length > 2 && r.corners.every((c) => Array.isArray(c) && c.every((v) => Number.isFinite(num(v)))));
  if (walls.length < 3 || !rooms.length) throw new Error("no-plan");
  // Scale: compare the sizes printed on the plan with the pixels.
  const s = []; for (const r of rooms) { const b = box(r.corners), W = b.x1 - b.x0, D = b.y1 - b.y0, p = (r.size_m || []).map(num); if (p.length === 2 && p.every((v) => v > .5 && v < 40)) { const o = Math.abs(Math.log(W / p[0] / (D / p[1]))) <= Math.abs(Math.log(W / p[1] / (D / p[0]))) ? p : [p[1], p[0]]; s.push(W / o[0], D / o[1]); } }
  let k, from = "printed sizes"; if (s.length >= 2) k = med(s); else { const d = (raw.openings || []).filter((o) => o.kind === "door").map((o) => num(o.width)).filter((v) => v > 3); if (d.length) k = med(d) / .85, from = "door width"; else { const b = box(walls.flatMap((w) => [[w.x1, w.y1], [w.x2, w.y2]])); k = Math.max(b.x1 - b.x0, b.y1 - b.y0) / 10; from = "a guess"; } }
  const B = box(walls.flatMap((w) => [[w.x1, w.y1], [w.x2, w.y2]])), X = (v) => (num(v) - B.x0) / k, Y = (v) => (num(v) - B.y0) / k;
  let W = walls.map((w, i) => ({ id: "w" + (i + 1), kind: w.kind, x1: X(w.x1), y1: Y(w.y1), x2: X(w.x2), y2: Y(w.y2) })).filter((w) => len(w) > .25);
  for (const w of W) { const a = Math.abs(Math.atan2(w.y2 - w.y1, w.x2 - w.x1) * 180 / Math.PI) % 180; if (a < 8 || a > 172) w.y1 = w.y2 = (w.y1 + w.y2) / 2; else if (Math.abs(a - 90) < 8) w.x1 = w.x2 = (w.x1 + w.x2) / 2; }
  // Put lines that are almost the same on one line, so walls join.
  const lines = (vals) => { const c = []; for (const v of [...vals].sort((a, b) => a - b)) { const l = c[c.length - 1]; if (l && v - l[l.length - 1] < .16 && v - l[0] < .3) l.push(v); else c.push([v]); } return c.map((l) => l.reduce((a, b) => a + b) / l.length); };
  const lx = lines(W.filter((w) => w.x1 === w.x2).map((w) => w.x1)), ly = lines(W.filter((w) => w.y1 === w.y2).map((w) => w.y1)), R = (v) => Math.round(v * 100) / 100;
  const snap = (v, l, m) => { let b = v, d = m; for (const q of l) if (Math.abs(q - v) < d) d = Math.abs(q - v), b = q; return R(b); };
  for (const w of W) { const v = w.x1 === w.x2, z = w.y1 === w.y2; w.x1 = snap(w.x1, lx, v ? .3 : .32); w.x2 = v ? w.x1 : snap(w.x2, lx, .32); w.y1 = snap(w.y1, ly, z ? .3 : .32); w.y2 = z ? w.y1 : snap(w.y2, ly, .32); }
  W = W.filter((w) => len(w) > .25);
  const h = { id: "own", name, sample: false, height: 2.8, northDeg: (((num(raw.north_deg) || 0) - Math.atan2(-M[1], M[3]) * 180 / Math.PI) % 360 + 360) % 360, northFound: Number.isFinite(num(raw.north_deg)), scaleFrom: from, labels: Math.max(num(raw.labels) || 0, rooms.length), walls: W, openings: [], staging: [],
    rooms: rooms.map((r, i) => ({ id: "r" + (i + 1), name: String(r.name || "Room " + (i + 1)).slice(0, 40), type: TYPES.includes(r.type) ? r.type : "other", poly: r.corners.map(([x, y]) => [snap(X(x), lx, .4), snap(Y(y), ly, .4)]) })).filter((r) => area(r.poly) > .4) };
  if (!h.rooms.length) throw new Error("no-plan"); let n = 0;
  for (const o of raw.openings || []) { const q = { id: "a" + ++n, kind: OPEN[o.kind] ? o.kind : "door", x: X(o.x), y: Y(o.y), width: Math.min(4, Math.max(.45, num(o.width) / k || .85)) }; if (![q.x, q.y].every(Number.isFinite)) continue; const m = wallOf(h, q); if (m) { q.x = R(m.n.x); q.y = R(m.n.y); q.width = R(q.width); h.openings.push(q); } }
  h.photo = { m: [M[0] / k, M[1] / k, M[2] / k, M[3] / k, -B.x0 / k, -B.y0 / k], w: raw.width, h: raw.height }; return h;
}

const doorCount = (h) => h.openings.filter((o) => ["door", "entry", "gap", "sliding"].includes(o.kind)).length, lightCount = (h) => h.openings.filter((o) => ["window", "vent", "sliding"].includes(o.kind)).length;
/** The reading missed a lot: the user must know this before anything else. */
export function poor(h) { const n = h.rooms.length; if (!h.labels) return ""; if (n < h.labels - 1 && n < h.labels * .8) return `The plan shows ${h.labels} room names, but we found ${n} rooms.`; if (n > 1 && !doorCount(h)) return "We found no doors."; return lightCount(h) ? "" : "We found no windows."; }
/** Problems that stop the 3D view. Without a door and a window, the home is an empty box. */
export function mainProblems(h) { const out = []; if (!doorCount(h)) out.push("The home has no door. Tap a wall to add a door."); if (!lightCount(h)) out.push("The home has no window. Tap a wall to add a window."); if (h.scaleFrom === "a guess") out.push("The plan has no scale. Tap one wall and type its real length."); return out; }
/** Problems that the buyer must know about before the 3D home is made. */
export function review(h) {
  const out = []; if (h.scaleFrom === "door width") out.push("The plan has no sizes that we could read. We used the door width. Check one room size.");
  const start = h.openings.find((o) => o.kind === "entry"); if (!start) out.push("We did not find the main door. You can still walk inside.");
  const way = new Map(h.rooms.map((r) => [r.id, new Set()])); for (const o of h.openings) { if (["window", "vent"].includes(o.kind)) continue; const t = h.rooms.filter((r) => doorsOf({ ...h, openings: [o] }, r).length); for (const a of t) for (const b of t) if (a !== b) way.get(a.id).add(b.id); }
  // Rooms that share an edge without a wall are open to each other.
  for (const a of h.rooms) for (const b of h.rooms) if (a.id < b.id) for (let i = 0; i < a.poly.length; i++) { const p = a.poly[i], q = a.poly[(i + 1) % a.poly.length], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (edgeDist(m, b.poly) < .1 && !h.walls.some((w) => near(m[0], m[1], w.x1, w.y1, w.x2, w.y2).d < .12)) way.get(a.id).add(b.id), way.get(b.id).add(a.id); }
  const big = [...h.rooms].sort((a, b) => area(b.poly) - area(a.poly))[0], seen = new Set([big.id]), q = [big.id]; while (q.length) for (const x of way.get(q.pop())) if (!seen.has(x)) seen.add(x), q.push(x);
  const lost = h.rooms.filter((r) => !seen.has(r.id)); if (lost.length) out.push(`No door found for: ${lost.map((r) => r.name).join(", ")}. Tap a wall to add a door.`); return out;
}

/** Example furniture for a home from a plan. Each piece must pass the fit check, so nothing blocks a door. */
export function furnish(h) {
  const SET = {
    living: [["sofa", 2.1, .9, .82], ["sofa", 1.6, .85, .82], ["tv", 1.5, .4, 1.3], ["dining", 1.4, .85, .75], ["plant", .42, .42, 1.2]], bedroom: [["bed", 1.6, 2, .95], ["bed", 1.2, 1.9, .9], ["wardrobe", 1.8, .6, 2.1], ["wardrobe", 1.2, .6, 2.1]],
    dining: [["dining", 1.6, .9, .75], ["dining", 1.1, .75, .75]], prayer: [["shelf", .9, .32, 1.8]],
    kitchen: [["counter", 1.8, .6, .9], ["counter", 1.2, .6, .9], ["stove", 1.2, .6, .9], ["stove", .7, .6, .9], ["fridge", .7, .7, 1.8]], bathroom: [["wc", .4, .65, .8], ["basin", .55, .45, .85], ["shower", .85, .85, 2]], balcony: [["plant", .4, .4, 1.1]], study: [["table", 1.2, .6, .75], ["shelf", 1.2, .32, 1.8]], utility: [["washer", .6, .6, .85]],
  }, out = [];
  const sub = { ...h, __s: solids(h) }, place = (r, list) => {
    const here = [], in_ = doorsOf(h, r).filter((d) => d.kind !== "sliding" || r.type === "balcony").map((d) => [[.5, 0], [-.5, 0], [0, .5], [0, -.5]].map(([a, b]) => [d.x + a, d.y + b]).find((q) => inside(q, r.poly))).filter(Boolean), open = (items) => !in_.length || [freeSpot(h, r, items), ...in_.slice(1)].every((q) => way(sub, in_[0], q, items, .2, box(r.poly))), dining = r.type === "dining" || (/din/i.test(r.name) && !/liv/i.test(r.name)); for (const [type, w, d, hh] of list) {
      if (here.some((i) => i.type === type) || (dining && type === "sofa") || (!dining && type === "dining" && area(r.poly) < 20)) continue;
      const a = fit(h, r, { type, w, d, h: hh }, here); if (!a.ok || (a.gap < .5 && type !== "plant" && r.type !== "bathroom")) continue; const i = { type, w, d, h: hh, x: a.item.x, y: a.item.y, turn: a.item.turn };
      if (type === "dining") { const c = centre(r.poly), t = { ...i, x: c[0], y: c[1] }; if (!clash(h, r, { ...t, w: w + .4, d: d + 1 }, here)) Object.assign(i, t); }
      if (!open([...here, i])) continue; here.push(i); if (type === "sofa") { const s = { 0: [0, 1], 90: [1, 0], 180: [0, -1], 270: [-1, 0] }[i.turn], t = { type: "table", w: 1.1, d: .55, h: .4, turn: i.turn, x: i.x + s[0] * 1.2, y: i.y + s[1] * 1.2 }; if (!clash(h, r, t, here) && open([...here, t])) here.push(t); }
    } return here;
  };
  for (const r of h.rooms) { const list = SET[r.type] || [], kinds = (l) => new Set(l.map((i) => i.type)).size, a = place(r, list), b = r.type === "bedroom" && kinds(a) < 2 ? place(r, [...list].reverse()) : a; out.push(...(kinds(b) > kinds(a) ? b : a));
  } return out;
}

// ---- Editor ----
/** Gross internal area: the floor area inside the outer walls, with the internal walls. Balconies are not included. */
export function innerArea(h) { const a = h.rooms.filter((r) => r.type !== "balcony").reduce((s, r) => s + area(r.poly), 0), o = h.walls.filter((w) => w.kind === "outer"); return Math.max(0, a - o.reduce((s, w) => s + len(w), 0) * .1 + .04); }
const upright = (w) => Math.abs(w.x1 - w.x2) < .02, r3 = (v) => Math.round(v * 1000) / 1000;
/** Moves a wall across its direction. Walls, rooms and openings that touch it follow. */
export function moveWall(h, id, d) {
  const n = copy(h), w = n.walls.find((q) => q.id === id), v = upright(w), k = v ? "x" : "y", o = v ? "y" : "x", c = w[k + "1"], a = Math.min(w[o + "1"], w[o + "2"]) - .06, b = Math.max(w[o + "1"], w[o + "2"]) + .06, on = (p, q) => Math.abs(p - c) < .06 && q > a && q < b;
  const [X, Y] = v ? [0, 1] : [1, 0]; // A corner moves only if its room has a side on this wall. A room that only touches the end of the wall stays.
  for (const r of n.rooms) { const P = r.poly, side = P.map((p, i) => { const q = P[(i + 1) % P.length]; return Math.abs(p[X] - c) < .06 && Math.abs(q[X] - c) < .06 && Math.min(Math.max(p[Y], q[Y]), b) - Math.max(Math.min(p[Y], q[Y]), a) > .2; }); P.map((_, i) => side[i] || side[(i + P.length - 1) % P.length]).forEach((m, i) => { if (m) P[i][X] = r3(P[i][X] + d); }); }
  for (const q of n.openings) if (on(q[k], q[o])) q[k] = r3(q[k] + d);
  for (const q of n.walls) { const same = upright(q) === v; if (same && q !== w && !(on(q[k + "1"], q[o + "1"]) && on(q[k + "2"], q[o + "2"]))) continue; for (const e of ["1", "2"]) if (q === w || on(q[k + e], q[o + e])) q[k + e] = r3(q[k + e] + d); }
  return n;
}
export function moveOpening(h, id, x, y) { const n = copy(h), o = n.openings.find((q) => q.id === id); let best = null; for (const w of n.walls) { if (w.kind === "railing") continue; const p = near(x, y, w.x1, w.y1, w.x2, w.y2); if (!best || p.d < best.p.d) best = { p, w }; } if (!best || best.p.d > .8) return null; const L = len(best.w), m = Math.min(.5, (o.width / 2 + .05) / L), t = Math.max(m, Math.min(1 - m, best.p.t)); o.x = r3(best.w.x1 + (best.w.x2 - best.w.x1) * t); o.y = r3(best.w.y1 + (best.w.y2 - best.w.y1) * t); return n; }
const uid = () => "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const snapTo = (h, v, k) => { let b = v, d = .3; for (const w of h.walls) for (const e of ["1", "2"]) if (Math.abs(w[k + e] - v) < d) d = Math.abs(w[k + e] - v), b = w[k + e]; return Math.round(b * 100) / 100; };
/** A wall is an outer wall when there is no room on one side of it. */
export function wallKinds(h) { for (const w of h.walls) { if (w.kind === "railing") continue; const L = len(w); if (!L) continue; const nx = -(w.y2 - w.y1) / L * .3, ny = (w.x2 - w.x1) / L * .3; let gap = 0; for (const t of [.2, .5, .8]) { const x = w.x1 + (w.x2 - w.x1) * t, y = w.y1 + (w.y2 - w.y1) * t, a = roomAt(h, x + nx, y + ny), b = roomAt(h, x - nx, y - ny); if (!a || !b || a.type === "balcony" || b.type === "balcony") gap++; } w.kind = gap >= 2 ? "outer" : "inner"; } return h; }
export function addWall(h, x1, y1, x2, y2) { const n = copy(h); if (Math.abs(x2 - x1) > Math.abs(y2 - y1)) y2 = y1; else x2 = x1; const w = { id: uid(), kind: "inner", x1: snapTo(h, x1, "x"), y1: snapTo(h, y1, "y"), x2: snapTo(h, x2, "x"), y2: snapTo(h, y2, "y") }; if (w.x1 !== w.x2 && w.y1 !== w.y2) { if (Math.abs(w.x2 - w.x1) > Math.abs(w.y2 - w.y1)) w.y2 = w.y1; else w.x2 = w.x1; } if (len(w) < .3) return null; n.walls.push(w); wallKinds(n); return { home: n, id: w.id }; }
/** Adds a rectangular room, and only the walls that are missing around it. */
export function addRoom(h, x1, y1, x2, y2, name = "Room", type = "other") {
  const n = copy(h), a = snapTo(h, Math.min(x1, x2), "x"), b = snapTo(h, Math.min(y1, y2), "y"), c = snapTo(h, Math.max(x1, x2), "x"), d = snapTo(h, Math.max(y1, y2), "y"); if (c - a < .5 || d - b < .5) return null; const mid = [(a + c) / 2, (b + d) / 2]; if (roomAt(h, ...mid)) return null;
  const id = uid(); n.rooms.push({ id, name, type, poly: [[a, b], [c, b], [c, d], [a, d]] });
  for (const [p, q, r, s] of [[a, b, c, b], [c, b, c, d], [a, d, c, d], [a, b, a, d]]) { const L = Math.hypot(r - p, s - q), N = Math.max(1, Math.round(L / .1)); let from = null; const put = (t0, t1) => (t1 - t0) * L > .15 && n.walls.push({ id: uid(), kind: "outer", x1: r3(p + (r - p) * t0), y1: r3(q + (s - q) * t0), x2: r3(p + (r - p) * t1), y2: r3(q + (s - q) * t1) }); for (let i = 0; i < N; i++) { const t = (i + .5) / N, x = p + (r - p) * t, y = q + (s - q) * t, has = h.walls.some((w) => near(x, y, w.x1, w.y1, w.x2, w.y2).d < .06); if (!has && from === null) from = i / N; if (has && from !== null) put(from, i / N), from = null; } if (from !== null) put(from, 1); }
  wallKinds(n); return { home: n, id };
}
/** One known size: the whole plan gets the scale of this wall (FR-1.12). */
export function scaleWall(h, id, size) { const k = size / len(h.walls.find((w) => w.id === id)), n = mapAxis(h, "xy", (v) => v * k); for (const o of n.openings) o.width = r3(o.width * k); n.scaleFrom = "you"; return n; }
/** A room is closed when walls stand along at least 85% of its edge. */
export const closed = (h, r) => { let on = 0, all = 0; r.poly.forEach((a, i) => { const b = r.poly[(i + 1) % r.poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), N = Math.max(2, Math.round(L / .2)); for (let k = 0; k < N; k++) { const t = (k + .5) / N, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; all++; if (h.walls.some((w) => near(x, y, w.x1, w.y1, w.x2, w.y2).d < .15)) on++; } }); return on / all >= .85; };
export const anyClosed = (h) => h.rooms.some((r) => closed(h, r));
/** The shortest way on foot between two points, on a grid of 12 cm. Returns null if there is no way. */
export function way(h, from, to, items = [], body = .2, area_ = null) {
  const b = area_ || homeBox(h), g = .12, S = (h.__s || solids(h)).filter((s) => Math.max(s.x1, s.x2) > b.x0 - .5 && Math.min(s.x1, s.x2) < b.x1 + .5 && Math.max(s.y1, s.y2) > b.y0 - .5 && Math.min(s.y1, s.y2) < b.y1 + .5), W = Math.ceil((b.x1 - b.x0) / g) + 1, D = Math.ceil((b.y1 - b.y0) / g) + 1, F = items.filter((i) => i.type !== "rug").map((i) => foot(i, body)), free = (i, j) => { const x = b.x0 + i * g, y = b.y0 + j * g; return !S.some((s) => near(x, y, s.x1, s.y1, s.x2, s.y2).d < body + s.r) && !F.some((f) => x > f.x0 && x < f.x1 && y > f.y0 && y < f.y1); };
  const cell = ([x, y]) => { const i = Math.round((x - b.x0) / g), j = Math.round((y - b.y0) / g); for (let r = 0; r < 7; r++) for (let a = -r; a <= r; a++) for (let c = -r; c <= r; c++) if (Math.max(Math.abs(a), Math.abs(c)) === r && i + a >= 0 && j + c >= 0 && i + a < W && j + c < D && free(i + a, j + c)) return (j + c) * W + i + a; return -1; }, s = cell(from), e = cell(to); if (s < 0 || e < 0) return null;
  const prev = new Int32Array(W * D).fill(-2); prev[s] = -1; const q = [s]; for (let k = 0; k < q.length; k++) { const c = q[k]; if (c === e) break; const i = c % W, j = (c / W) | 0; for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + d, m = y * W + x; if (x < 0 || y < 0 || x >= W || y >= D || prev[m] !== -2 || !free(x, y)) continue; prev[m] = c; q.push(m); } } if (prev[e] === -2) return null; const out = []; for (let c = e; c >= 0; c = prev[c]) out.push([b.x0 + (c % W) * g, b.y0 + ((c / W) | 0) * g]); return out.reverse();
}
