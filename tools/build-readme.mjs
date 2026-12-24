// Collects kb/walkthrough/*.md and kb/tests/*.md in the README. Use: node tools/build-readme.mjs
// The format is in kb/UPDATE-FORMAT.md.
import fs from "node:fs";
const W = "kb/walkthrough/", T = "kb/tests/", num = (f) => +f.slice(1).replace(".md", "");
const ids = (d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => /^F\d+\.md$/.test(f)) : []).sort((a, b) => num(a) - num(b)).map((f) => f.slice(0, -3));
const cell = (t) => (t || "").replace(/<!--.*?-->/g, "").replace(/^_.*_$/, "").replace(/\|/g, "/").trim();
const same = (list, v) => list.find((x) => x.toLowerCase() === v.toLowerCase());
const rows = (s, re) => s.split(/\r?\n/).filter((l) => re.test(l)).map((l) => l.trim().replace(/^\||\|$/g, "").split("|").map(cell));
const line = (s, k) => cell((s.match(new RegExp(`^- \\*\\*${k}:\\*\\*[ \\t]*(.*)$`, "mi")) || [])[1]);
const VALUES = { Priority: ["Must", "Should", "Could"], State: ["Building", "Ready to test", "Tested"], "Front end": ["Not started", "Building", "Done", "Not needed"], "Back end": ["Not started", "Building", "Done", "Not needed"], Joined: ["Yes", "No"] };
const LEVELS = ["Stops demo", "Visible", "Small"], STATUS = ["Open", "Fixed", "Closed"], RESULTS = ["Pass", "Fail", "Not checked"], warn = [];

const tests = {}, bugs = [];
for (const id of ids(T)) {
  const s = fs.readFileSync(T + id + ".md", "utf8");
  tests[id] = rows(s, /^\s*\|\s*T\d+/i).map((c) => { const r = same(RESULTS, c[3] || ""); if (!r) warn.push(`${id} ${c[0]}: the result must be ${RESULTS.join(", ")}`); return r || "Not checked"; });
  for (const c of rows(s, /^\s*\|\s*BUG/i)) {
    const b = { f: id, id: c[0], level: same(LEVELS, c[1] || ""), what: c[2], by: c[3], status: same(STATUS, c[4] || "") };
    if (!b.level) { warn.push(`${id} ${b.id}: the level must be ${LEVELS.join(", ")}`); b.level = "Visible"; }
    if (!b.status) { warn.push(`${id} ${b.id}: the status must be ${STATUS.join(", ")}`); b.status = "Open"; }
    bugs.push(b);
  }
}
const open = bugs.filter((b) => b.status !== "Closed").sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || num(a.f) - num(b.f));

const feats = ids(W).map((id) => {
  const s = fs.readFileSync(W + id + ".md", "utf8"), v = {}, miss = [];
  for (const k of ["Built by", "Tested by", "Demo step", "Proof", "Blocked by", "Updated"]) v[k] = line(s, k);
  for (const k in VALUES) { const raw = line(s, k); v[k] = same(VALUES[k], raw); if (!v[k]) { warn.push(`${id}: "${k}" must be ${VALUES[k].join(", ")}`); v[k] = VALUES[k][0]; } }
  v.name = cell((s.match(/^#\s+F\d+:?\s*(.*)$/m) || [])[1]);
  for (const k of ["Show", "Say", "Test data", "If it fails", "Who explains it"]) v[k] = line(s, k);
  const need = v.State === "Building" ? ["Built by"] : ["Built by", "Demo step", "Proof", "Updated", ...(/^none/i.test(v["Demo step"]) ? [] : ["Show", "Say", "Test data", "If it fails", "Who explains it"])];
  for (const k of need) if (!v[k]) miss.push(k);
  if (miss.length) warn.push(`${id}: add ${miss.join(", ")}`);
  const t = tests[id] || [], pass = t.filter((x) => x === "Pass").length;
  if (v.State === "Tested") {
    const why = [];
    if (!v["Tested by"] || /^nobody/i.test(v["Tested by"])) why.push("there is no tester");
    else if (v["Tested by"].toLowerCase() === v["Built by"].toLowerCase()) why.push("the builders tested their own feature");
    if (!t.length) why.push("there are no test cases"); else if (pass < t.length) why.push(`${t.length - pass} test cases did not pass`);
    const b = open.filter((x) => x.f === id && x.level !== "Small"); if (b.length) why.push(`${b.map((x) => x.id).join(", ")} is not closed`);
    if (why.length) { warn.push(`${id}: the state cannot be "Tested", because ${why.join(" and ")}`); v.State = "Ready to test"; }
  }
  return { id, ...v, tests: t.length ? `${pass} of ${t.length}` : "none", n: open.filter((b) => b.f === id).length };
});
for (const id of ids(T)) if (!feats.some((f) => f.id === id)) warn.push(`${id}: there are tests, but no file ${W}${id}.md`);

const out = ["", `**${feats.filter((f) => f.State === "Tested").length} of ${feats.length} recorded features are tested. Bugs that are not closed: ${open.length}.**`, "",
  "| Feature | Priority | State | Built by | Tested by | Tests passed | Bugs | Blocked by |", "|---|---|---|---|---|---|---|---|",
  ...feats.map((f) => `| [${f.id}: ${f.name}](${W}${f.id}.md) | ${f.Priority} | ${f.State} | ${f["Built by"]} | ${f["Tested by"]} | ${f.tests} | ${f.n} | ${f["Blocked by"]} |`)];
if (!feats.length) out.push("| _No feature is recorded yet_ | | | | | | | |");
const demo = feats.filter((f) => /^\d/.test(f["Demo step"])).sort((a, b) => parseFloat(a["Demo step"]) - parseFloat(b["Demo step"]));
if (demo.length) out.push("", "### Demo order", "", "| Step | Feature | Ready | Show | Test data | Who explains it |", "|---|---|---|---|---|---|",
  ...demo.map((f) => `| ${f["Demo step"]} | ${f.id}: ${f.name} | ${f.State === "Tested" ? "Yes" : "No"} | ${f.Show} | ${f["Test data"]} | ${f["Who explains it"]} |`));
if (open.length) out.push("", "### Bugs that are not closed", "", "| Bug | Level | What is wrong | Found by | Status |", "|---|---|---|---|---|",
  ...open.map((b) => `| [${b.f} ${b.id}](${T}${b.f}.md) | ${b.level} | ${b.what} | ${b.by} | ${b.status} |`));
if (warn.length) out.push("", "### Correct these entries", "", ...warn.map((w) => "- " + w));
out.push("", "");

const r = fs.readFileSync("README.md", "utf8"), A = "<!-- walkthrough:start -->", B = "<!-- walkthrough:end -->", i = r.indexOf(A), j = r.indexOf(B);
if (i < 0 || j < i) { console.error("README.md has no walkthrough markers"); process.exit(1); }
const next = r.slice(0, i + A.length) + out.join("\n") + r.slice(j);
if (!process.argv.includes("--check")) fs.writeFileSync("README.md", next);
console.log(`${feats.length} features, ${open.length} bugs not closed, ${warn.length} entries to correct`); warn.forEach((w) => console.log("- " + w));
