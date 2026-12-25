// The rules for units, sharing, interest, booking and stages. The server and the browser use the same code.
// kv = { get(kind, id), put(kind, id, value), list(kind) }. Each function can be async.
import { box } from "./home.js";
import { PROJECTS, UNITS, unitsOf } from "./seeds.js"; import { team, can } from "./team.js";
export class Refused extends Error { constructor(code, text) { super(text); this.code = code; } }
const no = (code, text) => { throw new Refused(code, text); };

/** SHA-256 in plain code, because a phone on http:// has no crypto.subtle. */
export function sha256(text) {
  const m = new TextEncoder().encode(text), K = [], H0 = []; let c = 2; const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
  for (let p = 2; K.length < 64; p++) { let ok = true; for (let i = 2; i * i <= p; i++) if (p % i === 0) { ok = false; break; } if (ok) { if (H0.length < 8) H0.push(frac(Math.sqrt(p))); K.push(frac(Math.cbrt(p))); } }
  const L = ((m.length + 8) >> 6) + 1, b = new Uint8Array(L * 64), v = new DataView(b.buffer); b.set(m); b[m.length] = 128; v.setUint32(L * 64 - 4, m.length * 8); v.setUint32(L * 64 - 8, Math.floor(m.length / 536870912));
  const R = (x, n) => (x >>> n) | (x << (32 - n)), h = [...H0], w = new Int32Array(64);
  for (let o = 0; o < b.length; o += 64) {
    for (let i = 0; i < 64; i++) w[i] = i < 16 ? v.getInt32(o + i * 4) : (w[i - 16] + (R(w[i - 15], 7) ^ R(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 7] + (R(w[i - 2], 17) ^ R(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
    let [A, B, C, D, E, F, G, Z] = h; for (let i = 0; i < 64; i++) { const t = (Z + (R(E, 6) ^ R(E, 11) ^ R(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + w[i]) | 0, u = ((R(A, 2) ^ R(A, 13) ^ R(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0; Z = G; G = F; F = E; E = (D + t) | 0; D = C; C = B; B = A; A = (t + u) | 0; }
    [A, B, C, D, E, F, G, Z].forEach((x, i) => { h[i] = (h[i] + x) | 0; });
  } return h.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
}
/** The same data always gives the same text, also if the order of the fields is different. */
export const canon = (v) => (Array.isArray(v) ? `[${v.map(canon).join()}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().filter((k) => v[k] !== undefined).map((k) => JSON.stringify(k) + ":" + canon(v[k])).join()}}` : JSON.stringify(v ?? null));
export const newId = () => { const a = new Uint8Array(16); globalThis.crypto.getRandomValues(a); return [...a].map((x) => x.toString(16).padStart(2, "0")).join(""); };
export const seal = (r) => sha256(canon({ data: r.data, confirmedBy: r.confirmedBy, confirmedAt: r.confirmedAt, zone: r.zone }));
export const STAGES = ["Plan added", "3D view created", "Booked", "Under construction", "Completed", "Possession"];
const text = (v, n, what) => { const t = String(v ?? "").trim().slice(0, n); return t || no("input", `Type ${what}.`); };
const amount = (v) => (Number.isFinite(+v) && +v > 0 && +v < 1e12 ? +v : no("input", "Type a price that is more than 0."));
const money = (v) => (/^[A-Z]{3}$/.test(v || "") ? v : no("input", "Select a currency."));
const okHome = (h) => (h?.walls?.length && h.rooms?.length && JSON.stringify(h).length < 4e5 ? h : no("input", "This home has no plan."));

export const FEATURES = ["Sunlight", "Airflow", "Weather", "Floor view", "Surrounding area", "Vastu", "Furniture", "Colours", "Clips"];
const sizeOf = (r) => { const b = box(r.poly); return [+(b.x1 - b.x0).toFixed(3), +(b.y1 - b.y0).toFixed(3)]; };

export function core(kv, clock = () => new Date(), zone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
  const all = async (kind, base) => { const own = await kv.list(kind), ids = new Set(own.map((x) => x.id)); return [...base.filter((x) => !ids.has(x.id)), ...own]; }, one = async (kind, id, what) => (await kv.get(kind, String(id || "-"))) || no("missing", what);
  const stamp = () => clock().toISOString();
  /** Each unit gets the facts of its project. A project from one plan makes its own units (unitsOf). */
  const units = async () => { const P = await all("projects", PROJECTS), O = await T.orgs(); return (await all("units", [...UNITS, ...P.flatMap(unitsOf)])).map((u) => { const p = P.find((q) => q.id === u.project); return p && { ...u, projectName: p.name, key: p.key, access: p.access, builder: p.builder, builderName: O.find((b) => b.id === p.builder)?.name, place: p.place, floors: p.floors, costs: p.costs || null }; }).filter(Boolean).sort((a, b) => a.floor - b.floor || a.no.localeCompare(b.no, "en", { numeric: true })); };
  const T = team({ kv, all, one, no, newId, text, amount, money, okHome, stamp, units: () => units(), features: FEATURES, base: PROJECTS }), { who, allow, roleIn } = T;
  const unitOf = async (id) => (await units()).find((x) => x.id === id) || no("missing", "We cannot find this unit.");
  const mine = async (token, id, what = "book") => { const b = await who(token), u = await unitOf(id); allow(b, u.builder, what); if (!T.sees(b, await T.project(u.project))) no("denied", "You have no access to this project."); return { b, u }; };
  const check = (r) => ({ ...r, valid: r.status !== "confirmed" || seal(r) === r.hash }), clean = (c) => ({ ...c, home: { ...okHome(c?.home), photo: null }, key: undefined, homeId: undefined });
  const openHome = async (id, key) => { const h = await one("homes", id, "We cannot find this home."); return key && key === h.key ? h : no("denied", "Only the owner can change this home."); };
  const api = {
    async setPrice({ token, id, price, currency }) { const { u } = await mine(token, id, "access"), { projectName, key, access, builder, builderName, place, floors, costs, ...raw } = u, n = { ...raw, price: amount(price), currency: money(currency) }; await kv.put("units", id, n); return n; },
    /** A unit opens for its team, or for a visitor if the access of the project permits it. */
    async unit({ id, token, email }) { const u = await unitOf(id), p = await T.project(u.project), b = token ? await who(token).catch(() => null) : null; if (b && T.sees(b, p)) return u; if (p.access === "private") no("denied", "This unit is private. The builder did not share it yet."); if (p.access === "people" && !(p.people || []).includes(T.mail(email))) no("people", "The builder shared this link with some people only."); return u; },
    async savePlan({ data }) { if (!/^data:image\/(jpeg|png|webp);base64,/.test(data || "") || data.length > 6e6) no("input", "This plan file is too large to save."); const id = newId(); await kv.put("plans", id, { id, data, hash: sha256(data), at: stamp() }); return { id }; },
    async plan({ id }) { return one("plans", id, "We cannot find this plan file."); },
    async saveHome({ copy }) { const id = newId(), key = newId(), t = stamp(); await kv.put("homes", id, { id, key, copy: clean(copy), at: t, planAt: copy.planAt || t }); return { id, key }; },
    async updateHome({ id, key, copy }) { const h = await openHome(id, key); await kv.put("homes", id, { ...h, copy: clean(copy) }); return { id }; },
    async home({ id, key }) { const { key: k, ...h } = await one("homes", id, "We cannot find this home."); return { ...h, owner: !!key && key === k }; },
    async event({ unit, feature, consent, visitor, ref }) { if (consent !== true) no("consent", "The visitor did not agree."); const u = await unitOf(unit); if (feature !== "open" && !FEATURES.includes(feature)) no("input", "This feature does not exist."); const id = newId(); await kv.put("events", id, { id, unit, project: u.project, ref: (await T.codeOwner(ref, u.builder))?.code || null, visitor: String(visitor || "").slice(0, 40) || null, feature, at: stamp() }); return { ok: true }; },
    async request({ unit, buyer, copy }) { const u = await unitOf(unit), n = text(buyer, 80, "your name"), id = newId(); await kv.put("bookings", id, { id, unit, no: u.no, builder: u.builder, status: "requested", buyer: n, copy: clean(copy), at: stamp() }); return { id }; },
    async bookings({ token }) { const b = await who(token); return (await kv.list("bookings")).filter((r) => { const x = roleIn(b, r.builder); return x && can(x.role, "book"); }).map((r) => ({ ...check(r), no: r.data?.unit || r.no })).sort((x, y) => (x.at < y.at ? 1 : -1)); },
    async create({ token, request, unit, buyer, price, currency, sizes }) {
      const old = request ? await one("bookings", request, "This request does not exist.") : null, { b, u } = await mine(token, old ? old.unit : unit); if (old && old.status !== "requested") no("locked", "This request has a booking record already.");
      const c = old?.copy || { home: u.home, finish: u.finish, look: u.look, outer: u.outer, mine: [] }, h = c.home, name = old?.buyer || text(buyer, 80, "the name of the buyer"), rooms = h.rooms.map((r) => { const s = sizes?.[r.id]; if (!s || !s.every((v) => +v >= .3 && +v <= 60)) no("sizes", "Confirm the size of each room first."); return { name: r.name, size: s.map((v) => +(+v).toFixed(3)), read: sizeOf(r) }; }), file = h.planFile ? await kv.get("plans", h.planFile) : null, id = old?.id || newId();
      const data = { unit: u.no, project: u.projectName, address: u.place.name, floor: u.floor, price: amount(price ?? u.price), currency: money(currency || u.currency), buyer: name, builder: u.builderName, rooms, sizesConfirmedBy: `${roleIn(b, u.builder).name}, ${u.builderName}`, planFile: file ? { id: file.id, hash: file.hash } : null, plan: { name: h.name, walls: h.walls, openings: h.openings, rooms: h.rooms, northDeg: h.northDeg, height: h.height }, finishes: c.finish || {}, colours: c.look || {}, outside: c.outer || null, furniture: c.mine || [], sample: !!u.sample };
      const r = { id, unit: u.id, builder: u.builder, status: "waiting", buyer: name, data, at: stamp() }; await kv.put("bookings", id, r); return r; },
    async booking({ id }) { const { copy, ...r } = await one("bookings", id, "We cannot find this booking record."); return check(r); },
    async confirm({ id, name, agree }) { const r = await one("bookings", id, "We cannot find this booking record."); if (r.status === "confirmed") return check(r); if (r.status !== "waiting") no("input", "The builder must create the booking record first."); if (agree !== true) no("input", "Read the record and tick the box first."); const n = text(name, 80, "your name"); if (n.toLowerCase() !== r.data.buyer.toLowerCase()) no("input", "The name must be the same as the name on the record."); const { copy, ...d } = r; Object.assign(d, { status: "confirmed", confirmedBy: n, confirmedAt: stamp(), zone }); d.hash = seal(d); await kv.put("bookings", id, d); return check(d); },
    async change({ id }) { const r = await one("bookings", id, "We cannot find this booking record."); no("locked", r.status === "confirmed" ? "Refused. Nobody can change a confirmed booking record. A new agreement needs a new record." : "Refused. Create a new record."); },
    async record({ unit, home }) {
      const u = unit ? await unitOf(unit) : null, h = home ? await one("homes", home, "We cannot find this home.") : null; if (!u && !h) no("missing", "We cannot find this home."); const id = u?.id || h.id, base = u ? [u.at, u.at] : [h.planAt, h.at], b = u ? (await kv.list("bookings")).filter((r) => r.unit === id && r.status === "confirmed") : [];
      const stages = [{ stage: STAGES[0], at: base[0] }, { stage: STAGES[1], at: base[1] }, ...b.map((r) => ({ stage: STAGES[2], at: r.confirmedAt, booking: r.id })), ...(await kv.list("stages")).filter((s) => s.of === id)].sort((x, y) => (x.at === y.at ? STAGES.indexOf(x.stage) - STAGES.indexOf(y.stage) : x.at < y.at ? -1 : 1)); return { stages, clips: (await kv.list("clips")).filter((c) => c.of === id), planFile: (u?.home || h.copy.home).planFile || null };
    },
    async addStage({ token, key, unit, home, stage, date, note }) { if (unit) await mine(token, unit); else await openHome(home, key); if (!STAGES.slice(3).includes(stage)) no("input", "Select a stage."); if (!/^\d{4}-\d\d-\d\d$/.test(date || "") || Number.isNaN(+new Date(date))) no("input", "Select a date."); const id = newId(); await kv.put("stages", id, { id, of: unit || home, stage, at: date + "T12:00:00.000Z", note: String(note || "").trim().slice(0, 200) }); return api.record({ unit, home }); },
    async addClip({ of, url, title, home }) { if (!/^clips\/[0-9a-f]{32}\.(mp4|webm)$/.test(url || "")) no("input", "This clip is not saved."); const id = newId(); await kv.put("clips", id, { id, of: of || null, home: home || null, url, title: String(title || "").slice(0, 120), at: stamp() }); return { id }; },
    async clip({ id }) { return one("clips", id, "We cannot find this clip."); },
  }; return Object.assign(api, T.api);
}
/** The storage also refuses a change to a confirmed record. */
export const guard = (kind, old) => { if (kind === "bookings" && old?.status === "confirmed") no("locked", "Refused. Nobody can change a confirmed booking record."); };
