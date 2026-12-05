---
name: think-zh
description: Manage thinking/reasoning language presets (Simplified Chinese, Japanese, or default English) in Antigravity with ThinkLang (思语), toggle external-model-only guard vs optional native-model support (allowNativeModels), configure PreInvocation / SessionStart / optional static AGENTS.md hooks, customize directives, or open the ThinkLang control panel. Trigger when the user asks to switch thinking language (Chinese/Japanese/English), allow native models, inspect ThinkLang status, or open the ThinkLang panel.
---

# 思语 · ThinkLang

面向推理模型的多语种思考语言控制插件（支持简体中文 / 日语常体 / 默认英文，默认仅对外部自定义模型生效，并可独立开启「允许对内部模型生效」开关）。

## 适用范围与内部模型开关说明

- **默认适用对象**：通过苍蓝星轨（`azure-orbit`）等挂载到 Antigravity 的外部推理模型（如 DeepSeek、Qwen、GLM、MiniMax 等直接透传原生 `reasoning_content` 的模型）。
- **独立内部模型开关（`allowNativeModels`，默认关闭）**：开启后仅放行基础思考语言注入（`PreInvocation` 与 `SessionStart`）对 Antigravity 内部模型生效；其他仅外部模型的专属桥接功能保持原样。
- **关于原生 Gemini**：Google Cloud Code 服务端默认由云端 **Thought Summarizer** 输出英文第三人称摘要，客户端提示词无法更改云端摘要器的输出语言。

## 可用 MCP 工具

1. **`think_zh_status`**：查看当前思考语言档位（`zh` / `ja` / `en`）、`allowNativeModels` 状态、各通道开关、每轮策略、文件同步状态与实际注入预览。
2. **`think_zh_set`**：修改配置并立即同步到 Hooks 共享配置与 `rules/AGENTS.md`：
   - `thinkingLanguage`: `"zh"`（简体中文思考）、`"ja"`（日语思考，常体）或 `"en"`（默认英文思考，仅约束回复跟随提问语言）
   - `allowNativeModels`: 布尔值，默认 `false`，独立控制基础思考注入（`PreInvocation` / `SessionStart`）是否允许对内部模型生效
   - `injectPerTurn`: 布尔值，默认 `true`，是否开启 `PreInvocation` 每轮前置强化（按回合去重）
   - `perTurnScope`: `"per_user_turn"`（每轮用户提问仅注入一次）或 `"every_invocation"`（每次模型调用前均注入）
   - `injectSessionStart`: 布尔值，是否开启新会话开场注入
   - `injectPrompt`: 布尔值，默认 `false`，是否开启静态全局 `rules/AGENTS.md` 兜底（开启后宿主会无差别加载给所有模型）
   - `customText`: 字符串，传入非空内容时替代内置预设文案；传 `""` 恢复内置预设
3. **`think_zh_preview`**：不修改本地配置，预览指定档位或自定义文案下实际生成的各通道注入文本及字符数。
4. **`think_zh_reset`**：恢复默认配置（简体中文思考 + 关闭对内部模型生效 + 开启 `PreInvocation` 回合去重强化 + 关闭静态全局规则与 `SessionStart`）。

## 侧栏可视化面板

插件启用且 Sidecar 运行后，仅在用户需要打开面板调整配置时在回复中提供一键打开链接（Antigravity 2.35.1+ 会自动在侧栏展开）：

```markdown
[思语 · ThinkLang](sidecar://think-zh/panel/)
```

## 能力边界

- 仅对透传原始思考流的外部推理模型生效；无法改变原生 Gemini 云端 Thought Summarizer 的英文摘要输出。
- 思考语言属于模型自身推理行为，插件通过高优先级前置提示强力引导，无法在模型权重底层 100% 硬锁；若长对话或英文日志较多时偶发切回英文，可将 `perTurnScope` 调整为 `every_invocation`。
