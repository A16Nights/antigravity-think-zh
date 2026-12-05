// 思语 · ThinkLang ↔ 苍蓝星轨 · 共享指令桥快照（仅外部模型，Wave 3）
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

export function defaultThinkZhBridgePath() {
  if (process.env.AZURE_THINK_ZH_BRIDGE_PATH) {
    return path.resolve(process.env.AZURE_THINK_ZH_BRIDGE_PATH);
  }
  return path.join(os.homedir(), ".gemini", "azure-think-zh-bridge.json");
}

export function buildThinkZhBridgeSnapshot(cfg = {}) {
  const rawLang = String(cfg.thinkingLanguage || "").trim().toLowerCase();
  const lang = ["zh", "ja", "en"].includes(rawLang) ? rawLang : "zh";
  const custom = String(cfg.customText || "").trim();
  const systemDirective = custom
    ? custom
    : lang === "zh"
      ? "内部思考与推理（thinking / reasoning）必须全程使用简体中文；代码、标识符、文件路径与报错原文保持原样。"
      : lang === "ja"
        ? "内部思考与推理（thinking / reasoning）必须全程使用自然简明的日语（だ・である常体）；代码、标识符、文件路径与报错原文保持原样。"
        : "";
  return {
    version: 1,
    source: "think-zh",
    updatedAt: new Date().toISOString(),
    thinkingLanguage: lang,
    modelOverrides: cfg.modelOverrides && typeof cfg.modelOverrides === "object" ? { ...cfg.modelOverrides } : {},
    systemDirective
  };
}

export function writeThinkZhBridgeSnapshot(cfg, bridgePath = defaultThinkZhBridgePath()) {
  const snapshot = buildThinkZhBridgeSnapshot(cfg);
  const dir = path.dirname(bridgePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = `${bridgePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(snapshot, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, bridgePath);
  return snapshot;
}
