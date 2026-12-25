// Version 3: the frame around the screens. Each user has their own panel, with modules in a side menu.
// Frames: panel (side menu), guest (a buyer with a link), public (sign-in, website pages), studio (plan check and 3D home) and none (first page).
import { P } from "./i18n.js"; import { ROLES } from "./team.js";
const I = {
  home: "M4 20V10l8-6 8 6v10zM9.5 20v-6h5v6", sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.400M18.4 5.6 17 7M7 17l-1.4 1.4", building: "M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3", lead: "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M5 20c.6-4 3.3-6 7-6s6.4 2 7 6", record: "M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4", team: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 19c.5-3.5 2.8-5 6-5s5.5 1.5 6 5M16 5.500a3 3 0 0 1 0 5.500M17.5 14c2 .5 3.2 2 3.5 5", chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6", card: "M3 6h18v12H3zM3 10h18M7 15h4", gear: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4M9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4", plan: "M4 4h16v16H4zM4 11h7M11 4v10M11 18v2M15 11h5", scales: "M12 4v16M7 20h10M5 8l7-2 7 2M5 8l-2.5 6h5zM19 8l-2.5 6h5z", image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.5 9.500h.01", more: "M5 12h.01M12 12h.01M19 12h.01", help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M9.5 9.500c.3-3 5-2.7 5 0 0 2-2.5 2-2.5 4M12 17h.01", out: "M10 4H5v16h5M14 8l4 4-4 4M18 12H9",
};
export const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const SET = ["prefs", "Settings", "gear"];
/** The modules of each panel: [group, [[address, name, icon]]]. */
export const PANELS = {
  owner: [["", [["overview", "Overview", "home"], ["projects", "Projects", "building"]]], ["Sales", [["leads", "Leads", "lead"], ["bookings", "Bookings", "record"]]], ["People", [["team", "Team", "team"], ["activity", "Activity", "chart"]]], ["Business", [["billing", "Plan and payment", "card"], SET]]],
  executive: [["", [["today", "Today", "sun"], ["leads", "Leads", "lead"], ["projects", "Projects", "building"], ["bookings", "Bookings", "record"]]], ["Your team", [["agents", "My agents", "team"], ["activity", "Activity", "chart"]]], ["", [SET]]],
  architect: [["", [["queue", "Plans to check", "plan"], ["projects", "Projects", "building"]]], ["", [SET]]],
  agent: [["", [["today", "Today", "sun"], ["projects", "Projects to share", "building"], ["leads", "My leads", "lead"], ["results", "My results", "chart"]]], ["", [SET]]],
  buyer: [["", [["my", "My homes", "home"], ["compare", "Compare", "scales"], ["mybookings", "My bookings", "record"]]], ["", [SET]]],
  solo: [["", [["homes", "My homes", "home"], ["images", "Images and clips", "image"]]], ["", [SET]]],
  tn: [["", [["admin", "Requests", "lead"], ["businesses", "Businesses", "building"], ["payments", "Payments", "card"]]], ["", [SET]]],
}; PANELS.admin = PANELS.owner;
const MAIN = { owner: ["New project", "#new"], admin: ["New project", "#new"], executive: ["Share a home", "share"], architect: ["Add a plan", "#new"], agent: ["Copy my link", "share"], buyer: ["Open a link", "openlink"], solo: ["Add a plan", "#plan"] }, ADDRESS = { buyer: "/my", solo: "/my", tn: "/admin" };
const PUBLIC = ["users", "join", "forbuyers", "forbuilders"];
/** The sample buyer of the demo bar has opened two homes before. */
const RILEY = { name: "Riley Shaw", email: "riley@buyer.example" };

