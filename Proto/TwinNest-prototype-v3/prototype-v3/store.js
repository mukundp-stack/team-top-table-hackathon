// Saves data on the server (server.mjs). If there is no server, it saves in this browser only.
import { core, guard, Refused } from "./core.js";
export const store = { remote: false, ai: false, base: null };
const K = "tn3/", kv = {
  get: (k, id) => { try { return JSON.parse(localStorage.getItem(K + k + "/" + id)); } catch { return null; } },
  list: (k) => { const o = []; try { for (let i = 0; i < localStorage.length; i++) { const n = localStorage.key(i); if (n.startsWith(K + k + "/")) o.push(JSON.parse(localStorage.getItem(n))); } } catch { /* no storage */ } return o; },
  put: (k, id, v) => { guard(k, kv.get(k, id)); try { localStorage.setItem(K + k + "/" + id, JSON.stringify(v)); } catch { throw new Refused("space", "This browser has no free space to save."); } },
}, local = core(kv);
export const ready = (async () => { try { const r = await fetch("api/ping", { signal: AbortSignal.timeout(4000) }); if (!r.ok) return; const j = await r.json(); if (j.twinnest) Object.assign(store, { remote: true, ai: j.ai, base: j.lan }); } catch { /* no server */ } })();
async function call(name, args) {
  await ready; if (!store.remote) return local[name](args || {}); let r; try { r = await fetch("api/" + name, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(args || {}), signal: AbortSignal.timeout(name === "read-plan" ? 122000 : 20000) }); } catch { throw new Refused("offline", "We cannot save or load now. Check the internet connection."); }
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Refused(j.code || "server", j.message || "The server has an error. Try again."); return j;
}
export const api = new Proxy({}, { get: (_, n) => (a) => call(n, a) });
export async function saveClip(blob) { await ready; if (!store.remote) return null; const r = await fetch("api/clip-file", { method: "POST", headers: { "content-type": blob.type.split(";")[0] }, body: blob }); if (!r.ok) throw new Refused("server", "We cannot save the clip."); return (await r.json()).url; }
/** The address of a page of this prototype. On a phone in the same Wi-Fi, "localhost" does not work, so the server gives its address. */
export const link = (hash) => { const u = new URL(location.href); if (store.base && /^(localhost|127\.)/.test(u.hostname)) return store.base + "/#" + hash; return `${u.origin}${u.pathname}#${hash}`; };
/** Saves a file on the device. The page on claude.ai needs its own service for this. */
export async function saveFile(blob, filename) {
  const dl = window.claude?.use ? await Promise.race([window.claude.use("downloads"), new Promise((r) => setTimeout(() => r(null), 3000))]) : null; if (dl?.save) { try { await dl.save({ filename, data: blob }); } catch (e) { if (!/declin|cancel/i.test(e.code || e.message || "")) throw new Error("We cannot save the file here."); } return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}
