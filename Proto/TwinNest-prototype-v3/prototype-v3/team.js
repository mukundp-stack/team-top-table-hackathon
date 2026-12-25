// Rules for organizations, roles, invitations, schemes, referral codes, visits and leads (meeting of 25 December).
// The server and the browser use the same code. core.js adds these functions to its own.
import { ORGS, MEMBERS, LEADS, EVENTS } from "./team-seeds.js";
export const ROLES = { owner: "Owner", admin: "Admin", architect: "Architect", executive: "Executive", agent: "Agent" };
/** What each role can do. The Team page shows this same table. */
export const CAN = [
  ["see", "Open the projects that they can access", ["owner", "admin", "architect", "executive", "agent"]],
  ["share", "Share links with their own referral code", ["owner", "admin", "architect", "executive", "agent"]],
  ["leads", "Work on leads", ["owner", "admin", "executive", "agent"]],
  ["try", "Try furniture and colours", ["owner", "admin", "architect", "executive"]],
  ["create", "Upload a plan and create a 3D view", ["owner", "admin", "architect", "executive"]],
  ["pass", "Choose the executives of a project", ["owner", "admin", "architect"]],
  ["agents", "Choose the agents of a project", ["owner", "admin", "executive"]],
  ["access", "Set who can open a link, and the price", ["owner", "admin", "executive"]],
  ["book", "Create a booking record", ["owner", "admin", "executive"]],
  ["track", "See the activity of other people", ["owner", "admin", "executive"]],
  ["invite-agent", "Invite agents", ["owner", "admin", "executive"]],
  ["invite-executive", "Invite executives and architects", ["owner", "admin"]],
  ["invite-admin", "Invite admins", ["owner"]],
];
export const can = (role, what) => !!CAN.find(([k]) => k === what)?.[2].includes(role);
export const inviteRoles = (role) => [["agent", "invite-agent"], ["executive", "invite-executive"], ["architect", "invite-executive"], ["admin", "invite-admin"]].filter(([, k]) => can(role, k)).map(([r]) => r);
export const STATUS = ["New", "In discussion", "On hold", "Issue", "Call again", "Booked"];
export const ACCESS = { private: "Private", people: "Only some people", public: "Anyone with the link" };
const DAY = /^\d{4}-\d\d-\d\d$/, MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mail = (v) => String(v || "").trim().toLowerCase();

