// Sample data. The builders, projects and prices are not real. The screens show a "Sample" label.
import { SAMPLE, copy, mapAxis, homeBox } from "./home.js";
export const PLACES = [
  { key: "london", name: "Canary Wharf, London, United Kingdom", lat: 51.5033, lon: -0.0195, tz: "Europe/London" },
  { key: "sydney", name: "Circular Quay, Sydney, Australia", lat: -33.8652, lon: 151.209, tz: "Australia/Sydney" },
  { key: "barcelona", name: "Eixample, Barcelona, Spain", lat: 41.3915, lon: 2.1649, tz: "Europe/Madrid" },
  { key: "toronto", name: "Harbourfront, Toronto, Canada", lat: 43.6426, lon: -79.3871, tz: "America/Toronto" },
];
export const place = (k) => PLACES.find((p) => p.key === k);
export const SAMPLE2 = {
  id: "sample2", name: "Sample 1 bedroom flat", sample: true, height: 2.8, northDeg: 0, scaleFrom: "plan", confirmed: true,
  walls: [["w1", 0, 0, 9, 0, "outer"], ["w2", 9, 0, 9, 7.2, "outer"], ["w3", 0, 7.2, 9, 7.2, "outer"], ["w4", 0, 0, 0, 7.2, "outer"], ["w5", 3.8, 0, 3.8, 3.4, "inner"], ["w6", 5.9, 0, 5.9, 3.4, "inner"], ["w7", 0, 3.4, 9, 3.4, "inner"],
    ["w8", 5, 7.2, 5, 8.5, "railing"], ["w9", 5, 8.5, 9, 8.5, "railing"], ["w10", 9, 7.2, 9, 8.5, "railing"]].map(([id, x1, y1, x2, y2, kind]) => ({ id, x1, y1, x2, y2, kind })),
  openings: [["d1", "entry", 0, 6.4, .95], ["d2", "door", 3.1, 3.4, .9], ["d3", "door", 4.85, 3.4, .75], ["o1", "gap", 7.4, 3.4, 1.6], ["d4", "sliding", 7, 7.2, 2], ["n1", "window", 1.9, 0, 1.6], ["n2", "window", 0, 1.7, 1.2], ["n3", "vent", 4.85, 0, .6], ["n4", "window", 7.5, 0, 1.2], ["n5", "window", 2.6, 7.2, 1.8]].map(([id, kind, x, y, width]) => ({ id, kind, x, y, width })),
  rooms: [["r1", "Main bedroom", "bedroom", 0, 0, 3.8, 3.4], ["r2", "Bathroom", "bathroom", 3.8, 0, 5.9, 3.4], ["r3", "Kitchen", "kitchen", 5.9, 0, 9, 3.4], ["r4", "Living and dining", "living", 0, 3.4, 9, 7.2], ["r5", "Balcony", "balcony", 5, 7.2, 9, 8.5]].map(([id, name, type, a, b, c, d]) => ({ id, name, type, poly: [[a, b], [c, b], [c, d], [a, d]] })), staging: [],
};
const at = (h, northDeg, k = 1) => { const n = k === 1 ? copy(h) : mapAxis(h, "xy", (v) => v * k); n.northDeg = northDeg; n.confirmed = true; return n; };
/** The same plan, turned over from left to right. The next flat on a floor is often a mirror of the first one. */
export const mirror = (h) => { const b = homeBox(h), n = mapAxis(h, "x", (v) => b.x0 + b.x1 - v); n.staging = []; return n; };
export const PROJECTS = [
  { id: "p-canary", key: "7d1c0b8e52f94a3f8e6a5b20c4d91e77", builder: "northgate", name: "Canary View", place: place("london"), floors: 12, kind: "flat", level: "building", commercial: false, costs: { tax: 5, parking: 25000, care: 260 }, access: "public", people: [], executives: ["northgate-maya"], agents: ["northgate-kim", "northgate-leo"], sample: true, at: "2026-11-02T09:00:00.000Z" },
  { id: "p-quay", key: "b94e6f13a07d4c55917c3e8fd2a6b018", builder: "harbour", name: "Quay Residences", place: place("sydney"), floors: 9, kind: "flat", level: "building", commercial: false, costs: { tax: 5.5, parking: 40000, care: 480 }, access: "public", people: [], executives: ["harbour-jun"], agents: ["harbour-kim"], sample: true, at: "2026-11-05T01:00:00.000Z" },
];
/** One plan makes all units of a floor or a building. Each second flat is the mirror of the first one. */
export function unitsOf(p) {
  if (!p.types) return []; const [h] = p.types, m = p.perFloor > 1 ? mirror(h) : null, out = [], one = (floor, i, no, home, kind) => out.push({ id: `u-${p.id.slice(2)}-${kind === "shop" ? "s" : floor}-${i}`, project: p.id, no, floor, price: p.price, currency: p.currency, home, kind, at: p.at }), list = p.only != null ? [p.only] : Array.from({ length: p.floors }, (_, f) => f).filter((f) => f || !p.commercial);
  if (p.commercial && p.shops) one(0, 1, "Shop 1", p.shops, "shop"); for (const f of list) for (let i = 1; i <= p.perFloor; i++) one(f, i, p.one || `${f ? f : "G"}${String(i).padStart(2, "0")}`, i % 2 ? h : m, "home"); return out;
}
export const UNITS = [
  { id: "u-5f0c9a7e31d84b62a504", project: "p-canary", no: "A-504", floor: 5, price: 685000, currency: "GBP", home: at(SAMPLE, 0), sample: true, at: "2026-11-02T09:30:00.000Z" },
  { id: "u-c81e47d09b3f4a56a1103", project: "p-canary", no: "A-1103", floor: 11, price: 540000, currency: "GBP", home: at(SAMPLE2, 0), sample: true, at: "2026-11-02T09:45:00.000Z" },
  { id: "u-27ad60f4e9c84d1bb302", project: "p-quay", no: "B-302", floor: 3, price: 980000, currency: "AUD", home: at(SAMPLE2, 90), sample: true, at: "2026-11-05T01:10:00.000Z" },
  { id: "u-9e35b8c1706d4f2ab701", project: "p-quay", no: "B-701", floor: 7, price: 1450000, currency: "AUD", home: at(SAMPLE, 180), sample: true, at: "2026-11-05T01:20:00.000Z" },
  ...[["u-1b7e40d96a2f4c08a501", "A-501", 5, 465000, SAMPLE2, 1], ["u-8a05f2c37d6e4b19a502", "A-502", 5, 460000, SAMPLE2, 0], ["u-d3c9174be8504fa6a503", "A-503", 5, 679000, SAMPLE, 1], ["u-62f8ab0d4e7349c5a1104", "A-1104", 11, 548000, SAMPLE2, 1]].map(([id, no, floor, price, h, m]) => ({ id, project: "p-canary", no, floor, price, currency: "GBP", home: m ? mirror(at(h, 0)) : at(h, 0), sample: true, at: "2026-11-02T10:00:00.000Z" })),
];
