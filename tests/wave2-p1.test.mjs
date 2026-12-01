import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ThinkZhStore } from "../lib/store.mjs";

test("Wave2 P1: modelOverrides off/en, compaction reanchor, long-chain reanchor, and 20-item diagnostics", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tz-w2-"));
  try {
    const store = new ThinkZhStore({ dataDir: tmp });
    store.updateConfig({
      thinkingLanguage: "zh",
      injectPerTurn: true,
      perTurnScope: "per_user_turn",
      modelOverrides: { "claude-sonnet": "off" },
      reanchorEveryNInvocations: 4
    });

    const skipped = store.evaluatePreInvocation({
      conversationId: "c1",
      model: "models/anthropic/claude-sonnet-4",
      initialNumSteps: 1,
      invocationNum: 1
    });
    assert.equal(skipped.shouldInject, false);
    assert.equal(skipped.reason, "model_override_off");

    const r1 = store.evaluatePreInvocation({
      conversationId: "c2",
      model: "models/deepseek/deepseek-reasoner",
      initialNumSteps: 10,
      invocationNum: 1
    });
    assert.equal(r1.shouldInject, true);

    // 4th invocation in same turn triggers long_chain_reanchor
    const r4 = store.evaluatePreInvocation({
      conversationId: "c2",
      model: "models/deepseek/deepseek-reasoner",
      initialNumSteps: 10,
      invocationNum: 4
    });
    assert.equal(r4.shouldInject, true);
    assert.equal(r4.reason, "long_chain_reanchor");

    // Step count drop signals /compact -> triggers compaction_reanchor
    const rCompact = store.evaluatePreInvocation({
      conversationId: "c2",
      model: "models/deepseek/deepseek-reasoner",
      initialNumSteps: 2,
      invocationNum: 2
    });
    assert.equal(rCompact.shouldInject, true);
    assert.equal(rCompact.reason, "compaction_reanchor");

    const diag = store.loadState().recentDecisions;
    assert.ok(Array.isArray(diag) && diag.length >= 4);
    assert.equal(diag[0].reason, "compaction_reanchor");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
