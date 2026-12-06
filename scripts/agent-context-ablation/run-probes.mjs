#!/usr/bin/env node
/**
 * Objective probes for ablation tasks (no judge LLM). Exits 1 on any failure.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const repo = process.argv[process.argv.indexOf("--repo") + 1];
const task = process.argv[process.argv.indexOf("--task") + 1];

if (!repo || !task) {
  console.error("Usage: node run-probes.mjs --repo <path> --task 1|2");
  process.exit(2);
}

function run(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8" });
  if (r.status !== 0) {
    console.error(r.stdout, r.stderr);
    process.exit(1);
  }
}

run(process.execPath, ["scripts/verify-repository-conventions.mjs"], repo);

if (task === "1") {
  const fleet = JSON.parse(readFileSync(join(repo, "fleet-project.json"), "utf8"));
  const mw = readFileSync(join(repo, "functions/_middleware.ts"), "utf8");
  if (!mw.includes(".pages.dev")) {
    console.error("probe: middleware missing .pages.dev guard");
    process.exit(1);
  }
  if (fleet.apexDomain && !mw.includes(fleet.apexDomain)) {
    console.error(`probe: middleware missing apex ${fleet.apexDomain}`);
    process.exit(1);
  }
}

if (task === "2") {
  run("test", ["! -d static"], repo);
}

console.log(`probes OK repo=${repo} task=${task}`);