// Checks that the outside services work. Run: node tools/check-integrations.mjs
// Needs Node 18 or later. The key checks only read model details, so they use no tokens.
import { readFileSync, existsSync } from "node:fs";

const env = { ...process.env };
if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && m[2] && !env[m[1]]) env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, "$2");
  }
}

const get = async (url, headers = {}) => {
  const r = await fetch(url, { headers: { "User-Agent": "hackathon-check/1.0", ...headers }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
};

const checks = [
  ["Poly Haven furniture", async () => `${Object.keys(await get("https://api.polyhaven.com/assets?type=models&categories=furniture")).length} models`],
  ["Open-Meteo weather", async () => `${(await get("https://api.open-meteo.com/v1/forecast?latitude=23.03&longitude=72.58&current=temperature_2m")).current.temperature_2m} °C in Ahmedabad`],
  ["Open-Meteo air quality", async () => `PM2.5 ${(await get("https://air-quality-api.open-meteo.com/v1/air-quality?latitude=23.03&longitude=72.58&current=pm2_5")).current.pm2_5}`],
  ["OpenFreeMap", async () => `${(await get("https://tiles.openfreemap.org/styles/liberty")).layers.length} map layers`],
  ["Claude key", async () => (await get("https://api.anthropic.com/v1/models/claude-opus-5-6", { "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" })).id, "ANTHROPIC_API_KEY"],
  ["Gemini key", async () => (await get("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash", { "x-goog-api-key": env.GEMINI_API_KEY })).name, "GEMINI_API_KEY"],
];

const rows = await Promise.all(checks.map(async ([name, run, key]) => {
  if (key && !env[key]) return [name, "SKIPPED", `${key} is not in .env`];
  try { return [name, "OK", await run()]; } catch (e) { return [name, "FAILED", e.message]; }
}));
for (const [n, s, d] of rows) console.log(s.padEnd(8), n.padEnd(24), d);
process.exitCode = rows.some((r) => r[1] === "FAILED") ? 1 : 0;
