// "My homes": the list of the homes that a person added on this device.
import * as H from "./home.js";
const $ = (i) => document.getElementById(i), KEY = "twinnest3-homes";
const read = () => { try { const a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a.filter((r) => r?.home?.walls?.length && r.home.rooms?.length) : []; } catch { return []; } };
const write = (a) => { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, 12))); return true; } catch { return false; } };

/** Keep the open home in the list "My homes". The sample home is not kept. */
export function keep(S, pack) { if (!S.uid || S.home.sample || S.viewOnly) return; const a = read(), i = a.findIndex((r) => r.uid === S.uid), r = { ...pack(), homeId: S.homeId, key: S.key }; if (i < 0) a.unshift(r); else a[i] = r; write(a); }

/** c: { S, planSVG, esc, area, save, toast, CITY } from app.js */
export function setup(c) {
  const { S, planSVG, esc } = c, go = (id) => { location.hash = id; }; let asked = null, gone = null;
  const open = (uid, to) => { if (uid === "sample") { c.openSample(); if (to === "check") S.home.confirmed = false; } else { const r = read().find((q) => q.uid === uid); if (!r) return; c.openCopy(r, { homeId: r.homeId || null, key: r.key || null }); } go(S.home.confirmed ? to : "check"); };
  const card = (r, sample) => { const h = r.home, n = h.rooms.length; return `<li class="hcard"><button class="hopen" data-open3d="${esc(r.uid)}"><span class="hpic">${planSVG(h, { text: false, pad: .25 })}</span><span class="htext"><b>${esc(h.name)}</b><span><span>Rooms</span>: ${n}, ${c.area(H.innerArea(h))}</span>${sample ? "<i>Sample, not a real property</i>" : r.mine?.length ? `<span>Furniture checked: ${r.mine.length}</span>` : ""}</span></button><div class="hacts"><button data-open3d="${esc(r.uid)}">Walk inside</button><button data-edit="${esc(r.uid)}">Edit the plan</button>${sample ? "" : `<button data-del="${esc(r.uid)}">${asked === r.uid ? "Tap again to remove" : "Remove"}</button>`}</div></li>`; };
  const homes = () => { const a = read(); $("hlist").innerHTML = (a.length ? a.map((r) => card(r)).join("") : `<li class="hnone"><b>You have no homes yet</b><p>Add the PDF of a floor plan. Your 3D home shows here.</p><a class="btn full" href="#plan">Add a plan</a></li>`) + card({ uid: "sample", home: H.SAMPLE }, true); $("hundo").hidden = !gone; };
  $("hlist").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset; if (d.open3d) return open(d.open3d, "walk"); if (d.edit) return open(d.edit, "check"); if (d.del) { if (asked !== d.del) { asked = d.del; return homes(); } const a = read(); gone = a.find((r) => r.uid === d.del); write(a.filter((r) => r.uid !== d.del)); if (S.uid === d.del) S.uid = null; asked = null; homes(); } };
  $("hundo").onclick = () => { if (gone) write([gone, ...read()]); gone = null; homes(); };
  return { show() { asked = null; homes(); } };
}