export function team({ kv, all, one, no, newId, text, amount, money, okHome, stamp, units, features, base }) {
  const orgs = () => all("orgs", ORGS), members = () => all("members", MEMBERS), projects = () => all("projects", base);
  const okMail = (v) => (MAIL.test(mail(v)) ? mail(v) : no("input", "Type a correct email address."));
  /** The person behind a session, with all organizations of this person. An agent can work for more than one. */
  async function who(token) {
    const s = token && await kv.get("sessions", String(token)), list = s ? (await members()).filter((x) => x.email === s.email) : [];
    if (!list.length) no("sign-in", "Sign in first."); const O = await orgs(), org = O.find((o) => o.id === list[0].org);
    return { id: org.id, name: org.name, me: list[0], mine: list };
  }
  const roleIn = (b, org) => b.mine.find((x) => x.org === org);
  const sees = (b, p) => { const x = roleIn(b, p.builder); return !!x && (["owner", "admin", "architect"].includes(x.role) || p.by === x.id || (x.role === "executive" ? p.executives || [] : p.agents || []).includes(x.id)); };
  const allow = (b, org, what) => { const x = roleIn(b, org); if (!x || !can(x.role, what)) no("denied", x ? `Your role (${ROLES[x.role]}) cannot do this.` : "This belongs to a different builder."); return x; };
  const start = async (email) => { const token = newId(); await kv.put("sessions", token, { id: token, email, at: stamp() }); const b = await who(token), O = await orgs(); return { token, id: b.id, name: b.name, me: { name: b.me.name, email, role: b.me.role, codes: Object.fromEntries(b.mine.map((x) => [x.org, x.code])), ids: b.mine.map((x) => x.id), orgs: b.mine.map((x) => ({ id: x.org, name: O.find((o) => o.id === x.org).name, architect: O.find((o) => o.id === x.org).architect })) } }; };
  const newMember = async ({ org, name, email, role, by }) => { const O = (await orgs()).find((o) => o.id === org), list = (await members()).filter((x) => x.org === org), short = name.normalize("NFD").replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase().padEnd(3, "X"); const x = { id: `${org}-${newId().slice(0, 10)}`, org, name, email, role, by, code: `${O.code}-${short}${String(list.length + 1).padStart(2, "0")}`, at: stamp() }; await kv.put("members", x.id, x); return x; };
  /** The leads that a person can see: agents see their own, executives also those of their agents, owners and admins see all. */
  const leadFor = (b, l, M) => { const x = roleIn(b, l.org); if (!x || !can(x.role, "leads")) return false; if (["owner", "admin"].includes(x.role) || l.ref === x.code) return true; return x.role === "executive" && (l.executive === x.id || M.find((q) => q.code === l.ref)?.by === x.id); };
  const project = async (id) => (await projects()).find((p) => p.id === id) || no("missing", "We cannot find this project.");
  const codeOwner = async (ref, org) => (ref ? (await members()).find((x) => x.code === ref && x.org === org) || null : null);

  const api = {
    // ---- Join ----
    async apply({ org, kind, schemes, architect, name, email, country }) { const a = { id: newId(), org: text(org, 60, "the name of the business"), kind: String(kind || "").slice(0, 40), schemes: String(schemes || "").slice(0, 20), architect: architect === true, name: text(name, 60, "your name"), email: okMail(email), country: text(country, 60, "the country"), status: "waiting", at: stamp() }; await kv.put("applications", a.id, a); return { id: a.id }; },
    async application({ id }) { const a = await one("applications", id, "We cannot find this request."); return { id: a.id, org: a.org, status: a.status, invite: a.invite || null }; },
    /** The TwinNest admin panel. This prototype has no sign-in for it. */
    async applications() { const M = await members(), P = await projects(); return { requests: (await kv.list("applications")).sort((a, b) => (a.at < b.at ? 1 : -1)), orgs: (await orgs()).map((o) => ({ ...o, people: M.filter((x) => x.org === o.id).length, projects: P.filter((p) => p.builder === o.id).length })) }; },
    async approve({ id }) {
      const a = await one("applications", id, "We cannot find this request."); if (a.status !== "waiting") return { invite: a.invite };
      const O = await orgs(); let code = a.org.normalize("NFD").replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase().padEnd(3, "X"), n = 1; const base = code; while (O.some((o) => o.code === code)) code = base.slice(0, 2) + ++n;
      const o = { id: "org-" + newId().slice(0, 12), name: a.org, code, architect: a.architect, at: stamp() }, i = { id: newId(), org: o.id, role: "owner", name: a.name, email: a.email, by: null, status: "waiting", at: stamp() };
      await kv.put("orgs", o.id, o); await kv.put("invites", i.id, i); await kv.put("applications", id, { ...a, status: "invited", invite: i.id }); return { invite: i.id };
    },
    async invite({ token, role, name, email }) { const b = await who(token), x = allow(b, b.id, role === "admin" ? "invite-admin" : role === "agent" ? "invite-agent" : "invite-executive"); if (!inviteRoles(x.role).includes(role)) no("denied", "Your role cannot invite this role."); const e = okMail(email); if ((await members()).some((q) => q.org === b.id && q.email === e)) no("input", "This person is in your team already."); const i = { id: newId(), org: b.id, role, name: text(name, 60, "a name"), email: e, by: x.id, status: "waiting", at: stamp() }; await kv.put("invites", i.id, i); return { id: i.id }; },
    async invitation({ id }) { const i = await one("invites", id, "This invitation does not exist."), M = await members(); return { id: i.id, role: i.role, name: i.name, email: i.email, status: i.status, org: (await orgs()).find((o) => o.id === i.org)?.name, by: M.find((x) => x.id === i.by)?.name || "TwinNest" }; },
    async accept({ id }) { const i = await one("invites", id, "This invitation does not exist."); if (i.status !== "waiting") no("locked", "Somebody used this invitation already."); await newMember(i); await kv.put("invites", id, { ...i, status: "accepted" }); return start(i.email); },
    /** Prototype only: opens a person without a password. */
    async enter({ email }) { return start(mail(email)); },
    async people() { const M = await members(); return (await orgs()).map((o) => ({ id: o.id, name: o.name, architect: o.architect, sample: !!o.sample, people: M.filter((x) => x.org === o.id).map(({ name, email, role }) => ({ name, email, role })) })); },
    async team({ token }) { const b = await who(token), x = b.me, M = (await members()).filter((q) => q.org === b.id), I = (await kv.list("invites")).filter((i) => i.org === b.id && i.status === "waiting"); if (x.role === "agent") no("denied", "Your role (Agent) cannot do this."); const own = x.role === "executive" ? M.filter((q) => q.id === x.id || q.by === x.id) : M; return { me: x, members: own.map((q) => ({ ...q, byName: M.find((p) => p.id === q.by)?.name || null })), invites: x.role === "executive" ? I.filter((i) => i.by === x.id) : I }; },

    // ---- Schemes ----
    async myProjects({ token }) { const b = await who(token), O = await orgs(), U = await units(), M = await members(); return (await projects()).filter((p) => sees(b, p)).map((p) => { const u = U.filter((q) => q.project === p.id), n = (ids) => (ids || []).map((i) => M.find((x) => x.id === i)?.name).filter(Boolean); const { types, shops, ...rest } = p; return { ...rest, builderName: O.find((o) => o.id === p.builder)?.name, units: u.length, homes: u.filter((q) => q.kind !== "shop").length, executivesNames: n(p.executives), agentsNames: n(p.agents), myRole: roleIn(b, p.builder).role, pic: (u.find((q) => q.kind !== "shop") || u[0])?.home || null }; }); },
    async scheme({ token, id, key, floor, email }) {
      const P = await projects(), p = P.find((x) => (key ? x.key === key : x.id === id)) || no("missing", "This link does not work."), b = token ? await who(token).catch(() => null) : null, inside = !!b && sees(b, p);
      if (!inside) { if (!key) no(b ? "denied" : "sign-in", b ? "You have no access to this project." : "Sign in first."); if (p.access === "people" && !(p.people || []).includes(mail(email))) no("people", "The builder shared this link with some people only."); if (p.access === "private") no("denied", "This link is private. Ask the person who sent it."); }
      const U = (await units()).filter((u) => u.project === p.id && (floor == null || u.floor === +floor)), M = (await members()).filter((x) => x.org === p.builder), { people, by, executives, agents, types, shops, ...pub } = p;
      return { ...pub, builderName: (await orgs()).find((o) => o.id === p.builder)?.name, units: U, ...(inside ? { people: people || [], executives: executives || [], agents: agents || [], myRole: roleIn(b, p.builder).role, team: M.filter((x) => ["executive", "agent"].includes(x.role)).map(({ id: i, name, role }) => ({ id: i, name, role })) } : {}) };
    },
    /** One plan becomes all units: the system repeats and mirrors it on each floor. */
    async addScheme({ token, name, place, kind, level, commercial, floors, perFloor, floor, no: number, home, shop, price, currency, costs, executives }) {
      const b = await who(token), x = allow(b, b.id, "create"), f = Math.round(+floors), n = Math.round(+perFloor || 1), n0 = Math.round(+floor || 0); if (!["flat", "tenement", "commercial"].includes(kind)) no("input", "Select the type of property."); if (!["unit", "floor", "building"].includes(level)) no("input", "Select what the plan shows."); if (!Number.isFinite(place?.lat)) no("input", "Add the address first."); if (!(f >= 1 && f <= 60)) no("input", "Type a number of floors from 1 to 60."); if (!(n >= 1 && n <= 12)) no("input", "Type 1 to 12 units on each floor."); if (level !== "building" && !(n0 >= 0 && n0 < f)) no("input", `Type a floor from 0 to ${f - 1}.`);
      const strip = (h) => ({ ...okHome(h), photo: null, confirmed: true }), okEx = (await members()).filter((q) => q.org === b.id && q.role === "executive").map((q) => q.id);
      const p = { id: "p-" + newId().slice(0, 20), key: newId(), builder: b.id, by: x.id, name: text(name, 60, "a name for the project"), place, kind, level, commercial: level === "building" && commercial === true, floors: f, perFloor: level === "unit" ? 1 : n, only: level === "building" ? null : n0, one: level === "unit" ? text(number, 20, "a unit number") : null, types: [strip(home)], shops: shop && commercial ? strip(shop) : null, price: amount(price), currency: money(currency), costs: Object.fromEntries([["tax", 40], ["parking", 1e9], ["care", 1e9]].map(([k, m]) => [k, Math.min(m, Math.max(0, +costs?.[k] || 0))])), access: "private", people: [], executives: (executives || []).filter((i) => okEx.includes(i)), agents: [], at: stamp() };
      await kv.put("projects", p.id, p); return { id: p.id };
    },
    async setAccess({ token, id, access, people }) { const b = await who(token), p = await project(id); allow(b, p.builder, "access"); if (!sees(b, p)) no("denied", "You have no access to this project."); if (!ACCESS[access]) no("input", "Select who can open the link."); const list = access === "people" ? [...new Set(String(people || "").split(/[\s,;]+/).filter(Boolean).map(okMail))] : p.people || []; if (access === "people" && !list.length) no("input", "Type one email address or more."); await kv.put("projects", id, { ...p, access, people: list }); return { access }; },
    async assign({ token, id, what, ids }) { const b = await who(token), p = await project(id); allow(b, p.builder, what === "agents" ? "agents" : "pass"); if (!sees(b, p)) no("denied", "You have no access to this project."); const role = what === "agents" ? "agent" : "executive", ok = (await members()).filter((x) => x.org === p.builder && x.role === role).map((x) => x.id); await kv.put("projects", id, { ...p, [what === "agents" ? "agents" : "executives"]: (ids || []).filter((i) => ok.includes(i)) }); return { ok: true }; },

    // ---- Links, visits and try-ons ----
    async shared({ token, unit, project: id }) { const b = await who(token), u = unit ? (await units()).find((x) => x.id === unit) : null, p = await project(id || u?.project), x = allow(b, p.builder, "share"); if (!sees(b, p)) no("denied", "You have no access to this project."); const i = newId(); await kv.put("events", i, { id: i, unit: u?.id || null, project: p.id, ref: x.code, feature: "share", at: stamp() }); return { code: x.code }; },
    /** The furniture and colours that a visitor tries. One version for each visitor and unit. */
    async tried({ unit, visitor, ref, name, consent, copy }) { if (consent !== true) no("consent", "The visitor did not agree."); const u = (await units()).find((x) => x.id === unit) || no("missing", "We cannot find this unit."), id = "v-" + String(visitor || "").replace(/\W/g, "").slice(0, 32) + "-" + unit.slice(-10), old = await kv.get("versions", id), own = await codeOwner(ref, u.builder), c = copy || {}; await kv.put("versions", id, { id, unit, project: u.project, org: u.builder, no: u.no, ref: own?.code || null, name: name ? String(name).slice(0, 80) : old?.name || null, mine: (c.mine || []).slice(0, 40), look: c.look || {}, finish: c.finish || {}, outer: c.outer || null, at: stamp() }); if (!old) { const i = newId(); await kv.put("events", i, { id: i, unit, project: u.project, ref: own?.code || null, feature: "tryon", visitor, at: stamp() }); } return { id }; },
    async versions({ token }) { const b = await who(token), P = (await projects()).filter((p) => sees(b, p)).map((p) => p.id), codes = b.mine.map((x) => x.code); return (await kv.list("versions")).filter((v) => P.includes(v.project) && (roleIn(b, v.org).role !== "agent" || codes.includes(v.ref))).sort((a, c) => (a.at < c.at ? 1 : -1)); },

    // ---- Leads ----
    async interest({ unit, name, contact, ref, consent, version, visit }) {
      const u = (await units()).find((x) => x.id === unit) || no("missing", "We cannot find this unit."); if (consent !== true) no("consent", "Tick the box, so that the sales team can contact you."); const M = (await members()).filter((x) => x.org === u.builder), own = await codeOwner(ref, u.builder), p = await project(u.project), n = text(name, 80, "your name"), c = text(contact, 120, "your phone number or email address");
      const ex = own?.role === "executive" ? own.id : (own?.role === "agent" && M.find((x) => x.id === own.by && x.role === "executive")?.id) || (p.executives || [])[0] || M.find((x) => x.role === "owner")?.id;
      const same = (await kv.list("leads")).find((l) => l.unit === unit && l.contact.toLowerCase() === c.toLowerCase()); if (same) return { id: same.id, to: [] };
      const l = { id: "lead-" + newId(), org: u.builder, project: u.project, unit, name: n, contact: c, ref: own?.code || null, executive: ex, version: version || null, visit: DAY.test(visit || "") ? visit : null, status: "New", seen: false, at: stamp(), history: [{ at: stamp(), text: "The buyer is interested." }] }; await kv.put("leads", l.id, l); return { id: l.id, to: [own?.name, M.find((x) => x.id === ex)?.name].filter((v, i, a) => v && a.indexOf(v) === i) };
    },
    async leads({ token }) { const b = await who(token), M = await members(), U = await units(); return (await all("leads", LEADS)).filter((l) => leadFor(b, l, M)).map((l) => { const u = U.find((x) => x.id === l.unit); return { ...l, no: u?.no, projectName: u?.projectName, from: M.find((x) => x.code === l.ref)?.name || null, fromRole: M.find((x) => x.code === l.ref)?.role || null, executiveName: M.find((x) => x.id === l.executive)?.name || null }; }).sort((x, y) => (x.at < y.at ? 1 : -1)); },
    async setLead({ token, id, status, date, note }) {
      const b = await who(token), M = await members(), l = (await all("leads", LEADS)).find((x) => x.id === id) || no("missing", "We cannot find this lead."); if (!leadFor(b, l, M)) no("denied", "This lead belongs to a different person."); if (!STATUS.includes(status)) no("input", "Select a status."); const need = { "Call again": "Select the date of the next call.", Booked: "Select the booking date." }[status]; if (need && !DAY.test(date || "")) no("input", need);
      const t = String(note || "").trim().slice(0, 300), n = { ...l, status, seen: true, callOn: status === "Call again" ? date : null, bookedOn: status === "Booked" ? date : l.bookedOn || null, history: [...l.history, { at: stamp(), by: roleIn(b, l.org).name, text: status, note: t }] }; await kv.put("leads", id, n); return n;
    },
    async seenLeads({ token }) { const b = await who(token), M = await members(); for (const l of await kv.list("leads")) if (!l.seen && leadFor(b, l, M)) await kv.put("leads", l.id, { ...l, seen: true }); return { ok: true }; },

    // ---- Activity: from the agent up to the owner ----
    async activity({ token, days, project: only }) {
      const b = await who(token), M = await members(), since = +days > 0 ? new Date(Date.parse(stamp()) - +days * 864e5).toISOString() : "", keep = (x) => (!since || x.at >= since) && (!only || x.project === only), E = (await all("events", EVENTS)).filter(keep), L = (await all("leads", LEADS)).filter(keep), P = (await projects()).filter((p) => sees(b, p)).map((p) => p.id); if (b.me.role === "architect") no("denied", "Your role (Architect) cannot do this.");
      const inScope = (q) => { const x = roleIn(b, q.org); return !!x && (q.id === x.id || (["owner", "admin"].includes(x.role) && ["executive", "agent"].includes(q.role)) || (x.role === "executive" && q.role === "agent" && q.by === x.id)); };
      const list = M.filter(inScope), O = await orgs(), mineOnly = b.me.role === "agent", codes = new Set(list.map((q) => q.code)), ev = E.filter((e) => P.includes(e.project) && (["owner", "admin"].includes(b.me.role) || codes.has(e.ref)));
      const rows = list.map((q) => { const e = E.filter((x) => x.ref === q.code), l = L.filter((x) => x.ref === q.code), n = (f) => e.filter((x) => x.feature === f).length; return { id: q.id, name: q.name, role: q.role, org: O.find((o) => o.id === q.org).name, code: q.code, byName: M.find((x) => x.id === q.by)?.name || null, by: q.by, shares: n("share"), opens: n("open"), visitors: new Set(e.filter((x) => x.visitor).map((x) => x.visitor)).size, tries: n("tryon"), leads: l.length, booked: l.filter((x) => x.status === "Booked").length }; });
      const U = await units(), per = {}; for (const e of ev) if (e.unit && e.feature === "open") per[e.unit] = (per[e.unit] || 0) + 1;
      return { mineOnly, rows, sample: ev.some((e) => e.sample), units: Object.entries(per).map(([id, n]) => { const u = U.find((x) => x.id === id); return { no: u?.no || "", project: u?.projectName, views: n }; }).sort((x, y) => y.views - x.views).slice(0, 8), features: features.map((name) => ({ name, count: ev.filter((e) => e.feature === name).length })).sort((x, y) => y.count - x.count) };
    },
  };
  return { api, who, sees, allow, roleIn, orgs, project, codeOwner, mail };
}