export function shell(c) {
  const { S, $, esc, api, save, setRole } = c, T = (t) => `<span translate="no">${esc(t)}</span>`, body = document.body; let trail = null, people = null, at = "", moreOpen = false;
  const key = () => (S.role === "builder" ? (S.token && S.builder?.me.role) || null : S.role === "buyer" ? (S.me ? "buyer" : "guest") : S.role === "visitor" ? "guest" : S.role || null), first = (k = key()) => PANELS[k]?.[0][1][0][0] || "users", base = (id) => id.split("/")[0], flatten = (k) => PANELS[k].flatMap(([, l]) => l);
  const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 20 20 7l16 13" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 25 20 17l10 8v9H10z" fill="var(--clay)"/></svg>TwinNest';
  const count = (h) => { const n = h === "leads" ? S.newLeads : h === "queue" ? (S.jobs || []).filter((j) => j.org === S.builder?.id && j.parts.some((p) => ["check", "failed"].includes(p.state))).length : h === "admin" ? S.newAsks || 0 : 0; return n ? ` <b class="dot" translate="no">${n}</b>` : ""; };
  /** The module that is active: a project belongs to "Projects", a unit of a buyer to "My homes". */
  const active = (id, k) => { const b = base(id), M = flatten(k).map((m) => m[0]); if (M.includes(b)) return b; if (/^p-|^new$/.test(b)) return "projects"; if (/^job-/.test(b)) return k === "architect" ? "queue" : "projects"; if (/^(make|b)-|^book$/.test(b)) return k === "buyer" ? "mybookings" : "bookings"; if (/^[su]-/.test(b)) return k === "buyer" ? "my" : "projects"; if (b === "plan" || /^h-/.test(b)) return k === "solo" ? "homes" : ""; if (["record", "summary"].includes(b)) return { buyer: "my", solo: "homes" }[k] || "projects"; return ""; };
  const item = ([h, t, i], on) => `<a href="#${h}" ${h === on ? 'aria-current="page"' : ""}>${icon(i)}<span>${t}</span>${count(h)}</a>`;
  const who = (k) => { const m = S.role === "builder" ? S.builder.me : k === "tn" ? { name: "TwinNest" } : k === "solo" ? { name: S.solo?.name || "Individual" } : S.me, orgs = m.orgs || []; return `<div class="who4"><i aria-hidden="true" translate="no">${esc(m.name.split(" ").map((x) => x[0]).slice(0, 2).join(""))}</i><span><b translate="no">${esc(m.name)}</b><small>${m.role ? ROLES[m.role] : { tn: "TwinNest admin", solo: "Individual", buyer: "Buyer" }[k]}</small></span></div>${orgs.length > 1 ? `<label class="orgs"><small>Builder</small><select id="orgsel" translate="no" aria-label="Builder"><option value="">${c.tr("All builders")}</option>${orgs.map((o) => `<option value="${esc(o.id)}" ${S.org === o.id ? "selected" : ""}>${esc(o.name)}</option>`).join("")}</select></label>` : m.role ? `<small class="orgn" translate="no">${esc(S.builder.name)}</small>` : ""}`; };
  const tail = (cls = "") => `<button class="${cls}" data-look>${icon("sun")}<span>${S.look2 === "light" ? "Dark look" : "Light look"}</span></button><button class="${cls}" data-guide>${icon("help")}<span>Help</span></button><button class="${cls}" data-signout>${icon("out")}<span>Sign out</span></button>`;
  const frameOf = (id, view) => (view === "start" ? "none" : view === "home" || view === "check" ? "studio" : PUBLIC.includes(base(id)) || /^i-/.test(id) ? "public" : PANELS[key()] ? "panel" : key() === "guest" ? "guest" : "public");
  function top(f, k, id) {
    if (f === "panel") { const m = MAIN[k], b = active(id, k), own = flatten(k).find((x) => x[0] === b), list = trail || (own ? [[null, own[1]]] : []); return `<nav class="crumbs" aria-label="Path"><a class="crumbhome" href="#${first(k)}" aria-label="First page">${LOGO}</a>${list.map(([h, t, raw]) => (h ? `<a href="#${esc(h)}">${raw ? T(t) : `<span>${t}</span>`}</a>` : raw ? `<b>${T(t)}</b>` : `<b>${t}</b>`)).join("<i>›</i>")}</nav>${m && !/^(new|book|plan)$|^(job|make|b)-/.test(id) ? (m[1][0] === "#" ? `<a class="btn small" href="${m[1]}" data-tour="main">${m[0]}</a>` : `<button class="btn small" data-main="${m[1]}" data-tour="main">${m[0]}</button>`) : ""}`; }
    if (f === "guest") return `<nav class="crumbs" aria-label="Path"><span class="logo">${LOGO}</span>${(trail || []).map(([h, t, raw]) => (h ? `<a href="#${esc(h)}">${raw ? T(t) : t}</a>` : `<b>${raw ? T(t) : t}</b>`)).join("<i>›</i>")}</nav><button class="lnk" data-guide>Help</button><a class="lnk" href="#prefs">Settings</a>${S.role === "buyer" ? '<button class="btn small" data-savehome>Save this home</button>' : ""}`;
    return `<a class="logo" href="#start">${LOGO}</a><nav class="sitenav" aria-label="Menu"><a href="#forbuyers" ${id === "forbuyers" ? 'aria-current="page"' : ""}>For buyers</a><a href="#forbuilders" ${id === "forbuilders" ? 'aria-current="page"' : ""}>For builders</a></nav>${PANELS[key()] ? `<a class="btn small line" href="#${first()}">Open my panel</a>` : id === "users" ? '<a class="btn small line" href="#join">Create an account</a>' : '<a class="btn small line" href="#users">Sign in</a>'}`;
  }
  function draw(id = at, view = body.dataset.view) {
    if (base(id) !== base(at)) trail = null; if (id !== at) moreOpen = false; at = id; const k = key(), f = frameOf(id, view), panel = !!PANELS[k]; body.dataset.frame = f; body.dataset.role = k || ""; const on = panel ? active(id, k) : "";
    $("side").innerHTML = f === "panel" ? `<a class="logo" href="#${first(k)}">${LOGO}</a><div class="groups">${PANELS[k].map(([g, l]) => `${g ? `<h2>${g}</h2>` : "<hr>"}<nav ${g ? "" : 'aria-label="Menu"'}>${l.map((m) => item(m, on)).join("")}</nav>`).join("")}</div><div class="foot4">${tail()}${who(k)}</div>` : "";
    $("phead").innerHTML = ["panel", "guest", "public"].includes(f) ? top(f, k, id) : ""; $("phead").hidden = !$("phead").innerHTML; if ($("phead").querySelector("[data-tour=main]")) body.dataset.main = "1"; else delete body.dataset.main;
    if (panel) { const all = flatten(k), a4 = all.filter((m) => m[0] !== "prefs").slice(0, 4), rest = all.filter((m) => !a4.includes(m)); $("pbar").innerHTML = `${a4.map((m) => item(m, on)).join("")}<button data-more aria-expanded="${moreOpen}" ${rest.some((m) => m[0] === on) ? 'aria-current="page"' : ""}>${icon("more")}<span>More</span></button><div class="sheet4" ${moreOpen ? "" : "hidden"}>${rest.map((m) => item(m, on)).join("")}${tail()}${who(k)}</div>`; } else $("pbar").innerHTML = "";
    demo(k);
  }
  /** The demo bar is outside the product. It changes the person, so that one visitor can see each panel. */
  function demo(k) {
    const o = (v, t, raw) => `<option value="${esc(v)}" ${v === now ? "selected" : ""} ${raw ? 'translate="no"' : ""}>${t}</option>`, now = S.role === "builder" && S.token ? "enter:" + S.builder.me.email : { guest: "guest", buyer: "buyer", solo: "solo", tn: "tn" }[k] || "";
    $("demo").innerHTML = `<span>Prototype</span><label><span>View as</span><select id="viewas">${now ? "" : `<option value="" selected>${"Select a person"}</option>`}${(people || []).map((g) => `<optgroup label="${esc(g.name)}">${g.people.map((p) => o("enter:" + p.email, `${esc(p.name)}, ${c.tr(ROLES[p.role])}`, 1)).join("")}</optgroup>`).join("")}<optgroup label="${"Other users"}">${o("guest", "Buyer with a link, no account")}${o("buyer", "Buyer with an account")}${o("solo", "Individual")}${o("tn", "TwinNest admin")}</optgroup></select></label><a href="#start">Website</a>`;
  }
  const refresh = async () => { people = await api.people().catch(() => null); demo(key()); };
  async function become(v) {
    if (v.startsWith("enter:")) return c.enterAs(v.slice(6)); S.token = S.builder = null; S.org = null;
    if (v === "guest") { S.me = null; S.scheme = null; setRole("buyer"); return go("s-" + c.SAMPLE_KEY); }
    if (v === "buyer") { S.me = { ...RILEY }; if (!(S.opened || []).length) { const L = await Promise.all(["u-5f0c9a7e31d84b62a504", "u-c81e47d09b3f4a56a1103"].map((id) => api.unit({ id }).catch(() => null))); S.opened = L.filter(Boolean).map((u) => ({ id: u.id, no: u.no, project: u.projectName, key: u.key })); } setRole("buyer"); return go("my"); }
    if (v === "solo") { S.solo ||= { name: "Ida Novak", kind: "Homeowner" }; setRole("solo"); return go("homes"); } if (v === "tn") { setRole("tn"); return go("admin"); }
  }
  const MODS = new Set(Object.values(PANELS).flatMap((g) => g.flatMap(([, l]) => l.map((m) => m[0])))); MODS.delete("prefs");
  /** A module of a different panel does not open. A person who is not signed in gets the sign-in page of that module. */
  const blocked = (id) => { const k = key(); id = base(id); if (id === "admin" && k !== "tn" && !PANELS[k]) return false; return MODS.has(id) && !!PANELS[k] && !flatten(k).some((m) => m[0] === id) && !(id === "plan"); };
  const go = (h) => { if (location.hash === "#" + h) c.route(); else location.hash = h; };
  document.addEventListener("change", (e) => { if (e.target.id === "viewas" && e.target.value) become(e.target.value).catch((x) => c.toast(x.message)); if (e.target.id === "orgsel") { S.org = e.target.value || null; save(); c.route(); } });
  // Phone: each cell gets the name of its column, the active tab moves into the picture, and a lead opens at its top.
  let wait = 0, lead = ""; const own = (th) => [...th.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join("").trim() || th.textContent.trim();
  const tidy = () => { wait = 0; for (const tb of document.querySelectorAll("table.cmp")) { const H = [...tb.querySelectorAll("thead th")].map(own); for (const r of tb.tBodies[0]?.rows || []) [...r.cells].forEach((x, i) => { if (x.dataset.c !== H[i]) x.dataset.c = H[i] || ""; }); }
    for (const n of document.querySelectorAll(".ptabs:not([data-ok])")) { n.dataset.ok = 1; const o = n.querySelector("[aria-current]")?.getBoundingClientRect(), b = n.getBoundingClientRect(); if (o && b.width) n.scrollLeft += o.left + o.width / 2 - b.left - b.width / 2; }
    const d = document.querySelector(".drawer[data-l]")?.dataset.l || ""; if (d !== lead) { lead = d; if (d && innerWidth <= 900) scrollTo(0, 0); } };
  const later = new MutationObserver(() => { wait ||= setTimeout(tidy, 30); }); for (const k of ["pgbody", "v-start"]) if ($(k)) later.observe($(k), { childList: true, subtree: true, characterData: true }); tidy();
  document.addEventListener("click", (e) => { const t = e.target.closest("button,a"); if (t && "more" in t.dataset) { moreOpen = !moreOpen; return draw(); } if (moreOpen && !e.target.closest("#pbar select")) { moreOpen = false; draw(); } if (!t) return; if ("signout" in t.dataset) { Object.assign(S, { token: null, builder: null, me: null, org: null, unitId: null, unit: null }); setRole(null); go("users"); c.toast("You are signed out."); } });
  return { blocked, draw, key, first, refresh, become, icon, go, panels: () => !!PANELS[key()], crumbs: (l) => { trail = l; const f = body.dataset.frame; if (["panel", "guest", "public"].includes(f)) $("phead").innerHTML = top(f, key(), at); }, address: () => ADDRESS[key()] || "/work", lang: () => P.lang };
}
