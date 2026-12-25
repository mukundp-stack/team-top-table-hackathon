// Living conditions: sun, airflow, Vastu, weather, map data, address search and exchange rates. No screen code here.
import * as H from "./home.js";
const R = Math.PI / 180, norm = (a) => ((a % 360) + 360) % 360;
export const DIR = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"], dir8 = (a) => DIR[Math.round(norm(a) / 45) % 8];
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
/** Minutes between the clock of the address and UTC on a date. */
export function offset(tz, date, hour = 12) { try { const u = new Date(`${date}T00:00:00Z`).getTime() + hour * 36e5, p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(u).map((x) => [x.type, x.value])); return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - u) / 6e4; } catch { return null; } }
/** Direction (degrees from north, clockwise) and height of the sun, for the local clock time at the address. */
export function sunAt(place, date, hour) {
  const [y, m, d] = date.split("-").map(Number), day = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5), B = 2 * Math.PI * (day - 81) / 364, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), off = offset(place.tz, date) ?? Math.round(place.lon / 15) * 60;
  return H.sun(place.lat, day, hour - off / 60 + place.lon / 15 + eot / 60);
}
/** Direction outside of an opening, in the plan (0 = up, clockwise) and on the compass. */
export function facing(h, o) {
  const m = H.wallOf(h, o); if (!m) return null; const L = H.len(m.w), nx = -(m.w.y2 - m.w.y1) / L, ny = (m.w.x2 - m.w.x1) / L, room = (s) => H.roomAt(h, o.x + nx * s * .3, o.y + ny * s * .3), a = room(1), b = room(-1), open = (r) => !r || r.type === "balcony"; if (open(a) === open(b)) return null; const s = open(a) ? 1 : -1, p = norm(Math.atan2(nx * s, -ny * s) / R);
  return { plan: p, compass: norm(p - (h.northDeg || 0)), room: s > 0 ? b : a, wall: Math.abs(nx) > .7 ? "v" + Math.sign(nx * s) : "h" + Math.sign(ny * s), nx: nx * s, ny: ny * s };
}
/** Approximate hours of direct sun for each room. Nearby buildings are not included. */
export function sunHours(h, place, date) {
  const W = h.openings.filter((o) => ["window", "vent", "sliding"].includes(o.kind)).map((o) => facing(h, o)).filter(Boolean), out = {}; for (const r of h.rooms) if (r.type !== "balcony") out[r.id] = 0;
  for (let t = 0; t < 24; t += .25) { const s = sunAt(place, date, t); if (s.alt < 4) continue; const lit = new Set(); for (const w of W) if (Math.cos((s.az - w.compass) * R) * Math.cos(s.alt * R) > .15) lit.add(w.room.id); for (const id of lit) if (id in out) out[id] += .25; } return out;
}
/** The times of direct sun for each room, from and to, for the comparison. */
export function sunTimes(h, place, date) {
  const W = h.openings.filter((o) => ["window", "vent", "sliding"].includes(o.kind)).map((o) => facing(h, o)).filter(Boolean), out = {}; for (const r of h.rooms) out[r.id] = [];
  for (let t = 0; t < 24; t += .25) { const s = sunAt(place, date, t); if (s.alt < 4) continue; for (const id of new Set(W.filter((w) => Math.cos((s.az - w.compass) * R) * Math.cos(s.alt * R) > .15).map((w) => w.room.id))) { const l = out[id], z = l?.[l.length - 1]; if (!l) continue; if (z && z[1] === t) z[1] = t + .25; else l.push([t, t + .25]); } } return out;
}
/** Airflow for each room: Good, Medium or Low (FR-8.1 to FR-8.4), with the way of the air when the wind is known. */
export function airflow(h, closed = [], windFrom = null) {
  return h.rooms.filter((r) => r.type !== "balcony").map((r) => {
    const outside = h.openings.filter((o) => ["window", "vent", "sliding", "entry"].includes(o.kind) && !closed.includes(o.id)).map((o) => ({ o, f: facing(h, o) })).filter((q) => q.f?.room?.id === r.id);
    const inner = H.doorsOf(h, r).filter((d) => ["door", "gap"].includes(d.kind) && !closed.includes(d.id)), walls = new Set(outside.map((q) => q.f.wall)), score = walls.size >= 2 ? "Good" : outside.length && inner.length ? "Medium" : "Low"; let path = null;
    if (windFrom !== null && score !== "Low") { const press = (q) => Math.cos((windFrom - q.f.compass) * R), s = [...outside].sort((a, b) => press(b) - press(a)), pt = (o) => [o.x, o.y]; if (score === "Good") { const a = s[0], b = [...s].reverse().find((q) => q.f.wall !== a.f.wall); path = [pt(a.o), H.centre(r.poly), pt(b.o)]; } else { const w = pt(s[0].o), d = pt(inner[0]); path = press(s[0]) >= 0 ? [w, H.centre(r.poly), d] : [d, H.centre(r.poly), w]; } }
    return { room: r, score, path, openings: outside.length };
  });
}
// Source of the table: the FRD, FR-6.3. Traditions can differ.
export const VASTU = [
  ["Main door", ["N", "E", "NE"], ["S", "SW", "SE"]], ["Kitchen", ["SE", "NW"], ["NE", "SW"]], ["Main bedroom", ["SW"], ["NE"]], ["Living room", ["N", "E", "NE"], []], ["Prayer room", ["NE"], []], ["Toilets", ["NW", "SE"], ["NE", "SW"]],
];
export function vastu(h) {
  const b = H.homeBox({ walls: h.walls.filter((w) => w.kind !== "railing") }), c = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2], at = (r) => { const [x, y] = H.centre(r.poly); return dir8(Math.atan2(x - c[0], -(y - c[1])) / R - (h.northDeg || 0)); }, main = mainBed(h), e = h.openings.find((o) => o.kind === "entry"), ef = e ? facing(h, e)?.compass : undefined;
  const of = (f) => h.rooms.filter(f).map(at), found = [ef === undefined ? [] : [dir8(ef)], of((r) => r.type === "kitchen"), main ? [at(main)] : [], of((r) => r.type === "living").slice(0, 1), of((r) => r.type === "prayer" || /pray|pooja|puja|mandir/i.test(r.name)), of((r) => r.type === "bathroom")];
  const one = (d, good, bad) => (good.includes(d) ? "Matches" : bad.includes(d) ? "Does not match" : "No clear rule");
  return VASTU.map(([name, good, bad], i) => ({ name, good, bad, found: found[i].map((dir) => ({ dir, state: one(dir, good, bad) })), state: !found[i].length ? "Not found in the plan" : ["Does not match", "No clear rule", "Matches"].find((s) => found[i].some((d) => one(d, good, bad) === s)) }));
}
export const mainBed = (h) => h.rooms.filter((r) => r.type === "bedroom").sort((p, q) => /main|master/i.test(q.name) - /main|master/i.test(p.name) || H.area(q.poly) - H.area(p.poly))[0];
/** The facts of one unit for the comparison. The order and the rules are the same for each builder. */
export function facts(u, date) { const h = u.home, sun = sunHours(h, u.place, date), air = airflow(h), live = h.rooms.find((r) => r.type === "living"); return { area: H.innerArea(h), rooms: h.rooms.map((r) => ({ name: r.name, type: r.type, box: H.box(r.poly) })), sun: live ? sun[live.id] : null, air: live ? air.find((a) => a.room.id === live.id).score : null, price: u.price ?? null, currency: u.currency, floor: u.floor ?? null, floors: u.floors }; }

