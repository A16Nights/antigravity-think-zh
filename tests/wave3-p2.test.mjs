import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeThinkZhBridgeSnapshot } from "../lib/orbit-bridge.mjs";

test("Wave3: think-zh exports orbit bridge snapshot with modelOverrides", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tz-bridge-"));
  const bp = path.join(tmp, "bridge.json");
  try {
    const snap = writeThinkZhBridgeSnapshot({ thinkingLanguage: "zh", modelOverrides: { "claude": "off" } }, bp);
    assert.equal(snap.thinkingLanguage, "zh");
    assert.ok(snap.systemDirective.includes("简体中文"));
    assert.equal(JSON.parse(fs.readFileSync(bp, "utf8")).modelOverrides.claude, "off");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
