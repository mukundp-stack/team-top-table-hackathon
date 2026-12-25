// The guide. Each type of user has their own steps. The user can skip it on each step, and start it again with "Guide".
const STEPS = {
  solo: [
    ["plan", "#drop", "Start with your plan", "Add the PDF of the floor plan. You can also start with the sample home."],
    ["check", "#origseg", "Your original plan stays here", "Change between the original plan and the drawing. The original plan never changes."],
    ["check", "#values", "Check the values", "These are the values that we found. Select a room to correct its name or its size."],
    ["check", "#addrform", "Add the address", "The sun, the weather and the surrounding area come from this address. It can be in any country."],
    ["check", "#make", "Create the 3D view", "Select this button when the values are correct."],
    ["walk", "#map", "Walk inside", "The red dot shows where you are. Tap a room name to go there."],
    ["living", "[data-tour=sun]", "Sunlight", "Move the time and the date. The list shows the hours of direct sun for each room."],
    ["furniture", "#fitgo", "Does my furniture fit?", "Type the size of your bed or sofa. TwinNest finds a place, or tells you what stops it."],
    ["colours", ".sws", "Colours and floors", "Choose a colour and tap a wall. You can also change the floor to wood, tile or marble."],
    ["outside", ".seg", "The building and the area", "Change between the unit, the building and the area around it."],
    ["media", "#photo", "Save images", "Save one room or all rooms, with 4 views of each room."],
  ],
  buyer: [
    ["s-7d1c0b8e52f94a3f8e6a5b20c4d91e77", ".units li", "The units of this building", "Open a unit to walk inside. You need no account."],
    ["s-7d1c0b8e52f94a3f8e6a5b20c4d91e77", ".pickbox", "Compare two units", "Tick two units. You see when each bedroom gets the sun, and all sizes side by side."],
  ],
  builder: [
    ["projects", "#side .groups,#pbar", "Your modules", "Each part of your work has its own module. You can change from one to the other at any time."],
    ["projects", "[data-tour=projects]", "Projects", "Each person starts here. You see only the projects that you can access."],
    ["projects", "[data-tour=new]", "Add a project", "Answer a few questions and add the PDF. We read the plan in the background."],
    ["leads", "#v-page h1", "Leads", "A buyer who is interested shows here, with the name of the agent who sent the link."],
    ["activity", "#v-page h1", "Activity", "You see the visits of your links and of your team."],
    ["team", "#v-page h1", "Team", "You see each person, their role and their referral code. You can also invite people."],
  ],
  visitor: [
    ["walk", "#map", "Look around", "Somebody shared this home with you. Tap a room name to go there. You need no account."],
    ["living", "[data-tour=sun]", "Check the living conditions", "Tap sunlight, airflow, weather, the view from a floor or the area."],
    ["living", "#owncopy", "Make your own copy", "You cannot change a shared home. With your own copy you can try furniture and colours."],
  ],
};
export function tour({ S, $, save, openSample, setRole }) {
  let n = -1, list = [], opened = false; const box = document.createElement("div"); box.id = "tour"; box.hidden = true; box.innerHTML = '<div class="hole"></div><div class="tip" role="dialog" aria-label="Guide"><small class="cnt"></small><b class="t"></b><p class="d"></p><div class="row"><button class="btn small" data-t="next"></button><button class="btn line small" data-t="back">Back</button><button class="chip" data-t="skip">Skip the guide</button></div></div>'; document.body.append(box);
  const q = (s) => box.querySelector(s), visible = (e) => e && e.offsetParent !== null && e.getClientRects().length;
  const end = (why) => { n = -1; box.hidden = true; S.tours = { ...S.tours, [S.role || "none"]: why }; save(); };
  const go = (i) => { n = i; const [hash] = list[i]; const now = location.hash.replace(/^#/, "").split("~")[0]; if (now !== hash && !(hash === "walk" && now.startsWith("h-"))) location.hash = (document.documentElement.classList.contains("app") ? "app-" : "") + hash; else draw(); };
  const place = () => { if (n < 0) return; const s = list[n], t = [...document.querySelectorAll(s[1])].find(visible), h = q(".hole"), tip = q(".tip"), W = innerWidth, H = innerHeight; if (!t) { h.style.cssText = "left:50%;top:40%;width:0;height:0"; tip.style.cssText = `left:${Math.max(12, (W - tip.offsetWidth) / 2)}px;top:${Math.max(12, H * .3)}px`; return; } const r = t.getBoundingClientRect(), x = Math.max(4, r.left - 6), y = Math.max(4, r.top - 6), w = Math.min(W - 4, r.right + 6) - x, hh = Math.min(H - 4, r.bottom + 6) - y; h.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${hh}px`; const tw = tip.offsetWidth, th = tip.offsetHeight; let tx = x, ty = y + hh + 12; if (ty + th > H - 8) ty = y - th - 12; if (ty < 8) { ty = Math.max(8, Math.min(H - th - 8, y + 12)); tx = x + w + 12 + tw < W ? x + w + 12 : x - tw - 12 > 0 ? x - tw - 12 : x; if (tx === x) ty = H - th - 12; } tip.style.cssText = `left:${Math.max(12, Math.min(W - tw - 12, tx))}px;top:${ty}px`; };
  const draw = () => { const s = list[n]; box.hidden = false; q(".cnt").textContent = `Step ${n + 1} of ${list.length}`; q(".t").textContent = s[2]; q(".d").textContent = s[3]; q("[data-t=next]").textContent = n === list.length - 1 ? "Finish" : "Next"; q("[data-t=back]").hidden = !n; const t = [...document.querySelectorAll(s[1])].find(visible); t?.scrollIntoView({ block: "center" }); place(); setTimeout(place, 350); setTimeout(place, 900); q("[data-t=next]").focus({ preventScroll: true }); };
  /** The first question of the guide: who are you? */
  const start = () => { if (!S.role) { location.hash = "users"; return; } list = STEPS[S.role]; if (S.role === "buyer" && S.scheme) list = list.map(([h, ...x]) => [h.startsWith("s-") ? S.scheme : h, ...x]); const m = S.builder?.me.role; if (S.role === "builder" && m !== "executive") list = list.map(([h, q, ...x]) => [h, q === "[data-tour=new]" ? "[data-tour=main]" : q, ...x]); if (S.role === "builder") list = list.filter(([h, q]) => !(m === "architect" && ["leads", "activity"].includes(h)) && !(m === "agent" && (h === "team" || q.includes("main")))); if (S.role === "visitor" && !S.viewOnly) { list = STEPS.visitor.slice(0, 2); }  if (S.role === "builder" && !S.token) { location.hash = "users"; return; } go(0); };
  box.addEventListener("click", (e) => { const t = e.target.closest("[data-t]")?.dataset.t; if (t === "skip") end("skipped"); if (t === "back") go(n - 1); if (t === "next") n === list.length - 1 ? end("done") : go(n + 1); });
  addEventListener("keydown", (e) => { if (n >= 0 && e.key === "Escape") end("skipped"); }); addEventListener("resize", place); addEventListener("scroll", place, true);
  return { start, active: () => n >= 0,
    /** Called after each screen. Shows the step of this screen, or offers the guide one time for each type of user. */
    at(id) { if (n >= 0) { const s = list[n]; if (s[0] === id || (s[0] === "walk" && /^h-/.test(id))) return draw(); const i = list.findIndex((x, k) => k > n && x[0] === id); if (i > 0) { n = i; return draw(); } box.hidden = true; n = -1; return; } if (false && S.role && !S.tours[S.role] && !["start", "welcome", "users", "join", "admin", "plan"].includes(id) && !/^(i|u|h|e|job|make)-/.test(id) && !opened) { if (S.role === "builder" && !S.token) return; opened = true; start(); } },
    offer() { opened = false; } };
}