// ---- Live services, each with a clear result when it does not answer ----
const get = async (url, ms = 9000) => { const r = await fetch(url, { signal: AbortSignal.timeout(ms) }); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); };
export async function weather(p) {
  try { const c = (await get(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m,weather_code&timezone=auto`)), q = c.current; return { temp: q.temperature_2m, wind: q.wind_speed_10m, dir: q.wind_direction_10m, code: q.weather_code, time: q.time, tz: c.timezone }; }
  catch { return null; }
}
export const sky = (code) => (code >= 51 ? "rain" : code >= 2 ? "cloudy" : "sunny");
export async function findPlace(q) {
  const m = q.match(/^\s*(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)\s*$/); if (m && Math.abs(m[1]) <= 90 && Math.abs(m[2]) <= 180) return [{ name: `${(+m[1]).toFixed(4)}, ${(+m[2]).toFixed(4)}`, lat: +m[1], lon: +m[2] }];
  const a = await get(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`); return a.map((x) => ({ name: x.display_name, lat: +x.lat, lon: +x.lon }));
}
export async function zone(p) { if (p.tz) return p; try { const c = await get(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&timezone=auto&current=temperature_2m`); return { ...p, tz: c.timezone }; } catch { return p; } }
export const DEFAULT_HEIGHT = 9;
/** OpenStreetMap elements to blocks: metres east and north of the address. */
export function toArea(els, p) {
  const ky = 110574, kx = 111320 * Math.cos(p.lat * R), pt = (g) => [+((g.lon - p.lon) * kx).toFixed(1), +((g.lat - p.lat) * ky).toFixed(1)], W = { trunk: 14, primary: 13, secondary: 11, tertiary: 9, pedestrian: 6 }, out = { buildings: [], roads: [] };
  for (const e of els) { if (!e.geometry || e.geometry.length < 2) continue; const t = e.tags || {}, q = e.geometry.map(pt); if (t.building) { if (q.length < 4) continue; const a = parseFloat(t.height), l = parseFloat(t["building:levels"]), hh = a > 0 ? a : l > 0 ? l * 3.2 : 0; out.buildings.push({ h: +(hh || DEFAULT_HEIGHT).toFixed(1), g: hh ? 0 : 1, p: q.slice(0, -1) }); } else out.roads.push({ w: W[t.highway] || 7, p: q }); } return out;
}
export async function area(p) {
  if (p.key) try { return { ...(await get(`area/${p.key}.json`)), saved: true }; } catch { /* use the live service */ }
  try { const { tileArea } = await import("./tiles.js"), a = await tileArea(p); if (a.buildings.length) return a; } catch { /* the second map service */ }
  try { const q = `[out:json][timeout:15];(way[building](around:230,${p.lat},${p.lon});way[highway~"^(primary|secondary|tertiary|residential|unclassified|pedestrian|trunk|living_street)$"](around:230,${p.lat},${p.lon}););out geom tags;`, r = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: new URLSearchParams({ data: q }), signal: AbortSignal.timeout(16000) }); if (!r.ok) return null; const a = toArea((await r.json()).elements, p); return a.buildings.length ? a : null; } catch { return null; }
}
export async function rates() { try { const j = await get("https://open.er-api.com/v6/latest/USD"); if (j.result !== "success") throw 0; return { date: new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10), rates: j.rates }; } catch { return null; } }
export const convert = (v, from, to, r) => (from === to ? v : r && r[from] && r[to] ? v / r[from] * r[to] : null);
