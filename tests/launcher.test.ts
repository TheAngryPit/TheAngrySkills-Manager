import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const repoRoot = process.cwd();

for (const [command, target] of [["thehivecomb", "thehivecomb"], ["comb", "thehivecomb"], ["theangry-skills", "theangry-skills"]] as const) {
  test(`${command} runs through a symlink in another folder, as a package manager installs it`, async () => {
    const binDir = await fs.mkdtemp(path.join(os.tmpdir(), "thehivecomb-launcher-"));
    try {
      const link = path.join(binDir, command);
      await fs.symlink(path.join(repoRoot, "bin", target), link);
      const run = spawnSync(link, ["inventory", "--json", "--no-default-roots", "--codex-root", path.join(repoRoot, "tests", "fixtures", "basic", "codex")], { cwd: binDir, encoding: "utf8" });
      assert.equal(run.status, 0, run.stderr);
      const snapshot: unknown = JSON.parse(run.stdout);
      assert.ok(snapshot !== null && typeof snapshot === "object" && "installations" in snapshot && Array.isArray(snapshot.installations));
      assert.ok(snapshot.installations.length > 0);
    } finally {
      await fs.rm(binDir, { recursive: true, force: true });
    }
  });
}
