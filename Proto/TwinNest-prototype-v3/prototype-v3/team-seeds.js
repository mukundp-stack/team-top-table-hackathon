// Sample organizations, people, leads and visits. Nothing here is real. The screens show a "Sample" label.
export const ORGS = [
  { id: "northgate", name: "Northgate Homes", code: "NGH", architect: true, sample: true, at: "2026-10-20T09:00:00.000Z" },
  { id: "harbour", name: "Harbour Living", code: "HBL", architect: false, sample: true, at: "2026-10-28T01:00:00.000Z" },
];
const m = (org, id, name, role, code, by = null, email = null) => ({ id: `${org}-${id}`, org, name, role, code, by: by && `${org}-${by}`, email: email || `${id}@${org}.example`, sample: true });
export const MEMBERS = [
  m("northgate", "alex", "Alex Morgan", "owner", "NGH-ALE01"),
  m("northgate", "sam", "Sam Carter", "admin", "NGH-SAM02", "alex"),
  m("northgate", "noor", "Noor Haddad", "architect", "NGH-NOO03", "sam"),
  m("northgate", "maya", "Maya Lindqvist", "executive", "NGH-MAY04", "sam"),
  m("northgate", "tom", "Tom Reyes", "executive", "NGH-TOM05", "sam"),
  m("northgate", "kim", "Kim Duarte", "agent", "NGH-KIM06", "maya", "kim@agents.example"),
  m("northgate", "leo", "Leo Brandt", "agent", "NGH-LEO07", "maya", "leo@agents.example"),
  m("harbour", "erin", "Erin Walsh", "owner", "HBL-ERI01"),
  m("harbour", "jun", "Jun Park", "executive", "HBL-JUN02", "erin"),
  m("harbour", "kim", "Kim Duarte", "agent", "HBL-KIM03", "jun", "kim@agents.example"),
];
const A504 = "u-5f0c9a7e31d84b62a504", A1103 = "u-c81e47d09b3f4a56a1103", B302 = "u-27ad60f4e9c84d1bb302", B701 = "u-9e35b8c1706d4f2ab701";
const lead = (id, org, project, unit, name, contact, ref, executive, status, at, more = {}) => ({ id: "lead-sample-" + id, org, project, unit, name, contact, ref, executive: `${org}-${executive}`, status, at, seen: true, sample: true, history: [{ at, text: "The buyer is interested." }], ...more });
export const LEADS = [
  lead("1", "northgate", "p-canary", A504, "Buyer One", "one@buyer.example", "NGH-KIM06", "maya", "In discussion", "2026-12-21T10:10:00.000Z"),
  lead("2", "northgate", "p-canary", A1103, "Buyer Two", "two@buyer.example", "NGH-LEO07", "maya", "Call again", "2026-12-22T15:40:00.000Z", { callOn: "2026-12-29" }),
  lead("3", "northgate", "p-canary", A504, "Buyer Three", "three@buyer.example", "NGH-MAY04", "maya", "On hold", "2026-12-23T08:05:00.000Z"),
  lead("4", "harbour", "p-quay", B302, "Buyer Four", "four@buyer.example", "HBL-KIM03", "jun", "In discussion", "2026-12-23T03:30:00.000Z"),
];
/** Sample visits: [unit, project, code, feature, how many, visitors]. */
const V = [
  [A504, "p-canary", "NGH-KIM06", "share", 9, 0], [A504, "p-canary", "NGH-KIM06", "open", 14, 8], [A504, "p-canary", "NGH-KIM06", "Sunlight", 8, 6], [A504, "p-canary", "NGH-KIM06", "Furniture", 11, 5], [A504, "p-canary", "NGH-KIM06", "tryon", 5, 5],
  [A1103, "p-canary", "NGH-LEO07", "share", 4, 0], [A1103, "p-canary", "NGH-LEO07", "open", 6, 4], [A1103, "p-canary", "NGH-LEO07", "Colours", 4, 2], [A1103, "p-canary", "NGH-LEO07", "tryon", 2, 2],
  [A504, "p-canary", "NGH-MAY04", "share", 3, 0], [A504, "p-canary", "NGH-MAY04", "open", 5, 3], [A504, "p-canary", "NGH-MAY04", "Floor view", 3, 2], [A1103, "p-canary", "NGH-TOM05", "share", 2, 0], [A1103, "p-canary", "NGH-TOM05", "open", 2, 2],
  [B302, "p-quay", "HBL-KIM03", "share", 5, 0], [B302, "p-quay", "HBL-KIM03", "open", 7, 5], [B302, "p-quay", "HBL-KIM03", "Vastu", 2, 2], [B701, "p-quay", "HBL-JUN02", "share", 2, 0], [B701, "p-quay", "HBL-JUN02", "open", 3, 3], [B701, "p-quay", "HBL-JUN02", "Sunlight", 3, 2],
];
export const EVENTS = V.flatMap(([unit, project, ref, feature, n, people], k) => Array.from({ length: n }, (_, i) => ({ id: `ev-sample-${k}-${i}`, unit, project, ref, feature, visitor: people ? `sample-${ref}-${i % people}` : null, at: `2026-12-${String(18 + (i % 6)).padStart(2, "0")}T10:00:00.000Z`, sample: true })));
