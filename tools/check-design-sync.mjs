#!/usr/bin/env node
// DESIGN.md exists in both repos on purpose, so an agent finds it wherever it
// is working. Two copies drift. This fails the check when they differ.

import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const ROOT_COPY = "DESIGN.md";
const CODE_COPY = "core/hackathon-2026-team-top-table/DESIGN.md";

function hash(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

if (!existsSync(ROOT_COPY)) {
  console.error(`Missing ${ROOT_COPY}. It is the source of truth for the design rules.`);
  process.exit(1);
}

if (!existsSync(CODE_COPY)) {
  console.error(
    `Missing ${CODE_COPY}.\n` +
      `The code repo is not cloned, or the copy was deleted.\n` +
      `If core/ is missing, run: npm run setup\n` +
      `Otherwise copy it across:  cp ${ROOT_COPY} ${CODE_COPY}`
  );
  process.exit(1);
}

if (hash(ROOT_COPY) !== hash(CODE_COPY)) {
  console.error(
    `DESIGN.md differs between the two repos.\n` +
      `Edit ${ROOT_COPY}, then copy it across:\n` +
      `  cp ${ROOT_COPY} ${CODE_COPY}`
  );
  process.exit(1);
}

console.log("DESIGN.md is identical in both repos.");
