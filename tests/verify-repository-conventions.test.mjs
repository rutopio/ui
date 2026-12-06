import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";

const script = new URL(
  "../scripts/verify-repository-conventions.mjs",
  import.meta.url,
).pathname;

function runVerify(root, expectCode = 0) {
  const r = spawnSync(process.execPath, [script, "--root", root], {
    encoding: "utf8",
  });
  if (r.status !== expectCode) {
    throw new Error(
      `exit ${r.status}\nstdout:${r.stdout}\nstderr:${r.stderr}`,
    );
  }
  return r;
}

test("passes on ui repo root", () => {
  const root = join(script, "..", "..");
  runVerify(root, 0);
});

test("fails when static/ replaces public/", () => {
  const root = mkdtempSync(join(tmpdir(), "fleet-verify-"));
  mkdirSync(join(root, "src/routes"), { recursive: true });
  mkdirSync(join(root, "static"));
  mkdirSync(join(root, "public"));
  writeFileSync(
    join(root, "package.json"),
    JSON.stringify({ name: "x", private: true }, null, 2),
  );
  writeFileSync(
    join(root, "fleet-project.json"),
    JSON.stringify({ kind: "pages-spa" }),
  );
  assert.throws(() => runVerify(root, 0));
  runVerify(root, 1);
});